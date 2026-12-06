# Sitemap (v1)

**Purpose:** every v1 page from `docs/PLAN.md` section 4, what each page is for, its one main action, and its sections in order. Page copy lives in `pages/`, one file per page. Phase 3 designs from this file; Phase 4 builds routes from it.

**Status:** Phase 2 draft, 2026-11-24; Connor's answers applied 2026-11-25 (W-0023 to W-0028); Planned nav pages built in batches from 2026-11-26 (W-0111 to W-0119); six-tab nav, Title Case headings and ERP-agnostic framing applied 2026-11-25 (W-0042 to W-0044, W-0046). Written for the launch site, with the full tool built (Q-08 B).

---

## Site-wide

**Main action everywhere:** **Book a Demo** (WEB-010), worded the same in the nav, each hero and each page's close. It goes to its own page, `/demo` (Connor, Q-06 B). **The header is sticky**, so its Book a Demo button is on screen at all times on every page, phones included; the Contact page carries its own Book a Demo button too.

**Second action (home, product, how we map, solutions, ERP systems, and resources only):** **Get a Starter Pack**, to `/starter-pack`, in Title Case (Connor, 2026-11-25, W-0074). Every button on the site is in Title Case (W-0083). The visitor picks the system on the form (W-0044, W-0046).

**Header nav (sticky, W-0043):** six tabs, then the Book a Demo button, all in Title Case (W-0034). Every tab opens a dropdown menu, with **one link per page** (Connor, 2026-11-26, W-0120): where several links opened the same page, one stays under the clearest name. Pricing's dropdown holds Plans and Pricing Questions, which has its own page (W-0120; replaces W-0085's section links). Each dropdown is link columns plus a side card with Book a Demo (common B2B pattern). The tab label opens the menu; the menu's first link goes to the tab's own page.

| Tab | Dropdown links (columns) | Side card |
|---|---|---|
| Product | **Product:** Product Overview (`/product`); User Access Reviews (`/product/access-reviews`, tagged After launch). **How It Works:** How We Build Rulesets (`/product/how-we-build-rulesets`, W-0134); Integrations: API and Upload (`/product/integrations`); Report Audit Trail (`/product/audit-trail`) | Book a Demo |
| Solutions | **By Job:** Solutions Overview (`/solutions`, the four jobs; nav line "Fewer access risks, cleaner audits, and faster compliance", W-0145); Access Control Problems We Solve (`/solutions/problems`, W-0103); IPO Readiness (`/solutions/ipo-readiness`, W-0122); SOX Access Testing (`/solutions/sox-access-testing`, W-0122). **By Team:** Internal Audit (`/solutions/internal-audit`); IT Audit (`/solutions/it-audit`); SOX and Compliance (`/solutions/sox-compliance`); Security and IAM (`/solutions/security-iam`); ERP and Finance Systems Teams (`/solutions/finance-systems`); For Audit and Advisory Firms (`/solutions/audit-firms`, W-0122) (W-0114) | Book a Demo |
| ERP Systems | **ERP Systems** (one column, W-0267, W-0276): ERPs We Currently Cover (`/erp-systems/covered`); ERP Systems Overview (`/erp-systems`); Ruleset Release Notes (`/erp-systems/release-notes`, a public summary of each release, full notes for customers only); Request a System (`/erp-systems/request`) | Book a Demo |
| Resources | **Free Tools:** Starter Pack (`/starter-pack`); Access Control Self-Check (`/resources/self-check`, W-0122); Resources Overview (`/resources`: the three extras and the glossary, W-0120). **Learn:** Articles (`/resources/articles`); ERP Access Guides (`/resources/erp-access-guides`); Training and Docs (`/resources/training`) (W-0118); How to Choose Access Control Software (`/resources/buyers-guide`, W-0122). How We Build Rulesets sits under Product only (W-0120) | Book a Demo |
| Pricing | **Plans:** Plans (`/pricing`). **More:** Pricing Questions (`/pricing/questions`) (W-0120) | Book a Demo |
| Who We Are | **Company:** Our Story and Team (`/who-we-are`); News (`/who-we-are/news`); Partners (`/who-we-are/partners`, W-0122); Contact (`/contact`). **Trust:** Security (`/security`); Trust Center (`/trust`, RSK-008) (W-0119) | Book a Demo |

```
Draft nav for launch in two to three months (Connor, 2026-11-25, W-0087), on the "Nav: desktop" artboard (click a tab).
[Planned] pages are written and built before launch, or their links come off the menu; none is in the build until its
copy file exists. Each column is a short list of links with a one-line description, never cards (ban 2).
```

```
Menus open on click or Enter and Space, close on Escape and on focus leaving the menu, with aria-expanded on the tab
(WCAG 2.2 AA; standards 3.13). No hover-only menus: hover may open them on desktop, but click and keyboard always work.
Phones: one menu button opens a full-height panel with each tab as an expanding group; Book a Demo stays in the header.
SafePaaS is the model for the menus' structure and feel only; nothing is copied and it is never named (W-0045).
```

**Footer (WEB-006):** Product, How We Build Rulesets, Solutions, ERP Systems, Resources, Pricing, Who We Are, Security, Contact (Title Case, W-0034); Privacy, Terms, Accessibility, Subprocessors, Cookie settings (only if PRV-017 needs it); the legal row: © 2026 [TBD legal entity name]; [TBD business mailing address]; privacy@[TBD domain]. No sign-off line. Under the links, two lines (legal review L-011, L-027, W-0149): the trademark and non-affiliation line naming Oracle (NetSuite, Oracle Fusion Cloud), SAP (SAP Concur), and Microsoft (Business Central), plus "other product names are trademarks of their owners"; and "Countersign is not a CPA firm and does not perform audits, reviews, compilations, or other attest services."

**Legal pages on the canvas (W-0150):** Privacy, Terms, Subprocessors, Accessibility, and Free Access Risk Check Terms now have artboards (row at y 55700), rendered from their copy files by `_tools/legal-fixes/gen_legal_artboards.py`, and every footer and form privacy line links to them.

**Headings:** every heading on every page, the h1 included, is in Title Case (W-0042). We follow Chicago style: capitalize every word except articles (a, an, the), coordinating conjunctions (and, but, or, nor, for, so, yet) and prepositions (of, to, in, on, for, with and the like), unless the word comes first, last or after a colon. Product names and acronyms keep their own spelling (NetSuite, SoD, ERP).

**Page titles:** `Page | Countersign` (standards 3.15; the site is one section, so the middle part is dropped). Each page file carries its title and a meta description of 150 to 160 characters (standards 3.16).

## Pages

| # | Route | Page | Purpose | One main action | Indexed |
|---|---|---|---|---|---|
| 1 | `/` | Home | Say what we make and for whom in five seconds; show real proof (the report fields and rule names, W-0074) | Book a Demo | Yes |
| 2 | `/product` | Product | What the software does (SA, SoD, access reviews), for any ERP with a finished ruleset | Book a Demo | Yes |
| 2a | `/product/integrations` | Integrations: API and Upload | The two ways data gets in (read-only API or upload), what we read and never read, and how files are checked (W-0111) | Book a Demo | Yes |
| 2b | `/product/audit-trail` | Report Audit Trail | What the audit trail on every report holds, the seal that shows any later change, and why testers need it (RPT-012, RPT-013, W-0111, W-0124) | Book a Demo | Yes |
| 2c | `/product/access-reviews` | User Access Reviews | Access reviews at the entitlement level; ships after launch, cut or relabel if not built (Q-09 C, W-0111) | Book a Demo | Yes |
| 3 | `/product/how-we-build-rulesets` | How We Build Sensitive Access and SoD Rulesets (W-0134) | The method: our real demo until the app exists | Book a Demo | Yes |
| 3a | `/solutions` | Solutions | Fewer access risks, cleaner audits, and faster compliance (W-0043, W-0046) | Book a Demo | Yes |
| 3b | `/solutions/problems` | Access Control Problems We Solve | The seven problems, each with how we solve it and its proof; Home links here from its summary (W-0103) | Book a Demo | Yes |
| 3h | `/solutions/ipo-readiness` | IPO Readiness | Five steps to ready ERP access controls before the first SOX year, the timing with sources, and a blank worksheet; Solutions' IPO row links here (W-0122) | Book a Demo | Yes |
| 3i | `/solutions/sox-access-testing` | SOX Access Testing | What testers ask when they test ERP access and SoD as SOX ITGCs, and how each finding answers it; Solutions' SOX ITGC row links here; never claims auditor acceptance (W-0122) | Book a Demo | Yes |
| 3j | `/solutions/audit-firms` | For Audit and Advisory Firms | External audit and advisory firms: read the rules, the method, and the release notes before relying on a report; Talk to an Auditor second (W-0121, W-0122) | Book a Demo | Yes |
| 3c | `/solutions/internal-audit` | Internal Audit | Chief audit executives and internal audit directors: defensible rules, evidence, one method, a management summary, list pricing (W-0114) | Book a Demo | Yes |
| 3d | `/solutions/it-audit` | IT Audit | IT audit managers and seniors: findings that show their work, conflicts they can act on, sensitive access, release-tied rules, reviews (W-0114) | Book a Demo | Yes |
| 3e | `/solutions/sox-compliance` | SOX and Compliance | SOX program and compliance managers: the same report every run, remediation tracked, covered risks cleared, a ready ruleset, reviews (W-0114) | Book a Demo | Yes |
| 3f | `/solutions/security-iam` | Security and IAM | CISOs and IAM leads: ranked sensitive access rules, the exact entitlement, each ERP on its own terms, read-only connection, data handling (W-0114) | Book a Demo | Yes |
| 3g | `/solutions/finance-systems` | ERP and Finance Systems Teams (W-0136) | Controllers, CAOs, and ERP owners: rules the ERP lacks, findings by role and owner, rerun after a fix, mitigating controls, consulting hours (W-0114) | Book a Demo | Yes |
| 4 | `/erp-systems` | ERP Systems | Each system's stage, labeled plainly; the proof for the any-ERP line (W-0046) | Book a Demo | Yes |
| 4a | `/erp-systems/netsuite` | Oracle NetSuite | How NetSuite grants access, what the ruleset covers, one rule explained, the release, data in, the guides; real counts in the band (W-0117) | Book a Demo | Yes |
| 4b | `/erp-systems/sap-concur` | SAP Concur | The same shape for SAP Concur; counts [TBD] until sign-off (W-0117) | Book a Demo | Yes |
| 4c | `/erp-systems/fusion-cloud` | Oracle Fusion Cloud | The same shape for Fusion Cloud; counts [TBD] until sign-off (W-0117) | Book a Demo | Yes |
| 4d | `/erp-systems/business-central` | Business Central | The same shape for Business Central; counts [TBD] until sign-off (W-0117) | Book a Demo | Yes |
| 4e | `/erp-systems/release-notes` | Ruleset Release Notes | A public summary of each release; full notes are for customers only (W-0087) (W-0117) | Book a Demo | Yes |
| 4f | `/erp-systems/request` | Request a System | Four-field form with the system typed in, and the design partner path (W-0112) (W-0117) | Send System Request | Yes |
| 4g | `/erp-systems/covered` | ERPs We Currently Cover | A plain list of every covered ERP, linking each one that has a page (W-0267, W-0276) | Book a Demo | Yes |
| 5 | `/pricing` | Pricing | Placeholder plans as a plan ladder plus one comparison table, never three cards (W-0026) | Book a Demo | Yes |
| 5f | `/pricing/questions` | Pricing Questions | The six pricing questions, moved from Pricing word for word (W-0120) | Book a Demo | Yes |
| 5a | `/resources` | Resources | The starter pack check, the three extras, How We Build Rulesets, and a glossary (W-0046, W-0078) | Get a Starter Pack | Yes |
| 5b | `/resources/articles` | Articles | The 20 articles by topic, five topics with four ERP versions each; one page per article under it (W-0111, W-0118) | Book a Demo | Yes |
| 5c | `/resources/erp-access-guides` | ERP Access Guides | Each ERP's five articles under its own tab; each ERP page links here (W-0118) | Book a Demo | Yes |
| 5d | `/resources/training` | Training and Docs | Free guides (export steps per ERP, how to read a finding, a mitigating control worksheet, the UAR checklist) and what customers get (W-0118) | Book a Demo | Yes |
| 5e | `/resources/articles/<erp>-<topic>` | Article pages | One per article; NetSuite Access Model (`/resources/articles/netsuite-access-model`) is the template, read from its file in `articles/` (W-0112, W-0118) | Book a Demo | Yes |
| 5g | `/resources/self-check` | Access Control Self-Check | A free, ungated 20-question checklist scored in the browser, nothing sent or stored; the step before the Starter Pack (W-0122) | Get a Starter Pack | Yes |
| 5h | `/resources/buyers-guide` | How to Choose Access Control Software | Ten questions to ask any SoD vendor, each with how we answer it and its proof; names no competitor (W-0015, W-0122) | Book a Demo | Yes |
| 6 | `/who-we-are` | Who We Are | Our story and the team, with credentials and links to check them; Security and Contact sit under this tab (W-0043) | Book a Demo | Yes |
| 6a | `/who-we-are/news` | News | Company news, newest first, grouped by month; every item [CONFIRM] before launch (W-0111, W-0119) | Book a Demo | Yes |
| 6b | `/who-we-are/partners` | Partners | Become a Partner for consultants, implementers, and audit and advisory firms; four-field form; no partner list until one signs (W-0122) | Send Partner Request | Yes |
| 7 | `/security` | Security | What's true today about data and security, and what we're working toward | Email the Security Team | Yes |
| 7a | `/trust` | Trust Center | The security documents, a dated Updates list (true items only), and one request form for every document; SOC 2 as a roadmap item only; links to Security for the controls (W-0112, W-0119, W-0122) | Book a Demo | Yes |
| 8 | `/contact` | Contact | Role mailboxes and the mailing address | Book a Demo | Yes |
| 8a | `/demo` | Book a Demo | The demo request form (Connor, Q-06 B) | Send Demo Request | Yes |
| 8b | `/talk-to-an-auditor` | Talk to an Auditor | A 30-minute call with a certified internal auditor; four-field form, system typed in; linked from IT Audit, Internal Audit, and Audit Firms only, not the nav (W-0121) | Send Call Request | Yes |
| 9 | `/starter-pack` | Starter pack | The lead magnet: a free check of 20 key access risks on the visitor's own export, with a 30-minute results call; export and results deleted within 60 days (W-0078, W-0082) | Request My Access Risk Check | Yes |
| 10 | `/thank-you/demo` | Demo thank you | Confirm the request; what happens next; booking link | Book a Time | No (noindex, not in sitemap) |
| 11 | `/thank-you/starter-pack` | Starter pack thank you | Confirm the request; say the upload link email comes within one business day (or when the ruleset is ready); next step | Book a Demo | No (noindex, not in sitemap) |
| 11a | `/thank-you/system-request` | System request thank you | Confirm the request; reply within one business day; links to How We Build Rulesets and the terms (W-0117) | Book a Demo | No (noindex, not in sitemap) |
| 11b | `/thank-you/auditor-call` | Auditor call thank you | Confirm the request; reply within one business day; booking link (W-0121) | Book a Time | No (noindex, not in sitemap) |
| 11c | `/thank-you/partner` | Partner thank you | Confirm the request; reply within one business day (W-0122) | See How We Build Rulesets (link) | No (noindex, not in sitemap) |
| 11d | `/thank-you/security-documents` | Security documents thank you | Confirm the request; reply within one business day; NDA first for the pen test summary (W-0122) | Book a Demo | No (noindex, not in sitemap) |
| 12 | `/privacy` | Privacy policy | PRV-015 | none | Yes |
| 13 | `/terms` | Terms | PRV-016 | none | Yes |
| 14 | `/accessibility` | Accessibility statement | WCAG 2.2 AA commitment and how to report a problem (FE-016) | Email the accessibility report address | Yes |
| 15 | `/subprocessors` | Subprocessors | PRV-004 list, its own short page linked from the footer and the privacy policy (Claude's call at Connor's request, Q-07) | none | Yes |
| 15a | `/starter-pack/terms` | Free Access Risk Check Terms | Processing terms the uploader accepts before uploading (legal review L-007, W-0149); linked from the starter pack page and upload email | none | Yes |
| 15b | `/starter-pack/upload` | Upload Your Reports | The starter pack upload page, reached only from the upload link email; terms box, CSV upload, and every state (`pages/starter-pack-upload.md`, `docs/forms.md` section 9, W-0161). No artboard yet | Upload My Reports | No (noindex, not in sitemap) |
| 16 | (any unknown URL) | 404 | Keep the visitor; real 404 status (WEB-009) | Book a Demo (and See How We Build Rulesets, answer 37) | No |

Pages 12 to 15 are legal pages. Their copy comes from counsel and the privacy work (PRV-001, PRV-003, PRV-004), not from Phase 2. Drafts for counsel are in `pages/` (`privacy.md`, `terms.md`, `subprocessors.md`, `accessibility.md`, `starter-pack-terms.md`, W-0149), each with an artboard (W-0150).

## Sections in order

### 1. Home (`pages/home.md`)
1. Hero: the category h1 ("Sensitive Access and SoD Reporting for ERP Systems", W-0076), sub-line on findings traced to user, role, and entitlement, Book a Demo, Get a Starter Pack (W-0046, W-0069)
2. The Access Control Problems We Solve: a summary, six problem lines each with a one-line fix, "cross out and countersign" design, links to `/solutions/problems` (W-0103)
3. What a finding looks like: one product screen (synthetic data)
4. What every access report includes: the report fields and seven rule names in Title Case, no rule detail (W-0074)
5. How it works: two ways in (API or upload), four steps, links to How We Build Rulesets (W-0074)
6. One method for every ERP: four stats (ERPs ready, entitlements mapped, every entitlement reviewed, systems on the way) and the any-ERP line, links to ERP Systems (W-0046, W-0073)
7. Who builds it: Connor's credentials, open questions and release notes, links to Who We Are
8. Starter pack offer: a free check on the visitor's own data (W-0078)
9. Close: a 30-minute overview and the buyer's pain points, Book a Demo

### 2. Product (`pages/product.md`)
1. Hero: what the software does, for any ERP with a finished ruleset
2. Sensitive access reporting
3. SoD conflict reporting (view-only rule, mitigating controls)
4. Reports management can act on
5. An audit trail on every report (RPT-012)
6. User access reviews (ships after SA and SoD reporting, Q-09 C)
7. Every ruleset comes with (the rule fields, release notes, training, consulting hours)
8. How your data gets in (API or upload, W-0074)
9. The design partner offer
10. What it doesn't do
11. Close: matches Home's (W-0084)

### 2a. Integrations: API and Upload (`pages/integrations.md`)
1. Hero
2. Connect by API (read-only integration role, OAuth 2.0, secrets vault, SEC-013)
3. Upload an export (file checks, DB-011)
4. What we read, and what we don't
5. By ERP (API and upload per Ready ERP)
6. Every run is recorded (links to the audit trail)
7. Close

### 2b. Report Audit Trail (`pages/run-record.md`)
1. Hero
2. What the audit trail holds
3. Why it matters for testing (IPE, never a claim about auditors)
4. Sealed when it runs (RPT-013, W-0124)
5. Every finding shows its work
6. Runs kept between quarters
7. Rulesets released like software (links to How We Build Rulesets)
8. Close

### 2c. User Access Reviews (`pages/access-reviews.md`)
1. Hero
2. Start with the whole population
3. Review at the level the ERP grants access
4. Risk marked before anyone decides
5. A real decision on every line
6. Close the loop
7. Get ready before your next review (free tools, plans)
8. Close

### 3. How We Build Sensitive Access and SoD Rulesets (`pages/product/how-we-build-rulesets.md`)
1. Hero
2. Step 1: build the entitlement list from the vendor's own sources
3. Step 2: define how the ERP grants access (access model, access levels, view-only rule)
4. Step 3: write each rule, with its ranking and rationale
5. Step 4: check every rule before release
6. Step 5: sign off and freeze the release
7. The fields in every rule (no rule detail, W-0084)
8. From ruleset to report (the audit trail)
9. A new release for every vendor release
10. Mapping a system we don't cover yet (design partners)
11. Close

### 3a. Solutions (`pages/solutions.md`)
1. Hero
2. SOX ITGC access testing
3. Access cleanup and role redesign
4. Sensitive access and least privilege
5. Audit and IPO readiness
6. Close

Four full-width rows, one per job, each with its proof link; never a row of cards (ban 2).

### 3b. Access Control Problems We Solve (`pages/problems.md`)
1. Hero
2. Six problem rows, each "The problem" then "How we solve it", then one link (moved from Home, W-0103)
3. Close

Six full-width rows, stacked as a list; never a card grid (ban 2).

### 3h. IPO Readiness (`pages/ipo-readiness.md`)
1. Hero
2. Why the first year exposes access gaps
3. Build it in this order: five numbered steps (layout B)
4. When each piece is due (sourced; confirm with counsel and auditor)
5. Readiness worksheet (table plus download, no form)
6. How we help
7. Close

### 3i. SOX Access Testing (`pages/sox-access-testing.md`)
1. Hero
2. Where access tests fail (KPMG 2026, sourced)
3. What testers ask: six question rows (layout C): the population, the rules, the level of detail, covered conflicts, reviews and removals, changes between quarters
4. What we don't claim
5. Close

### 3j. For Audit and Advisory Firms (`pages/audit-firms.md`)
1. Hero (Book a Demo, Talk to an Auditor)
2. Read the rules before you rely on them
3. A written method for every ERP
4. Release notes you can cite
5. The same report across your clients
6. What we don't claim
7. Talk it through with a certified internal auditor
8. Working with clients (links to Partners)
9. Close

### 3c. Internal Audit (`pages/team-internal-audit.md`)
1. Hero
2. Rules you can defend to the audit committee
3. Evidence that ties back to the ERP
4. One method across every ERP
5. A summary management can act on
6. Pricing you can plan around
7. Close

### 3d. IT Audit (`pages/team-it-audit.md`)
1. Hero
2. Findings that show their work
3. Conflicts you can act on
4. Sensitive access beyond SoD
5. Rules that keep up with each release
6. Access reviews reviewers can judge
7. Close

### 3e. SOX and Compliance (`pages/team-sox-compliance.md`)
1. Hero
2. The same report, run after run
3. Track remediation between quarters
4. Covered risks cleared with a reason
5. Start without building rules from scratch
6. Access reviews on the same evidence
7. Close

### 3f. Security and IAM (`pages/team-security-iam.md`)
1. Hero
2. Sensitive access rules, ranked
3. The exact entitlement behind each finding
4. Each ERP read on its own terms
5. A read-only connection
6. How we handle your data
7. Close

### 3g. ERP and Finance Systems Teams (`pages/team-finance-systems.md`)
1. Hero
2. Rules your ERP doesn't ship with
3. Findings grouped by role and owner
4. Change the role, then check it
5. When access can't be removed
6. Consulting hours to fit the rules to your roles
7. Close

Team pages share one five-row shape, full-width rows, never cards (ban 2); each claim reuses one from Home, Product, Solutions, or the Product pages.

### 4. ERP Systems (`pages/erp-systems.md`)
1. Hero, with the any-ERP line (W-0046) and four ERPs ready (W-0084)
2. Systems as flip tiles: name and stage on the front, one fact on the back (W-0090)
3. Your system isn't listed: the design partner offer
4. Close: set up fast, plus the design partner link

### 4a to 4d. ERP pages (`pages/erp-netsuite.md`, `erp-sap-concur.md`, `erp-fusion-cloud.md`, `erp-business-central.md`)
1. Hero
2. Count band (NetSuite real counts; the other three [TBD] until sign-off)
3. How the ERP grants access
4. What the ruleset covers
5. One rule, explained
6. Each release, named (links to the release notes)
7. One page to forward: the datasheet PDF (`website/assets/datasheets/`), NetSuite only until each other ruleset is signed off (W-0122)
8. How your data gets in (links to Integrations)
9. Read the access guide (links to ERP Access Guides)
10. Close

One shared layout for all four, base plus the count band, so the ERPs compare side by side (W-0116).

### 4e. Ruleset Release Notes (`pages/erp-release-notes.md`)
1. Hero
2. One entry per ruleset release, with a margin fact each (layout E)
3. What customers get with each release
4. Close

### 4f. Request a System (`pages/erp-request-system.md`)
1. Hero
2. Five numbered steps beside a pinned heading (layout B): tell us, talk it through, map it with you, acceptance check, 80% off year one
3. The form (name, work email, company, system typed in) and the privacy line
4. Close

### 4g. ERPs We Currently Cover (`pages/erp-systems-covered.md`)

Hero with Book a Demo and Request a System; Covered Systems, the list read from `app/content/systems.ts`, each system with a page linked; the demo close.

### 11a. System request thank you (`pages/thank-you-system-request.md`)
1. Confirmation
2. Before the call; the terms
3. One next step

### 5. Pricing (`pages/pricing.md`)
1. Hero
2. Plan ladder: four full-width rows, each saying what it adds (W-0094) (`#plans`)
3. Compare plans table (`#compare`)
4. Add-ons table (`#add-ons`)
5. How we count users and systems (`#how-we-count`)
6. Design partners, with the step-up schedule (`#design-partners`)
7. Pricing questions: one line and a link to `/pricing/questions` (W-0120) (`#questions`)
6. Close

### 5f. Pricing Questions (`pages/pricing-questions.md`)
1. Hero
2. Six buyer questions (layout C): free trial, payment, adding systems or users, renewal, which systems, your data
3. Close: get a quote

### 5a. Resources (`pages/resources.md`)
1. Hero
2. Starter packs
3. The two extras (UAR readiness checklist, sample access review report)
4. Learn: links to Articles, ERP Access Guides, and Training and Docs (W-0118)
5. How We Build Rulesets
6. Glossary
7. Close

### 5b. Articles (`pages/resources-articles.md`)
1. Hero, with the byline
2. Five topic groups (access models, sensitive access, the four areas, mitigating controls, access reviews), each with its four ERP articles: ERP, title, one-line summary
3. Close

A simple list, never cards (ban 2, W-0116).

### 5c. ERP Access Guides (`pages/resources-erp-access-guides.md`)
1. Hero
2. One keyboard tab per ERP (layout D): how that ERP grants access, its five guides, a link to its ERP page
3. Close

### 5d. Training and Docs (`pages/resources-training.md`)
1. Hero
2. Six buyer questions (layout C): four free guides, then customers-only training and consulting hours
3. Close

### 5e. Article page (`pages/article-netsuite-access-model.md`, the template)
1. Hero: eyebrow, title, a short summary, byline
2. The article's sections (layout E), with margin facts and one pulled line, its source links inline
3. A link to the other guides for the same ERP
4. Close

The copy file points to the article in `articles/`; the page reads it at build time (W-0112).

### 5g. Access Control Self-Check (`pages/self-check.md`)
1. Hero
2. How it works (Yes, No, Not Sure; one point per Yes)
3. Four groups of five questions: who has access, sensitive access, SoD, reviews and evidence (quiz layout, `quiz.py`, W-0122)
4. Your score: total, per group, one band message, the lowest group named
5. See it on your own data: Starter Pack, Book a Demo

### 5h. How to Choose Access Control Software (`pages/buyers-guide.md`)
1. Hero (Book a Demo, Get a Starter Pack)
2. Ten questions (layout C): what's inside a rule, the reason behind each ranking, findings at the entitlement level, view-only access, tied to the vendor's release, who built the rules, mitigating controls, evidence a tester can follow, what you read from our ERP, the full price
3. Where we'll say no (provisioning, access requests, PAM; SOC 2 on the roadmap)
4. Close

### 6. Who We Are (`pages/who-we-are.md`)
1. Hero
2. Why we started
3. The team (three people, with titles and links)
4. How we work (rules as behaviours)
5. Close

### 6a. News (`pages/who-we-are-news.md`)
1. Hero
2. Items grouped by month, newest first: date, headline, one short paragraph (simple list, W-0116)
3. Follow along on LinkedIn [TBD, WEB-005]
4. Close

### 6b. Partners (`pages/partners.md`)
1. Hero
2. Who it's for
3. How it works: four numbered steps (layout B)
4. What partners get
5. The form (name, work email, firm, systems typed in)
6. Close

### 8b. Talk to an Auditor (`pages/talk-to-an-auditor.md`)
1. Hero
2. Call request form (4 fields) with the privacy line
3. What the call covers

### 11b and 11c. Auditor call and partner thank you pages (`pages/thank-you-auditor-call.md`, `pages/thank-you-partner.md`)
1. Confirmation
2. Before the call
3. One next step

### 7. Security (`pages/security.md`)
1. Hero
2. True today
3. Built toward (targets, labeled as targets)
4. Documents we share: points to the Trust Center (W-0119)
5. Close: security@ mailbox (no vulnerability reporting on the site, W-0235)

### 7a. Trust Center (`pages/trust-center.md`)
1. Hero
2. Updates: a dated list, newest first, true items only (W-0122)
3. Eight reviewer questions (layout C): questionnaires, whitepaper, pen test summary, SOC 2 on the roadmap, policies, subprocessors, VPAT and AI statement, status page (no vulnerability reporting on the site, W-0235)
4. Request Documents: one four-field form for every document (`#request`, W-0122)
5. Close: send your questionnaire

### 11d. Security documents thank you (`pages/thank-you-security-documents.md`)
1. Confirmation (NDA first for the pen test summary)
2. While you wait: links to Security
3. Close

### 8. Contact (`pages/contact.md`)
1. Hero with its own Book a Demo button
2. Role mailboxes
3. Mailing address

### 8a. Book a Demo (`pages/demo.md`)
1. Hero
2. Demo request form (4 fields) with the privacy line
3. What happens on the call

### 9. Starter pack (`pages/starter-pack.md`)
1. Hero
2. How it works (four steps, W-0078)
3. The 20 key risks (counts of users and roles with Critical and High risk access, W-0099)
4. Your data (used only for the check, deleted within 60 days, NDA on request)
5. The form, listing every system we map, and the privacy line (W-0044)
6. Close

### 10 and 11. Thank you pages (`pages/thank-you-demo.md`, `pages/thank-you-starter-pack.md`)
1. Confirmation
2. What happens next
3. One next step

### 16. 404 (`pages/404.md`)
1. Message
2. Links: Home, Contact
