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
