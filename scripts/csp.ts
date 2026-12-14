/**
 * Each pre-rendered page's own Content-Security-Policy, written into the page as a meta tag at
 * build (site-stack 10, W-0300). A static page can't carry a fresh nonce, and every page's inline
 * hydration scripts differ, so the policy lists the SHA-256 hash of each inline script on that
 * page and never allows 'unsafe-inline'. The rules a meta tag can't set (frame-ancestors) come in
 * the header from scripts/security-headers.ts; browsers enforce both.
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Cloudflare Turnstile's documented allowance (W-0266), on every page: a meta policy is fixed when
 * the document loads, and in-site links move between pages without a reload, so a visitor who
 * reaches a form from another page keeps that page's policy. Allowing the one approved origin
 * everywhere loads nothing by itself (only a form page asks for the script); a form-pages-only
 * allowance would silently drop the bot check for those visitors (critic review, W-0300).
 */
const TURNSTILE_ORIGIN = "https://challenges.cloudflare.com";

const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g;
const CHARSET_META = '<meta charSet="utf-8"/>';
const CSP_META = '<meta http-equiv="Content-Security-Policy"';

/** The 'sha256-...' source for one inline script's exact text. */
export function scriptHash(text: string): string {
  return `'sha256-${createHash("sha256").update(text, "utf8").digest("base64")}'`;
}

/**
 * The policy for one page's HTML: every inline script's hash, plus Turnstile's origin.
 * Postcondition: no 'unsafe-inline' or 'unsafe-eval' anywhere.
 */
export function policyFor(html: string): string {
  const hashes = [...new Set([...html.matchAll(INLINE_SCRIPT)].map((m) => scriptHash(m[1] ?? "")))];
  return [
    "default-src 'self'",
    ["script-src 'self'", TURNSTILE_ORIGIN, ...hashes].join(" "),
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    `frame-src ${TURNSTILE_ORIGIN}`,
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}

/**
 * The page with its policy as the first tag after the charset, before any script runs.
 * Preconditions: the page has React Router's charset meta and no policy yet; throws otherwise, so
 * a page can't ship without one.
 */
export function withPolicy(html: string): string {
  if (html.includes(CSP_META))
    throw new Error("The page already has a Content-Security-Policy meta");
  if (!html.includes(CHARSET_META)) throw new Error("No charset meta to place the policy after");
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policyFor(html)}"/>`;
  return html.replace(CHARSET_META, () => CHARSET_META + meta);
}

/** Every .html file under a folder. */
function htmlFiles(folder: string): string[] {
  return readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith(".html") ? [path] : [];
  });
}

/**
 * Writes the policy into every .html file in a finished build's client folder (pages, 404.html,
 * the SPA fallback). Precondition: run once per build. Throws when there are no pages, so a
 * broken build can't ship without its policies unnoticed.
 */
export function applyPolicies(client: string): void {
  const files = htmlFiles(client);
  if (files.length === 0) throw new Error(`No .html files in ${client} to give a policy`);
  for (const file of files) writeFileSync(file, withPolicy(readFileSync(file, "utf8")));
}
