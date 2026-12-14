# Site Stack: How the Marketing Site Is Built

**Purpose:** the rulebook for the coded site, written before any code so the first commit starts right. It covers where the build runs, the toolchain, how pages render, styling, how copy gets in, folder layout, which coding standards apply, the template rules every page gets from day one, the security header plan, and every dependency the site will have, now and later. Gap review item 1 (`docs/pre-build-gap-review.md`).

**Status:** draft, 2026-12-01 (W-0154 to W-0156). Decided: npm, Tailwind v4 built from the tokens, markdown parsed at build, and ESLint, Prettier, and Vitest (Connor, 2026-12-01). **Dependency list approved** (Connor, 2026-12-01, W-0171): every "Now" row in section 11, plus `zod`, `sharp`, and `@lhci/cli` from 11.4. The security header plan (section 10) waits on Daniel, with Connor's help (W-0153).

**Versions:** majors below were current on 2026-12-01. Exact versions are fixed by `package-lock.json` at scaffold time (`npm view <package> version` first). Upgrading a major later needs a W- decision.

---

## 1. Where the Build Runs (W-0152)

- **Machine:** Connor's Windows PC, in the repo folder (`C:\Users\Connor Thompson\repos\grc-marketing-site`), driven by Claude Code. Installs, dev server, builds, unit tests, and Playwright checks all run there.
- **Not the device workspace:** its disk is full, and it doesn't keep global installs between days. It stays available for reading and editing docs.
- **Canvas checks:** the canvas stays the visual reference. Comparing a built page to its artboard is done by screenshot on the PC (Playwright) next to the canvas in the browser.
- **One-time setup on the PC (Connor, when Phase 4 starts):** install Node 26 LTS, then run `npx playwright install chromium` once after the scaffold.

## 2. Toolchain Pins

| What | Pin | Why |
|---|---|---|
| Node | **26 LTS** (Active LTS since October 2026). `.nvmrc` says `26`; `package.json` `engines.node` says `>=26 <27` | React Router 8 supports all Active LTS lines (minimum Node 22.22). If the host can't run 26 when hosting is set up, drop to 24 LTS (maintenance until April 2028); Daniel's call |
| Package manager | **npm** (comes with Node). `package-lock.json` committed. `.npmrc`: `save-exact=true`, `engine-strict=true` | Exact versions, and the wrong Node version fails loudly |
| Install in CI | `npm ci` only | Installs exactly what the lockfile says |
| Line endings | `.gitattributes`: `* text=auto eol=lf` | Windows and the device workspace both read the files the same way |

## 3. How Pages Render

- **Framework:** React Router 8 in framework mode with TypeScript (W-0003), built with Vite 8.
- **Now (no server):** `react-router.config.ts` sets `ssr: false` and pre-renders every route to static HTML from one route list (`app/routes.ts`). Every page is real HTML on first load, which is what SEO and the no-JavaScript reader need.
- **Later (forms, item 3):** forms need a server function. React Router can keep pre-rendered pages and add a runtime for actions (an API-only server mode is available in 8.x, still marked unstable). To keep that switch small, form code talks to one adapter module (`app/forms/submit.ts`) with a local mock until the back end exists. Nothing else changes when the runtime arrives.
- **Hydration:** React Router hydrates the whole page; there are no partial islands. So the heavy parts stay out of the first load: each canvas graphic is a lazy import that loads after first paint, and only above 900px wide (`docs/mobile.md` hides graphics on phones). Budget numbers: section 12.
- **404:** a pre-rendered `404.html`, served with a real 404 status by host config (section 10).
- **Graphics:** plain 2D canvas with a hand-written 3D projection, no library (`docs/home-hero.md`). No 3D dependency is needed. Three.js stays optional, only if real lighting is ever wanted.

## 4. Styling (W-0154)

- **Tailwind CSS v4** through its Vite plugin (`@tailwindcss/vite`). No `tailwind.config.js`; the theme lives in CSS.
- **Tokens are the theme.** `app/styles/tokens.css` holds the values from `docs/design-tokens.md` as CSS variables, and an `@theme` block maps them to Tailwind names (`bg-night`, `text-plum`, `rounded-btn`, `text-h1`). The token doc stays the source of truth; the CSS file copies it word for word.
- **Only brand values exist.** The theme clears Tailwind's default colors (`--color-*: initial`), and spacing and radius use the token scale only. A class like `bg-blue-500` or `p-[13px]` then doesn't exist, which enforces the contrast rules and ban 8 (inconsistent spacing). Arbitrary values (`[...]`) are blocked by lint, with an `eslint-disable` and a reason as the only way out.
- **Desktop first, two breakpoints.** The design is desktop first (`docs/mobile.md`): breakpoints `nav` (1040px, W-0181; was 900px) and `layout` (760px) are the variants `max-nav:` and `max-layout:` (`max-nav:hidden`, `max-layout:px-20`). **Confirmed at the scaffold (2026-12-02):** they're `@custom-variant`s in `app/styles/base.css` that include their edge (`width <= 1040px`), matching the canvas's `max-width` queries, where Tailwind's own `max-*` would stop 1px short. Tailwind's default breakpoints are cleared.
- **Approved exception (Connor, W-0276):** the bot check widget's box in `app/forms/CopyForm.css` uses raw px heights (65px, or 140px at the compact size) and a 300px container query. They are Cloudflare's own widget sizes, not design values, so they stay out of the token scale.
- **Plain CSS where it reads better:** canvas sizing, the hero timeline, keyframes, and anything with many states go in a small CSS file beside the component. Never inline `style` in markup (see section 10: it keeps the CSP strict).
- **Class order:** `prettier-plugin-tailwindcss` sorts classes, so diffs stay readable.
- **shadcn/ui:** not used at launch. If a component is ever copied in, it's rebuilt to our tokens first (ban 16).
- **Rules carried over:** raspberry for the main action only, red for errors and the Critical ranking only, a 1px paper ring on raspberry buttons on dark sections (`docs/PLAN.md` section 5).

## 5. How Copy Gets In

Full pipeline and the which-source-wins rule are gap review item 2. What's decided now:

- **Markdown parsed at build.** Copy files stay markdown. At build time, route loaders read them and turn them into plain JSON with the unified tools (`remark-parse`, `remark-gfm`, `remark-rehype`), keeping only allowed elements and safe links; a small renderer of our own (`app/components/Copy.tsx`) turns that into React elements in the page (W-0186). No HTML strings and no `dangerouslySetInnerHTML` (standards 3.6).
- **Build only.** The parsing runs in loaders, which only run during the pre-render, so none of the markdown tools ship to the browser.
- **Notes and tags never ship.** Fenced note blocks are stripped. A production build fails if any `[TBD]`, `[CONFIRM]`, open `[LAUNCH CHECK]`, or other square-bracket text survives (L-008, W-0186). A development build shows them highlighted instead, so pages can be built before every fact is in.

## 6. Folder Layout

The standards' front-end layout (section 3) is for the app. The site uses this version:

```
app/
  routes.ts          every route in one place, the source for the pre-render list, and so for sitemap.xml  [FE-010]
  root.tsx           html shell: lang, skip link, header, main, footer, meta defaults
  routes/            one file per page or page template (thin: load copy, pick a layout)
  components/        shared UI (Button, NavMenu, Card, RankBadge); one component per file, PascalCase
  layouts/           the page templates (base, B to E, quiz, article; W-0116)
  graphics/          one folder per canvas graphic, lazy loaded
  content/           the markdown loaders and the notes and tags filter
  forms/             form components and the submit adapter (mock until item 3)
  hooks/             one hook per file, named use*  [FE-012]
  config/site.ts     one typed settings module: site name, domain (placeholder), feature flags  [ARC-017]
  styles/            tokens.css, base.css (Tailwind import, @theme, fonts)
public/              robots.txt and static files; favicons when WEB-004 lands
scripts/             build helpers: sitemap, tag check, security headers
tests/               Playwright and axe page checks; unit tests sit beside the files they test
```

## 7. Which Coding Standards Apply

`CODING_STANDARDS.md` is the app's rulebook, and it binds the site too (`CLAUDE.md`). This table says how each part applies. **Applies** means as written; **Adapted** means the site version given here; **App only** means it has nothing to act on in the site today.

| Standards section | For the site |
|---|---|
| 0. Decided stack | Adapted: React Router 8 (W-0003), Tailwind v4 (W-0154), no back end yet |
| 1.1 Layers kept separate | Adapted: content loading, UI, and form submission stay in separate modules |
| 1.2 Module boundary tools | App only (the site is one small layer; revisit if it grows) |
| 1.3 Vendors behind an interface | Applies: the form adapter, and later email, storage, and analytics |
| 1.4 Fail secure | Applies to the form back end later |
| 1.10 One typed settings module | Applies: `app/config/site.ts` |
| 1.11 ADRs | Adapted: site decisions are W- entries in `PROJECT_LOG.md`, with longer notes in `docs/` |
| 1.5 to 1.9, 1.12 | 1.5 and 1.6 apply; 1.7 to 1.9 and 1.12 are app only |
| 2. Python and Django | App only. The Python scripts under `docs/messaging/_tools/` are docs tooling and never ship |
| 3.1, 3.2 TypeScript strict, ESLint, Prettier | Applies, zero warnings |
| 3.3 Small single-purpose components | Applies |
| 3.4 TanStack Query for server data | Adapted: there's no runtime server data. Copy comes from build-time loaders. TanStack Query only if a runtime data need ever appears (it needs Connor's OK as a dependency) |
| 3.5 Hooks named use*, one per file | Applies |
| 3.6 No `dangerouslySetInnerHTML` | Applies (section 5) |
| 3.7 Loading and error states, disabled submit | Applies to forms |
| 3.8, 3.11, 3.12 | App only |
| 3.9, 3.10, 3.14 | Apply where relevant |
| 3.13 WCAG 2.2 AA, alt text, icons not emoji | Applies |
| 3.15 Page titles | Adapted on purpose: `Page \| Countersign` (`docs/messaging/sitemap.md` line 45) |
| 3.16 Meta description and Open Graph | Applies |
| 3.17 Form errors | Applies |
| 3.18 Motion | Applies. The rule for graphics other than the hero is gap review item 4 |
| 4. API rules | Apply to form endpoints later: 4.2 methods, 4.4 rate limits, 4.5 timeouts, 4.6 central errors, 4.7 generic messages. 4.1, 4.3, 4.8, and 4.9 are app only (no login) |
| 5. Security | 5.1, 5.2 (strict CSP), 5.3, 5.4 (synthetic data only), 5.7, 5.9, 5.10, and 5.12 apply; 5.5 and 5.11 apply to the starter pack upload later; 5.8 applies to form fields; 5.6 app only (no sessions); **5.13 consent applies now:** a Playwright test loads every page with no consent and fails on any non-essential storage or any request to an unapproved domain |
| 6. Database | Applies to the form store once it exists (item 3); nothing today |
| 7. Logging | 7.3 applies to the form back end later; 7.1 and 7.2 are app only |
| 8. Code style and docs | Applies, including TSDoc on exported functions and the naming rules |
| 9. Testing | Adapted: Vitest for logic (content filter, tag check, sitemap, form validation); Playwright and axe for pages; coverage gate set when CI is set up. 9.3, 9.4, and 9.6 are app only |
| 10. Workflow, small commits | Applies as written |
| 11. AI-assisted development | Applies |
| 12. Enforcement | Adapted: section 11 lists the site's tools; GitHub's built-in Dependabot and secret scanning when CI is set up |

## 8. Template Rules From the First Commit

These go in `root.tsx` and the shared components in the scaffold, so no page can miss them. Completed with gap review item 5 (W-0170).

- `<html lang="en">`, one `<main id="main">` per page, and header, nav, and footer landmarks.
- A skip link ("Skip to Main Content") as the first focusable item, visible on focus.
- `scroll-padding-top` equal to the sticky header's height, so focused items never hide under it (WCAG 2.4.11). The sticky header itself stays (W-0024).
- Visible focus on every interactive element (`:focus-visible` ring in a token color), never removed.
- `prefers-reduced-motion` respected globally.
- Form inputs carry `autocomplete` (`name`, `email`, `organization`), labels, and `aria-describedby` for hints and errors (WCAG 1.3.5, standards 3.17).
- Every route sets its title (`Page | Countersign`) and meta description from its copy file.
- Fonts: the two Fontsource variable files only, preloaded, `font-display: swap` (at most four files, WEB-014).

- **Route changes:** after a client-side navigation, focus moves to the new page's h1 (made focusable with `tabindex="-1"`) and the title updates, so screen readers hear the new page (React Router doesn't do this by default).
- **Hover menus (WCAG 1.4.13):** desktop menus open on click, Enter, or Space as disclosure buttons; if a menu also opens on hover, it opens on focus too, stays open while the pointer moves onto it, closes on Escape (focus back to its button), and never covers the focused item.
- **Target size (2.5.8):** buttons, menu items, form controls, and checkboxes are at least 24 by 24 px (the canvas uses 44 to 48 px; keep it). Inline text links follow the inline exception.
- **Consistent help (3.2.6):** Book a Demo in the header and Contact in the footer sit in the same place on every page, from `root.tsx`.
- **Forms:** the error summary takes focus on a failed submit and links to each field; status messages (sending, server error, upload progress) go in one polite live region per form (`role="status"`); no field is asked twice (3.3.7).
- **Self-Check quiz (W-0170):** each question is a native radio group in a `<fieldset>` with its question as the `<legend>`, styled to match the canvas cards; nothing is scored until See My Result, which moves focus to the result heading, so the score is read once. No live score while answering.
- **Images:** meaningful images carry alt text from the copy file; decorative ones `alt=""`; canvas graphics `aria-hidden="true"` (`docs/graphics.md`).
- **Test protocol:** every page passes `docs/a11y-protocol.md` before it's marked done (W-0167).

## 9. Testing and Checks

| When | What runs |
|---|---|
| Every change | ESLint and Prettier on the changed files, `tsc --noEmit`, and the unit tests for the touched file |
| Before a commit you'll build on | Unit tests for the changed area, plus the Playwright and axe check for changed pages |
| Builds | `npm run build` is the production build and fails while `SITE_URL` is the placeholder (section 13). `npm run build:preview` (Vite mode `preview`) skips that guard; Playwright checks run against it, served by `scripts/serve-static.ts`, which acts like the host: a 301 from the trailing slash form, and `404.html` with a 404 status for unknown paths (`vite preview` answers every path with Home) |
| Before a merge to main or a release | Everything: full unit run, every page's Playwright and axe check, the consent test (5.13), and a production build (which fails on leftover tags) |

Manual checks (keyboard, screen reader, zoom, reduced motion; W-0147) follow `docs/a11y-protocol.md` (W-0167).

## 10. Security Headers and CSP Plan

Two layers (Connor, 2026-12-14, W-0300; setup in `docs/hosting-aws.md`). **Each page** carries its own policy as a meta tag, written at build by `scripts/csp.ts` with the SHA-256 hash of each of its inline scripts, so there's no `unsafe-inline`. **Every response** gets the headers in `scripts/security-headers.ts`: the build writes them as CloudFront's response headers policy (`build/cloudfront-response-headers-policy.json`) and as the list `scripts/serve-static.ts` sends locally. The header CSP holds only `frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'`, since a meta tag can't set `frame-ancestors` and CloudFront caps a CSP header at 1,783 characters. A meta policy can't be report-only, so it enforces from the first build; the page check below is the safety net. The table is the combined policy a visitor gets.

| Header | Value | Note |
|---|---|---|
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'sha256-...'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests` | Pre-rendered pages carry small inline scripts for hydration, and a static file can't use a fresh nonce, so a build step hashes each page's inline scripts into `script-src`. `style-src 'self'` holds only if markup has no inline `style` (section 4); if that ever can't hold, allow inline styles only, with Daniel's OK. A meta policy can't be report-only, so it enforces from the first build (W-0300) |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains` | Once the domain is live on HTTPS; `preload` only after a few weeks with no issues |
| `X-Content-Type-Options` | `nosniff` | |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` | The site uses none of these |
| `X-Frame-Options` | `DENY` | Backup for older browsers; `frame-ancestors` does the real work |
| `Cross-Origin-Opener-Policy` | `same-origin` | |
| `Server`, `X-Powered-By` | removed | Standards 5.9 |

**Turnstile (W-0266):** the six form pages only add `https://challenges.cloudflare.com` to `script-src` and `frame-src` (Cloudflare's documented allowance), on every page (W-0300, critic review): a meta policy is fixed when the document loads and in-site links don't reload, so a visitor who reaches a form from another page keeps that page's policy. The allowance loads nothing by itself; only a form page asks for the script. Cloudflare also supports a nonce on its script with `strict-dynamic`, but static pages can't carry a fresh nonce, so the host allowance it is. The widget posts its token inside our own form, so `connect-src` and `form-action` stay `'self'`. The widget's box in `app/forms/CopyForm.css` reserves Cloudflare's own widget sizes (65px, or 140px under 300px wide) in raw px with a 300px container query: a proposed exception to the token and two-breakpoint rules (section 4), since the sizes are the vendor's, not ours; waiting on Connor's OK (W-0268).

**Later additions:** the form back end and any approved vendor (email, calendar, analytics) each add only their own domain to `connect-src`, `form-action`, or `script-src` when they're approved (standards 5.13, WEB-014). `frame-ancestors`, HSTS, and the 404 status can only be set as headers, which is why this goes in host config, not a meta tag.

**Checked in the build:** `tests/security-headers.spec.ts` loads every page from the local server, checks its policy meta and headers, and fails on any policy violation in the console (a missed hash, an inline style, a source not allowed); `scripts/csp.test.ts` covers the hashing and the header list (W-0300).

## 11. Dependencies

**Status key:** **Now** = installed at the scaffold, after Connor approves this list. **Later** = known slot, not installed; it needs a decision first (who decides is named). Licenses were checked against each project's published license; Phase 4 re-checks each one with `npm view <package> license` before install.

### 11.1 Runtime (Ships to the Browser or Renders Pages)

| Package | Major | Why | License | Status |
|---|---|---|---|---|
| `react`, `react-dom` | 19 (19.2.7 or later) | The UI library React Router 8 requires | MIT | Now |
| `react-router` | 8 | Routing, loaders, pre-rendering (W-0003) | MIT | Now |
| `@react-router/node` | 8 | Node helpers for the server render used during pre-render; keep only if the scaffold's server entry needs it | MIT | Now (confirm at scaffold) |
| `isbot` | current | Used by the default server entry; keep only if the scaffold needs it | Unlicense | Now (confirm at scaffold) |
| `lucide-react` | current | Plain UI icons, used sparingly (W-0009); import each icon by name so only used icons ship | ISC | Now |
| `@fontsource-variable/host-grotesk` | current | Self-hosted headline and body font (W-0028) | MIT package, OFL 1.1 font | Now |
| `@fontsource-variable/jetbrains-mono` | current | Self-hosted mono font for rule IDs and figures | MIT package, OFL 1.1 font | Now |

### 11.2 Build Time (Never Ships)

| Package | Major | Why | License | Status |
|---|---|---|---|---|
| `@react-router/dev` | 8 | React Router's build and dev tooling | MIT | Now |
| `vite` | 8 | The bundler under React Router | MIT | Now |
| `typescript` | current | Type checking, strict mode (standards 3.1) | Apache 2.0 | Now |
| `@types/react`, `@types/react-dom`, `@types/node` | current | Types for the above | MIT | Now |
| `tailwindcss`, `@tailwindcss/vite` | 4 | Styling (W-0154) | MIT | Now |
| `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `unist-util-visit` | current | Markdown copy to page data at build, no HTML strings (section 5). `hast-util-to-jsx-runtime` removed: our own renderer replaces it (W-0186) | MIT | Now |

### 11.3 Code Quality and Tests

| Package | Major | Why | License | Status |
|---|---|---|---|---|
| `eslint`, `@eslint/js`, `typescript-eslint`, `globals` | current | Lint (standards 3.2) | MIT | Now |
| `eslint-plugin-react`, `eslint-plugin-react-hooks` | current | React rules, hooks rules (standards 3.2) | MIT | Now |
| `eslint-plugin-jsx-a11y` | current | Accessibility lint (standards 3.13) | MIT | Now |
| `eslint-config-prettier` | current | Stops ESLint and Prettier from fighting | MIT | Now |
| `prettier`, `prettier-plugin-tailwindcss` | current | Formatting and class order | MIT | Now |
| `vitest`, `jsdom` | current | Unit tests (standards 9) | MIT | Now |
| `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom` | current | Component tests the way a user acts | MIT | Now |
| `@playwright/test` | current | Page checks in a real browser (TST-004) | Apache 2.0 | Now |
| `@axe-core/playwright` | current | Automated accessibility scan inside those checks | MPL 2.0 (dev only, not shipped) | Now |
| `husky`, `lint-staged` | current | Runs lint, format, and type checks on staged files before each commit (standards 12) | MIT | Now |
| `@commitlint/cli`, `@commitlint/config-conventional` | current | Checks commit messages follow Conventional Commits (standards 10.1) | MIT | Now |
| `secretlint` | 14 (its recommended rules are built in; the separate preset package is deprecated) | Blocks a commit whose staged files hold a key or password; `npm run secrets` scans the whole tree, for CI later (standards 5.3, assessment Finding 6, W-0275) | MIT | Now |

### 11.4 Later: Needs a Decision First

| Slot | Likely options | Why | Who decides | Blocked by |
|---|---|---|---|---|
| Form schema validation | `zod` (MIT) | One schema shared by the form and the server check (W-0007, `docs/forms.md`) | Installed, 4.6.7 (W-0215) | None |
| Host adapter for the form runtime | a Lambda Web Function behind CloudFront with origin access control (W-0300, `docs/hosting-aws.md`) | Runs form actions as server functions | Decided (Connor, W-0300) | Item 3 |
| Rate limit store | DynamoDB with TTL (W-0300) | Rate limits on serverless (W-0007) | Decided (Connor, W-0300) | Item 3 |
| Email sending | Resend or Postmark SDK | Form notifications, upload link and confirmation emails | Connor | Legal call 10 |
| Upload storage and malware scan | storage SDK plus a scan service, or a vendor upload page | Starter pack free check (WEB-020) | Connor, with Daniel | Item 3, legal calls 10 and 11 |
| CRM | to be chosen | Where leads live | Connor, with Jorgen | Legal call 10 |
| Calendar booking | to be chosen (link out, not an embed, if possible) | The two Book a Time links | Connor, with Jorgen | Legal call 10 |
| Analytics | self-hosted Plausible or Umami script, or none | WEB-026, after consent rules (standards 5.13) | Connor | Legal call 7 |
| Image conversion | `sharp` (Apache 2.0), dev only | Team photos and assets to AVIF or WebP | Installed 0.35.6 (W-0171), `scripts/convert-team-photos.ts` | None |
| Performance checks in CI | `@lhci/cli` (Apache 2.0) | Lighthouse budget checks (section 12) | Approved (W-0171) | CI setup |
| Uptime and form health monitoring | a monitoring service | Alerts if the site or a form stops working | Daniel, with Connor | Hosting, launch runbook |
| CI | GitHub Actions (no package) | Runs the checks in section 9 on every push | Daniel, with Connor | Hosting decision |

### 11.5 Not Used, On Purpose

| Package | Why not |
|---|---|
| Three.js or any 3D library | The graphics are plain 2D canvas (`docs/home-hero.md`) |
| Motion (Framer Motion), React Bits | The motion we need is CSS and canvas; revisit only if a page needs it |
| shadcn/ui | Not needed at launch (ban 16) |
| TanStack Query, Zustand, Redux | No runtime server data and no global state on the site |
| Google Fonts, any CDN script | Self-hosted only (WEB-014) |
| `gray-matter` or other front matter parsers | Copy files keep their notes in fenced blocks, not front matter |
| Astro | Dropped for React Router (W-0003) |

## 12. Performance Budget and Hydration (W-0168)

**Hydration:** full hydration, React Router's normal mode (Connor, 2026-12-01). Pages are pre-rendered HTML, then React takes over the whole page. To keep that light:

- No client libraries beyond React, React Router, and the Lucide icons each page imports by name.
- Route code is split per page by default; each graphic is its own lazy chunk, loaded after first paint and only above 900px (`docs/graphics.md`), so phones never download it.
- Markdown tools run in loaders at build only and never ship (section 5).
- Nav links use `prefetch="intent"`, so the next page's code loads on hover or focus, within the budget.

**Budget** (per page, on a production build; fails the check if over, except main JavaScript, which warns; W-0178):

| Measure | Budget | How it's measured |
|---|---|---|
| LCP (Largest Contentful Paint) | 2.5 seconds or less | Lighthouse mobile preset (mid-range phone, slow 4G), and desktop |
| INP (Interaction to Next Paint) | 200 ms or less | Lighthouse timespan on menus and forms, then field data once analytics or the host's speed panel exists |
| CLS (Cumulative Layout Shift) | 0.1 or less | Lighthouse; graphic boxes and images have fixed sizes |
| Main JavaScript (gzipped) | 150 KB target, graphics excluded. **A warning, not a fail (W-0178):** going over is allowed when a page needs it, with a one-line reason in the commit body. The speed results (LCP, INP, CLS, Lighthouse) stay hard limits | Build output per route |
| Each graphic chunk (gzipped) | 40 KB or less | Build output |
| CSS (gzipped) | 30 KB or less | Build output |
| Fonts | the two variable files only, preloaded (section 8) | Network panel |
| Images | AVIF or WebP, `width` and `height` set, lazy below the fold; team photos 40 KB or less each at 2x (done: `npm run images` makes 320px WebP files of 4 to 9 KB from the PNGs) | Build output |
| Total transfer, first load | 500 KB or less, graphics excluded | Lighthouse |
| Lighthouse scores | Performance 90 or more on mobile; Accessibility, Best Practices, and SEO 100 | Lighthouse |

- `docs/ux-principles.md` line 45 ("under 0.4 seconds") becomes: any click or key press shows a visible response within 200 ms (the INP budget); line 18's Phase 5 deferral is replaced by this section.
- **Checked:** by hand with Lighthouse before each merge to main until CI exists; then `@lhci/cli` runs the budget in CI (section 11.4, needs Connor's approval). Image conversion uses `sharp` at build (section 11.4, needs approval).

## 13. SEO Build Rules (W-0169)

- **No trailing slash** (Connor, 2026-12-01): every route and internal link is `/pricing`, as in `docs/messaging/sitemap.md`. Host config sends `/pricing/` to `/pricing` with a 301 (section 10). A Vitest check fails on any internal link ending in `/` (except the home page `/`).
- **One canonical domain variable:** `SITE_URL` in `app/config/site.ts`, a placeholder (`https://example.invalid`) until the domain is picked (legal call 2). Every indexable page gets an absolute `<link rel="canonical">` and `og:url` built from it. A production build fails while `SITE_URL` is the placeholder.
- **sitemap.xml, generated:** `scripts/sitemap.ts` builds it at the build end from the pages pre-rendered from `app/routes.ts`, leaving out every page marked `noindex` (thank you pages, the upload page, the 404). `lastmod` is the date of the last commit to that page's copy file (matched by the Route line in its header), so the host's build needs the full git history, not a shallow clone. The build end also runs the launch link check: a production build fails on any internal link to a page or file the build didn't make, or one ending in `/`. No hand-kept sitemap (WEB-018).
- **robots.txt, generated:** production allows everything and lists the sitemap URL. Any preview or non-production build writes `Disallow: /`, and host config adds `X-Robots-Tag: noindex` there, so previews never get indexed (WEB-019).
- **Meta:** every indexable page has a unique title (`Page | Countersign`) and a meta description from its copy file. A production build fails if an indexable page has none, and warns above 160 characters. The 20 article pages still need theirs (Jorgen).
- **Structured data (JSON-LD):** Organization on the home page (name, URL, and later logo and LinkedIn page, once WEB-004 and WEB-005 land); Article on each article page (headline, description, date published and updated, author, publisher). Built by one helper (`app/components/JsonLd.tsx`) from our own build-time data only, with `<` escaped. Rendering JSON inside a `<script type="application/ld+json">` needs raw text in React, which is the one narrow exception to standards 3.6 `[CONFIRM Connor: allow this exception, or skip structured data at launch]`. Data blocks don't run as script, so the CSP needs no change.
- **Real 404 status:** the pre-rendered `404.html` (the NotFound artboard) is served with HTTP status 404 for any unknown path, by host config (section 10). A Playwright test against the static test server (`scripts/serve-static.ts`) checks the status code, not just the page text.
- **Other:** `<html lang="en">`; no `hreflang` (English only); Open Graph title, description, and a default share image once WEB-004 lands.

## 14. Tagged PDFs (W-0169)

The eight PDFs (four access guides, four datasheets) are untagged today, so screen readers can't move through them by heading or table.

- **Change:** `docs/messaging/_tools/` `build_guides.py` (line 179) and `build_datasheet.py` (line 22) call Playwright's `page.pdf()`; add `tagged=True` and `outline=True`. Chromium then writes the structure tree from the HTML.
- **The HTML has to earn the tags:** `<html lang="en">`, a `<title>` matching the PDF's title, one h1 and ordered headings, real `<table>` header cells (`<th scope>`), alt text on every meaningful image and empty alt on decorative ones, and a reading order that follows the source order.
- **Check:** veraPDF with the PDF/UA-1 profile on every rebuilt PDF, plus PAC (the free Windows PDF checker) once on Connor's PC before launch. Fix what's in our control; log anything Chromium's tagging can't reach as a known gap in the accessibility statement.
- **Also on every PDF:** the trademark and copyright footer (L-028).
- **When:** a small builder change in its own commit (Claude), then a rebuild and check of all eight; it can run any time before launch and doesn't block Phase 4.

## 15. Host Launch Checklist (Security Assessment Finding 11, W-0273)

Things only the real host can prove, so each is checked on the first preview deploy and again on the live domain before launch. **Owner: Daniel, with Connor.** Section 10's headers are checked at the same time. Source: `docs/security-assessment-2026-12-04.md` Finding 11 (ASVS 13.4.1, 13.4.3, 13.4.5; Top 10 A02). Already verified on the local static server (`scripts/serve-static.ts`): no source maps, path traversal blocked, no listing under `/assets/`, TRACE and POST to a page get 405.

| Item | Rule | How to check on the host |
|---|---|---|
| Deploy `build/client` only | The pages and assets come from `build/client`. `build/server/index.js` is the pre-render bundle and holds about 100 internal decision references and copy notes, so it never ships as a file. The form functions deploy as their own server functions, built from `app/forms`, not by publishing `build/server` | List the deployed files in the host's dashboard; `GET /build/server/index.js`, `/server/index.js`, and `/index.js` answer 404 |
| No source maps | None in the build (`.map` files absent) | `GET` a hashed script's and a hashed stylesheet's name plus `.map` answers 404 |
| Trailing slash can't redirect off-site | The host's rule sends `/path/` to `/path` on our own domain only (site-stack 13); the local server is safe | `GET //evil.example/`, `/%2F%2Fevil.example/`, and `/\evil.example/` never answer with a `Location` on another host |
| No directory listing | Folders never list their files | `GET /assets/` and `/assets/fonts/` answer 404 |
| Unknown paths get `404.html` with a 404 status | Never a 200 with the 404 page, never Home | `GET /no-such-page` answers 404 with the Page Not Found text |
| Methods | Pages answer GET and HEAD only; TRACE and other methods are refused; form functions answer POST only (standards 4.2) | `TRACE /` and `POST /` answer 405 (or the host's 4xx); `GET /api/forms/demo` answers 405 |
| No stack details | No `Server` or `X-Powered-By` header, debug off, no framework error pages (standards 5.9) | Read the headers on a page, a 404, and a form 400 |
| SPF, DKIM, DMARC | Set for the sending domain before any form email goes out. DMARC starts at `p=none` with reports, then moves to `p=quarantine` or `p=reject` after a monitoring period with no legitimate mail failing. This also limits Finding 1 (no one else can send as us) | Check the DNS records with the email provider's checker; send a test confirmation and read its authentication results |
