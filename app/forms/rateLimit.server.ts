/**
 * Form rate limits (docs/forms.md section 7), behind one small interface so the server functions
 * don't know which store counts. The host's key-value store with expiry implements it later
 * ([HOST: rate limit store, site-stack 11.4]); the memory version here serves tests and local runs.
 */
import { RATE_LIMITS } from "../config/site";
import type { FormId } from "./submit";

export type RateDecision = { allowed: true } | { allowed: false; retryAfterSeconds: number };

/** Counts submits and confirmation emails against their windows (RATE_LIMITS). */
export interface RateLimiter {
  /** Counts one submit from a source to a form, against both windows. */
  hit(source: string, formId: FormId): Promise<RateDecision>;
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
    hitConfirmation(recipient) {
      const sent = count(`confirm:${recipient}`, RATE_LIMITS.confirmations.windowSeconds);
      if (sent.count > RATE_LIMITS.confirmations.sends) {
        return Promise.resolve({ allowed: false, retryAfterSeconds: sent.retryAfterSeconds });
      }
      return Promise.resolve({ allowed: true });
    },
  };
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
