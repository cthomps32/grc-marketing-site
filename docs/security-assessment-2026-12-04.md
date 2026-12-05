# Security Assessment: Marketing Site (2026-12-04)

An unattended, read-only run of Connor's security assessment brief, measured against OWASP ASVS 5.0 Level 2 and the OWASP Top 10:2025. No code was changed. Nothing ran against a live URL (none exists yet). **No fixes are written until Connor gives the go-ahead** (section 5).

## 1. How It Was Run

1. Read CLAUDE.md, CODING_STANDARDS.md, PROJECT_LOG.md, design-resources.md, docs/forms.md, docs/site-stack.md sections 10 and 11, docs/form-data-retention.md, the confirmation email copy, and the privacy copy.
2. Confirmed the current Top 10 is **2025**: A01 Broken Access Control, A02 Security Misconfiguration, A03 Software Supply Chain Failures, A04 Cryptographic Failures, A05 Injection, A06 Insecure Design, A07 Authentication Failures, A08 Software or Data Integrity Failures, A09 Security Logging and Alerting Failures, A10 Mishandling of Exceptional Conditions. ASVS 5.0 IDs come from the OWASP ASVS repo text.
3. Lead capture: reviewed `app/forms/*`, and ran crafted inputs through the real `validate.ts` and `handleForm.server.ts` with stand-in store and mailer (nothing sent).
4. Secrets: searched file names, the working tree, and all 363 commits; checked the browser bundle and .gitignore.
5. Dependencies: `npm audit`, `npm outdated`, deprecation flags, publish dates, lockfile integrity and sources.
6. Build and hosting: preview build, inspected `build/`, served it on localhost and probed it with curl.
7. Third parties and privacy: outside requests, fonts, file metadata, consent design, retention against the privacy copy.

## 2. Questions for Connor (with the assumption used)

**Answered 2026-12-05 (W-0255):** Q1 A (Vercel), Q2 A (our own server functions), Q3 B (Cloudflare Turnstile), Q4 B (first name only), Q5 C (undecided), Q6 A (a path on our own domain). Turnstile adds work to fix step 4: a Subprocessors entry, a CSP allowance, its place in the consent design, and an approved domain in the no-tracking test for the form pages.

- **Q1. Which host will serve the site and run the form functions?** A) Vercel B) Cloudflare Pages and Workers C) Netlify D) Something else. *Assumed A ("likely Vercel" in the log); fixes are host-neutral.*
- **Q2. How will form submissions be handled?** A) Our own server functions, as in docs/forms.md B) A hosted form service C) CRM forms. *Assumed A.*
- **Q3. A human check on the forms beyond the honeypot?** A) No outside service: an Origin check plus per-address and per-form caps only B) Cloudflare Turnstile (an outside script, with consent and privacy impact) C) A self-hosted proof-of-work widget such as ALTCHA (a new dependency). *Assumed A first.*
- **Q4. What should the visitor confirmation emails say?** A) Fixed text only, no visitor-typed text B) First name only, letters, spaces, hyphens, and apostrophes C) Keep the copy as written. *Assumed A or B; Finding 1 explains why C is risky.*
- **Q5. Which email provider?** A) Resend B) Postmark C) Other or undecided. *Assumed C; every visitor value treated as unsafe for email headers.*
- **Q6. Where will Umami run?** A) A path on our own domain B) A subdomain such as analytics.<domain> C) Umami Cloud. *Assumed A, which keeps the CSP simple and needs no SRI.*
- **Q7. Does a live URL or domain exist?** No, so DNS, SPF, DKIM, and DMARC are a launch to-do (Finding 11).

## 3. Findings, Most Severe First

### 1. Confirmation emails can be abused to send spam or phishing from our real domain
- **Severity:** High at launch (not built yet).
- **Maps to:** ASVS 5.0 2.4.1 (anti-automation, L2), 1.3.11 (sanitize before mail systems, L2). Top 10:2025 A06 Insecure Design.
- **Where:** `docs/messaging/confirmation-emails.md` line 8 (first name echoed) and lines 34 to 41 (the visitor's own system text, up to 200 characters); `app/forms/handleForm.server.ts` lines 292 to 297 (the confirmation goes to whatever address was typed, with the typed values).
- **How:** an attacker fills in Request a System with a victim's address and puts "Your account is locked, verify at https://evil.example" in the system field. Our domain sends the victim a genuine email that passes SPF, DKIM, and DMARC, carrying the attacker's link (mail programs make bare URLs clickable, so HTML escaping doesn't help). Confirmed: this text passes the server checks and reaches the mailer unchanged. At scale (Findings 2 and 3) it phishes auditors under our brand and can get the domain blocklisted, breaking sales email too.
- **Fix:** no visitor-typed free text in confirmation emails (use the Ready system name from `systems.ts`, or none; a first name only if letters only). Cap confirmations per recipient address (for example one per address per 24 hours) and per form per hour globally. Alert when a cap trips.

### 2. Bot protection is a honeypot plus per-IP limits only
- **Severity:** Medium.
- **Maps to:** ASVS 2.4.1 (L2), 2.1.3 (limits per user and globally, L2). Top 10 A06.
- **Where:** `app/forms/rateLimit.server.ts` lines 22 to 48 and 55 to 66; `app/forms/handleForm.server.ts` line 241; `docs/forms.md` section 7; `app/config/site.ts` lines 105 to 108.
- **How:** a bot posting straight to the API leaves the honeypot empty. Limits count per IP, and rotating proxies or borrowed browsers (Finding 3) give unlimited IPs, so sales@ can be flooded and Finding 1 powered. **Needs confirmation:** how the host gives us the visitor's IP; reading the first `X-Forwarded-For` value would let anyone fake it. The reverse risk: a large audit firm behind one office IP could hit the 20 a day cap.
- **Fix:** take the IP only from the host's trusted client IP field; add a global per-form cap and a per-recipient cap; log and alert on cap hits; decide Q3.

### 3. The form endpoint accepts posts from any other website (no CSRF or Origin check)
- **Severity:** Medium.
- **Maps to:** ASVS 3.5.1, 3.5.2 (L1). Top 10:2025 A01.
- **Where:** `app/forms/handleForm.server.ts` lines 190 to 237 (method, type, and size checked; not Origin or Sec-Fetch-Site).
- **How:** urlencoded posts are "simple" requests, so a hidden form on any site can make each visitor's browser post to our API with no preflight. Tested: `Origin: https://evil.example` got a 303 and a queued confirmation. No login session, so no account takeover, but it borrows thousands of visitors' IPs, defeating the per-IP limits.
- **Fix:** refuse a POST whose `Origin` is present and not our site, or whose `Sec-Fetch-Site` isn't `same-origin`. Our own no-script posts keep working. Tests for allowed, foreign, and missing headers.

### 4. Free-text fields accept line breaks and control characters
- **Severity:** Medium.
- **Maps to:** ASVS 2.2.1 (L1), 1.3.11 (L2). Top 10 A05 Injection.
- **Where:** `app/forms/validate.ts` lines 21 to 29 (hidden characters: zero-width and bidirectional only) and 50 to 55 (`plainText`).
- **How:** name, company, system, systems, firm, and documents accept CR and LF (`Bob\r\nBcc: victim@example.com`), NUL, ESC, and the Unicode line separator; trimming only removes them at the ends. A future mailer putting name or company in a header could be made to add headers or recipients; the same text can forge CRM note lines or break exports. The email field is safe (anchored pattern).
- **Fix:** in `plainText`, reject U+0000 to U+001F, U+007F to U+009F, U+2028, and U+2029, with Vitest cases. Mailer rule: no visitor text in any header except the validated address in Reply-To.

### 5. Browser security headers are not set yet (blocked on hosting decision)
- **Severity:** Medium for launch.
- **Maps to:** ASVS 3.4.1 HSTS (L1), 3.4.3 CSP (L2), 3.4.4 nosniff (L2), 3.4.5 Referrer-Policy (L2), 3.4.6 frame-ancestors (L2), 3.4.8 COOP (L3). Top 10 A02.
- **Where:** no host config exists; `scripts/security-headers.ts` (site-stack section 10) isn't written; `scripts/serve-static.ts` sends Content-Type only.
- **How:** without HSTS, hostile Wi-Fi can downgrade to http and read or change form entries; without a CSP, any future injection runs script on form pages; without frame-ancestors, forms can be framed for clickjacking.
- **The plan in site-stack section 10 is sound and meets L2.** `base-uri 'none'` is the stricter choice for ASVS wording. Each page has 4 inline scripts to hash and no inline `style=` attributes, so `style-src 'self'` works today.
- **Fix:** build the header list and hash step when the host is picked; Report-Only first, then enforce; `Cache-Control: no-store` on every `/api/` answer; keep the planned header test.

### 6. No secret scanning, dependency monitoring, or CI yet
- **Severity:** Low.
- **Maps to:** ASVS 13.3.1 (L2). Top 10:2025 A03. Standards 5.3 and section 12.
- **Where:** `.husky/pre-commit` and `lint-staged.config.js` run lint, format, tests, and types only; no `.github/`, no Dependabot or Renovate.
- **How:** a pasted key wouldn't be caught before a push; a new CVE would go unnoticed until a manual audit. Today's scan is clean.
- **Fix:** a secret scanner in pre-commit (new dependency, needs Connor's approval); with CI (Daniel): `npm audit --audit-level=moderate`, secret and license scanning, Dependabot. Optional: `ignore-scripts=true` in `.npmrc` with an exception for sharp.

### 7. eslint 9 is out of support
- **Severity:** Low (dev only).
- **Maps to:** Top 10 A03.
- **Where:** `package.json`: eslint 9.39.5 and @eslint/js 9.39.5 (npm marks this eslint "no longer supported").
- **Fix:** upgrade to eslint 10.16.0 and @eslint/js 10.0.1 once eslint-plugin-react and jsx-a11y support 10 (matches the W-0177 watch item). Other outdated, no CVEs: lucide-react 1.86.0 to 1.87.0, prettier 3.10.1 to 3.10.2, typescript 6.0.3 to 7.0.2 (major). No abandoned packages (unified and remark-parse publish rarely but are maintained, build time only).

### 8. The upload link token stays in the address bar and browser history
- **Severity:** Low.
- **Maps to:** ASVS 14.2.1 (L1, in spirit), 14.3.2 (L2). Top 10 A07.
- **Where:** `app/routes/starter-pack-upload.tsx` line 74 reads `#t=` and never clears it.
- **How:** the `#` keeps it out of server logs and Referer (good), but it stays on screen, in history, and in synced profiles; someone who sees it on a screen share could open the link within 7 days, see the company name, and upload.
- **Fix:** after reading, clear it with `history.replaceState` and keep it in memory; `Cache-Control: no-store` on `/api/upload/status`.

### 9. Lead text can carry spreadsheet formulas
- **Severity:** Low (ASVS 1.2.10 is Level 3, above our target).
- **Where:** `app/forms/validate.ts` (`plainText`); `=HYPERLINK("http://evil.example","x")` passes.
- **Fix:** on export and CRM sync, prefix a single quote to any cell starting `=`, `+`, `-`, or `@` (forms.md already plans this for uploaded CSVs).

### 10. Privacy gaps for lead data (gaps only, not legal advice)
- **Severity:** Low (needs confirmation as vendors are picked).
- **Maps to:** ASVS 14.1.1 (L2), 14.2.3 (L2), 14.2.7 (L3). Standards 5.13 and 6.6.
- **Gaps:** the consent tool, footer consent link, and Global Privacy Control handling aren't built; Umami waits on them. The app stores only a keyed IP hash, but host and email provider logs will hold raw IPs and lead details under their own retention, so the 30-day rule holds only if those are configured. CRM not chosen; terms acceptance retention with counsel; the EU and UK upload limit is TBD; privacy.md has [TBD] values (the production build blocks them). Fine: opt-in unticked by default, no outside requests or cookies before consent.
- **Fix:** record host and email log retention once vendors are picked; build consent with GPC before Umami; add the CRM to the quarterly purge check.

### 11. Host config items to get right at launch (blocked on hosting decision)
- **Severity:** Low.
- **Maps to:** ASVS 13.4.1, 13.4.3, 13.4.5. Top 10 A02.
- **Items:** deploy only `build/client` (`build/server/index.js` holds about 100 internal decision references and copy notes); check the host's trailing-slash rule can't become an open redirect (the local server is safe); on the real host confirm no directory listing, `404.html` with a 404 status, TRACE refused; set SPF, DKIM, and DMARC (move to `p=quarantine` or `p=reject` after monitoring), which also limits Finding 1.
- **Verified OK locally:** no source maps, path traversal blocked, no listing under `/assets/`, TRACE and POST get 405.

## 4. Checked and Sound

- **Secrets:** none in the working tree or any of 363 commits; no `.env` on disk; .gitignore covers `.env`, `.env.*`, and `settings.local.json`.
- **Browser bundle:** only `VITE_FORMS_MOCK`, not a secret.
- **npm audit:** 0 vulnerabilities across 612 packages (14 production); every lockfile entry from registry.npmjs.org with an integrity hash.
- **No third-party scripts, fonts, or embeds;** fonts self-hosted; LinkedIn and KPMG are plain links.
- **Output encoding:** no `dangerouslySetInnerHTML`, `innerHTML`, or `eval`; the no-script error page escapes its text and never echoes input; the 404 never echoes the path.
- **Form server function:** 8 KB cap while streaming; strict UTF-8; unknown fields rejected (`__proto__x` tested); only the six form IDs (`constructor` got 404); 415 for other types; fails closed; logs hold no lead data; save before send.
- **No open redirect in the browser:** `postForm.ts` follows only thank-you paths on our allowlist.
- **Production build guards:** refuse mock adapters, placeholder SITE_URL and business details, the `#` booking link, and open markers.
- **Published files:** no personal metadata in team photos or the 8 PDFs.

## 5. Fix Plan (waiting for Connor's go-ahead)

Each step: tests first, a small commit, lint and tests, then an isolated review of the bare diff.

1. **Stop echoing visitor text in confirmation emails,** plus a per-address cap. Protects: strangers can't use our domain to phish anyone. Needs Q4.
2. **Reject control characters and line breaks in text fields.** Protects: email header tricks and junk in the CRM or exports.
3. **Refuse form posts from other websites** (Origin and Sec-Fetch-Site check). Protects: other sites can't borrow visitors' browsers to flood our forms.
4. **Global and per-address caps, alerts, and a trusted-IP rule.** Protects: fake-lead floods and email bombing, without blocking a whole audit firm. A human check waits on Q3.
5. **Clear the upload token from the address bar; no-store on upload answers.** Protects: a link seen on a shared screen can't be reused.
6. **Upgrade eslint to 10** (dev only). Protects: tooling stays on patched versions.
7. **Secret scanning in pre-commit** (needs Connor's OK on the tool); later CI with npm audit and Dependabot (with Daniel). Protects: a leaked key or vulnerable package is caught before it ships.
8. **With Daniel, once the host is picked:** headers and CSP (Report-Only first), deploy `build/client` only, verify redirects, 404, and listing on the host, then SPF, DKIM, and DMARC. Protects: downgrade, injected scripts, clickjacking, file exposure, spoofed email.
9. **Privacy follow-ups as vendors are chosen:** consent with GPC before Umami, log retention in the retention doc, CRM purge checks, formula escaping at export. Protects: lead data kept only as long as promised and away from trackers.

Sources: [OWASP Top 10:2025](https://top10.owasp.org/2025/0x00_2025-Introduction); ASVS 5.0 chapters V1, V2, V3, V5, V13, V14, V16 in the [OWASP ASVS repo](https://github.com/OWASP/ASVS/tree/master/5.0/en).
