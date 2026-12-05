/**
 * The bot check port (W-0266): handleForm asks it whether a Turnstile token is real, and never
 * talks to Cloudflare itself (standards 1.3). The host wires the Cloudflare version, with the
 * secret key from its own settings; tests pass a stand-in.
 */

/**
 * pass: Cloudflare confirmed the token. fail: Cloudflare refused it (a bot, or a token that's
 * expired or used). error: no answer we can trust (timeout, outage, our own setup); the lead is
 * kept and flagged, never lost.
 */
export type BotCheckResult = "pass" | "fail" | "error";

/** Asks whether one widget token is real. May throw; handleForm treats a throw as error. */
export type BotCheck = (token: string) => Promise<BotCheckResult>;

/** The longest token Cloudflare issues; a longer one is refused without asking (Turnstile docs). */
export const MAX_BOT_CHECK_TOKEN = 2048;

/** Cloudflare's token check endpoint (Turnstile server-side validation docs). */
export const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** How long the check may take before it counts as no answer (standards 4.5). */
export const BOT_CHECK_TIMEOUT_MS = 5000;

/**
 * Error codes that mean the fault is ours or Cloudflare's, not the visitor's: a missing or wrong
 * secret key, a malformed request, or Cloudflare's own failure. These answer error, so the lead is
 * kept and the team alerted, never blamed on the visitor.
 */
const NOT_THE_VISITOR = new Set([
  "missing-input-secret",
  "invalid-input-secret",
  "bad-request",
  "internal-error",
]);

/** What the host passes in: the secret key from its settings, and our own hostnames. */
export interface CloudflareBotCheckOptions {
  /** The widget's secret key, from host settings only; never logged (standards 5.3, 5.7). */
  secret: string;
  /** The hostnames our widget runs on (the live domain and previews); a token from elsewhere fails. */
  hostnames: readonly string[];
  /** For tests. */
  fetcher?: typeof fetch;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * The Cloudflare version of the port. Sends only the secret and the token: no visitor IP, since
 * Cloudflare's remoteip is optional and the browser already reached Cloudflare itself. No retry: a
 * token is single use, so a resend would read as a duplicate.
 * Postcondition: the returned check never throws.
 */
export function cloudflareBotCheck(options: CloudflareBotCheckOptions): BotCheck {
  const fetcher = options.fetcher ?? fetch;
  return async (token) => {
    try {
      const response = await fetcher(SITEVERIFY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret: options.secret, response: token }).toString(),
        signal: AbortSignal.timeout(BOT_CHECK_TIMEOUT_MS),
      });
      if (!response.ok) return "error";
      const answer: unknown = await response.json();
      if (!isRecord(answer) || typeof answer.success !== "boolean") return "error";
      if (answer.success) {
        return typeof answer.hostname === "string" && options.hostnames.includes(answer.hostname)
          ? "pass"
          : "fail";
      }
      const codes = Array.isArray(answer["error-codes"]) ? answer["error-codes"] : [];
      return codes.some((code) => NOT_THE_VISITOR.has(String(code))) ? "error" : "fail";
    } catch {
      return "error";
    }
  };
}
