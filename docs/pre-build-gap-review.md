# Pre-Build Gap Review: Marketing Website

**Purpose:** the top things the site still lacks before Phase 4 (the coded build) starts, so the build doesn't stall halfway on a missing decision. Read with `PROJECT_LOG.md` (W-0151 to W-0153) and `docs/legal-review.md` section 1a.

**Date:** 2026-12-01. **Method:** three independent review agents (content and conversion; build readiness and tech; accessibility, SEO, and launch operations) read the docs, every copy file they needed, and the canvas (artifact `c9ce4eaf-7184-465b-a13e-d5aa77434555`, version 1796164800-61e3, read only). Claude merged, deduped, and ranked their findings. A fourth agent that hadn't seen the work checked every claim against the repo and the canvas; its corrections are applied below. Nothing on the canvas or in the copy files changed.

**Rule for this list:** nothing already logged as a pre-launch call or task in `legal-review.md` section 1a, or already decided in the log, unless the plan for it has a real gap. Where an item touches a logged call, it says what the gap is.

---

## 1. Summary

The design is approved and the copy is close, but five things would stall the build:

1. **Build machine and site stack baseline.** The build will run in Claude Code on Connor's PC (W-0152), but nothing is set up or written down: no Node version, package manager, approved dependency list, rule for which coding standards apply to the site, or CSP plan.
2. **Content source of truth.** The words live in 73 copy files, Python builder specs, and the canvas, which is ahead of the builder. Nothing says what the coded site reads from or which source wins. The drift is real, including an L-010 legal fix that was missed in 13 places.
3. **Form and upload architecture.** The site is planned as pre-rendered static pages, but its forms need a server. The starter pack upload page isn't specified at all.
4. **Graphics and motion.** Only the Home hero has a WCAG 2.2.2 answer. Six other graphics loop with their pause buttons removed, and the set itself is still parked.
5. **Accessibility and performance baseline.** There's no test protocol, no skip link or `<main>` in the template, no autocomplete, no performance budget, and the SEO build mechanics aren't decided.

Items 1 and 2 block starting Phase 4. Items 3 and 4 block specific steps (the forms, and the seven pages with graphics). Item 5 blocks the scaffold commit for its template parts; the rest runs alongside.

---

## 2. Top Items, Ranked

### Item 1: Build Machine and Site Stack Baseline

**What's missing**

- Phase 4 will run in Claude Code on Connor's PC (Connor, 2026-12-01, W-0152), but `docs/TOOLS.md` line 57 still says "build the static site on the device", and line 58 says the device disk had 1.4 GB free. That disk is now full (0 bytes free, 2026-12-01).
- The repo has no `package.json`, `.nvmrc`, or `.node-version`: no pinned Node version or package manager.
- No first dependency list has been approved. `CLAUDE.md` requires Connor's approval for every new dependency, so the scaffold commit can't be written without one.
- Nobody has said which `CODING_STANDARDS.md` rules apply to the site. Most fit, some are app rules (3.4 TanStack Query for all data), and one shapes the content choice (3.6, no `dangerouslySetInnerHTML`, which decides how markdown can be rendered).
- No security headers or CSP plan. `docs/PLAN.md` line 163 lists "security headers" only as a Phase 5 test. The site self-hosts fonts and runs canvas scripts, so the CSP choice (hashes or nonces for the hydration scripts, no `unsafe-inline`) affects how the scaffold is built.
- Stale docs that a new session would trust: `design-resources.md` line 42 lists Astro as "WEB-001 decision is still open" and line 36 lists Tailwind as "pending the styling decision" (W-0003 settled React Router); `docs/PLAN.md` line 168 has the OneDrive `node_modules` note, but the repo now lives outside OneDrive.

**Why it matters for the build:** scaffolding is the first Phase 4 commit. Without a machine, a pinned toolchain, and approved dependencies, it can't start. A CSP added after the build tends to break the hero and nav scripts.

**Evidence:** `docs/TOOLS.md` lines 53 to 60; `df -h` on the device (100% used); repo root has no `package.json`; `CLAUDE.md` Collaboration rules (dependency approval); `CODING_STANDARDS.md` lines 70, 72; `docs/PLAN.md` lines 163, 168; `design-resources.md` lines 36, 42.

**Plan to close it**

1. Claude updates `docs/TOOLS.md` for the PC build: Claude Code on Windows runs installs, dev builds, and Playwright checks in the repo folder.
2. Claude drafts a short site stack note (`docs/site-stack.md`) covering:
   - the Node LTS version and package manager to pin
   - which `CODING_STANDARDS.md` rules apply, which are app only, and how the site meets 3.6
   - the styling approach (plain CSS custom properties from `docs/design-tokens.md`, matching ban 16)
   - the CSP and security header plan, written as host-neutral config
3. Claude drafts the first dependency list with a one-line reason for each. Expected: react-router and its dev tooling, TypeScript, the two Fontsource packages, lucide-react, the markdown path from item 2, ESLint with jsx-a11y, Prettier, Playwright with axe, a form schema validator, and a test runner.
4. Connor approves the note and the list, with Daniel on the hosting-dependent parts (the header config).
5. Claude fixes the stale lines in `design-resources.md` and `docs/PLAN.md`.

**Who decides:** Connor (stack note, dependency list); Daniel with Connor's help (the CSP and headers, since they depend on the host, W-0153); Claude (drafts, toolchain pins, doc fixes).

**Blocks Phase 4?** Yes. It blocks starting.

---

### Item 2: Content Source of Truth and Which Source Wins

**What's missing**

- No decision on how the coded site gets its words: hand-port each page to TSX, MDX, or parse the markdown copy files at build time.
- No rule for which source wins when the canvas and the copy files disagree. W-0144 says the canvas is ahead of the page builder for layout and phone styles; in other places the copy is ahead of the canvas.
- No plan for where copy gets edited after launch (Jorgen leads marketing), how fenced notes are stripped, or how tagged claims can be switched off one at a time when a [LAUNCH CHECK] is cut rather than proven.
- Drift that exists today:
  - **A missed legal fix (L-010).** "run by one of the three of us" survives on the Demo artboard, in 6 nav side cards on Home (`Main.dc.html`), on the Self-Check artboard, and 6 times in the page builder's `header_src.html`. `legal_fix_list.py` line 9 matches only the exact sentence "The demo is run by one of the three of us." `pages/demo.md` doesn't have the line at all, so the canvas wording has no copy file behind it. Legal call 3 (Daniel's role) covers the decision; this is the missed strings.
  - The Starter Pack artboard shows two optional extras, but `lead-magnet.md` section 1 (line 71) and W-0134 specify three (the sample access risk report is missing).
  - `pages/starter-pack-terms.md` line 2 says "No artboard", but `StarterPackTerms.dc.html` exists (W-0150).
  - `docs/design-tokens.md` has no hover, border, divider, or focus values the canvas uses (for example, `#8e2f4d`, `#d9c2bf`, and `#4a2550` in `Demo.dc.html`), and the canvas button radius is 12px against `--r-btn` 8px (`design-tokens.md` line 42).

**Why it matters for the build:** every page step reads from one of these sources. Without a rule, drift ships, and a retired legal phrase can be ported into the coded site. The content model also has to be chosen at scaffold time so a claim can be cut later without redesigning its page.

**Evidence:** `docs/messaging/_tools/page-builder/README.md` line 44 ("A build overwrites the copy file"); W-0144 (log line 177); `docs/mobile.md` line 35; `docs/messaging/_tools/legal-fixes/legal_fix_list.py` line 9; `header_src.html` lines 14 to 19; canvas `Demo.dc.html`, `Main.dc.html`, `SelfCheck.dc.html`, `StarterPack.dc.html`; `docs/messaging/lead-magnet.md` lines 30, 71.

**Plan to close it**

1. Next session, first: sweep for retired phrases ("three of us", "co-owner", "Head of Engineering") across the canvas, copy files, and builder specs. Fix every hit to the L-010 wording, and add the variants to `legal_fix_list.py` so a re-run catches them (Connor, 2026-12-01: log now, fix next session).
2. Claude proposes the pipeline in `docs/site-stack.md` (item 1). Recommended: copy files win on words, the canvas wins on layout and phone styles, and tokens are audited from the canvas. Tagged claims are stored as structured content with an on/off flag, which also gives the planned "build fails on any leftover tag" step (L-008) a hook.
3. Claude runs a token audit: list every canvas value missing from `docs/design-tokens.md`, then add them as tokens or snap them to existing ones.
4. Claude fixes the known drift (Starter Pack extras, stale notes in `starter-pack-terms.md` and `starter-pack.md`).
5. Connor approves the pipeline and the which-source-wins rule; Jorgen weighs in on how he edits copy after launch.

**Who decides:** Connor (pipeline, rule); Jorgen (post-launch editing workflow); Claude (sweep, token audit, drift fixes).

**Blocks Phase 4?** Yes. The rule and pipeline block the first page step; the L-010 sweep must be done before any build is shown to anyone. The token audit can run as an early Phase 4 step.

---

### Item 3: Form and Upload Architecture on a Pre-Rendered Site

**What's missing**

- **Runtime design.** Legal call 10 covers which vendors to choose (form back end, email, calendar, upload storage, CRM). It doesn't cover the design under them:
  - pre-rendered static pages (W-0003) can't run the honeypot, rate limits, and server validation (W-0007) on their own, so the site needs a server function per form
  - rate limiting on serverless hosting needs a store
  - the monthly purge job in `docs/form-data-retention.md` (line 44: "whatever hosts the form back end") needs a known data store and a scheduler
- **The starter pack upload page** has no copy file, no sitemap row (the sitemap has only 15a, `/starter-pack/terms`), and no artboard. Its states are undefined: the unticked terms box, upload progress, wrong format, missing columns, malware found, link expired, already used, and success. It's also not decided whether it lives on the site, in the app, or on a vendor's page. L-007 says "the upload page records acceptance"; the page itself was never specified. WEB-020 is not started.
- **Submit contract:** no payload, response codes, or redirect rule. The canvas forms submit through a link (`<a class="sbtn" href="ThankYouDemo.dc.html">`), so there's no sending, success, or server error state to copy. The error wording is written (`pages/demo.md` lines 46 to 56).
- **Thank you personalization:** `thank-you-starter-pack.md` line 59 reads the system name "from the server session", which a static page doesn't have.
- **After submit:**
  - no rule for which inbox or person gets each of the six forms
  - five of the six send no confirmation email (only the starter pack flow has one)
  - two "Book a Time" links are `#` with no wording for launching without a calendar tool (W-0150)
- **Lost leads:** nothing saves a submission before the email is sent, and nothing alerts anyone if delivery breaks.

**Why it matters for the build:** until the static-or-server question is answered, the framework's prerender mode and every form component can't be locked in. The forms are the site's main actions, so any gap here loses leads without anyone noticing.

**Evidence:** `docs/legal-review.md` line 54 (call 10); W-0003 and W-0007 (log lines 34, 38); `docs/messaging/lead-magnet.md` line 99; `pages/starter-pack-terms.md` line 2; `pages/thank-you-starter-pack.md` line 59; canvas `Demo.dc.html`; `docs/form-data-retention.md` line 44; W-0150.

**Plan to close it**

1. Claude writes a forms design note (`docs/forms.md`):
   - a server function per form, with the submit contract (fields, validation schema shared by client and server, response codes, redirect to the thank you page)
   - a rule to save each submission before the email is sent
   - how the honeypot and rate limits run
   - how the thank you page gets the system name without a server session
   - the purge job's store and schedule
2. Daniel, with Connor's help, picks the runtime and the store, alongside legal call 10's vendor picks (W-0153).
3. Claude drafts the upload page copy file and its states; Connor picks where it lives (site, app, or vendor page) and which file errors to accept. An artboard follows.
4. Connor decides routing per form and whether the five other forms send a confirmation email. Jorgen writes the "Book a Time" fallback wording.
5. Claude adds a form health check to the launch plan: a scheduled test submission into a test inbox, with an alert on failure.
6. Phase 4 builds forms behind an adapter with a local mock, so pages don't wait on vendors.

**Who decides:** Daniel with Connor's help (runtime, store); Connor (upload page location, routing, confirmation emails); Jorgen (sales follow-up, calendar fallback wording); Claude (design note, contract, upload copy).

**Blocks Phase 4?** It blocks the forms step and the starter pack flow. Content pages can go first.

**Status (2026-12-01, W-0161 to W-0164): design closed; slots open.** `docs/forms.md` is written (steps 1, 5, and 6), the upload page copy is drafted (`pages/starter-pack-upload.md`, sitemap 15b), and Connor picked: upload page on the site, CSV only, system code in the thank you URL, and short confirmation emails for the five other forms (`docs/messaging/confirmation-emails.md`). Still open: Daniel's runtime, store, and scheduler picks (W-0153); legal call 10 vendors; routing per form (proposed in `docs/forms.md` section 1); export columns per system; Jorgen's Book a Time fallback; and the upload page artboard. None of these block building the forms against the mock.

---

### Item 4: Which Graphics Ship, and One Motion Rule for All of Them

**What's missing**

- W-0146 settles WCAG 2.2.2 for the Home hero only (5 second intro, then still). `docs/home-hero.md` line 47 applies its other half, "no pause or play buttons", to every 3D graphic, but line 48's still-after-5-seconds fix is written for the hero alone.
- Six other graphics move on their own while on screen, and their pause buttons are what meets 2.2.2 today:
  - the Product constellation (W-0051)
  - the ERP Systems funnel (W-0055)
  - the Resources book (W-0059)
  - the Pricing gem (W-0066)
  - Solutions Assemble (W-0098)
  - the Second Key, about 6 seconds (W-0107)
- Approving the 3D set is still parked (W-0086; Parked for Later: "3D graphics stay paused"), while W-0144 calls the canvas the approved design. For seven pages it's unclear whether the graphic ships, and only the Home hero has a build spec.

**Why it matters for the build:** built as written, these graphics would loop with no way to stop them. That fails WCAG 2.2.2 and `CODING_STANDARDS.md` line 100, and would make the accessibility statement's AA claim false (L-037). The shared graphics component, code splitting, and the phone rule (`docs/mobile.md` hides graphics) all depend on the answer.

**Evidence:** W-0146 (log line 179); `docs/home-hero.md` lines 47, 48; `CODING_STANDARDS.md` line 100; W-0051, W-0055, W-0059, W-0066, W-0098, W-0107; Parked for Later (log line 262); canvas `Product.dc.html`, `ErpSystems.dc.html`, `Resources.dc.html`, `Pricing.dc.html` (requestAnimationFrame loops with Pause and Play).

**Plan to close it**

1. Connor decides, per graphic: ships, waits for the 3D review, or is replaced by a still image.
2. Connor picks one motion rule for every shipping graphic. Recommended: the Home hero's rule (about 5 seconds, then still; hover replays), so no pause button is needed anywhere. The other choices are keeping a visible pause button on graphics that loop, or showing them still until hovered.
3. Claude writes a graphics build note (extend `docs/home-hero.md` or add `docs/graphics.md`): the rule, reduced motion, the phone rule, text alternatives, and lazy loading after first paint.
4. Pages without a graphic are built first; the seven graphic pages follow once steps 1 and 2 are done.

**Who decides:** Connor, with Jorgen on brand; Claude (build note).

**Blocks Phase 4?** It blocks the shared graphics component and the seven pages that carry a graphic. Other pages can go first.

**Status (2026-12-01, W-0165, W-0166): closed.** Every graphic ships. The hero keeps its 5 second rule; the others loop continuously with no pause button (Connor's override of the AA rule for these graphics: they don't meet WCAG 2.2.2, and the accessibility statement must say so). Reduced motion, off screen, and phone rules still apply. Build note: `docs/graphics.md`.

---

### Item 5: Accessibility and Performance Baseline in the Scaffold

**What's missing**

- **No accessibility test protocol.** W-0147 requires a keyboard, screen reader, contrast, zoom, and reduced motion check on every page, but nothing says how:
  - `pages/accessibility.md` line 27 still has "[TBD screen reader and browser]"
  - no keyboard script, no reflow check at 320px (1.4.10), and no checks for the criteria new in WCAG 2.2 (2.4.11 focus not obscured, 2.5.7 dragging, 2.5.8 target size, 3.2.6 consistent help, 3.3.7 redundant entry, 3.3.8 accessible authentication)
  - no tester, no timing, and no results log
  - `docs/PLAN.md` line 163 puts all testing in Phase 5, after the build
  L-025 and L-037 say the WCAG claim ships only with this test pass; the protocol itself is the gap.
- **Template gaps on the canvas** that become bugs if copied:
  - no skip link and no `<main>` landmark on any artboard checked
  - no scroll padding for the sticky header (W-0024), so focused items can hide under it (2.4.11)
  - no `autocomplete` on form inputs (1.3.5)
  - menus that open on hover need the 1.4.13 behavior
  - a choice is needed for the Self-Check quiz pattern (toggle buttons or a radio group) and when its score is announced
- **No performance budget.** `docs/ux-principles.md` line 18 defers Core Web Vitals targets to Phase 5, and line 45's "under 0.4 seconds" can't be measured. The scaffold has to choose whether static pages hydrate React fully or only interactive parts, and whether phones download graphic code they never show. Team photos are 160 to 210 KB PNGs.
- **SEO build mechanics aren't decided:**
  - trailing slash policy
  - a canonical URL variable while the domain is TBD
  - sitemap.xml and robots.txt generated from the route list (WEB-018, WEB-019 not started)
  - Organization and Article structured data
  - how the 404 returns a real 404 status on a static host (`docs/PLAN.md` line 68)
  20 of the 21 article copy files have no meta description, and some page descriptions run past 160 characters.
- **The eight PDFs are untagged.** The four access guides and four datasheets have no structure tree, so screen readers can't navigate them. `build_guides.py` line 179 and `build_datasheet.py` line 22 call `page.pdf` without `tagged=True`.

**Why it matters for the build:** the skip link, landmarks, scroll padding, autocomplete, hydration approach, and route list all go into the scaffold commit. Retrofitting them across 80+ pages costs far more than building them in once. A protocol written before page 1 means each page is tested as it's built, as W-0147 asks.

**Evidence:** `docs/messaging/pages/accessibility.md` line 27; W-0147 (log line 180); `docs/PLAN.md` lines 68, 163; `docs/mobile.md` line 21; canvas `Demo.dc.html`, `Main.dc.html`, `SelfCheck.dc.html`; `docs/ux-principles.md` lines 18, 45; `pages/article-*.md` Meta blocks; checklist rows WEB-012, WEB-013, WEB-018, WEB-019; `build_guides.py` line 179; `build_datasheet.py` line 22.

**Plan to close it**

1. Claude writes `docs/a11y-protocol.md`:
   - screen reader and browser pairs (NVDA with Chrome, VoiceOver with Safari on macOS, VoiceOver on iOS)
   - a keyboard script, plus the zoom, reflow, and reduced motion steps
   - the WCAG 2.2 checks
   - axe in Playwright on every page commit
   - a results table with date and tester
2. Connor names the tester and the devices.
3. Claude writes the scaffold template rules into `docs/site-stack.md`: skip link, `<main>`, header scroll padding, autocomplete, the hover menu behavior, and the Self-Check pattern.
4. Claude proposes a performance budget: LCP 2.5 seconds or less, INP 200 ms or less, CLS 0.1 or less on a mid-range phone; a per-page JavaScript cap with graphics counted separately; AVIF or WebP images with width and height set. It also proposes the hydration approach, checked with Lighthouse. Connor approves.
5. Claude writes the SEO build rules (trailing slash, canonical variable, generated sitemap and robots, structured data, real 404 status). Jorgen writes the 20 missing article meta descriptions and trims the long ones.
6. Claude switches the PDF builders to tagged output and checks the result with veraPDF or PAC.

**Who decides:** Connor (tester, devices, budget); Jorgen (meta copy); Claude (protocol, template rules, SEO mechanics, PDFs).

**Blocks Phase 4?** The template rules, the hydration approach, and the route rules block the scaffold commit. The protocol, budget numbers, meta copy, and PDFs can run alongside.

**Status (2026-12-01, W-0167 to W-0170): closed as design.** `docs/a11y-protocol.md` written (Connor tests with NVDA and Chrome, and VoiceOver on iPhone); template rules, performance budget and full hydration, SEO rules (no trailing slash), and the tagged PDF plan added to `docs/site-stack.md` sections 8, 12, 13, and 14. Still open: Jorgen's 20 article meta descriptions; the JSON-LD exception to standards 3.6 (Connor); the PDF builder change and rebuild (Claude, before launch); `@lhci/cli` and `sharp` approvals.

---

## 3. Considered and Ruled Out

- **Launch runbook and the hosting window (flagged follow-up).** There's no uptime or form monitoring plan, the [LAUNCH CHECK], [TBD], and [CONFIRM] tags have no owner column, and the two-week Vercel window (W-0147) is likely too short for DNS, SPF, DKIM, and DMARC with a monitoring period, mailbox warm-up, Search Console, and testing on the real host. It's real, but it doesn't block Phase 4 (Connor, 2026-12-01). The save-before-send rule and form health check are in item 3. Follow-up: write a dated launch runbook before the hosting setup starts.
- **Standards clashes that are already settled.** The title format is adapted on purpose (`sitemap.md` line 45); ban 16 bars only untouched shadcn/ui. The open part is in item 1.
- **Framework, fonts, icons, and the phone layout.** Decided and written down (W-0003, W-0028, W-0009, W-0144).
- **Home hero spec.** The timeline, reduced motion, phone still, and 2.2.2 handling are complete (`docs/home-hero.md`). Item 4 covers the other graphics.
- **Form field limits and error copy.** All forms stay within ban 12; the field errors, error summary, and server errors are written.
- **Contrast pairs and the desktop nav pattern.** Every token pair is measured (`docs/PLAN.md` section 5); the nav uses disclosure buttons with Escape handling.
- **Noindex pages and redirects.** All six thank you pages are noindex and out of the sitemap; nothing has been indexed, so no redirects are owed. Only the open `/how-we-map` route call matters, and it's already in Waiting on Connor.
- **Build step that fails on leftover tags.** Already logged (legal-review 1a, L-008). Item 2 gives it a hook.
- **Minimum launch set.** Splitting pages by how much proof they have today (and maybe launching a smaller site earlier) is a launch strategy call, not a build gap. The on/off flag per claim in item 2 keeps that option open.
- **Email-only capture for articles.** A lighter "send me new guides" step would help early-stage readers, but it's a marketing choice for Jorgen, and a slot can be added to the article template later.
- **Customer sign-in link and security.txt.** Small header and build tasks; neither blocks Phase 4.
