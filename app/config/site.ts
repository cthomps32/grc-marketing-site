/**
 * The one typed settings module for the site (standards 1.10, site-stack 6).
 * Every canonical URL, og:url, and the sitemap are built from SITE_URL.
 */

export const SITE_NAME = "Countersign";

/** Stands in until the domain is picked (legal call 2). Never shipped. */
export const PLACEHOLDER_SITE_URL = "https://example.invalid";

/** The canonical origin: https, no trailing slash (W-0169). */
export const SITE_URL: string = PLACEHOLDER_SITE_URL;

/**
 * The domain our role mailboxes use: the canonical host without "www.". It follows SITE_URL, so
 * while that is the placeholder, so is every address, and a production build refuses to ship it
 * (assertSiteUrlReady).
 */
export const EMAIL_DOMAIN = new URL(SITE_URL).hostname.replace(/^www\./, "");

/**
 * Where the build pre-renders Page Not Found (sitemap 16). The build also copies it to 404.html,
 * the file static hosts serve with a 404 status for any unknown path (site-stack 10 and 13).
 */
export const NOT_FOUND_PATH = "/404";

/** The role mailboxes a page links to (sitemap, Contact, the legal pages). */
export const ROLE_MAILBOXES = [
  "sales",
  "support",
  "security",
  "privacy",
  "legal",
  "accessibility",
] as const;

export type Mailbox = (typeof ROLE_MAILBOXES)[number];

/** A mailto link for one of our role mailboxes, such as Security's Email the Security Team. */
export const mailtoFor = (mailbox: Mailbox) => `mailto:${mailbox}@${EMAIL_DOMAIN}`;

/**
 * Business details shown in the footer. Each stays a [bracketed] placeholder until it's decided
 * (WEB-002, WEB-017); a production build refuses to ship one (ban 27, Connor 2026-12-02).
 */
export const BUSINESS_INFO = {
  legalEntity: "[Legal entity]",
  mailingAddress: "[Mailing address]",
} as const;

/**
 * Stops a production build that would ship placeholder business details (ban 27).
 *
 * Preconditions: none. Postconditions: returns only when the build is not a production build, or
 * when no value is a [bracketed] placeholder; otherwise throws naming each one left.
 */
export function assertBusinessInfoReady(
  info: Readonly<Record<string, string>>,
  isProductionBuild: boolean,
): void {
  if (!isProductionBuild) return;
  const placeholders = Object.entries(info)
    .filter(([, value]) => /^\[.*\]$/.test(value.trim()))
    .map(([key]) => key);
  if (placeholders.length > 0) {
    throw new Error(
      `BUSINESS_INFO in app/config/site.ts still has placeholders: ${placeholders.join(", ")}. ` +
        "Fill them in before a production build (ban 27), or run npm run build:preview.",
    );
  }
}

/**
 * Stops a production build that would ship the wrong canonical domain.
 *
 * Preconditions: none. Postconditions: returns only when the build is not a
 * production build, or when siteUrl is a real https origin with no trailing
 * slash; otherwise throws with the fix.
 */
export function assertSiteUrlReady(siteUrl: string, isProductionBuild: boolean): void {
  if (!isProductionBuild) return;
  if (siteUrl === PLACEHOLDER_SITE_URL) {
    throw new Error(
      `SITE_URL in app/config/site.ts is still the placeholder (${PLACEHOLDER_SITE_URL}). ` +
        "Set the real domain before a production build (W-0169), or run npm run build:preview.",
    );
  }
  if (!siteUrl.startsWith("https://") || siteUrl.endsWith("/")) {
    throw new Error(
      `SITE_URL must start with https:// and have no trailing slash; got ${siteUrl}.`,
    );
  }
}

/**
 * Which submit adapter the forms use (docs/forms.md section 2). Only the mock exists until the
 * host and its server functions are picked (forms.md step 5).
 */
export const FORMS_ADAPTER: "mock" | "http" = "mock";

/**
 * The form rate limits per source (docs/forms.md section 7): a starting point, changed here only,
 * with a W- entry. The source is a keyed hash of the IP address, never the raw address.
 */
export const RATE_LIMITS = {
  oneForm: { submits: 5, windowSeconds: 10 * 60 },
  allForms: { submits: 20, windowSeconds: 24 * 60 * 60 },
  /** Submits to one form from all sources together, per hour; over it, 429 (W-0260). */
  formTotal: { submits: 100, windowSeconds: 60 * 60 },
  /** Honeypot posts saved per form per hour; past it, not saved, normal answer (W-0264). */
  spamTotal: { submits: 100, windowSeconds: 60 * 60 },
  /** Submits naming one email address, across all forms; over it, saved as spam (W-0260). */
  perAddress: { submits: 5, windowSeconds: 24 * 60 * 60 },
  /** Confirmation emails per recipient address, across all forms (W-0256, assessment Finding 1). */
  confirmations: { sends: 1, windowSeconds: 24 * 60 * 60 },
} as const;

/**
 * The request header the host sets to the visitor's address, the only place it's read from
 * (W-0260, W-0300). CloudFront sets CloudFront-Viewer-Address itself, as "IP:port", from the
 * connection; the form behavior's origin request policy forwards it, and origin access control
 * means only CloudFront reaches the form functions, so nobody can send their own. Never
 * X-Forwarded-For, which CloudFront appends to whatever the client sent; CloudFront strips
 * X-Real-IP, the old Vercel header.
 */
export const CLIENT_IP_HEADER = "cloudfront-viewer-address";

/**
 * The Turnstile widget's site key (W-0266): public by design, so it lives here; the secret key
 * lives only in host settings. Empty until the Cloudflare account exists; while it's empty the
 * form pages load no Cloudflare script and every post arrives unverified (flagged, never lost).
 */
export const TURNSTILE_SITE_KEY = "" as string;

/** Cloudflare's widget script, loaded on the six form pages only, for explicit rendering. */
export const TURNSTILE_SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/**
 * Stops a production build whose live forms would have no bot check (W-0266).
 * Postcondition: returns outside a production build, with the mock adapter, or with a site key.
 */
export function assertBotCheckReady(
  siteKey: string,
  adapter: "mock" | "http",
  isProductionBuild: boolean,
): void {
  if (!isProductionBuild || adapter === "mock" || siteKey !== "") return;
  throw new Error(
    "TURNSTILE_SITE_KEY in app/config/site.ts is empty, so the live forms would have no bot " +
      "check. Add the site key from Cloudflare (docs/forms.md section 5), or run npm run build:preview.",
  );
}

/**
 * Which upload adapter the Starter Pack upload page uses (docs/forms.md section 9): the mock until
 * the upload functions and storage vendor exist. Separate from FORMS_ADAPTER, so switching the
 * forms to http can't ship a page that fakes uploads.
 */
export const UPLOAD_ADAPTER: "mock" | "http" = "mock";

/**
 * Stops a production build whose upload page would fake every upload (docs/forms.md section 9).
 * Postconditions: returns only outside a production build, or with the http adapter.
 */
export function assertUploadReady(adapter: "mock" | "http", isProductionBuild: boolean): void {
  if (!isProductionBuild || adapter === "http") return;
  throw new Error(
    "UPLOAD_ADAPTER in app/config/site.ts is still the mock, so no upload would be stored. Build " +
      "the upload functions first (docs/forms.md section 9), or run npm run build:preview.",
  );
}

/**
 * Stops a production build whose forms would send nowhere (docs/forms.md section 2).
 *
 * Preconditions: none. Postconditions: returns only when the build is not a production build, or
 * when the forms use the http adapter; otherwise throws with the fix.
 */
export function assertFormsReady(adapter: "mock" | "http", isProductionBuild: boolean): void {
  if (!isProductionBuild || adapter === "http") return;
  throw new Error(
    "FORMS_ADAPTER in app/config/site.ts is still the mock, so no form would send. Build the " +
      "server functions first (docs/forms.md step 5), or run npm run build:preview.",
  );
}

/**
 * The calendar booking page behind Book a Time on the demo and auditor call thank you pages: "#"
 * until the calendar tool is picked (docs/forms.md, legal call 10). A plain link, never an embed
 * (PRV-019).
 */
export const BOOKING_URL = "#";

/**
 * Stops a production build whose Book a Time button would go nowhere (ban 27, WCAG 2.4.4).
 *
 * Preconditions: none. Postconditions: returns only when the build is not a production build, or
 * when the booking link is an https page; otherwise throws with the fix.
 */
export function assertBookingReady(url: string, isProductionBuild: boolean): void {
  if (!isProductionBuild || url.startsWith("https://")) return;
  throw new Error(
    "BOOKING_URL in app/config/site.ts has no calendar page yet, so Book a Time would go nowhere. " +
      "Set it once the calendar tool is picked (docs/forms.md), or run npm run build:preview.",
  );
}
