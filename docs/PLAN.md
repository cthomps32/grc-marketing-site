# Marketing Website Plan

**Purpose:** the plan for the public marketing site. It covers what the site needs, the decisions made so far, and the order we build it in. Read this before any website work.

**Status:** planning, no code yet. **Last updated:** 2026-11-25 (starter pack as a free SoD check, W-0078 and W-0082; four ERPs ready at launch, W-0084; Pricing dropdown, W-0085).

**Scope of this folder:** everything for the site (code, planning docs, and the conflicts exported for the starter pack check) lives in this repo, grc-marketing-site (`website/` before the repo split, 2026-11-29), kept separate from the ruleset work. The check uses exported copies of finished rules, never live links into `systems/` or `ruleset-mapping/`.

**Checklist items this covers:** WEB-001 to WEB-019, plus PRV-015 (privacy policy), PRV-016 (terms) and PRV-017 (cookie settings). The checklist stays the source of truth for each item. This doc is the build plan that ties them together.

---

## 1. What the site has to do

1. Explain what the company does: access control software for ERP and business systems, built to read any ERP in the long run, with four ERPs ready at launch (NetSuite, Oracle Fusion Cloud, Microsoft Dynamics 365 Business Central, and SAP Concur; W-0073, W-0084). Sensitive Access (SA) and Segregation of Duties (SoD) reporting launch first, with User Access Reviews (UAR) after (Connor, 2026-11-25, matching root `CLAUDE.md`). The site is written as if the full tool is built and goes public only once we can onboard companies and the software works for several ERPs (W-0023).
2. Prove we know this space better than the big vendors, by showing real work instead of making claims.
3. Collect leads through a system-based lead magnet and a short demo form (WEB-010).

## 2. Decisions so far

| Decision | Call | Date |
|---|---|---|
| Placeholder company name | **Countersign** (a countersignature is a second person approving, which is SoD in one word). Can change later. Jorgen leads brand, so he should weigh in. Trademark search is still owed (WEB-002). | 2026-11-24 |
| Domain | None bought yet. Use a placeholder in code and config only. | 2026-11-24 |
| Palette | **Plum Dusk** (section 5, W-0029; replaced Ink and Brass, W-0002, on 2026-11-25) | 2026-11-24 |
| Site framework (WEB-001) | **React Router (framework mode) + TypeScript**, with pages pre-rendered to static HTML for SEO. Replaces Astro as the candidate. | 2026-11-24 |
| Lead magnet | Starter pack: a free check of 20 key access risks on the visitor's own export, with a 30-minute results call (section 6, W-0078; replaces the emailed five-rule pack) | 2026-11-25 |
| Unmapped systems | We onboard any system a company wants, at a large discount, if they work with us as a design partner (section 6) | 2026-11-24 |
| Figma | Dropped for v1. No one on the team uses it. | 2026-11-24 |
| Styling | **Tailwind CSS v4**, its theme built from `docs/design-tokens.md`; only brand colors and the token spacing exist (W-0154, `docs/site-stack.md`) | 2026-12-01 |
| Bot protection (WEB-011) | Hidden honeypot field plus rate limits, server-side validation and length limits. No third-party script, so nothing extra to approve under WEB-014. | 2026-11-24 |
| Site log | The site gets its own `website/PROJECT_LOG.md`, separate from the main project log | 2026-11-24 |
| Icons | Lucide for plain UI icons, used sparingly, plus one small custom set for key moments, drawn on Lucide's grid and stroke so they read as one family. Standards 3.13 updated (v0.17). | 2026-11-24 |
| Launch framing | Copy is written for the launch site with the full tool built; every claim not yet true is tagged [LAUNCH CHECK] and must be proven or cut before publishing (W-0023) | 2026-11-25 |
| Book a Demo | Its own `/demo` page; a sticky header keeps the button on screen everywhere; the Contact page has one too (W-0024) | 2026-11-25 |
| Pricing | Four tiers priced by users in scope, core ERPs, and secondary ERPs (secondary at about 40% of a core ERP): Essentials from $24,000, Professional from $54,000, Enterprise from $110,000, Enterprise Intelligence (AI insights, the anchor) from $185,000 a year; add-ons for extra ERPs, users, and hours; list price on the page, discounts in sales only (W-0094, from Connor's pricing research doc). Replaces W-0026's placeholders | 2026-11-26 |
| Design partners | Proposed: up to five at a time, 80% off the first year of software once their ruleset and reporting pass our acceptance check, nothing for the software before that; they give an export, a monthly feedback call in year one and, only with written approval, a logo and quote (W-0025) | 2026-11-25 |
| Form data | Retention windows and a monthly purge job in `docs/form-data-retention.md` (W-0027) | 2026-11-25 |
| Fonts | Open-source only, self-hosted: Fontsource or Fontshare's SIL-licensed families (W-0028) | 2026-11-25 |
| UX laws | Every page follows the 19 UX laws in `docs/ux-principles.md`, with a review checklist for Phase 5 (W-0030) | 2026-11-25 |

## 3. How we stand out (from competitor research, 2026-11-24)

- Big vendors (Pathlock, Delinea Fastpath, SafePaaS) all lead with "unified, AI-native platform" plus logo walls. We can't win on logos, so we win on being specific and honest.
- Public reviews of the big tools mention false positive SoD conflicts and a lot of time customizing rules before they're usable. Our angle: rules built by auditors (CIA plus CISSP), mapped down to the object, shipped with the reasoning documented, usable out of the box.
- ERP Risk Advisors sells rules content and assessments. We sell the content and the software together.
- Consulting hours built into the contract.
- Every claim on the site gets proof next to it: counts, a methodology page, or the report fields and rule names (W-0074).

Flexagon turned out to be mostly a DevOps company (FlexDeploy), so it's a side reference, not a direct competitor.

## 4. Pages for v1

| Page | Checklist | Notes |
|---|---|---|
| Home | WEB-006, WEB-010 | Clear value statement, primary "Book a Demo" button, the starter pack check, the report fields and rule names (W-0074) |
| Product | WEB-006 | SA and SoD reporting first, access reviews after (W-0023); built to read any ERP (W-0046) |
| How We Map | WEB-008 | Ruleset methodology. Our real product demo until the app exists |
| Solutions | WEB-006 | Four jobs: SOX ITGC access testing, access cleanup and role redesign, sensitive access and least privilege, audit and IPO readiness (W-0046) |
| ERP Systems (`/erp-systems`) | WEB-006 | Each system's stage in five plain labels (W-0021) |
| Resources | WEB-008, WEB-010 | Starter packs, the two extras, How We Map, a glossary (W-0046) |
| Pricing | WEB-006, PRD-027 | Plan ladder plus one comparison table, never three cards; placeholder plans (W-0026) |
| Who We Are (`/who-we-are`) | WEB-006 | Our story, and Connor, Daniel and Jorgen with real titles, photos and credentials; Security and Contact sit under this tab (W-0043) |
| Security and trust | WEB-007 | Only what's true today |
| Contact | WEB-017 | Role-based mailboxes, a PO box or virtual office address, and a Book a Demo button. No personal emails or phones |
| Book a Demo (`/demo`) | WEB-010 | The demo request form; every Book a Demo button lands here (W-0024) |
| Lead magnet and thank you | WEB-010, WEB-016 | Thank you pages are noindex and out of the sitemap |
| Privacy, Terms, Accessibility statement | PRV-015, PRV-016, FE-016 | Real business info only, no placeholders at launch |
| 404 | WEB-009 | Real 404 status, links to Home and Contact |

**The demo problem:** the app doesn't exist yet. Home shows the report fields and seven rule names, with no rule detail, to protect our IP (W-0074); it replaced the interactive rule sample. Synthetic data only in any screenshot or demo (SEC-007). Real product screens from a synthetic tenant replace the mockups once the software exists (WEB-008).

## 5. Brand basics (WEB-003)

**Palette: Plum Dusk** (W-0029, 2026-11-25). Connor's call, sampled from a reference screenshot he liked; it replaces Ink and Brass (W-0002). We take the colors only, not the reference site's layout or imagery.

| Token | Hex | Role |
|---|---|---|
| Night | `#1A0820` | Main text on paper; background of dark sections |
| Plum | `#541740` | Headings and brand surfaces on paper; a lighter dark surface inside night sections |
| Raspberry | `#A63B5B` | The main action (Book a Demo) only, with white text |
| Ochre | `#B98047` | Accent on night only: rule lines, small labels, the Medium ranking |
| Orange | `#DA5431` | Accent on night; the High ranking; large text or graphics on paper only |
| Red | `#C64042` | The Critical ranking badge (white text) and error icons only |
| Paper | `#FBF1EE` | Main background (a warm blush white) |
| Ochre dark | `#8A5A2B` | Ochre for text and links on paper |
| Orange dark | `#B03E1C` | Orange for text on paper |
| Red dark | `#A8312F` | Error text on paper |

**Contrast checks (WCAG 2.2 AA: 4.5:1 for normal text, 3:1 for large text and UI parts), measured 2026-11-25:**

- Night on paper 17.2:1, plum on paper 12.0:1, raspberry on paper 5.6:1: pass.
- White on raspberry 6.2:1: pass (button text). Raspberry against night 3.1:1, but 2.2:1 against plum: so every button on a dark section gets a 1 px paper ring (W-0033).
- Ochre on night 5.7:1, orange on night 4.8:1: pass.
- Ochre dark on paper 5.3:1, orange dark 5.3:1, red dark 6.0:1: pass.
- **Fails, never use for normal text:** ochre on paper (3.0:1), orange on paper (3.6:1), red on paper (4.49:1, just under); raspberry, red or plum text on night (3.1:1, 3.8:1, 1.4:1); white on orange (4.0:1) or white on ochre (3.4:1).

**Ranking badges** (finding and product screens), always with the word on the badge (never color alone, standards 3.17): Critical, white on red (5.0:1); High, night on orange (4.8:1); Medium, night on ochre (5.7:1); Low, white on plum (13.4:1).

**Page rhythm (W-0031):** dark hero and dark closing section, light paper sections in between.

**Gradients:** one subtle night to plum gradient is allowed on dark sections. No glow, no orbs, no purple to blue (bans 1 and 17).

Fonts, the logo, the dark mode palette and a one-page brand guide come in Phase 3. The UX laws in `docs/ux-principles.md` apply to every page.

## 6. Lead magnet: system starter packs

The starter pack is a free access risk check on the visitor's own data (W-0078, W-0082, W-0099). Every word of the flow is in `docs/messaging/lead-magnet.md`; the build item is WEB-020.

- **Form fields (4, matching WEB-010):** name, work email, company, and a "Which system?" dropdown. Everything else is optional. Button: Request My Access Risk Check.
- **What happens next:** within one business day a person on the team emails, from sales@, a secure upload link (encrypted, expires in 7 days, malware scan, strict file validation), what to export, and a link to book a 30-minute results call.
- **What we run:** 20 key access risks (sensitive access and SoD) from the system's ready ruleset, against the visitor's export, picked to read much the same across ERPs (W-0099). On the call: counts of users and roles with Critical and High risk access, using an internal deck per ERP.
- **What they get:** a walkthrough on the call (who holds both sides of each conflict, through which roles, and what to fix first) and the results as a PDF, sent by a secure, expiring link, never as an attachment.
- **Their data:** used only for the check; the export and results are deleted within 60 days of the upload (`docs/form-data-retention.md`); NDA on request.
- **Extras:** the UAR readiness checklist and a sample access review report are built before launch and get their own opt-in checkboxes, sent with the upload link email, so each piece keeps its value.
- **Dropdown:** Ready systems only, with a note under the field pointing other systems to the design partner offer (W-0100, replaces W-0044).
- **"Other" reply:** says clearly that we'll onboard any system they care about, at a large discount, if their company works with us as a design partner. It doubles as research on which system to map next.
- **Privacy:** lead data and prospect exports go in the PII inventory (PRV-001). Marketing emails need opt-in consent and an unsubscribe link (CAN-SPAM, GDPR).
- **Where the conflicts come from:** a script exports the 20 key risks from each system's finished release into `lead-magnets/`. It only reads finished releases and never writes to `systems/`.

## 7. Banned patterns

These are hard rules in `CLAUDE.md`, so every session follows them. That file also bans scroll-triggered reveals and stock or AI-generated photos of people.

1. Purple to blue gradients
2. 3 feature cards in a row
3. Fake testimonials (and no quotes or logos without written approval, WEB-008)
4. Cursor-following beams
5. Empty bento grids
6. Generic 3-tier pricing
7. Low contrast dark mode
8. Inconsistent spacing
9. Vague button labels
10. No real product demo
11. Claims without proof
12. Forms asking for too much info
13. Badges above headlines
14. Em dashes, anywhere
15. Lucide icons everywhere
16. Untouched shadcn/ui
17. Glowing background orbs
18. No privacy policy
19. No terms and conditions
20. "It's not X, it's Y" copy
21. Sparkle icons everywhere
22. Glassmorphism everywhere
23. Pointless terminal windows
24. Emoji in every headline
25. Keyboard-unfriendly forms
26. Broken third-party embeds
27. Placeholder business info at launch

## 8. Build phases

Each phase starts with a short plain English plan and Connor's go-ahead.

| Phase | What | Simple version |
|---|---|---|
| 0. Decisions | Name, palette and lead magnet (done). Domain, hosting and pricing approach still open | Pick the store's name before making the sign |
| 1. Tools (done 2026-11-24) | Taste skill, Emil Kowalski's design skill, Playwright CLI, all pinned and listed in `docs/TOOLS.md` (DEV-020) | Put the right tools in the toolbox |
| 2. Messaging | Positioning, sitemap, real copy for each page, and a proof inventory (what we can honestly show today) | Write what the sign says before picking colors |
| 3. Design (in progress 2026-11-25: Design System and Home and Pricing mockups made, W-0033; waiting on Connor's review) | Connor's screenshot (colors and UX principles) scoped first; then fonts, logo, dark mode, spacing scale, brand guide; homepage and one inner page mocked up in Claude Design and approved. Each design task starts from `design-resources.md` section G | Decide the look and the rules for using it |
| 4. Build | Scaffold, then page by page in small commits (about 100 lines each) | Turn the approved designs into a working site |
| 5. Quality | WCAG 2.2 AA (axe in Playwright plus manual keyboard and screen reader passes), visual checks at 3 screen sizes, Core Web Vitals, security headers, banned-pattern sweep (WEB-014) | Test it like a picky customer and an auditor would |
| 6. Launch | Domain, company email with SPF, DKIM and DMARC (WEB-005), legal pages reviewed by a lawyer, analytics live on day one (WEB-015) | Make it official and safe to open to the public |

**Rules from the checklist and standards to remember:** no scroll-triggered fade-ins or slide-ins (standards 3.18); fonts, icons and scripts self-hosted (standards 3.x, WEB-014); a one-line notice under each form saying what we collect and why, linked to the privacy policy (WEB-010); any design partner quote must disclose the discount (WEB-008, FTC 16 CFR 465); the footer carries the legal entity, year, accessibility statement, subprocessor list, business address and privacy@ (WEB-006).

**Build machine:** Phase 4 runs in Claude Code on Connor's PC (W-0152). The repo lives outside OneDrive (`C:\Users\Connor Thompson\repos`), so `node_modules` needs no sync exclusion; it's in `.gitignore`. The stack, template rules, and dependency list are in `docs/site-stack.md`.

## 8a. Inspiration

The root `design-resources.md` holds every design resource, including the inspiration sites (section F: Supahero, Fontshare, 21st.dev, Originkit, Kawai text animations, MotionSites) and which to open first for each UI task (section G). References only: no code, font or prompt goes in without the checks in its rules 7 to 9 (W-0022).

## 9. Open questions

1. Hosting: AWS, the same account as the app (decided 2026-12-14, W-0297; Daniel makes cloud calls with Connor; feeds INF-001)
2. Form back end and email service: Resend or Postmark, and where leads are stored (CRM or a simple table, WEB-010)
3. Pricing page approach (PRD-027). **Four-tier model and list prices set 2026-11-26 (W-0094) from Connor's research; revisit after the first five to ten deals.** The checklist's lean is tiered pricing with a higher top tier (including AI analysis) as a price anchor, sales-led only with no self-serve checkout. That fits, as long as the page doesn't look like a generic 3-tier table: for example, plans described by what each one covers, with "talk to us" for the price and a clear list of what drives it (pricing metric still open).
4. Design partner discount: proposed terms in W-0025 (80% off year one of software). Connor, Daniel and Jorgen to agree before launch.
5. Which systems the starter pack check runs on at launch: every Ready system (NetSuite, Oracle Fusion Cloud, Microsoft Dynamics 365 Business Central, and SAP Concur, W-0084); NetSuite is the only one signed off today
