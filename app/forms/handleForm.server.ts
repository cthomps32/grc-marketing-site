/**
 * One form's server function (docs/forms.md sections 3 and 5), written against the web standard
 * Request and Response, so any host runtime can call it ([HOST: runtime, site-stack 11.4]). The
 * store, rate limiter, and email sender come in as small interfaces; the host wires the real ones.
 * Nothing here runs until the host exists (FORMS_ADAPTER stays "mock").
 */
import type { BotCheck, BotCheckResult } from "./botCheck.server";
import { MAX_BOT_CHECK_TOKEN } from "./botCheck.server";
import type { ConfirmationDetails } from "./confirmation";
import { confirmationFor } from "./confirmation";
import type { RateDecision, RateLimiter } from "./rateLimit.server";
import type { FormId } from "./submit";
import { thankYouPath } from "./submit";
import type { FieldValues, FormSchema } from "./validate";
import {
  AUDITOR_CALL_RULES,
  BOT_CHECK_FIELD,
  DEMO_REQUEST_RULES,
  HONEYPOT,
  checkFields,
  PARTNER_REQUEST_RULES,
  SECURITY_DOCUMENTS_RULES,
  STARTER_PACK_RULES,
  SYSTEM_REQUEST_RULES,
} from "./validate";

/** Each form's rules, the same file the page checks with (forms.md section 4). */
export const FORM_RULES: Readonly<Record<FormId, FormSchema>> = {
  demo: DEMO_REQUEST_RULES,
  "starter-pack": STARTER_PACK_RULES,
  "auditor-call": AUDITOR_CALL_RULES,
  "system-request": SYSTEM_REQUEST_RULES,
  partner: PARTNER_REQUEST_RULES,
  "security-documents": SECURITY_DOCUMENTS_RULES,
};

/** Each form's page, where the no-script error page's Go Back link returns. */
export const FORM_PAGES: Readonly<Record<FormId, string>> = {
  demo: "/demo",
  "starter-pack": "/starter-pack",
  "auditor-call": "/talk-to-an-auditor",
  "system-request": "/erp-systems/request",
  partner: "/who-we-are/partners",
  "security-documents": "/trust",
};

/** The largest body a form may send (forms.md section 3). */
export const MAX_BODY_BYTES = 8 * 1024;

/**
 * Why a person should review a lead that was still saved and sent to the team: the typed address
 * was over its daily cap, or the cap couldn't be checked (W-0262); the post had no bot check
 * token, as a no-script post can't, or the check couldn't be made (W-0266).
 */
export type ReviewFlag = "address_capped" | "address_cap_error" | "unverified" | "bot_check_error";

/** The flags that mean the bot check didn't pass: no confirmation is sent to such a lead. */
const UNCHECKED: readonly ReviewFlag[] = ["unverified", "bot_check_error"];

/** One saved request: the form, the fields (honeypot left out), and its flags, timed in UTC. */
export interface NewSubmission {
  formId: FormId;
  values: FieldValues;
  spam: boolean;
  /** Empty for an ordinary lead; each flag is shown in the team email (W-0262). */
  flags: readonly ReviewFlag[];
  receivedAt: string;
}

/** A record's email status after its save (forms.md section 5 step 6); the retry job resends *_failed. */
export type SubmissionStatus =
  | "notified"
  | "notify_failed"
  | "confirmed"
  | "confirm_failed"
  /** No confirmation sent: over the recipient cap, or the cap couldn't be checked. Not retried. */
  | "confirm_capped"
  /** No confirmation sent: the bot check didn't pass (W-0266). Not retried. */
  | "confirm_skipped";

/** The submissions table (forms.md section 10). save answers the record's id. */
export interface SubmissionStore {
  save(submission: NewSubmission): Promise<string>;
  mark(id: string, status: SubmissionStatus): Promise<void>;
}

/** The email provider behind its adapter (forms.md section 6). */
export interface FormMailer {
  /**
   * The request, to the form's team mailbox. Each of flags is shown in the email so a person
   * reviews the lead (W-0262).
   */
  notify(formId: FormId, values: FieldValues, flags: readonly ReviewFlag[]): Promise<void>;
  /**
   * The short confirmation to the visitor; never sent for Starter Pack. It gets the details only,
   * never the form's values, so no typed text can reach whoever's address was entered (W-0256).
   */
  confirm(formId: FormId, details: ConfirmationDetails): Promise<void>;
}

/** What a log line may hold: never a name, email, company, or IP (standards 7.3). */
export interface FormLogLine {
  formId: FormId;
  status: number;
  requestId: string;
  outcome: string;
}

/**
 * The no-script error page's words, from each form's copy file (Too many requests, Server error,
 * Bot check failed, the summary) plus a Go Back label, filled when the host wires the function.
 */
export interface ErrorPageWords {
  /** The page's headline and title start, such as a request-not-sent line from the copy. */
  title: string;
  invalid: string;
  rateLimited: string;
  serverError: string;
  /** Shown when the bot check fails: ask the visitor to do the check again and resend. */
  botCheck: string;
  goBack: string;
}

/**
 * Everything the function needs from the host, so the function itself stays host-neutral
 * (standards 1.3): the store, limiter, and mailer, the source key, the error page's words, and a
 * log that never receives visitor details. now and requestId are for tests.
 */
export interface FormDeps {
  store: SubmissionStore;
  limiter: RateLimiter;
  mailer: FormMailer;
  /**
   * The request's source key: a keyed hash (sourceKeyFor) of the source from
   * trustedRateSource, never the raw address. Undefined when the host gave no IP; the post is then refused (W-0260).
   */
  sourceKey: (request: Request) => Promise<string | undefined>;
  /** A keyed hash of a lowercased email address (recipientKeyFor), for the address caps. */
  recipientKey: (email: string) => Promise<string>;
  /** The Turnstile check (botCheck.server.ts), wired with the secret key from host settings. */
  botCheck: BotCheck;
  /**
   * The origins our own pages post from, such as "https://countersign.example": scheme, host, and
   * any port, no trailing slash. The host's settings fill it (the live domain, and preview URLs).
   */
  allowedOrigins: readonly string[];
  words: ErrorPageWords;
  log: (line: FormLogLine) => void;
  /** Milliseconds since the epoch; the server clock (standards 6.5). */
  now?: () => number;
  /** A new request ID per call, sent in X-Request-Id and logged with every outcome (standards 7.3). */
  requestId?: () => string;
}

type BodyKind = "json" | "form";

/** Which of the two accepted body types the request sends, or undefined for any other. */
function bodyKindOf(request: Request): BodyKind | undefined {
  const type = (request.headers.get("Content-Type") ?? "").split(";")[0]?.trim().toLowerCase();
  if (type === "application/json") return "json";
  if (type === "application/x-www-form-urlencoded") return "form";
  return undefined;
}

/** The body's fields as strings, or undefined when it isn't a flat object of strings. */
function parseValues(text: string, kind: BodyKind): Record<string, string> | undefined {
  if (kind === "form") return Object.fromEntries(new URLSearchParams(text));
  try {
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return undefined;
    const entries = Object.entries(parsed);
    if (!entries.every(([, value]) => typeof value === "string")) return undefined;
    return Object.fromEntries(entries);
  } catch {
    return undefined;
  }
}

/**
 * Reads the body as a stream, stopping and answering undefined as soon as it passes MAX_BODY_BYTES,
 * so a sender with no (or a false) Content-Length can't make the function buffer a large body.
 */
async function readCapped(request: Request): Promise<string | undefined> {
  if (request.body === null) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      return undefined;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

/**
 * True when the post may come from our own pages (assessment Finding 3, ASVS 3.5.1). Browsers set
 * Sec-Fetch-Site and Origin themselves, and a page can't forge them. Sec-Fetch-Site wins when sent,
 * since a strict referrer policy can make a browser send "Origin: null" on its own same-origin
 * post. A post with neither header isn't from a browser, so it can't be a cross-site forgery; the
 * rate limits still apply to it (W-0256).
 */
function fromOurSite(request: Request, allowedOrigins: readonly string[]): boolean {
  const fetchSite = request.headers.get("Sec-Fetch-Site");
  if (fetchSite !== null) return fetchSite === "same-origin";
  const origin = request.headers.get("Origin");
  return origin === null || allowedOrigins.includes(origin);
}

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (character) => `&#${String(character.charCodeAt(0))};`);

/**
 * The small server-made error page for a no-script post: our own words only, never visitor text,
 * and a Go Back link to the form's page (a plain link, so the strict CSP needs no script).
 */
function errorPage(words: ErrorPageWords, message: string, formPage: string): string {
  const title = escapeHtml(words.title);
  const goBack = escapeHtml(words.goBack);
  return [
    '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">',
    '<meta name="robots" content="noindex">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${title} | Countersign</title></head><body><main><h1>${title}</h1>`,
    `<p>${escapeHtml(message)}</p>`,
    `<p><a href="${formPage}">${goBack}</a></p></main></body></html>`,
  ].join("");
}

/**
 * Headers on every answer: the request ID the logs hold, and no-store, so no browser, proxy, or CDN
 * keeps an answer that may carry a visitor's form state (security assessment Findings 5 and 8).
 * The upload server functions reuse these when they're built (forms.md section 9).
 */
const answerHeaders = (requestId: string) => ({
  "X-Request-Id": requestId,
  "Cache-Control": "no-store",
});

/**
 * Step 7 of handleForm: emails a saved lead to the team, then sends the visitor's confirmation
 * unless it's skipped or capped. Each email is marked on the record on its own, so the retry job
 * resends only what failed. Returns the log outcome.
 * Precondition: the lead is already saved as `id` (save before send). Postcondition: a failed
 * email or a failed mark is recorded, never raised; anything else that throws reaches
 * handleForm's catch, which answers 500.
 */
async function sendEmails(
  deps: FormDeps,
  formId: FormId,
  id: string,
  values: FieldValues,
  flags: readonly ReviewFlag[],
): Promise<string> {
  const mark = async (status: SubmissionStatus) => {
    try {
      await deps.store.mark(id, status);
    } catch {
      // The record stays "received"; the health check and retry job find it (forms.md 5, 11).
    }
  };
  const delivered = async (send: () => Promise<void>) => {
    try {
      await send();
      return true;
    } catch {
      return false;
    }
  };
  const notified = await delivered(() => deps.mailer.notify(formId, values, flags));
  await mark(notified ? "notified" : "notify_failed");
  // The log names every flag, joined with "+", so each can be alerted on (forms.md section 7).
  let outcome = flags.length > 0 ? flags.join("+") : "saved";
  if (flags.some((flag) => UNCHECKED.includes(flag))) {
    // A bot could have typed someone else's address, so nothing is sent to it (W-0266).
    if (formId !== "starter-pack") await mark("confirm_skipped");
  } else if (formId !== "starter-pack") {
    // One confirmation per address per day: anyone can type anyone's address (W-0256). Over
    // the cap, or if the cap can't be checked, the lead stands but no confirmation is sent.
    const details = confirmationFor(formId, values);
    let capOutcome: string | undefined;
    try {
      const recipient = await deps.recipientKey(details.to.toLowerCase());
      const decision = await deps.limiter.hitConfirmation(recipient);
      if (!decision.allowed) capOutcome = "confirm_capped";
    } catch {
      capOutcome = "confirm_cap_error";
    }
    if (capOutcome === undefined) {
      const confirmed = await delivered(() => deps.mailer.confirm(formId, details));
      await mark(confirmed ? "confirmed" : "confirm_failed");
    } else {
      await mark("confirm_capped");
      if (flags.length === 0) outcome = capOutcome;
    }
  }
  return outcome;
}

/**
 * Answers one form post, in the order forms.md section 5 sets: method, origin, type, and size;
 * rate limit; unknown fields and the rules; the honeypot; the bot check; save before send; the
 * emails; then the redirect.
 * A JSON post gets the submit contract's JSON answers; a no-script post gets a 303 to the thank you
 * page, or the small error page. Fails secure: if the limiter or the store errors, nothing is
 * saved that couldn't be checked, and the answer is a 500 (standards 1.4).
 * Postcondition: never throws; never echoes visitor text; every answer carries X-Request-Id and
 * Cache-Control: no-store, which no caller's headers can override.
 */
export async function handleForm(
  formId: FormId,
  request: Request,
  deps: FormDeps,
): Promise<Response> {
  const requestId = (deps.requestId ?? (() => crypto.randomUUID()))();
  const now = deps.now ?? Date.now;
  const kind = bodyKindOf(request);
  const finish = (status: number, outcome: string, body: BodyInit | null, headers = {}) => {
    try {
      deps.log({ formId, status, requestId, outcome });
    } catch {
      // A broken logger never changes the visitor's answer.
    }
    return new Response(body, { status, headers: { ...headers, ...answerHeaders(requestId) } });
  };
  const fail = (status: number, outcome: string, json: object, message: string, headers = {}) =>
    kind === "form"
      ? finish(status, outcome, errorPage(deps.words, message, FORM_PAGES[formId]), {
          "Content-Type": "text/html; charset=utf-8",
          ...headers,
        })
      : finish(status, outcome, JSON.stringify(json), {
          "Content-Type": "application/json",
          ...headers,
        });

  // The host may pass a URL segment through; only our six forms exist (fail secure, standards 1.4).
  if (!Object.hasOwn(FORM_RULES, formId)) {
    return new Response(null, { status: 404, headers: answerHeaders(requestId) });
  }

  // 1. Method, origin, type, and size (standards 4.2, 5.10).
  if (request.method !== "POST") return finish(405, "method", null, { Allow: "POST" });
  // A post from another website is refused before it's read or counted (assessment Finding 3).
  if (!fromOurSite(request, deps.allowedOrigins)) {
    return fail(403, "origin", {}, deps.words.serverError);
  }
  if (kind === undefined) return finish(415, "type", null);
  // A declared size over the cap is refused unread; the streamed read enforces it either way.
  if (Number(request.headers.get("Content-Length") ?? 0) > MAX_BODY_BYTES) {
    return finish(413, "size", null);
  }
  let text: string;
  try {
    const read = await readCapped(request);
    if (read === undefined) return finish(413, "size", null);
    text = read;
  } catch {
    // A broken stream or bytes that aren't UTF-8.
    return fail(400, "body", {}, deps.words.serverError);
  }

  try {
    // 2. Rate limit per source: over it, nothing is saved. No trusted IP means no source to
    // count, so the post is refused (W-0260).
    const source = await deps.sourceKey(request);
    if (source === undefined) return fail(500, "no_client_ip", {}, deps.words.serverError);
    const limited = (decision: RateDecision, outcome: string) =>
      decision.allowed
        ? undefined
        : fail(429, outcome, {}, deps.words.rateLimited, {
            "Retry-After": String(decision.retryAfterSeconds),
          });
    const overSource = limited(await deps.limiter.hit(source, formId), "rate");
    if (overSource) return overSource;

    // 3. Unknown fields and the rules, the same ones the page used.
    const rules = FORM_RULES[formId];
    const parsed = parseValues(text, kind);
    if (parsed === undefined) return fail(422, "shape", { fieldErrors: {} }, deps.words.invalid);
    const { [HONEYPOT]: honeypot = "", [BOT_CHECK_FIELD]: token = "", ...sent } = parsed;
    const known = new Set(Object.keys(rules.shape));
    const unknown = Object.keys(sent).filter((name) => !known.has(name));
    // The cleaned values are what gets saved and emailed, never the raw ones (standards 5.12).
    const { failing: invalid, data: values } = checkFields(rules, sent);
    const failing = [...unknown, ...invalid];
    const redirectTo = thankYouPath(formId, values);
    if (failing.length > 0 || redirectTo === undefined) {
      // The page shows each field's own message from its copy file; the server names fields only.
      const fieldErrors = Object.fromEntries(failing.map((name) => [name, "invalid"]));
      return fail(422, "invalid", { fieldErrors }, deps.words.invalid);
    }
    const receivedAt = new Date(now()).toISOString();

    // 4. Honeypot: saved as spam, nothing sent, and the normal answer, so a bot learns nothing.
    // Spam saves have their own global total, so a bot flood from many IPs can't fill the store;
    // past it they're dropped, with the same answer (W-0264).
    if (honeypot !== "") {
      // If the count errors, the bot still gets the normal answer (it learns nothing), unsaved.
      let spamAllowed: boolean;
      try {
        spamAllowed = (await deps.limiter.hitSpam(formId)).allowed;
      } catch {
        return succeed(redirectTo, "spam_cap_error");
      }
      if (!spamAllowed) return succeed(redirectTo, "spam_dropped");
      await deps.store.save({ formId, values, spam: true, flags: [], receivedAt });
      return succeed(redirectTo, "spam");
    }

    // 5. The bot check, after the rules so a typo doesn't spend the one-use token (W-0266). A
    // failed check is refused so the page can ask again; no token or no answer keeps the lead,
    // flagged, with no confirmation, so a no-script visitor or a Cloudflare outage loses nothing.
    const flags: ReviewFlag[] = [];
    if (token === "") {
      flags.push("unverified");
    } else {
      let check: BotCheckResult = "fail";
      if (token.length <= MAX_BOT_CHECK_TOKEN) {
        try {
          check = await deps.botCheck(token);
        } catch {
          check = "error";
        }
      }
      if (check === "fail")
        return fail(403, "bot_check", { botCheck: "failed" }, deps.words.botCheck);
      if (check === "error") flags.push("bot_check_error");
    }

    // The form's global total, counting only valid, non-honeypot posts, so junk can't close the
    // form for everyone. Over it, nothing is saved (W-0260, W-0262).
    const overForm = limited(await deps.limiter.hitForm(formId), "rate_form");
    if (overForm) return overForm;

    // The per-address cap: anyone can type anyone's address, so going over it never hides the
    // lead. It's saved and sent to the team as usual, flagged for review (W-0262). If the cap
    // can't be checked, the lead is kept the same way rather than lost.
    // Every form's rules require the email; a missing one is a bug, answered 500 (standards 3.10).
    if (values.email === undefined) throw new Error("Checked values have no email.");
    try {
      const address = await deps.recipientKey(values.email.toLowerCase());
      if (!(await deps.limiter.hitAddress(address)).allowed) flags.push("address_capped");
    } catch {
      flags.push("address_cap_error");
    }

    // 6. Save before send: a lead is never emailed without first being saved.
    const id = await deps.store.save({ formId, values, spam: false, flags, receivedAt });

    // 7. The emails (sendEmails). The lead is saved, so they never change the visitor's 200.
    const outcome = await sendEmails(deps, formId, id, values, flags);

    // 8. The thank you page.
    return succeed(redirectTo, outcome);
  } catch {
    return fail(500, "server", {}, deps.words.serverError);
  }

  function succeed(redirectTo: string, outcome: string): Response {
    return kind === "form"
      ? finish(303, outcome, null, { Location: redirectTo })
      : finish(200, outcome, JSON.stringify({ redirectTo }), {
          "Content-Type": "application/json",
        });
  }
}
