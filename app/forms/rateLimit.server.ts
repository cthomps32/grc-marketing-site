/**
 * Form rate limits (docs/forms.md section 7), behind one small interface so the server functions
 * don't know which store counts. The host's key-value store with expiry implements it later
 * ([HOST: rate limit store, site-stack 11.4]); the memory version here serves tests and local runs.
 */
import { CLIENT_IP_HEADER, RATE_LIMITS } from "../config/site";
import type { FormId } from "./submit";

export type RateDecision = { allowed: true } | { allowed: false; retryAfterSeconds: number };

/** Counts submits and confirmation emails against their windows (RATE_LIMITS). */
export interface RateLimiter {
  /** Counts one submit from a source to a form, against both windows. */
  hit(source: string, formId: FormId): Promise<RateDecision>;
  /** Counts one submit to a form from all sources together (RATE_LIMITS.formTotal). */
  hitForm(formId: FormId): Promise<RateDecision>;
  /** Counts one honeypot save to a form from all sources together (RATE_LIMITS.spamTotal). */
  hitSpam(formId: FormId): Promise<RateDecision>;
  /**
   * Counts one submit naming an email address, across all forms (RATE_LIMITS.perAddress).
   * address is the same keyed hash as for hitConfirmation, counted apart from it.
   */
  hitAddress(address: string): Promise<RateDecision>;
  /**
   * Counts one confirmation email to a recipient, across all forms. recipient is a keyed hash of
   * the lowercased address (FormDeps.recipientKey), never the address itself.
   */
  hitConfirmation(recipient: string): Promise<RateDecision>;
}

/**
 * A limiter that counts in memory, in fixed windows: five submits to one form per ten minutes, and
 * twenty to all forms per day, from one source, and one confirmation per recipient per day
 * (RATE_LIMITS). Counts vanish with the process.
 * Ended windows aren't pruned, so it suits tests and short local runs only, never a live server.
 * Precondition: now gives milliseconds since the epoch.
 */
export function createMemoryLimiter(now: () => number = Date.now): RateLimiter {
  const windows = new Map<string, { count: number; endsAt: number }>();
  const count = (key: string, windowSeconds: number) => {
    const time = now();
    const current = windows.get(key);
    const window =
      current && current.endsAt > time
        ? current
        : { count: 0, endsAt: time + windowSeconds * 1000 };
    window.count += 1;
    windows.set(key, window);
    return { count: window.count, retryAfterSeconds: Math.ceil((window.endsAt - time) / 1000) };
  };
  const decide = (key: string, limit: number, windowSeconds: number): RateDecision => {
    const counted = count(key, windowSeconds);
    return counted.count > limit
      ? { allowed: false, retryAfterSeconds: counted.retryAfterSeconds }
      : { allowed: true };
  };
  return {
    hit(source, formId) {
      const one = count(`${source}:${formId}`, RATE_LIMITS.oneForm.windowSeconds);
      const all = count(`${source}:all`, RATE_LIMITS.allForms.windowSeconds);
      if (one.count > RATE_LIMITS.oneForm.submits) {
        return Promise.resolve({ allowed: false, retryAfterSeconds: one.retryAfterSeconds });
      }
      if (all.count > RATE_LIMITS.allForms.submits) {
        return Promise.resolve({ allowed: false, retryAfterSeconds: all.retryAfterSeconds });
      }
      return Promise.resolve({ allowed: true });
    },
    hitForm(formId) {
      return Promise.resolve(
        decide(
          `form:${formId}`,
          RATE_LIMITS.formTotal.submits,
          RATE_LIMITS.formTotal.windowSeconds,
        ),
      );
    },
    hitSpam(formId) {
      return Promise.resolve(
        decide(
          `spam:${formId}`,
          RATE_LIMITS.spamTotal.submits,
          RATE_LIMITS.spamTotal.windowSeconds,
        ),
      );
    },
    hitAddress(address) {
      return Promise.resolve(
        decide(
          `address:${address}`,
          RATE_LIMITS.perAddress.submits,
          RATE_LIMITS.perAddress.windowSeconds,
        ),
      );
    },
    hitConfirmation(recipient) {
      return Promise.resolve(
        decide(
          `confirm:${recipient}`,
          RATE_LIMITS.confirmations.sends,
          RATE_LIMITS.confirmations.windowSeconds,
        ),
      );
    },
  };
}

/** A dotted IPv4 address: four numbers of one to three digits (each checked to be 0 to 255). */
const IPV4 = /^([0-9]{1,3})\.([0-9]{1,3})\.([0-9]{1,3})\.([0-9]{1,3})$/;

/** One IPv6 group: one to four hex digits. */
const IPV6_GROUP = /^[0-9a-f]{1,4}$/;

/** The IPv4 address's four numbers, or undefined when it isn't one. */
function parseIpv4(text: string): number[] | undefined {
  const match = IPV4.exec(text);
  if (match === null) return undefined;
  const parts = match.slice(1).map(Number);
  return parts.every((part) => part <= 255) ? parts : undefined;
}

/** The IPv6 address's eight groups, or undefined when it isn't one (zone IDs refused). */
function parseIpv6(text: string): number[] | undefined {
  let rest = text.toLowerCase();
  // A trailing dotted IPv4 (as in ::ffff:203.0.113.7) stands for the last two groups.
  const lastColon = rest.lastIndexOf(":");
  const tail = parseIpv4(rest.slice(lastColon + 1));
  if (tail !== undefined) {
    const [a = 0, b = 0, c = 0, d = 0] = tail;
    rest = `${rest.slice(0, lastColon + 1)}${((a << 8) | b).toString(16)}:${((c << 8) | d).toString(16)}`;
  }
  const halves = rest.split("::");
  if (halves.length > 2) return undefined;
  const groupsOf = (half: string) => (half === "" ? [] : half.split(":"));
  const head = groupsOf(halves[0] ?? "");
  const end = halves.length === 2 ? groupsOf(halves[1] ?? "") : [];
  const all = [...head, ...end];
  if (!all.every((group) => IPV6_GROUP.test(group))) return undefined;
  if (halves.length === 1 ? all.length !== 8 : all.length > 7) return undefined;
  const zeros = Array.from({ length: 8 - all.length }, () => "0");
  return [...head, ...zeros, ...end].map((group) => parseInt(group, 16));
}

/**
 * The rate limit source for an IP address (W-0263): an IPv4 address as itself; an IPv4 address
 * written as IPv6 (::ffff:a.b.c.d) as that IPv4 address; any other IPv6 address as its /64,
 * since one visitor usually holds a whole /64 and could switch addresses inside it. Undefined
 * for anything that doesn't parse as one address.
 */
function rateSourceOf(ip: string): string | undefined {
  if (ip.length > 45) return undefined;
  const v4 = parseIpv4(ip);
  if (v4 !== undefined) return v4.join(".");
  const v6 = parseIpv6(ip);
  if (v6 === undefined) return undefined;
  const mapped = v6.slice(0, 5).every((group) => group === 0) && v6[5] === 0xffff;
  if (mapped) {
    const [high = 0, low = 0] = v6.slice(6);
    return [high >> 8, high & 0xff, low >> 8, low & 0xff].join(".");
  }
  return `${v6
    .slice(0, 4)
    .map((group) => group.toString(16))
    .join(":")}::/64`;
}

/** "IP:port", IPv6 bracketed or not, as CloudFront writes the viewer address (W-0300). */
const VIEWER_ADDRESS = /^(?:\[([^\]]+)\]|([^[\]]+)):([0-9]{1,5})$/;

/**
 * The IP part of a viewer address ("203.0.113.7:46532", "2001:db8::1:46532", or
 * "[2001:db8::1]:46532"), or undefined when the port is missing or past 65535. An unbracketed
 * IPv6 address with no port can't be told apart from one with a port (its last group reads as
 * the port), but an IPv6 address only counts by its /64, so the last group never decides the
 * source.
 */
function ipOfViewerAddress(value: string): string | undefined {
  if (value.length > 53) return undefined;
  const match = VIEWER_ADDRESS.exec(value);
  if (match === null || Number(match[3]) > 65_535) return undefined;
  return match[1] ?? match[2];
}

/**
 * The visitor's rate limit source (an IP, or an IPv6 /64, not always a plain IP) from the
 * host's own header (CLIENT_IP_HEADER, CloudFront's viewer address) and nowhere else, never the
 * client-sent X-Forwarded-For (assessment Finding 2, W-0260, W-0300), normalized by rateSourceOf
 * (an IPv6 visitor counts by /64). Undefined when it's missing or isn't one address with a port;
 * handleForm then refuses (fail secure, standards 1.4).
 */
export function trustedRateSource(request: Request): string | undefined {
  const ip = ipOfViewerAddress(request.headers.get(CLIENT_IP_HEADER)?.trim() ?? "");
  return ip === undefined ? undefined : rateSourceOf(ip);
}

/**
 * The source key for an IP address: an HMAC-SHA-256 with a secret from the host's settings, as
 * hex, so the store never holds a raw IP (forms.md section 7). Precondition: secret is the host's
 * secret, never a value in code or a commit.
 */
export async function sourceKeyFor(ipAddress: string, secret: string): Promise<string> {
  return keyedHash(`ip:${ipAddress}`, secret);
}

/**
 * The recipient key for an email address, for the confirmation cap: the same keyed hash, of the
 * lowercased address, with its own prefix so an address and an IP can never share a key.
 * Precondition: secret is the host's secret, never a value in code or a commit.
 */
export async function recipientKeyFor(email: string, secret: string): Promise<string> {
  return keyedHash(`email:${email.toLowerCase()}`, secret);
}

/** HMAC-SHA-256 of value with secret, as hex. */
async function keyedHash(value: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
