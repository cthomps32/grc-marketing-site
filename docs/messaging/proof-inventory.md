# Proof Inventory

**Purpose:** every claim the site can make today, the proof behind it and where that proof lives. A claim goes on a page only if it is in the "Can claim" table, and its proof sits next to it on the page (`website/CLAUDE.md`, ban 11). Anything not yet true is in "Not yet, don't claim" at the bottom.

**Status:** Phase 2 draft, 2026-11-24. **W-0125 (2026-11-27):** P-02, P-03, and P-03b counts are used on the system datasheets only, never on site pages. Counts read from `PROJECT_LOG.md` and the `systems/*/STATUS.md` files (read only, last updated 2026-11-19 to 2026-11-24). No ruleset file was opened. **Re-check every count against the status files the day copy goes live**, since mapping work moves daily.

**Public?** column: **Yes** = can be said on the site as written. **Yes, after** = true, but needs the step named before it's public. **Sales only** = true, fine in a call, too internal or too early for the site.

---

## Can claim

### The NetSuite ruleset

| ID | Claim (site wording) | Proof | Where the proof lives | Public? |
|---|---|---|---|---|
| P-01 | The NetSuite Standard Ruleset v1.0 is finished and covers NetSuite 2026.2. | Signed off 2026-11-17 (D-0330); all rules and conflicts Active; frozen with a SHA-256 manifest | `systems/netsuite/STATUS.md` (Where it stands); `systems/netsuite/ruleset/releases/netsuite-v1.0/` | Yes |
| P-02 | 400 sensitive access rules, 70 of them ranked Critical. | Ruleset counts | `systems/netsuite/STATUS.md` (Ruleset line) | Yes |
| P-03 | 328 SoD conflicts, 85 of them ranked Critical. | Ruleset counts | Same | Yes |
| P-03b | The rules point at 823 individual NetSuite entitlements and access levels. | 823 SA Details rows | Same. Plain wording "entitlements and access levels" (Connor, 2026-11-25) | Yes |
| P-04 | Each rule carries its ranking and the reasoning behind it. | Rationale and mitigation fields per rule (method in the playbook) | `ruleset-mapping/` playbook (v0.50); the client copy `systems/netsuite/ruleset-netsuite-v1.0.xlsx` | Yes, shown through the rule sample (exported copy, W-0004) |
| P-05 | Every open question is logged and decided, and the ones we couldn't settle are listed in the release notes. | Review log: 187 entries (121 Decided, 57 Waiting on Account, 9 Superseded, 0 Open); 57 release notes | `systems/netsuite/STATUS.md`; `ruleset/review_log.json` | Yes |
| P-06 | 57 points can only be confirmed in a live NetSuite account, and the release notes name each one. | Same 57 Waiting on Account entries | Same | Sales only (Connor, Q-05 C: off the site) |
| P-07 | Built from Oracle's own published sources: the permissions usage worksheet, the Permission Names and IDs page and the SuiteCloud SDK permission list. | Builder docstring and sources list | `systems/netsuite/_source/build_permission_list_netsuite.py`; `systems/netsuite/STATUS.md` (Sources) | Yes |
| P-08 | The release was approved by a Certified Internal Auditor. | Approved By: Connor, 2026-11-17; Connor holds the CIA | Ruleset Info tab; no registry link needed (Connor, 2026-11-25, as P-21) | Yes |
| P-09 | Each ruleset release names the vendor release it covers. | System Release field (D-0329, playbook 17.2) | Playbook 17.2; Ruleset Info tab | Yes |
| P-10 | Each release ships with release notes, and the next NetSuite release follows Oracle's 2027.1 release. | Release Notes tab (57 notes); NetSuite Next steps | `systems/netsuite/STATUS.md` (Next steps) | Yes. Don't promise a date. |
| P-11 | The ruleset is checked by a validator before release: 0 errors, 0 warnings, with 111 documented exceptions. | Validation result | `systems/netsuite/STATUS.md` | Sales only (too inside-baseball for the site; fine on How we map in plain words, Lean) |
| P-12 | The scripts that build and check the rulesets have more than 1,400 automated tests. | 1,475 tests on 2026-11-19 | `PROJECT_LOG.md` (Current state). **[CONFIRM]** current count | Sales only |
| P-13 | The same method runs for every system, written down in a playbook. | Playbook v0.50 and the `new-system` workflow | `ruleset-mapping/SKILL.md`, `ruleset-mapping/workflows/new-system.md` | Yes (as "a written method"; never publish the playbook itself) |
| P-28 | SoD conflicts never fire on view-only access; a rule flags View only when seeing the data is the risk itself. | Access Model tab, "View access" row | `systems/netsuite/ruleset-netsuite-v1.0.xlsx`, Access Model tab (Connor shared it, 2026-11-25) | Yes (internal fact only since W-0128: site copy says P-32) |
| P-29 | Every ruleset sets out how that ERP grants access (users, roles, entitlements, access levels, restrictions) and what that means for findings. | Access Model tab | Same | Yes |
| P-30 | Each rule carries suggested mitigating controls and a field for the customer's own control IDs. | Suggested Mitigating Controls, Mitigating Control ID and Mitigating Control Description columns | Same, SA Header and SoD tabs; Column Guide | Yes (the fields); clearing a conflict in the software is a launch check |
| P-31 | Every rule carries an Access Description, Risk Description, Risk Rank, Risk Ranking Rationale, Compliance Mapping and Financial Statement Assertions. | Column headers | Same, SA Header and SoD tabs | Yes |
| P-32 | Customers can use our rulesets or their own custom rulesets, and choose which access levels are reported against, so view-only access can be left out of SoD conflicts. | PRD-010 (access level per rule), PRD-030 (custom rulesets) | `pre-build-checklist.xlsx` | No: launch check (W-0128). Replaces "never fires on view-only" in site copy; P-28 stays the standard ruleset's default |

### Other systems (stage only, never counts while a ruleset is a draft)

| ID | Claim (site wording) | Proof | Where it lives | Public? |
|---|---|---|---|---|
| P-14 | SAP Concur: ruleset in final review. | v1.0 prepared for sign-off (D-SC-0013), 6 open calls left | `systems/sap-concur/STATUS.md` | Yes. Switch to "ready" the day Connor signs it off. Don't publish its draft counts. |
| P-15 | Oracle Fusion Cloud: mapping in progress. | Eight process areas drafted, PRJ next; permission list of 12,369 entitlements | `systems/fusion-cloud/STATUS.md` | Yes (stage only) |
| P-16 | Microsoft Dynamics 365 Business Central: mapping in progress. | P2P and R2R drafted; built from Microsoft's published permission sets (29.2, W1) | `systems/business-central/STATUS.md` | Yes (stage only) |
| P-17 | Sage Intacct: mapping started. | Permission list built (580 rows, 2026 R4); access levels next | `systems/sage-intacct/STATUS.md` | Yes (stage only) |
| P-18 | Salesforce: mapping started. | Access model drafted | `systems/salesforce/STATUS.md` | Yes (stage only) |
| P-19 | Workday and Coupa: planned. Their full entitlement lists aren't public, so we start with a customer or partner export. | Both parked for a source | `systems/workday/STATUS.md`, `systems/coupa/STATUS.md` | Yes. Doubles as the design partner hook. |

### Team and company

| ID | Claim | Proof | Where it lives | Public? |
|---|---|---|---|---|
| P-21 | Connor holds the CIA, CISA and CISSP certifications. | Certificates | Connor's word (2026-11-25); CISA from his LinkedIn display name. No registry links needed (Connor) | Yes |
| P-22 | Connor has consulted for companies running Workday. He has never worked for Workday. | Connor's statement, 2026-11-25 | Chat | Yes, worded as consulting |
| P-23 | Three owners: Connor Thompson, Daniel Holthus, Jorgen Mandl, with real titles and photos. | Root `CLAUDE.md`; LinkedIn URLs from Connor | **[TBD]** titles, photos and one-line backgrounds (LinkedIn blocks automated reading) | Yes, after |
| P-24 | We hold no customer data today (prospect exports for the starter pack check are deleted within 60 days, W-0078 and W-0082, once the site is live). | No customers, no app | `PROJECT_LOG.md` (Phase: pre-build) | Sales only now: the launch site describes how customer data is handled (Q-08 B) |
| P-25 | Screenshots and demos use made-up data only. | SEC-007 | Checklist SEC-007; `website/CLAUDE.md` | Yes |
| P-26 | AI tools used to write our code never see customer data. | Standards 11.5 | `CODING_STANDARDS.md` 11.5 | Yes |
| P-27 | The site loads no third-party scripts, fonts or trackers beyond what we list. | W-0007, WEB-014, standards 3.x | `website/CLAUDE.md` | Yes, after the build proves it (Phase 5) |
| P-33 | General and security replies go out within three business days (closes C-0196, C-0206). Sales replies stay one business day. | Connor's commitment, 2026-12-14 | `PROJECT_LOG.md` W-0296, W-0301 | Yes |
| P-34 | We support a SOX program in reaching a stable state quickly, through the software and consulting (closes C-0197, C-0198). A statement of what we help with, not a promised result. | Connor's call, 2026-12-14; consulting hours in the Enterprise plan | `PROJECT_LOG.md` W-0296, W-0301 | Yes |
| P-35 | The application is built to OWASP ASVS 5.0 Level 2 (closes C-0144). "Built to" until tested; "tested" needs its own proof. | ASVS Level 2 is the master security reference | `CODING_STANDARDS.md` section 5 | Yes |
| P-36 | The site and application are built to WCAG 2.2 AA (closes C-0145, C-0008). "Built to" until the W-0147 manual test pass; "conforms" needs its own proof. | Standards 3.13; an axe check on every page in CI | `CODING_STANDARDS.md` 3.13; `tests/a11y.spec.ts` | Yes |

---

## Launch gate

Connor's call (Q-08 B, 2026-11-25): the site is written as if the full tool is built, and it isn't published until we can onboard companies and the software works for several ERPs. So the page files hold claims that aren't true yet. Each is tagged **[LAUNCH CHECK]** in its page file. **Nothing is published until every [LAUNCH CHECK] has its proof in the "Can claim" tables above, or is cut** (ban 11 still holds at launch).

| Page | Claims waiting on the build |
|---|---|
| Home | What a finding looks like; data in by API or upload (DB-011, SEC-013); the audit trail on every report (RPT-012, PRD-019); conflicts raised only on the entitlement and access level on both sides; covered conflicts cleared with a reason in the software; training guides and on-demand onboarding classes (OPS-006); findings traced to user, role, and entitlement (hero); design partner offer, 80% off year one (W-0025 terms agreed); the stats: 4 ERPs ready (NetSuite, Fusion, Business Central, SAP Concur signed off), every entitlement reviewed in each ready system (W-0073); the any-ERP line (W-0046); how it works |
| Product | Sensitive access, SoD, and management reporting; access reviews (ships later, Q-09 C); API or upload; the audit trail (RPT-012); clearing a covered conflict with mitigating controls; training guides and onboarding (OPS-006); the design partner offer; the any-ERP line (W-0084) |
| Integrations: API and Upload | Data in by read-only API connection, per ERP (DB-011, SEC-013): published integration role, OAuth 2.0, a secrets vault per customer, rotation, switch-off from the ERP; upload with file checks (type from contents, strict parsing, required columns, duplicates, size limits, malware scan, row and column errors); never transactions, balances, or customer records; the By ERP table (API column [TBD] per ERP, upload for all four); export steps in Training and Docs (OPS-006) |
| Report Audit Trail | The audit trail's fields (RPT-012, PRD-019; run date and findings by ranking [CONFIRM]); each report sealed when it runs, so any later change shows (RPT-013, W-0124; tamper-evident, never "tamper-proof"); every finding names user, role, entitlement, access level, ranking, and rationale; covered conflicts cleared with the customer's control ID; every run kept and two runs compared (RPT-010) |
| User Access Reviews | The whole page (ships after launch, Q-09 C; cut or relabel "Coming after launch" if not built): full population incl. non-employee and integration users; entitlement and access level per line; risk marked; keep or remove with a reason; manager or role owner, then a second sign-off; removals tracked and confirmed by the next run; free tools built (W-0019); included from Professional up (W-0094) |
| How We Map | The audit trail on every report (RPT-012); the design partner offer (W-0084) |
| Solutions | Findings traced to entitlement and role; findings grouped by role and owner; rerun clears a fixed conflict; each run kept between quarters |
| Resources | UAR readiness checklist and sample access review report built (W-0019); the Learn links to Articles, ERP Access Guides, and Training and Docs, each cleared with its own row (W-0118); the starter pack check on a prospect's own export: secure upload, results call, 60-day deletion (W-0078, W-0082) |
| Solutions By Team (five pages: Internal Audit, IT Audit, SOX and Compliance, Security and IAM, Finance Systems) | No new claims: each launch check repeats one already on Home, Product, Solutions, or the Product pages (findings traced to user, role, entitlement, and access level; the audit trail; four Ready ERPs; ranked and grouped summary; runs kept and rerun clears a fixed conflict; clearing a covered conflict; training and onboarding; read-only connection; access reviews rows, cut with that page if not built; list prices). Clear each with its source page. NetSuite's 400 sensitive access rules and 70 Critical (P-02) re-checked the day copy goes live |
| ERP Systems | Every stage re-checked against the status files; Fusion, Business Central, and SAP Concur at Ready, each with its release and counts (W-0084); the any-ERP line; the hero funnel draws every listed system alike, so each must be supported at launch or come off the graphic (W-0063) |
| ERP pages (NetSuite, SAP Concur, Fusion Cloud, Business Central) | SAP Concur, Fusion, and Business Central at Ready, each with its release and a datasheet linked from its "One Page to Forward" row (W-0125: counts live on the datasheets, not the pages; the three datasheet links are placeholders until sign-off), and coverage list [CONFIRM SoD areas for NetSuite and Business Central against each SoD tab]; every finding traced to user, role, and entitlement; read-only connection or upload per ERP; the access guides published; rule names on the ERP pages [CONFIRM Connor OK, as on Product]. NetSuite's counts (P-01 to P-03b) re-checked the day copy goes live |
| ERP datasheet PDFs (W-0122, W-0286) | Counts and method: P-01 to P-03b, P-07 to P-10, P-28, P-29, P-31, true today for NetSuite. The What We Offer strip on all four (W-0286) repeats Pricing's tagged claims, so those launch checks apply to each PDF too: C-0088 to C-0092 (plans, premium ruleset and releases, training and onboarding, consulting hours, user access reviews). Counts re-checked against STATUS.md and the PDF rebuilt the day copy goes live; [TBD domain] (footer and the strip's pricing line) and [TBD legal entity] filled first (ban 27). The SAP Concur, Fusion, and Business Central datasheets wait for each ruleset's sign-off |
| Ruleset Release Notes | Concur, Fusion, and Business Central v1.0 entries (release covered; counts on each datasheet, W-0125); a new release applied to customers' reports, with the audit trail naming it (RPT-012). NetSuite's entry is true today (P-01 to P-03b, P-08 to P-10) |
| Request a System | The any-ERP line; mapping with the design partner, the acceptance check, and 80% off year one (W-0025 terms agreed before launch); the form built with WEB-011's protections and its retention row (`docs/form-data-retention.md`) |
| Articles and ERP Access Guides (W-0118) | Each of the 20 articles edited by Connor, through the voice and anti-slop pass and the final fact check, then published at its route (articles/PLAN.md); the SAP Concur, Fusion, and Business Central articles cite their v1.0 rulesets, so each publishes only once that ruleset is signed off; every rule name, ID, and ranking an article names re-checked against its release; NetSuite's article 1 (the article page) is the template |
| Training and Docs (W-0118) | Free guides built: export guides for each Ready ERP (also owed for the starter pack upload email), How to Read a Finding (made-up data), A Guide to Common Mitigating Controls, and the UAR readiness checklist and sample report (W-0019) [CONFIRM the two new guides]; customers-only training guides and on-demand onboarding classes (OPS-006); consulting hours in every plan (W-0094) |
| News (W-0119) | Every item is made up as it would read about two months on [CONFIRM each, fix or cut]: launch for customers, three more rulesets signed off, the starter pack check open, 20 articles published, design partner spots open; the NetSuite v1.0 item (17 November 2026) is true today (P-01 to P-03b); the company LinkedIn page (WEB-005) [TBD] |
| Trust Center (W-0119) | Every document exists and is current: completed CAIQ and SIG Lite, security whitepaper, policy set (RSK-008); an independent pen test and its summary letter, shared under NDA; the subprocessor page (PRV-004); VPAT (FE-016) and AI development statement (PRV-007); status page (OPS-005); vulnerability disclosure and security.txt (OPS-004). SOC 2 stays a roadmap item, never a status. The request form and its thank you page (W-0122): built with WEB-011's protections and a retention row (`docs/form-data-retention.md`). The Updates list holds true items only: 6 November 2026, ASVS 5.0 Level 2 set as the target (SEC-001), true today; 9 November 2026, SOC 1 Type II added to the roadmap (RSK-005), true today [CONFIRM naming SOC 1 publicly]; one new entry per document published at launch |
| Access Control Self-Check (W-0122) | No product claims. The page makes no network call and stores nothing (build check, as P-27); the Starter Pack close repeats the Resources row (W-0078, W-0082) |
| IPO Readiness (W-0122) | How We Help's first paragraph repeats Product and Audit Trail claims (complete population, ranked rules, SoD at entitlement and access level, reviews, audit trail); the timing list [CONFIRM] with counsel; P-04, P-29 to P-31 true today |
| SOX Access Testing (W-0122) | Each row's last paragraph repeats a Audit Trail, Product, or User Access Reviews claim (full population and audit trail, finding detail, clearing a covered conflict, review decisions and removals confirmed, runs kept and compared); access reviews row cut with that page if not built; P-09, P-10, P-28, P-30, P-31 true today; the KPMG poll shown with its source link |
| For Audit and Advisory Firms (W-0122) | The same report across clients repeats the any-ERP line, four Ready ERPs (W-0084), and finding detail; P-02, P-03, P-07 to P-10, P-13, P-21, P-30, P-31 true today, counts re-checked the day copy goes live; never claims auditor acceptance (Not yet, PRD-023) |
| Partners (W-0122) | Demo account with made-up data needs the app (SEC-007); partner terms agreed [TBD, Jorgen]; no partner named until one signs with written approval (ban 3) |
| Talk to an Auditor and its thank you page (W-0121) | P-08, P-21 true today; the form built with WEB-011's protections and its retention row (`docs/form-data-retention.md`), with the partner form; calendar tool [TBD] |
| How to Choose Access Control Software (W-0122) | Each launch check repeats one from another page: finding detail and the audit trail (Audit Trail row), clearing a covered conflict (Product), read-only connection or upload and what we never read (Integrations), list prices and what every plan includes (Pricing). P-01, P-03b, P-04, P-05, P-07 to P-10, P-13, P-21, P-25, P-26, P-28, P-30, P-31 true today, counts re-checked the day copy goes live; names no competitor (W-0015); never claims auditor acceptance (Not yet, PRD-023); SOC 2 a roadmap item only |
| Pricing | Access reviews from Professional up; cross-system SoD from Professional up (PRD-024); custom rule changes, multi-instance reporting, and priority support in Enterprise; AI insights, findings briefing, and named advisor in Enterprise Intelligence (PRD-008); four-tier list prices (W-0094) revisited after the first deals; audit trail, API or upload, and training in every plan; the four Ready systems in the FAQ (W-0084) |
| Security | Tenant isolation, encryption, data minimization, no third-party scripts, ASVS and WCAG status; the documents now sit on the Trust Center and clear with its row (W-0119) |
| W-0128 review notes (Solutions, Problems, IPO Readiness, Internal Audit, IT Audit, SOX Access Testing, Audit Firms, Talk to an Auditor, Buyer's Guide) | Custom rulesets and access levels reported against (P-32, PRD-010, PRD-030); mitigated conflicts left out of a report or shown with documentation (RPT-014); report complete, accurate, and tamper-evident (RPT-013, never "tamper-proof"); consulting on ITGCs around access: authentication, change management, key control mapping, RACM help (WEB-021, offer set); access controls stable by the end of year one, worded as a goal (IPO Readiness). Rulesets are never shared with audit firms (our IP) |

**The any-ERP line** (W-0046, entitlement wording W-0071, "ready today" clause dropped on every page, W-0073 and W-0084: "Built to read any ERP's users, roles, and entitlements. Each system gets the same five steps, from the vendor's own published sources to a signed-off release") needs the upload to read exports from more than one ERP's format before launch, and always sits one click from the ERP Systems page. It never becomes a count of systems "covered" (Not yet, below).

Before the copy goes into the build, search the page files for `LAUNCH CHECK`, `[TBD` and `[CONFIRM` and clear every hit.

## Not yet, don't claim

Each line says what would make it true. Remove a line from here only when its proof lands in the table above.

| Not yet | What would make it true |
|---|---|
| Any software or app ("our platform", screenshots, "runs your report") | The first vertical slice and UAR or SA/SoD reporting built (PROJECT_LOG Next steps 9). Until then the product page says "in development". |
| Customers, users, design partners, case studies, logos, quotes | Signed customers and written approval (WEB-008, PRD-023) |
| Auditors accept our evidence, or any auditor has reviewed the rules | Validation with 1 or 2 external auditors (PRD-023) |
| Tested in a live NetSuite account, or "verified in production" | The 57 Waiting on Account points settled in a real account |
| SOC 2 report, SOC 2 compliant, pen tested, ISO 27001 | SOC 2 Type II audit (RSK-008), a pen test. "SOC 2 Type II ready" is a target, never a status. |
| ASVS Level 2 or WCAG 2.2 AA compliant (for the app) | Built and tested. The site may say it is built to WCAG 2.2 AA once Phase 5 passes. |
| AI analysis, AI features | PRD-008 decided and built |
| Integrations, connectors, automatic data pulls | Not built. The launch Home page offers an API connection or an upload [LAUNCH CHECK] (W-0074), so DB-011 and SEC-013 must be built for each ERP the page implies before launch |
| Cross-application SoD (conflicts across two systems) | PRD-024 decided and built. The pricing page offers it from Professional up under a [LAUNCH CHECK] (W-0094) |
| Continuous monitoring, provisioning, access requests | Not on the roadmap |
| Reports that can't be altered, or that show any change ("tamper-evident") | RPT-013 built and tested: each report and its input sealed when it runs, with a check a tester can run. Product and Report Audit Trail say it under a [LAUNCH CHECK] (W-0124) |
| Fewer false positives, faster reviews, hours saved, any percentage | Measured with a customer, with their approval |
| A ruleset ready for any system but NetSuite | Each one signed off (SAP Concur next) |
| A number of systems "covered" | Count only systems with a signed-off ruleset (one today) |
| Final prices and plan names | PRD-027. The pricing page holds placeholder plans (W-0026) and proposed design partner terms (W-0025) |
| Legal entity, address, domain, email addresses, phone | WEB-002, WEB-005, WEB-017 |
| "Since [year]", years of experience as a company | The company isn't formed yet **[CONFIRM]** |
| "Built by auditors" (plural) | True only for Connor; say "built by a certified internal auditor" unless Daniel or Jorgen also hold audit credentials **[CONFIRM]** |
