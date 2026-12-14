# Forms and Upload Design: Marketing Website

**Purpose:** how the six site forms and the starter pack upload page work once a small server sits behind the pre-rendered pages. Written before code so the Phase 4 forms step has one spec to build against. Gap review item 3 (`docs/pre-build-gap-review.md`).

**Status:** draft, 2026-12-01 (W-0161 to W-0164). Decided by Connor: the upload page lives on the site, the starter pack thank you page gets the system from a code in its URL, the five other forms send a short confirmation email, and the upload page takes CSV only. **Slots** marked `[HOST]` wait on Daniel, with Connor's help (W-0153); slots marked `[VENDOR]` wait on legal call 10 (`docs/legal-review.md` section 1a). Nothing here needs either to start building: Phase 4 builds against the local mock (section 2).

**Read with:** `docs/site-stack.md` (sections 3, 10, and 11.4), `docs/form-data-retention.md`, `docs/messaging/lead-magnet.md`, `docs/messaging/pages/starter-pack-upload.md`, and the form copy files.

---

## 1. The Six Forms

| Form | Page | Fields (all required unless noted) | Thank you page | Goes to |
|---|---|---|---|---|
| Demo | `/demo` | name, work email, company, system (Ready list) | `/thank-you/demo` | sales@ |
| Starter Pack | `/starter-pack` | name, work email, company, system (Ready list); optional: marketing opt-in, three extras | `/thank-you/starter-pack/<system>` | sales@ |
| Request a System | `/erp-systems/request` | name, work email, company, system (typed) | `/thank-you/system-request` | sales@ |
| Partners | `/who-we-are/partners` | name, work email, firm, systems (typed) | `/thank-you/partner` | sales@ |
| Talk to an Auditor | `/talk-to-an-auditor` | name, work email, company, system (typed) | `/thank-you/auditor-call` | sales@, copied to Connor |
| Security Documents | `/trust#request` | name, work email, company, documents (typed) | `/thank-you/security-documents` | security@ |

The "Goes to" column is a proposal: `[CONFIRM Connor, routing per form]`. Mailbox names wait on the domain (legal call 2).

Every form stays within ban 12 (four fields), keeps labels visible, and carries the honeypot, the privacy line, and `autocomplete` on name, email, and company (`docs/site-stack.md` section 8).

## 2. One Adapter, One Server Function per Form

- **Pages talk only to the adapter.** Every form component calls `submitForm(formId, values)` in `app/forms/submit.ts`. No page knows where the data goes (standards 1.3).
- **The adapter returns one result shape:**

  ```ts
  type SubmitResult =
    | { kind: "ok"; redirectTo: string }
    | { kind: "invalid"; fieldErrors: Record<string, string> }
    | { kind: "rateLimited"; retryAfterSeconds: number }
    | { kind: "serverError" };
  ```

- **Two implementations behind it:**
  - `mock`: runs in the browser, no network. A dev setting (`FORMS_MOCK=ok|invalid|rate|error|slow`) picks the result, so every state on every form can be built and tested before any back end exists. A production build fails if the mock is selected.
  - `http`: posts to the form's server function and maps the response to `SubmitResult`.
- **One server function per form,** at `/api/forms/<formId>` (`demo`, `starter-pack`, `system-request`, `partner`, `auditor-call`, `security-documents`), plus the upload functions in section 9. Each is small and does the same steps in the same order (section 5). Pages stay pre-rendered; only these functions need a runtime `[HOST: runtime and React Router adapter, site-stack 11.4]`.
- **Works without JavaScript.** Each `<form>` has `method="post"` and `action="/api/forms/<formId>"`. With JavaScript, the component intercepts submit and uses the adapter. Without it, the browser posts the form, and the function answers with a `303` redirect to the thank you page on success, or a small server-made error page (the same error copy, plus a Go Back link) on failure.

## 3. Submit Contract

**Request:** `POST`, `Content-Type: application/json` (from the adapter) or `application/x-www-form-urlencoded` (no-JavaScript post). Anything else gets `415`. Body cap 8 KB (`413` above it). Other methods get `405` (standards 4.2).

**Fields:** as in section 1, plus `website` (the honeypot, must be empty). The starter pack adds `optIn`, `extraUarChecklist`, `extraSampleReview`, and `extraSampleRiskReport` (booleans, unticked by default).

**Responses (JSON path):**

| Status | Body | Adapter result | What the visitor sees |
|---|---|---|---|
| `200` | `{ "redirectTo": "/thank-you/..." }` | `ok` | The thank you page |
| `422` | `{ "fieldErrors": { "email": "..." } }` | `invalid` | Field errors and the error summary (standards 3.17) |
| `429` | `{}` plus a `Retry-After` header | `rateLimited` | "That's a lot of requests from one place..." |
| `5xx`, timeout after 10 seconds, or no network | any | `serverError` | "The request didn't go through on our side..." |

- Error wording comes from each form's copy file (for example `pages/demo.md` Form Messages). The server sends field keys and the copy's own messages; it never echoes visitor text back (standards 4.7).
- The submit button is disabled while sending and shows the copy's sending label (standards 3.7). A second click doesn't send twice.
- `redirectTo` is always a path from our own route list, never built from visitor text, and never carries lead data (WEB-011).

## 4. One Validation Schema, Shared

- `app/forms/validate.ts` holds one schema per form, using **zod** (site-stack 11.4; installed, W-0215). The Unicode rules and the email pattern are written there as refinements, since zod's own lengths count UTF-16 units. The form imports it for instant checks; the server function imports the same file and checks again. The server's answer is the one that counts.
- **Rules every form shares:**

  | Field | Rule |
  |---|---|
  | name | trimmed, 1 to 100 characters |
  | work email | trimmed, lowercased domain, valid email shape, at most 254 characters; any domain accepted (Q-15 A) |
  | company or firm | trimmed, 1 to 120 characters |
  | system (Ready list) | must be a code in `app/content/systems.ts` (W-0159) |
  | system, systems, or documents (typed) | trimmed, 1 to 200 characters |
  | honeypot `website` | must be empty |
  | booleans | `true` or absent |

- Every typed text field (name, company, firm, system, systems, documents) also rejects hidden and direction-changing characters (standards 5.12) and line breaks and control characters: U+0000 to U+001F, U+007F to U+009F, U+2028, and U+2029, so visitor text can't add an email header or forge a CRM or export line (security assessment Finding 4, W-0257).
- Unknown fields are rejected (`422`), so a crafted post can't add data we never asked for.
- Visitor text is stored as plain text and escaped wherever it's shown, in email or anywhere else (W-0007, standards 5.8).
- Vitest covers each schema with good, bad, and edge cases (site-stack section 9).

## 5. What Each Server Function Does, in Order

1. **Check the method, origin, content type, and size** (`405`, `403`, `415`, `413`).
   **The origin**, right after the method (security assessment Finding 3, W-0258): a post whose `Sec-Fetch-Site` is sent and isn't `same-origin`, or, with no `Sec-Fetch-Site`, whose `Origin` is sent and isn't one of ours (the live domain and preview URLs, from the host's settings), gets `403` before its type or size is checked, and before it's read or counted. `Sec-Fetch-Site` wins when sent, since a strict referrer policy can make a browser send `Origin: null` on its own post. A post with neither header isn't from a browser, so it's allowed; the limits still apply (W-0256). Our own no-script posts send `same-origin` and keep working.
2. **Rate limit** (section 7). Over the limit: `429`, nothing saved.
3. **Validate** with the shared schema. Fails: `422`, nothing saved.
4. **Honeypot.** If `website` has anything in it, save the record marked `spam` (kept 30 days, retention doc), send nothing, and answer `200` with the normal `redirectTo`, so a bot learns nothing.
5. **Bot check** (Cloudflare Turnstile, W-0266), after the rules so a typo doesn't spend the one-use token. The widget adds `cf-turnstile-response` to the post; the server asks Cloudflare through the `botCheck` port (`app/forms/botCheck.server.ts`), with the secret key from host settings, never code.
   - **Passes:** go on as usual.
   - **Fails** (Cloudflare refuses the token, or it's over 2048 characters): `403` with `{ "botCheck": "failed" }`, nothing saved or counted; the page resets the widget and asks the visitor to do the check again. A no-script post gets the error page with the same words.
   - **No token** (a no-script post, or the widget never loaded): saved as a lead flagged `unverified`, sent to the team, no confirmation (record marked `confirm_skipped`).
   - **No answer** (timeout, outage, our own setup error): the same, flagged `bot_check_error`, so a Cloudflare outage never loses a lead.
   - **The widget** (`app/hooks/useTurnstile.ts`) loads Cloudflare's script with the six form pages only and renders into a box above the button; any failed send resets it for a fresh token. With no site key it loads nothing. The page shows the copy's Bot check failed line on a `403` bot check answer. A send held while the check is still running shows the Bot check running line instead, announced again on each held click; after 2 seconds a re-send goes without the token (W-0268, W-0276). CSP: site-stack section 10. The no-tracking test approves `challenges.cloudflare.com` on these six pages only.
6. **Save before send.** Write the record with status `received`. If the save fails, answer `5xx` (the visitor sees the server error and can try again, or email sales@). A lead is never emailed without first being saved.
7. **Send the emails** (section 6). Each success updates the record (`notified`, `confirmed`). A failure marks it `notify_failed` and does not change the answer to the visitor: the request is saved, so it isn't lost.
8. **Answer `200`** with `redirectTo`.

**Retry and alert:** a job every 15 minutes resends any `notify_failed` record (up to 5 tries, passing its stored review flags to `notify`, W-0262), then alerts Connor and Daniel by email `[HOST: scheduler]`. Logs record the form, the status, and a request ID, never the visitor's name, email, or company (standards 7.3).

**Fail secure:** if the rate limit store or the database errors, the function answers `5xx` and saves nothing it can't check (standards 1.4). The alert in section 11 makes sure someone hears about it.

## 6. Emails After a Submit

| Form | To the team (notification) | To the visitor (confirmation) |
|---|---|---|
| Starter Pack | The request, to sales@ | None at submit; a person sends the upload link email within one business day (`lead-magnet.md` section 4) |
| The other five | The request, to the mailbox in section 1 | Yes, short and plain (W-0163): copy in `docs/messaging/confirmation-emails.md` |

- Sent through the email provider behind an adapter (`app/forms/email.ts`), with a mock that writes emails to a local folder in dev `[VENDOR: email provider, legal call 10]`.
- Confirmations are transactional: strictly about the request, no pitch, legal name and postal address in the footer, no tracking pixels (L-016, WEB-014 lean). They come from the routed role mailbox, so a reply reaches a person.
- Notification emails carry the visitor's text escaped, with a link to nothing outside our systems.
- **Confirmations carry no typed text** (security assessment Finding 1, W-0255, W-0256): anyone can type anyone's address, so a confirmation reaches that person from our real domain. The mailer's `confirm` gets only `ConfirmationDetails` (`app/forms/confirmation.ts`): the checked address, a first name that is plainly a name (letters, hyphens, apostrophes; otherwise "Hi there,"), and on Demo the Ready system's name from `systems.ts`. Never the company, a typed system, or any other field. Visitor text never goes in a header but the checked address in To.
- **Confirmation cap:** one per recipient address per 24 hours across all five forms (`RATE_LIMITS.confirmations`), counted on a keyed hash of the lowercased address. Over the cap, or if the cap can't be checked, the lead is still saved and the team notified, no confirmation goes out, the record is marked `confirm_capped` (not retried), and the log outcome is `confirm_capped` or `confirm_cap_error`. The visitor sees the normal thank you page (W-0256).
- **No confirmation without a passed bot check:** a lead flagged `unverified` or `bot_check_error` gets no confirmation, since a bot could have typed anyone's address; the record is marked `confirm_skipped`, not retried (W-0266).
- **Book a Time:** the two links on `/thank-you/demo` and `/thank-you/auditor-call` stay `#` until the calendar tool is picked `[VENDOR: calendar, legal call 10]`. If launch comes first, Jorgen writes the fallback line (for example, a reply-with-times line) `[TBD Jorgen, Book a Time fallback]`.

## 7. Honeypot and Rate Limits

- **Honeypot:** one text input named `website`, labeled "Leave this empty", inside a wrapper that's off screen and has `aria-hidden="true"`, with `tabindex="-1"` and `autocomplete="off"`, so people and screen readers never meet it (`pages/demo.md`).
- **Limits** (per source, counted in a key-value store with expiry `[HOST: rate limit store, site-stack 11.4]`):

  | Scope | Limit |
  |---|---|
  | One form, one source | 5 submits in 10 minutes |
  | All forms, one source | 20 submits in 24 hours |
  | Upload page, one link | 10 upload starts in 1 hour (section 9) |
  | One form, all sources together | 100 valid submits in 1 hour (honeypot and invalid posts don't count); over it, `429` for everyone until the hour resets (W-0260, W-0262) |
  | Honeypot saves, one form, all sources | 100 in 1 hour; past it, not saved, same normal answer, log outcome `spam_dropped` (W-0264) |
  | One typed email address, all forms | 5 submits in 24 hours; over it, still saved and sent to the team, flagged `address_capped` for review, normal answer, so nobody can hide a real buyer's lead by filling their count (W-0262) |
  | Confirmation emails, one recipient address | 1 in 24 hours (section 6) |

- The global total counts only posts that passed the per-source limit, the rules, and the honeypot, so one source or junk posts can't use it up for everyone. A flood of well-formed fake leads from many IPs can still close a form for up to an hour; that trade-off is accepted (W-0260, W-0262), and the alert in section 11 tells us.
- If the address cap can't be checked (limiter store down), the lead is still saved and sent, flagged `address_cap_error`, rather than lost.
- **The visitor's IP** comes only from the host's own header, `CLIENT_IP_HEADER` in `app/config/site.ts` (`trustedRateSource`). On AWS that's `CloudFront-Viewer-Address` (W-0300): CloudFront sets it from the connection as `IP:port` (IPv6 bracketed or not), the form behavior's origin request policy forwards it, and origin access control means only CloudFront reaches the form functions, so nobody can send their own. The port is stripped. An IPv4 or bracketed IPv6 value with no port, or a port past 65535, is refused; an unbracketed IPv6 value can't be told apart from one with a port, which is safe because IPv6 counts by its /64. Never read `X-Forwarded-For` (CloudFront appends to whatever the client sent), and CloudFront strips `X-Real-IP`, the old Vercel header (W-0260). The address is parsed, not pattern-matched: IPv4 counts as itself, IPv4 written as IPv6 (`::ffff:a.b.c.d`) as that IPv4 address, and other IPv6 by its /64, since one visitor usually holds a whole /64 and could switch addresses inside it (W-0263). No IP (or anything but one valid address): `500`, log outcome `no_client_ip` (fail secure, W-0260).
- **Log outcomes for caps:** `rate` (per source), `rate_form` (global), `spam_dropped`, `spam_cap_error`, `address_capped`, `address_cap_error`, `confirm_capped`, `confirm_cap_error`, `no_client_ip`; for the bot check (section 5 step 5), `bot_check`, `unverified`, `bot_check_error`. A lead with more than one review flag logs them joined with `+`, so alerts match on each flag's name, not the whole outcome. Never the address, IP, or hash.
- **The source key** is the IP address run through a keyed hash (HMAC with a secret from the host's settings), so the store never holds a raw IP. Keys expire with their window; nothing about IPs lives past 30 days (retention doc).
- `429` carries `Retry-After` in seconds. The numbers are a starting point; change them in `app/config/site.ts` only, with a W- entry.

## 8. Thank You Page: The System Name Without a Session (W-0162)

- The starter pack function redirects to **`/thank-you/starter-pack/<system>`**, where `<system>` is a code from the Ready list in `app/content/systems.ts` (all nine since W-0240; the paths are `THANK_YOU_STARTER_PACK_PATHS` in `app/forms/submit.ts`, W-0244).
- The build pre-renders one page per Ready system from `app/content/systems.ts`, so the heading ("Your NetSuite Check Is Next", as on the canvas) is real HTML. It needs no JavaScript, no storage, and no server session.
- The code is our own label, not lead data, so WEB-011 holds. Visitor text never goes in the URL.
- A missing or unknown code gets the site's 404. The two other versions in `pages/thank-you-starter-pack.md` (not ready yet, Other) stay unused while the form lists Ready systems only (W-0100); if they ever return, they become their own pre-rendered pages the same way (`/thank-you/starter-pack/<system>/waiting`), with the name still from our list. The copy file's "read from the server session" note changes to match.
- All six thank you pages stay `noindex` and out of `sitemap.xml`.

## 9. Starter Pack Upload Page (W-0161)

**Where:** on the site, at `/starter-pack/upload`, pre-rendered once, `noindex`, out of `sitemap.xml`. Copy and states: `docs/messaging/pages/starter-pack-upload.md`. Artboards: Starter Pack Upload (the page) and Starter Pack Upload: States (form errors, file problems, uploading, success, and one link state), W-0285; the canvas wins (W-0157).

**The link:** the upload link email carries `https://<domain>/starter-pack/upload#t=<token>`. The token sits after `#`, so browsers never send it to the server in the page request, in logs, or in the Referer header.

Once the page reads the token, it replaces the address with the same path and query and no `#t=` (`history.replaceState`), so the token leaves the address bar, history, and synced profiles, and Back never returns to it. The token is kept in memory only, never in local or session storage or a cookie. A reload then shows Link Not Recognized, whose copy says to reopen the email link (security assessment Finding 8, W-0269).

**No caching:** every `/api/upload/status`, `start`, and `complete` answer sends `Cache-Control: no-store`, since the status answer names the company and the start answer holds upload URLs. The form answers already do (`answerHeaders` in `handleForm.server.ts`, W-0270).

**Tokens:**

- 32 random bytes, stored only as a hash, tied to one starter pack request.
- Works for 7 days from issue (retention doc), then shows the link expired state.
- Single use: once an upload completes, the token is spent and shows the already used state. A spent or expired link is replaced by a new one from the team on reply.
- Issued by a team member when they send the upload link email, through a small internal step `[HOST: where the team issues links; not a public page]`.

**Flow:**

1. The page reads the token from `#t=` and calls `POST /api/upload/status`. The answer is one of `valid` (with the system name and company, both from our records), `expired`, `used`, or `invalid`. The page shows the matching state.
2. The visitor ticks "I agree to the Free Access Risk Check Terms on behalf of my company" (unticked by default, L-007), types their name, and picks the CSV files (up to 5, for example users, roles, and role entitlements).
3. `POST /api/upload/start` records the **terms acceptance** (time in UTC, typed name, company, terms version, token ID) and returns a short-lived, single-use upload URL per file `[VENDOR: upload storage, legal calls 10 and 11]`.
4. The browser uploads each file straight to private storage, with a progress bar per file.
5. `POST /api/upload/complete` runs the checks below, then marks the token spent and shows success.

**File checks (server side, the page repeats the cheap ones for quick help):**

| Check | Rule | State shown when it fails |
|---|---|---|
| Type | `.csv` name, text content (no binary bytes), UTF-8 with or without BOM | Wrong file type |
| Size | at most 20 MB per file, 5 files per upload | Too large |
| Columns | the header row has the columns that system's export guide lists `[TBD per system, with the export guides]`; minimum: user ID, user status, role, and entitlement in some file | Missing columns (names which ones) |
| Rows | at most 250,000 rows per file | Too large |
| Malware | scanned before anyone can open it; the file stays in quarantine until clean `[VENDOR: scan service]` | Malware found (the file is deleted, and the team is alerted) |

- Cells are never run as formulas: anything starting with `=`, `+`, `-`, `@`, a tab, or a carriage return is kept as text, so a file opened later in Excel can't run code (CSV injection; the same character list as exports, section 10).
- Storage is private and encrypted, one folder per upload, no public URLs, opened only by the people running the check (`pages/starter-pack-terms.md`). A storage lifecycle rule deletes anything over 60 days old as a backstop to the purge job.
- The page needs JavaScript to upload (it streams files to storage). Without it, the page says so and offers sales@ (see the copy file).
- CSP: the storage domain is added to `connect-src` only once the vendor is approved (site-stack section 10).

**The terms acceptance record** is kept as proof of what was agreed. Proposed: kept 12 months after its upload is deleted, holding no data from the upload itself `[CONFIRM counsel; row in docs/form-data-retention.md, legal review question 14]`.

## 10. Where the Data Lives and the Purge Job

**Store** `[HOST: database]`: proposed, a small managed Postgres, since the purge works by dates and standards section 6 applies to it. Tables:

| Table | Holds |
|---|---|
| `submissions` | every form request: form, fields, status, flags (`spam`, `test`), review flags (none, or any of `address_capped`, `address_cap_error`, `unverified`, and `bot_check_error`, each shown in the team email, W-0262, W-0266), timestamps |
| `upload_links` | token hash, request ID, issued, expires, spent |
| `uploads` | files, scan result, check result, deletion date |
| `terms_acceptances` | the L-007 record (section 9) |
| `suppression_list` | email addresses that unsubscribed, alone (retention doc) |
| `purge_log` | per run: date and how many records were deleted per type, never who |

Rate limit counters live in the key-value store, not here (section 7).

**Exports and CRM sync (security assessment Finding 9, W-0271):** the form rules let a lead type text such as `=HYPERLINK("http://evil.example","x")` into a name or company, since it's plain text to us. Any CSV or spreadsheet file of lead text, by hand or by a job, including a CSV handed to a CRM's importer, escapes it at export: a cell whose first character is `=`, `+`, `-`, `@`, a tab, or a carriage return gets a single quote (`'`) put in front, so Excel or Google Sheets shows it as text and never runs it. The helper also wraps every cell in double quotes and doubles any double quote inside, so a value can't split into a new cell. A CRM sync through the CRM's API sends the raw value (a quote there would be stored as part of the name); the CRM's own exports must escape it, a check for when the CRM is picked. The stored record keeps exactly what was typed; only the exported copy changes. One shared export helper does this, with unit tests per character, once the first export or the CRM sync is built `[VENDOR: CRM]`. A cell that legitimately starts with one of these shows the quote in the export, an accepted cost. ASVS 1.2.10 is Level 3, above our target, so this is extra care, not a gap.

**Purge job** `[HOST: scheduler]`: runs on the first business day of each month, as `docs/form-data-retention.md` says, and deletes every record and file past its window in that doc's table. It writes a `purge_log` row and emails Connor and Daniel the counts. If it fails or doesn't run, the same alert as section 11 fires. Each upload's `deletion date` (used in the results email) is computed from these windows, never typed by hand. A daily run would delete closer to each window, if Daniel prefers; it would need the retention doc changed first.

The quarterly and yearly checks in the retention doc stay as they are.

## 11. Form Health Check

Proposed as a headless job (DEV-017):

- **Trigger and schedule:** once a day at 07:13 Mountain, from the host's scheduler `[HOST: scheduler]`.
- **What it does:** for each of the six forms, posts a real submission marked `test` (email `healthcheck+<form>@<domain>`) to the live function, then checks that the record was saved and that the notification reached a test inbox (via the email provider's delivery events `[VENDOR]`). Test records skip the real mailboxes and are deleted after 24 hours.
- **Alerts:** any failed step, any `notify_failed` past its retries, a missed purge, the rate limit store or database erroring (log outcomes `confirm_cap_error`, `address_cap_error`, and `spam_cap_error` included), any `bot_check_error` (Cloudflare down, or our secret key wrong), `no_client_ip` at all, any `rate_form` or `spam_dropped` (a many-IP bot flood), or other caps tripping more than a few times an hour (`rate`, `address_capped`, `confirm_capped`) emails Connor and Daniel `[HOST: monitoring, site-stack 11.4]`.
- **Before hosting exists:** a Playwright test runs the same six submits against the mock on every page commit.

This also belongs in the launch runbook (gap review section 3, flagged follow-up).

## 12. What Phase 4 Builds, in Order

1. `app/content/systems.ts`, the schemas, and their Vitest cases.
2. The adapter with the mock, and the form components with every state (sending, field errors, summary, rate limited, server error).
3. The no-JavaScript error page and the per-system thank you pages.
4. The upload page against a mock status and storage.
5. Once Daniel picks the host and legal call 10 picks vendors: the six functions, the store, the emails, the scheduler jobs, and the health check.

### Shared error wiring (W-0284)

Every site form takes its error handling from one set of pieces, so a fix lands once and a third form can't drift (standards 3.17, 8.4):

- `app/hooks/useErrorSummary.ts`: the failing fields and the summary focus. A counter drives the focus, so a repeat failure with the same fields still moves focus back to the summary.
- `app/components/forms/ErrorSummary.tsx`: the summary box, a focusable group named by its heading, with one plain-text link per failing field. `keepAddress` makes a link move focus by hand without changing the address. Use it on pages whose address must not change (the upload page's `#t=` token); other forms keep the plain hash jump.
- `app/components/forms/FieldError.tsx`: the line under a failing field, with text and a hidden icon.
- `app/forms/fieldWiring.ts`: the field control style, the hint and error id rules (`hintId`, `errorId`), and `describedBy`, which joins the ids that apply in order.

What stays in each form: its own fields, the bot check hold line and status lines (CopyForm), and the file problem list and progress bars (UploadForm).

## 13. Open Slots

| Slot | Who | Blocks |
|---|---|---|
| Runtime and React Router adapter | Daniel, with Connor | Step 5 above |
| Database and rate limit store | Daniel, with Connor | Step 5 |
| Scheduler and monitoring | Daniel, with Connor | Retry, purge, health check |
| Email provider, upload storage, malware scan, calendar, CRM | Connor (legal call 10; upload also call 11) | Step 5, upload checks |
| Routing per form | Connor | Notification setup |
| Export columns per system | Connor, with each export guide | Upload column check |
| Book a Time fallback line | Jorgen | Launch without a calendar tool |
| Terms acceptance retention | Counsel | Retention doc row |
| Cloudflare account: Turnstile site key in `TURNSTILE_SITE_KEY`, secret key in host settings, hostnames for `cloudflareBotCheck` | Connor, with Daniel (W-0266) | A production build with live forms (`assertBotCheckReady`) |
| Turnstile before consent as strictly necessary; Subprocessors, Privacy Policy, cookie notice lines | Counsel (W-0266) | Launch |
