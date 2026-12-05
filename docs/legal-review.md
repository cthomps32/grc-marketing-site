# Legal and Compliance Review: Marketing Website

**Purpose:** what the marketing site must have, what it must not have, and what to fix before launch, with the current source for each point. It comes before the canvas fixes and the coded site (W-0147).

**Status:** first review by Claude, 2026-12-01 (W-0148); leans applied the same day (W-0149, section 1a). Not legal advice: Claude is not a lawyer. Every Launch blocker and every item in section 5 goes to counsel before launch.

**Scope:** `CLAUDE.md`, `PROJECT_LOG.md`, `docs/PLAN.md`, `docs/form-data-retention.md`, `docs/home-hero.md`, `docs/mobile.md`, everything in `docs/messaging/` (all 68 files in `pages/`), and the canvas (Design artifact c9ce4eaf, version 1796145157-ce9c, read only). Laws were checked on 2026-12-01. Sources are listed in section 7 by S- number.

**Facts this review assumes (Connor, 2026-12-01):** the company is not yet a legal entity; WEB-026 (analytics) is still open, so all three options are covered; Connor (CIA, CISA, CISSP, not a CPA) takes the Talk to an Auditor calls.

---

## 1. Summary

The site is in good shape for a pre-launch draft. Forms are short, the marketing opt-in is already a separate unticked box, testimonials are banned until approved, SOC 2 is shown only as a roadmap item, and the [LAUNCH CHECK] system already covers most claims that aren't true yet. Most of what's left is either pages that don't exist yet (privacy, terms, subprocessors, accessibility) or business facts that depend on forming the company.

Five things need attention beyond the existing launch gate:

1. **Team facts are out of date.** Home and Who We Are still describe Daniel Holthus as a co-owner and Head of Engineering. That's now a false statement about the company (L-010).
2. **"Certified Internal Auditor" and Colorado accountancy law.** Colorado bars pairing "certified" with "auditor" unless an exception applies, and none clearly covers the CIA. This is probably low risk, since the IIA designation is widely used, but it's cheap to make safe and counsel should confirm (L-011).
3. **The starter pack check makes us a processor of the prospect's employee data.** It needs short data processing terms at upload, not just "NDA on request" (L-007).
4. **Colorado's auto-renewal law now reaches business contracts.** The SB25-145 amendment covers our 60-day-notice renewal line, so the MSA and reminder timing must follow it (L-021).
5. **Outcome claims about SOX and audits.** Lines like "reach compliance and stay there", "stay audit ready", and "so your SOX evidence is ready" promise results we can't control, and they create consulting liability (L-022, L-023).

**Which privacy laws apply at launch:** CalOPPA (any size, so a privacy policy is mandatory), CAN-SPAM, CASL (for Canadian recipients), GDPR and UK GDPR (very likely, since the site and articles invite EU and UK visitors to send their details), and PIPEDA (likely, once Canadians use the forms). The Colorado Privacy Act, CCPA, and Texas TDPSA very likely do **not** apply yet, for the reasons in section 2. Write the privacy policy to the GDPR standard anyway, since it covers most of what the US laws ask for.

**Counts:** 41 findings: 12 Launch blocker, 25 Fix before launch, 4 Nice to have.

---

## 1a. Status After the Fix Pass (W-0149, 2026-12-01)

Connor took every lean, with one change: "auditor" stays, including "Talk to an Auditor" and "Certified Internal Auditor", and the risk is accepted. The not-a-CPA-firm footer line is added instead (L-011, L-012). Absolute claims are kept strong but tied to something we can prove (L-024).

**Applied to the copy files, page-builder specs, and canvas** (the wording pairs live in `docs/messaging/_tools/legal-fixes/legal_fix_list.py`): L-010, L-012 (call scope line), L-013, L-014, L-015, L-016, L-022, L-023, L-024, L-026, L-027 and L-011 (footer lines on every artboard and in `cs_site.py`), L-029, L-030, L-032, L-033, L-034 (approver now Jorgen), L-039, the L-007 terms line on the starter pack page, and the L-020 list price line on Pricing. L-035 was already done: every product screen says "made-up company".

**Legal pages drafted** as copy files for counsel: `pages/privacy.md`, `pages/terms.md`, `pages/subprocessors.md`, `pages/accessibility.md`, `pages/starter-pack-terms.md` (L-003 to L-007).

### Pre-Launch Calls

Each call below blocks launch until it's made, and the matching tag stays in the copy until then. Re-run `launch_sweep.py` to see what's open.

| # | Call | Who | Findings | Where it shows today |
|---|---|---|---|---|
| 1 | Final company name and trademark clearance | Connor, Jorgen, counsel | L-002 | "Countersign" everywhere |
| 2 | Form the legal entity; mailing address; domain and role mailboxes | Connor, Jorgen, counsel | L-001 | `[TBD legal entity]`, `[Legal entity]`, `[Mailing address]`, `[TBD domain]` |
| 3 | Daniel shown as Engineering Advisor (with his written OK) or removed | Connor, Daniel | L-010, L-036 | `[CONFIRM Daniel's written OK...]` in `who-we-are.md` |
| 4 | Final prices, or switch the plan rows to "Get a Quote" | Connor, Jorgen | L-020 | `[TBD prices final for launch...]` in `pricing.md` |
| 5 | Design partner terms, including year two at 20% | Jorgen | L-034, L-019 | `[CONFIRM terms with Jorgen, L-034]` |
| 6 | Partner terms: no referral fees for a firm's attest clients, written disclosure | Jorgen, counsel | L-029 | `[TBD terms, Jorgen]` on Partners and For Audit and Advisory Firms |
| 7 | WEB-026 analytics: Plausible, Umami, or none (then the EU consent answer) | Connor | L-014, L-018 | Security analytics line; privacy policy analytics row |
| 8 | MSA renewal clause and reminder timing under C.R.S. 6-1-732 | Counsel, Jorgen | L-021 | `[CONFIRM notice window, PRV-018]` in `pricing-questions.md` |
| 9 | E&O insurance and a consulting SOW template before paid consulting | Connor, Jorgen | L-012, L-033 | Not on the page; tracked here |
| 10 | Form back end, email provider, calendar tool, upload storage, CRM | Connor | L-005 | `[TBD ...]` rows in `subprocessors.md` |
| 11 | EU and UK: Article 27 representatives, transfer mechanism, and whether the free check accepts EU and UK data | Counsel, Connor | L-007, L-031 | `[TBD, legal review Question 4/5]` in the privacy policy and check terms |
| 12 | Counsel review of the five legal pages and the check terms | Counsel | L-003 to L-007 | Draft notes at the top of each legal page |

### Pre-Launch Build and Review Tasks

No decision is needed for these, but each one has to be done before launch.

- **L-008, L-009:** clear every `[LAUNCH CHECK]` (proof or cut), and cut the made-up News items to true dated entries only. Add the build step that fails on any leftover tag.
- **L-025, L-037:** each security claim and the WCAG claim ships only with its evidence (RSK-008, the W-0147 test pass).
- **L-028:** check the 20 articles, four access guides, and four datasheets for copied vendor passages or screenshots. Put the trademark and copyright footer on every PDF.
- **L-035:** check that "Northgate Supply" isn't a real company's name, or pick another made-up name.
- **L-036:** written OK from everyone shown on Who We Are.
- **L-038:** recheck the KPMG figures against the PDF.
- **L-040:** ship the OFL text with the fonts and the Lucide ISC notice.
- **Footer links:** point Privacy, Terms, Accessibility, and Subprocessors at their pages in the coded site (they're `#` on the canvas).

---

## 2. Which Laws Apply and Why

| Law | Applies at launch? | Why | Source |
|---|---|---|---|
| Colorado Privacy Act | Very likely no, but plan for it | Applies only to controllers that process the data of 100,000+ Colorado residents a year, or 25,000+ while earning from data sales. Its "consumer" also excludes people acting in a commercial or employment context, which covers most B2B leads. The minors' amendments (SB24-041) apply whatever the volume, but only to minors' data. | S-01, S-02, S-22 |
| CCPA / CPRA | Very likely no | Applies only above $26,625,000 annual gross revenue, or to businesses that buy, sell, or share data on 100,000+ California consumers, or earn 50%+ of revenue from selling it. Unlike Colorado, there's no B2B exemption, so it applies once revenue passes the threshold. | S-03 |
| CalOPPA (California) | **Yes** | Any commercial website that collects personal information from California residents, at any size, must post a privacy policy that meets set content rules. | S-04 |
| Texas TDPSA and similar | Very likely no | Small businesses as defined by the SBA are exempt, except that they need consent to sell sensitive data. We sell none. It also excludes the commercial context. | S-05 |
| Other state laws (Virginia, Connecticut, Oregon, and others) | Very likely no | All have volume thresholds far above ours, and most exclude B2B contacts, like Colorado does. Recheck each January (form-data-retention.md yearly review). | S-01 |
| GDPR (EU) | **Likely yes** | Article 3(2) reaches non-EU companies that offer services to people in the EU. The forms take any email domain (W-0019) and the articles target an international audience. The Article 27 representative exemption only covers occasional processing, which ongoing lead forms aren't. Counsel to confirm. | S-06 |
| UK GDPR and PECR | **Likely yes** | Same reasoning as the EU. The UK's DUAA 2025 lets analytics cookies run without consent if visitors get clear information and an opt-out. | S-06, S-10 |
| PIPEDA (Canada) | Likely yes once Canadians use the forms | Applies to foreign companies with a "real and substantial connection" to Canada, such as marketing to and collecting from Canadians. | S-07 |
| CAN-SPAM | **Yes** | Covers every commercial email, B2B included. | S-09 |
| CASL | **Yes** for Canadian recipients | Requires consent, sender identification, and an unsubscribe. The request for consent itself must name us and give our mailing address. | S-08 |
| FTC Act Section 5 | **Yes** | Every claim needs a reasonable basis before it's published. | S-14 |
| FTC Consumer Review Rule and Endorsement Guides | **Yes**, once any quote or review appears | Civil penalties of up to $53,088 per violation. Any material connection must be disclosed when a significant minority of readers wouldn't expect it. | S-12, S-13 |
| ADA Title III | Some risk | DOJ has no technical rule for private websites. Courts use WCAG 2.1 AA, and suits are rising: 3,117 federal web suits in 2025. B2B sites get sued less, but they aren't exempt. | S-19 |
| Colorado accountancy act | **Yes** for title use | Restricts accountancy and audit titles. See L-011. | S-15, S-16 |
| Colorado auto-renewal law | **Yes** for our contracts | Now covers business buyers, not just individuals. | S-18 |

---

## 3. Findings

Severity: **Launch blocker** means the site can't be published until it's fixed. **Fix before launch** means it should be fixed before launch, but a short delay wouldn't be unlawful on its own. **Nice to have** lowers risk or looks more professional. Section 4 has the step-by-step plan for any finding marked "Plan in 4".

| ID | Severity | Page or Artboard | Exact Line or Element | Rule and Source | Issue | Proposed Fix |
|---|---|---|---|---|---|---|
| L-001 | Launch blocker | Footer on every artboard; `who-we-are.md`; `contact.md`; four `erp-*.md`; all datasheet and access guide PDFs | "© 2026 [Legal entity]", "[Mailing address]", "Countersign is [TBD legal entity]", "[TBD business mailing address...]", "[TBD main business line]", "[TBD domain]" (15 places) | Never Ship ban 27; CAN-SPAM postal address (S-09); CASL sender identification (S-08); GDPR Art. 13 controller identity (S-06) | No legal entity, address, or domain exists yet. A privacy policy, terms, and commercial emails can't name a controller or sender without them. | Plan in 4. Form the entity, get a PO box or CMRA mailbox (never a home address, WEB-017), buy the domain, then fill every tag. Re-run `launch_sweep.py` until the count is 0. |
| L-002 | Launch blocker | Every page, meta titles, datasheets, PDFs, nav | "Countersign" (placeholder name) | Lanham Act likelihood of confusion; W-0001 | Countersign is an existing trademark. Launching under it invites a cease-and-desist and a forced rebrand. | Plan in 4. Pick the final name, get counsel's clearance search (USPTO Classes 9 and 42 plus common law), secure the domain, then replace the name globally in specs, copy, canvas, and PDFs. |
| L-003 | Launch blocker | Footer "Privacy"; every form's privacy line | "Privacy Policy" links to `/privacy`, which doesn't exist | Never Ship ban 18; CalOPPA (S-04); GDPR Arts. 13 and 14 (S-06); PIPEDA (S-07) | Six forms collect personal data, and the starter pack takes uploads, with no policy behind them. | Draft the policy to the outline in section 5.1, matching `form-data-retention.md` row by row, and have counsel review it (PRV-015). |
| L-004 | Launch blocker | Footer "Terms" | Links to `/terms`, which doesn't exist | Never Ship ban 19 | No site terms: no IP notice for the articles, guides, and datasheets, no limit on reliance on free content, no governing law. | Draft site terms to section 5.2 and have counsel review them (PRV-016). Keep them separate from the MSA. |
| L-005 | Launch blocker | Footer "Subprocessors"; `trust-center.md` Subprocessors row | "Every company that processes customer data for us... on its own page" | Subprocessors Page W-0020 (PRV-004); GDPR Art. 28(2) and Art. 13 recipients (S-06) | The page is linked but not built, and the site's own vendors aren't listed anywhere. | Build `/subprocessors` to section 5.3 with two tables: the app (customer data) and the website (leads). |
| L-006 | Launch blocker | Footer "Accessibility" | Links to an accessibility statement that doesn't exist | WCAG 2.2 AA site rule (`CLAUDE.md`); ADA Title III (S-19) | A dead footer link, and no stated standard or contact for barriers. | Write the statement to section 5.4 after the W-0147 manual test pass. Claim only what was tested. |
| L-007 | Launch blocker | `starter-pack.md` Your Data; `lead-magnet.md` upload email; `home.md` 20 Key Access Risks; `self-check.md` close | "We use your reports only to run the check... Ask us for an NDA before you send anything" | GDPR Art. 28 processor contract (S-06); CCPA service provider terms once covered (S-03); FTC Act s5 (S-14) | User access exports hold the prospect's employees' personal data (names, emails, user IDs, roles). That makes us their processor. An NDA on request isn't a processing contract, and EU or UK exports raise transfer questions. | Plan in 4. Add short "Free Access Risk Check Terms" with processing terms that the uploader accepts on the upload page, minimize what we ask for, and decide on EU and UK exports. |
| L-008 | Launch blocker | 36 page files (207 tags; `launch-sweep.md` section 3) | Every line tagged [LAUNCH CHECK], such as Home "4 ERPs ready", Pricing "AI insights", Trust Center "An independent firm has tested the application" | FTC Act s5 and Advertising Substantiation (S-14); Never Ship ban 11; W-0023 | Written as true today, but most of it is not true yet. Publishing any untrue line is deceptive. | Keep the W-0023 gate. Each tag gets an evidence file named in `proof-inventory.md`, or the line comes off. Add a build step that fails if any `[LAUNCH CHECK]`, `[TBD`, or `[CONFIRM` text reaches the built HTML (DEV-017: run on every build and in CI). |
| L-009 | Launch blocker | `who-we-are-news.md`, artboard WhoWeAreNews | "Countersign Opens for Customers (January 2027)", "Three More Rulesets Signed Off (January 2027)", "The Free Starter Pack Check Opens", "20 Articles on ERP Access Risk", "Design Partner Spots Open" | FTC Act s5 (S-14); News W-0119 | Made-up, dated company news reads as fact. | At launch, show only items that happened, with their real dates. Today that's the NetSuite v1.0 release (17 November 2026). Add others only on the day they come true. The build check in L-008 can flag any item dated in the future. |
| L-010 | Launch blocker | `who-we-are.md`, artboard WhoWeAre; `home.md` Built by a Certified Internal Auditor | "Daniel Holthus, Head of Engineering. Co-owner."; "run by Connor Thompson, Daniel Holthus, and Jorgen Mandl"; "Three People Building ERP Access Risk Software"; "The demo is run by one of the three of us."; meta "Countersign is three people"; Home "He runs Countersign with Daniel Holthus and Jorgen Mandl." | FTC Act s5 (S-14) | Daniel became a consultant in late November 2026. Calling him a co-owner and engineering lead misstates who builds and runs the company. Security buyers in particular will rely on it. | Plan in 4. Rewrite around Connor and Jorgen as owners. Show Daniel only with his written OK and an accurate title, such as "Engineering Advisor (consultant)", or remove him. Update the team photo use and the root `CLAUDE.md` owner lines too (log next step). |
| L-011 | Launch blocker (counsel sign-off) | `home.md` heading "Built by a Certified Internal Auditor"; "approved by a Certified Internal Auditor" on `how-we-map.md`, `resources.md`, `run-record.md`, `audit-firms.md`, `team-internal-audit.md`, `team-security-iam.md`, four `erp-*.md`, `erp-release-notes.md`, `who-we-are-news.md`; `talk-to-an-auditor.md` meta "certified internal auditor" | Pairing "certified" with "auditor" | Colorado Accountancy Act, C.R.S. 12-100-112(3)(b) (S-15); single act evidence, 12-100-118 (S-16) | The statute bars pairing "certified" with "auditor" unless subsection (1) or (4) allows it, and those cover only CPAs and "management" designations. The test is whether the title is likely to be confused with a CPA. The IIA's CIA is a real credential and is widely used, so the risk is low, but the text gives no express exception. | Plan in 4. Use "CIA" with its issuer ("Certified Internal Auditor (CIA), from The Institute of Internal Auditors") in one bio line, and plain "our CIA, CISA, and CISSP certified lead" elsewhere. Never use "certified auditor" or "independent auditor". Add a site-wide line: "Countersign is not a CPA firm and does not perform audits, reviews, or other attest services." Counsel confirms. |
| L-012 | Launch blocker | `talk-to-an-auditor.md` (title, meta, hero), buttons on `team-it-audit.md`, `team-internal-audit.md`, `audit-firms.md`, `thank-you-auditor-call.md` | "Talk to an Auditor"; "A 30-minute consulting call with Connor Thompson (CIA, CISA, CISSP)"; "from access reports to authentication, change management, key control mapping, and building a RACM" | C.R.S. 12-100-116 unlawful acts and 12-100-112 (S-15, S-16); professional liability | "Auditor" alone isn't a restricted word, but a free "consulting call" with an "auditor" on ITGCs can read as audit advice. RACM and control design work also carries professional liability with no engagement terms behind it. | Plan in 4. Rename the page to "Talk to a CIA", or keep the name with the not-a-CPA-firm line under the hero. State the call is an introductory conversation, not an audit, assurance, or legal opinion. Run paid consulting only under a signed SOW with liability limits, and get professional liability (E&O) insurance before launch. |
| L-013 | Fix before launch | `trust-center.md` SOC row and Updates (9 Nov); `security.md` What We're Working Toward | "since our customers' auditors rely on our reports for their SOX controls"; "since our reports feed our customers' SOX controls" | FTC Act s5 (S-14); proof inventory Not yet (auditors rely) | States as fact that auditors rely on our reports. That contradicts `audit-firms.md` ("You decide what evidence you rely on") and the proof inventory. | Change to "since customers may use our reports in their SOX controls". The Updates entry keeps its date but uses the new wording. If the date can't change, add a new dated entry instead of editing the old one (W-0122 rule). |
| L-014 | Fix before launch | `security.md` How We Protect Your Data | "it uses privacy-friendly, cookie-free analytics, with no ad trackers or third-party tracking scripts" | FTC Act s5 (S-14); WEB-026 | False if WEB-026 picks "none" (it would say "no analytics"), and unproven until the build exists. | Once WEB-026 is decided, use one of: "We use [Plausible or Umami], self-hosted on our own domain. It sets no cookies and keeps no personal profiles." or "This site runs no analytics." Keep the [LAUNCH CHECK]. |
| L-015 | Fix before launch | `lead-magnet.md` section 1 opt-in box | "Email me when you publish a new ruleset or resource. You can unsubscribe from any email." | CASL request for consent contents, SOR/2012-36 s.4 (S-08); GDPR Art. 7 (S-06) | The request must name who is asking, give our mailing address and a phone, email, or web contact (or link to them), and say consent can be withdrawn. The current line is missing the sender and address. | Change it to: "Email me when [Company] publishes a new ruleset or resource. You can unsubscribe at any time. [Company], [mailing address], privacy@[domain]." Keep it unticked. Log the time, form, and wording of each consent as proof (CASL puts the burden of proof on the sender). |
| L-016 | Fix before launch | `lead-magnet.md` results and upload emails; any future newsletter | Results email footer "You're getting this because you requested..."; no postal address line | CAN-SPAM (S-09); CASL identification and unsubscribe (S-08) | Every commercial email needs our postal address and a working opt-out, honored within 10 business days. Emails that pitch the design partner offer or a demo can count as commercial even when they're sent after a request. | Add a standard footer to every template: legal name, postal address, and (for opted-in or promotional mail) an unsubscribe link that works for at least 30 days. Keep transactional emails strictly transactional (no design partner pitch in the upload email), or add the footer. Suppress unsubscribed addresses in Resend or Postmark. |
| L-017 | Fix before launch | Demo, contact, auditor call, partner, system request, and security document forms | "We use these details only to arrange the call and follow up on it." (and variants) | GDPR Art. 6 lawful basis and Art. 13 (S-06); CASL implied consent (S-08) | Good, honest wording. The risk is in operations: a CRM that drops these contacts into newsletters would break the "only" promise and, for Canadians, CASL. | Keep the wording. In the CRM, tag form source and block marketing sends to anyone without the opt-in. The privacy policy names "responding to your request" as the purpose and legitimate interest as the GDPR basis. |
| L-018 | Fix before launch | Whole site; `docs/PLAN.md` WEB-014, WEB-026; results call booking link | Analytics script (if any); calendar booking for the results call | ePrivacy Art. 5(3), EDPB Guidelines 2/2023 v2.0 (S-11); UK PECR as amended by DUAA 2025 (S-10); CCPA/CPA opt-out only once covered | Whether a banner is needed depends on WEB-026. An embedded third-party calendar could also set cookies (ban 26). | Use the decision table in section 5.5. Link out to the booking tool instead of embedding it. Never load a script from a third-party domain on the marketing site (WEB-014). |
| L-019 | Fix before launch | `pricing.md` Design Partners; `erp-request-system.md`; W-0025 | "only with your written approval, your logo and a short quote on this site"; "Any quote shown discloses the discount" (note) | FTC Endorsement Guides 16 CFR 255.5 (S-13); Consumer Review Rule 16 CFR 465.2 and 465.5 (S-12); Never Ship ban 3 | No quotes yet (good). When one comes, the 80% discount, the feedback duties, and any free work are material connections that need a clear, unavoidable disclosure. The quote must also reflect the partner's honest experience. | Plan in 4. Use a written quote and logo release form, with a disclosure placed right next to the quote: "[Company] is a design partner and received 80% off its first year in return for feedback." No editing of quotes beyond trimming, approved in writing. No quotes from officers or staff without saying so. |
| L-020 | Fix before launch | `pricing.md` plan rows | "Essentials, from $24,000 a Year" (and the other three); tier names "placeholders"; add-on prices | FTC Act s5 (S-14) | A "from" price must be a real price that a real buyer can get for the configuration described. The prices are W-0094 research numbers, still to be revisited. | Before launch, Jorgen confirms each "from" price is the actual list price for the stated scope. Add under the plans: "List prices in US dollars per year, before tax. Your order form sets your final price and scope." Remove "placeholder" tier names or make them final. If prices aren't final at launch, replace them with "Get a Quote". |
| L-021 | Fix before launch | `pricing-questions.md` Renewal | "The contract renews each year unless either side gives 60 days' notice. We send a written reminder before that window opens." | Colorado automatic renewal law, C.R.S. 6-1-732 as amended by SB25-145 (S-18) | The law now covers businesses as well as individuals. It requires clear renewal terms before signing, a reminder notice, and an online way to cancel when the contract was made online. | Plan in 4. Counsel aligns the MSA renewal clause. Send the written reminder at least 25 days before the 60-day notice deadline (so about 90 days before renewal). Offer cancellation by email or online if order forms are e-signed. The page keeps the line, and the [CONFIRM notice window, PRV-018] tag stays until the MSA is final. |
| L-022 | Fix before launch | `home.md` problems row 7 and How It Works step 4; `problems.md` row 7; `solutions.md` hero and Audit and IPO Readiness; `erp-systems.md` close; `team-sox-compliance.md`; `ipo-readiness.md` close | "reaching compliance"; "on the steps to reach compliance and stay there"; "track your progress toward clean access controls and SOX compliance"; "so your SOX evidence is ready when testing starts"; "so you stay audit ready"; "on your way to clean access and SOX compliance"; "Start Your First SOX Year With the Evidence Ready" | FTC Act s5 (S-14); proof inventory Not yet ("never SOX compliant or SOX ready") | Each one implies an outcome that depends on the customer and their auditor. Combined with consulting, it also sets up a claim against us if a customer fails a test. | Plan in 4. Swap outcome words for activity words: "help you work toward", "evidence you can show your testers", "keep each quarter's report and audit trail". Keep "SOX" as the context, never as a result we deliver. |
| L-023 | Fix before launch | `run-record.md` meta, hero, Sealed When It Runs | "so testers can check it is complete, accurate, and unchanged before they rely on it" | FTC Act s5 (S-14) | A cryptographic seal shows the report hasn't changed since it ran. It doesn't show the report is complete or accurate. That depends on the source extract and the ruleset. | Change to: "so testers can confirm it hasn't changed since it ran, and tie its counts back to the ERP when they check completeness and accuracy." |
| L-024 | Fix before launch | `home.md` Built for Every ERP; `erp-sap-concur.md` hero; `audit-firms.md` hero and meta; `problems.md`; `team-sox-compliance.md` | "Every entitlement in each ready system reviewed"; "mapped to every entitlement"; "accurately prioritizes the entitlements worth reviewing"; "complete sensitive access and SoD ruleset" | FTC Act s5, substantiation for absolute claims (S-14) | Absolute words ("every", "complete", "accurately") need proof that covers every case. A vendor can add entitlements the day after release. | For each ready system, keep a coverage file (entitlements in the vendor's published list at release X, against entitlements mapped) as the evidence for "every". Phrase it as "every entitlement in [vendor]'s published list for release [X]". Change "accurately prioritizes" to "ranks by risk, with a written reason for each ranking". |
| L-025 | Fix before launch | Security, Trust Center, Integrations, Who We Are | "encrypted in transit and at rest"; "kept apart in two layers"; "every access is logged"; "Credentials are kept in a separate secrets vault for each customer and rotated on a schedule"; "An independent firm has tested the application"; CAIQ, SIG Lite, VPAT, status page | FTC Act s5; the FTC treats misstated security as deceptive (S-14) | All tagged [LAUNCH CHECK], which is good. Security claims draw the most buyer reliance and the most enforcement. | Each claim ships only with evidence in RSK-008 (config screenshot, test report, pen test letter). "Last updated" changes with any fact. Name the pen test date in the summary letter, not on the page. |
| L-026 | Fix before launch | `pricing.md` Enterprise Intelligence; compare table | "AI insights (analysis of your findings, trends across runs, and remediation suggestions)" | FTC Act s5 (S-14); FTC focus on AI claims | AI features draw extra FTC scrutiny for overstated abilities. The feature doesn't exist yet (PRD-008). | Keep the [LAUNCH CHECK]. At launch, describe only what it does, and add "AI suggestions are reviewed by your team before any change". If it isn't built, cut the row and the tier name. |
| L-027 | Fix before launch | Site-wide (ERP names on 50+ pages); ERP Systems artboard has "Product names are trademarks of their owners." | NetSuite, Oracle Fusion Cloud, SAP Concur, Microsoft Dynamics 365 Business Central, Workday, Sage Intacct, Salesforce, Coupa, and others | Nominative fair use (S-20); Oracle third-party trademark and logo guidelines (S-21) | Naming the systems to say what we work with is fair use if we use only the names, no more than needed, and imply no sponsorship. Oracle asks for a disclaimer of association and bars its logos without written authorization. The trademark line appears on one artboard only. | Plan in 4. Put a site-wide footer line naming each vendor and disclaiming any affiliation. No vendor logos anywhere (the funnel stays names only, W-0063). Use "for NetSuite" phrasing, never "NetSuite's" ruleset or a vendor name in our product names. |
| L-028 | Fix before launch | Articles (20), the four access guide PDFs, four datasheets | Vendor documentation summarized or quoted; field and permission names | Copyright (17 U.S.C. 106, 107) | Vendor docs are copyrighted. Facts and permission names aren't, but copied passages and screenshots of vendor UI can be. | Before launch, check each article and PDF for passages copied from vendor docs (anything over a sentence). Paraphrase, or quote briefly with a link. No vendor UI screenshots. Datasheets and guides carry our copyright line and the trademark footer from L-027. |
| L-029 | Fix before launch | Partners, For Audit and Advisory Firms | "refer clients, work on client projects together"; "your firm gets its own Countersign tenant... so your team can run reports for your clients" | AICPA Code ET 1.520 commissions and referral fees, and the independence rules; Colorado Board rule 3 CCR 705-1-12 disclosure (S-17) | CPA firms may not take a commission for referring a product to an attest client, and must disclose permitted referral fees in writing. Hosting client data or running controls for an attest client can impair independence. If a firm partners with us on its own audit clients, the firm carries that risk, and we carry deal risk if terms ignore it. | Plan in 4. Partner terms (Jorgen): no commission or referral fee to a firm for any client it audits, reviews, or compiles; written disclosure for any permitted fee; the firm confirms it has checked its own independence. Page line: "Each firm decides how its independence rules apply before working with us." |
| L-030 | Fix before launch | `who-we-are.md` founder story | "Most access risk tools hand you a long list of conflicts and leave the cleanup to you." | FTC Act s5, implied comparative claims (S-14); W-0015 | No competitor is named (confirmed: no page names one). This is still a broad claim about rival tools that needs a basis. | Tie it to the buyer research (`buyer-research.md` themes) and soften it: "Many buyers told us their access tools handed them a long list of conflicts and left the cleanup to them." Or rephrase it as our own goal. |
| L-031 | Fix before launch | Starter pack, demo, and request system forms; `form-data-retention.md` | Any email domain accepted (W-0019); waiting rows kept up to 24 months | GDPR Arts. 3(2), 27, and 44 to 49 (S-06); PIPEDA (S-07) | EU and UK visitors make GDPR and UK GDPR likely to apply, which brings an Article 27 representative (EU and UK) and transfer disclosures. Long retention for waiting requests needs a stated reason. | Counsel decides on Article 27 and UK representatives (low-cost services exist). The privacy policy explains that data is processed in the US. Keep the 24-month waiting window only with the "we'll email you when ready" purpose stated, and offer deletion on request (already in the table). |
| L-032 | Fix before launch | `self-check.md` 15 to 20 band | "Ready to Test: Your controls look ready for most tests." | FTC Act s5 (S-14) | A self-scored quiz can't tell anyone their controls are ready for audit testing. | Rename the band "Strong Foundations" and change the line to: "Your answers suggest strong habits. A test on your own data is the next step." Add under the score: "This self-check is a guide, not an audit or assessment." |
| L-033 | Fix before launch | `pricing.md`, `buyers-guide.md`, `home.md`, `team-*.md` | "at least 20 hours of consulting"; "consulting hours with the people who built the ruleset"; "a named advisor"; "We reply within one business day" | FTC Act s5 (S-14); professional liability | Service promises are contract terms buyers will hold us to. "The people who built the ruleset" means Connor personally, so it's a capacity promise. | Put hours, scope, and response times in the MSA and order form, and match the page to them. Change "with the people who built the ruleset" to "with our ruleset team". Consulting goes under a SOW with a liability cap (see L-012). |
| L-034 | Fix before launch | Design partner offer: `pricing.md`, `erp-request-system.md`, `erp-systems.md`, `how-we-map.md`, `product.md`, `thank-you-system-request.md`, `who-we-are-news.md`, `demo.md` note | "80% off your first year... nothing for the software before then"; Year two 20% off "[CONFIRM terms with Daniel and Jorgen]" | FTC Act s5 (S-14) | Discount claims must match the signed terms. The terms are still open, the approver changed (Jorgen only now), and eight pages repeat them. | Jorgen confirms the terms. Keep one source of truth (Pricing), and have the other pages say "80% off your first year; see the terms" with a link. Update the note "[CONFIRM terms with Daniel and Jorgen]" to Jorgen. |
| L-035 | Fix before launch | Product and Home finding screens; Product sensitive access table | Made-up users at "Northgate Supply" (W-0102) | Synthetic Data Only SEC-007; FTC Act s5 | Synthetic data is required, but a buyer could take the screen for a real customer's report. "Northgate Supply" may also be a real company's name. | Label each product screen "Sample report, made-up company and users". Pick a fictional company name and check it isn't a real business, or use an obviously fictional one (such as "Example Manufacturing Co."). |
| L-036 | Fix before launch | `who-we-are.md` team photos; `assets/team/` | Photos and names of Connor, Daniel, Jorgen | Right of publicity; FTC Act s5 | Using a person's name and photo in marketing needs their consent, especially Daniel's, now that his role has changed. | Get a short written OK from each person shown. Remove Daniel's photo unless he agrees to the new title (L-010). |
| L-037 | Fix before launch | Site and Trust Center | "WCAG 2.2 AA for the application and this site [LAUNCH CHECK: move up when tested]"; VPAT | ADA Title III (S-19); FTC Act s5 | Claiming conformance before testing would be false. The current wording ("working toward") is right. | Move it to "How We Protect" only after the W-0147 manual test pass on every page, and date the claim. The VPAT ships only when it's written from a real test. |
| L-038 | Nice to have | `sox-access-testing.md` | "In KPMG's 2026 poll of more than 2,900 audit and risk leaders..." | Copyright and attribution | Sourced with a link (good). KPMG's name is used only to credit the source (fair use). | Keep the link next to the stat, as now. Recheck the figures against the PDF before launch. |
| L-039 | Nice to have | `ipo-readiness.md` What the First Year Looks Like | "newly public companies can usually leave out management's report on internal control over financial reporting"; "certify the report under Sections 302 and 906" | Accuracy of legal statements | Both are correct summaries of SEC transition rules, but a legal summary on a marketing page invites reliance. | Keep the existing [CONFIRM wording with counsel] tag. Link the SEC rule and add "This is a summary, not legal advice." |
| L-040 | Nice to have | Footer; build | Fonts (Host Grotesk, JetBrains Mono: SIL OFL 1.1), Lucide icons (ISC) | SIL Open Font License 1.1; ISC License | Both allow commercial use. OFL asks that the license travel with the font files, and ISC asks that its notice stay in copies. | Ship the OFL text beside the font files and the Lucide ISC notice in a `/licenses` page or the repo's third-party notices file. No action on the canvas. |
| L-041 | Nice to have | Privacy policy (to write) | Children's statement | CPA SB24-041 minors' amendments (S-22); COPPA | A B2B site doesn't target children. A one-line statement closes the question. | Add to the privacy policy: "This site is for business use and isn't directed to anyone under 18. We don't knowingly collect data from minors. If we learn we have, we delete it." |

---

## 4. Fix Plan Details

For the findings marked "Plan in 4". Each plan is in order, so you can hand it straight to the canvas pass or to counsel.

### L-001 Business Identity

1. **Form the entity** (counsel): pick the type (Colorado LLC or Delaware C corporation, depending on fundraising plans) and file it. File a Colorado trade name if you'll sell under a name that differs from the legal name.
2. **Get a business address:** a USPS PO box or a CMRA private mailbox. CAN-SPAM accepts either (S-09), and so does CASL (S-08). Never a home address (WEB-017).
3. **Get the domain and email:** buy the domain, set up role mailboxes (sales@, support@, security@, privacy@, audit@, partners@), and set up SPF, DKIM, and DMARC (WEB-005).
4. **Fill the tags:** in the page builder specs, then rebuild the copy files, the canvas footer, the datasheets, and the access guide PDFs. Re-run `launch_sweep.py`.
5. **Done when:** the sweep shows 0 `[TBD legal entity]`, `[TBD domain]`, and address tags, and the footer reads "© 2027 [Legal name]. [Address]."

### L-002 Final Name

1. Shortlist two or three names and run a quick USPTO search yourself (free) to drop obvious conflicts.
2. Counsel runs a full clearance search on the top pick: federal, state, and common law, in software (Class 9) and SaaS (Class 42).
3. Secure the domain and the LinkedIn company page (WEB-005), then file a USPTO application if counsel advises it.
4. Global replace in the specs, copy files, canvas, PDFs, and meta. Log it as a W- decision replacing W-0001.

### L-007 Starter Pack Data Terms

1. **Write "Free Access Risk Check Terms"** (counsel reviews, about one page): we process the export only to run the check; we act as the uploader's processor or service provider; we follow its instructions, keep it confidential, secure it, use no subprocessors beyond those listed, delete export and results within 60 days (the W-0082 maximum), help with rights requests, and report a breach without undue delay. Liability is capped, and results are given "as is" and are not audit evidence.
2. **Show them on the upload page** with an unticked "I agree on behalf of [company]" box. The four-field form stays as it is (ban 12).
3. **Minimize what's collected:** the upload email asks for user ID, status, roles, and entitlements only. Names and emails are optional, and the email shows how to swap them for IDs.
4. **EU and UK exports:** until counsel approves, the terms say "Please don't upload data about people in the EU or UK." After approval, add Standard Contractual Clauses (or rely on Data Privacy Framework certification if we certify).
5. Keep "NDA on request" for prospects who want their own paper.
6. **Done when:** the terms page exists, the upload page records acceptance (time, name, company, terms version), and `form-data-retention.md` names the terms.

### L-010 Team Facts

1. **Connor decides** how Daniel appears (Facts Needed, item 3).
2. **Who We Are hero:** "Countersign is [legal name], run by Connor Thompson and Jorgen Mandl." Rewrite the heading and meta without "Three People".
3. **Team list:** Connor and Jorgen as co-owners. Daniel appears only with his written OK, under an accurate title, with no "Co-owner".
4. **Close:** "The demo is run by one of our founders."
5. **Home:** "He runs Countersign with Jorgen Mandl."
6. Log the change, and note that the root `CLAUDE.md` and the main `PROJECT_LOG.md` still list Daniel as co-owner (already in Waiting on Connor).

### L-011 and L-012 Auditor Titles

1. **Bio line** (Who We Are, Talk to a CIA): "Connor holds the Certified Internal Auditor (CIA) designation from The Institute of Internal Auditors, plus the CISA and CISSP."
2. **Everywhere else:** "approved by our CIA" or "approved by Connor Thompson, CIA". Home heading: "Built by an Internal Auditor" or "Built by a CIA".
3. **Site-wide footer line, and under the Talk to a CIA hero:** "Countersign is not a CPA firm and does not perform audits, reviews, compilations, or other attest services."
4. **Talk to an Auditor page:** rename it "Talk to a CIA", or keep the name if counsel clears it. Add: "An introductory call. It isn't an audit, an assurance engagement, or legal advice." Keep the RACM and ITGC topics, but describe them as "how we could help" rather than advice given on the call.
5. **Before launch:** professional liability (E&O) insurance that covers consulting, and a consulting SOW template with a liability cap and no-reliance language.
6. Counsel confirms (Questions 1 and 2).

### L-019 Quotes and Logos

1. A one-page release form: the exact quote text, logo use, where it appears, revocable on notice.
2. A disclosure in the same visual block as the quote, the same size as the attribution: "[Company] is a Countersign design partner and received a discount in return for feedback."
3. Remove the quote within 30 days of a revoked approval or an ended partnership, if the release says so.
4. Add a row to `proof-inventory.md` for each quote, with its approval file.

### L-021 Renewal

1. Counsel drafts the MSA renewal clause to C.R.S. 6-1-732: renewal terms clear and conspicuous before signing, the notice period, and how to cancel.
2. Ops sets a reminder 90 days before each renewal (so it goes out before the 60-day window opens) and keeps the sent copy.
3. If order forms are signed online, offer cancellation by email to a named address, and confirm it in writing.
4. The page line stays. Clear the [CONFIRM] tag once the MSA is final.

### L-022 Outcome Claims

Swap list for the canvas pass:

| Now | Proposed |
|---|---|
| "we consult with your team on fixing each risk and reaching compliance" | "we consult with your team on fixing each risk" |
| "and on the steps to reach compliance and stay there" | "and on keeping access clean between reviews" |
| "track your progress toward clean access controls and SOX compliance" | "track your progress, run after run" |
| "so your SOX evidence is ready when testing starts" | "so each quarter's report and audit trail are on hand when testing starts" |
| "so you stay audit ready" | "so you can show what changed between quarters" |
| "on your way to clean access and SOX compliance" | "on your way to cleaner access" |
| "Start Your First SOX Year With the Evidence Ready" | "Start Your First SOX Year With Access Evidence in Order" |
| "Solutions for Access Risks, ITGCs, and SOX Compliance" | "Solutions for Access Risks, ITGCs, and SOX Programs" |

### L-027 Trademarks

1. **Footer line on every page:** "NetSuite and Oracle Fusion Cloud are trademarks of Oracle and/or its affiliates. SAP Concur is a trademark of SAP SE. Microsoft Dynamics 365 Business Central is a trademark of Microsoft Corporation. Workday, Salesforce, Sage Intacct, Coupa, and other product names are trademarks of their owners. [Company] is not affiliated with, endorsed by, or sponsored by any of them."
2. The first mention on each page uses the full product name ("Oracle NetSuite"). Later mentions can be short.
3. No vendor logos, vendor colors, or vendor names in our product, plan, or page names.
4. Keep the funnel names-only (W-0063).

### L-029 Audit Firm Partners

1. Jorgen drafts partner terms with counsel: referral only, no commission or fee for any client the firm audits, reviews, or compiles; written disclosure for any permitted referral fee (3 CCR 705-1-12); the firm confirms it has assessed its own independence before using our software for an attest client.
2. Partner tenant terms: the firm is the customer, the firm's client data stays in the firm's tenant, and the firm decides how it uses reports in any engagement.
3. Page line on Partners and For Audit and Advisory Firms: "Each firm decides how its independence rules apply before working with us."

---

## 5. Pages and Sections to Add

### 5.1 Privacy Policy (`/privacy`)

Written to GDPR Article 13, which also covers CalOPPA and PIPEDA. Contents:

1. **Who we are:** legal name, address, privacy@ contact, EU and UK representative if appointed (L-031). Effective date (CalOPPA, S-04).
2. **What we collect, form by form:** demo, starter pack (plus the upload, L-007), contact mailboxes, Talk to an Auditor, partner, request a system, security documents. The self-check collects nothing (P-27). Also IP addresses for rate limits (W-0007), email delivery logs, and analytics per WEB-026.
3. **Why and on what basis:** answering your request (legitimate interest, or steps before a contract); updates email (consent); security and abuse prevention (legitimate interest); legal duties.
4. **How long:** the `form-data-retention.md` table, row by row, plus the purge cadence.
5. **Who we share with:** a link to `/subprocessors`. "We don't sell or share personal data for advertising."
6. **International transfers:** processed in the US, and the safeguards used.
7. **Your rights:** access, correction, deletion, objection, withdrawing consent, and complaints to a regulator (EU, UK, Canada). How to ask, and the 30-day response from the retention table.
8. **Do Not Track and Global Privacy Control:** how the site responds (CalOPPA requires a DNT statement, S-04).
9. **Cookies:** per section 5.5.
10. **Children:** per L-041.
11. **Changes:** how we notify, and the dated change log.

### 5.2 Site Terms of Use (`/terms`)

Who may use the site; our IP in the articles, guides, datasheets, and self-check (personal and internal business use allowed, no resale); free content and the check results are information only, not audit, legal, or accounting advice; no warranty and a liability cap; trademark notice (L-027); the not-a-CPA-firm line (L-011); Colorado governing law; how changes are made. A line saying the software is governed by the MSA, the DPA, and the order form, with the MSA and DPA **offered on request** (a link to request them from the Trust Center). Publishing the MSA isn't required. A public DPA page is common and helps security reviews, but it's optional (Question 9).

### 5.3 Subprocessors (`/subprocessors`)

Two tables, each with columns for name, purpose, data, location, and date added. **App:** cloud host, database, email, support tooling (from RSK-008 and PRV-004). **Website:** host (Vercel, planned), form back end and email (Resend or Postmark), upload storage for the starter pack, calendar tool, CRM if any, analytics only if hosted by a third party. A "notify me of changes" line, which customer DPAs usually require.

### 5.4 Accessibility Statement (`/accessibility`)

The standard (WCAG 2.2 AA), the date of the last full test and how it was done (keyboard, screen reader, contrast, zoom, reduced motion, per W-0147), known gaps with dates to fix them, and a contact for barriers (accessibility@ or support@) with a response time. Claim conformance only for pages that were tested.

### 5.5 Cookies and Consent: The WEB-026 Decision Table

| Choice | US | EU | UK | Canada | What the page and policy say |
|---|---|---|---|---|---|
| **No analytics** | No banner | No banner | No banner | No banner | "This site sets no cookies and runs no analytics." Simplest and lowest risk. |
| **Self-hosted Plausible (cookieless)** | No banner. No CPA or CCPA opt-out duty at our size. | Gray area: EDPB Guidelines 2/2023 read Art. 5(3) to cover more than cookies, such as scripts that read device data (S-11). Several EU regulators accept cookieless, aggregate analytics without consent, but not all. Counsel decides (Question 6). | No banner if it's used only for aggregate statistics to improve the site, with clear information and an opt-out link (DUAA 2025, S-10) | No banner. Explain it in the policy (PIPEDA). | Name the tool, say it runs on our domain, sets no cookies, keeps no IPs or profiles, and give an opt-out link. |
| **Self-hosted Umami (cookieless)** | Same as Plausible | Same as Plausible | Same as Plausible | Same as Plausible | Same as Plausible |

Either way: no third-party scripts (WEB-014), link out to the booking tool instead of embedding it, and keep only strictly necessary cookies (form security, if any). If the EU answer is "consent needed", the choices are no analytics, a light consent prompt shown only to EU visitors, or no analytics for EU visitors.

### 5.6 Footer Additions

The legal name and mailing address; links to Privacy, Terms, Subprocessors, Accessibility, and Security; the trademark and non-affiliation line (L-027); the not-a-CPA-firm line (L-011).

### 5.7 Free Access Risk Check Terms (`/starter-pack/terms`)

Per L-007, linked from the upload page and the upload email.

### 5.8 Not Needed

- **Cookie banner:** not needed with any WEB-026 choice for US, UK, or Canadian visitors. EU per Question 6.
- **"Do Not Sell or Share" link:** not needed. We sell nothing, and CCPA doesn't apply yet (S-03).
- **Separate children's page:** not needed. One line in the privacy policy (L-041).
- **Public SLA:** not needed on the site. It's in the MSA and offered on request.

---

## 6. Questions for Counsel

1. **Colorado title rule:** does using "Certified Internal Auditor (CIA)" in marketing, and "approved by a Certified Internal Auditor", break C.R.S. 12-100-112(3)(b) for a non-CPA, given no exception names IIA designations? Would "CIA" alone, plus a not-a-CPA-firm line, settle it? (L-011)
2. **"Talk to an Auditor":** is the page name, plus ITGC and RACM consulting topics, a problem under C.R.S. 12-100-116? Should it be "Talk to a CIA"? What engagement terms and insurance do we need before paid consulting? (L-012)
3. **Auditor independence:** if we consult for a company and its external auditor uses our reports or software, does any independence or SEC Rule 2-01 issue land on us, or only on the firm? Do partner terms need anything beyond L-029? Would our consulting on control design create problems for a future SOC 1 report on our own service?
4. **Starter pack:** are the L-007 processing terms enough? Should we block EU and UK uploads until SCCs or Data Privacy Framework certification are in place?
5. **GDPR and UK GDPR:** do we need Article 27 representatives in the EU and UK at launch, given lead forms open to all domains? (L-031)
6. **EU analytics:** do self-hosted, cookieless Plausible or Umami need consent for EU visitors under Art. 5(3) after EDPB Guidelines 2/2023? (Section 5.5)
7. **Auto-renewal:** does C.R.S. 6-1-732 as amended by SB25-145 apply to our annual order forms signed by e-signature, and what notice timing and cancellation method satisfy it? (L-021)
8. **Entity and name:** entity type and state, the trademark clearance search, and whether to file a USPTO application before launch. (L-001, L-002)
9. **MSA and DPA:** publish them on the site, or offer them on request only? Is a public DPA page worth it for security reviews?
10. **Retention windows:** are the 12-month lead windows, the 24-month waiting window, and the 60-day export window in `form-data-retention.md` defensible under GDPR's storage limitation rule? (Already [CONFIRM counsel] in that file.)
11. **E&O and cyber insurance:** what limits suit consulting hours plus a SaaS tool that holds customer access data?
12. **Consent and Global Privacy Control (security assessment Finding 10, 2026-12-05):** the consent tool, footer consent link, and GPC handling aren't built, and Umami waits on them. Does honoring GPC as an opt-out of analytics, with consent first for EU and UK visitors, meet the US state laws and Article 5(3) together? (Ties to question 6 and section 5.5.)
13. **Vendor log retention:** host and email provider logs hold raw IPs and lead details under their own retention. Must each be set to our 30-day window, or is naming each vendor's own retention in the privacy policy enough? (`form-data-retention.md`, Gaps section.)
14. **Terms acceptance record:** is keeping the starter pack terms record 12 months after its upload is deleted right, as proof of what was agreed? (`form-data-retention.md`, new row.)

---

## 7. Facts Needed From Connor

1. **Final company name** and the date you expect the entity to be formed. (L-001, L-002)
2. **Mailing address plan:** PO box or CMRA, and which city. (L-001)
3. **Daniel:** shown as an advisor with his written OK, or not shown at all? (L-010, L-036)
4. **Talk to an Auditor:** keep the name pending counsel, or rename it to "Talk to a CIA" now? Is the call free? (L-012)
5. **WEB-026:** Plausible, Umami, or none. (L-014, L-018)
6. **Form back end and email provider** (Resend or Postmark), **calendar tool**, **upload storage**, and any **CRM**, for the subprocessors page. (L-005)
7. **Design partner terms** as Jorgen approves them, including year two at 20%. (L-034)
8. **Prices:** are the four "from" prices final for launch, or does the page switch to "Get a Quote"? (L-020)
9. **Consulting:** who besides you delivers consulting hours, and will you carry E&O insurance before launch? (L-012, L-033)
10. **EU and UK leads:** do you want to accept them at launch, or limit the starter pack check to US and Canadian companies at first? (L-007, L-031)
11. **Quotes:** do you expect any design partner quotes before launch? (L-019)

---

## 8. Sources

Checked 2026-12-01.

| ID | Source |
|---|---|
| S-01 | Colorado Attorney General, Colorado Privacy Act FAQ and overview: https://coag.gov/cpa |
| S-02 | C.R.S. 6-1-1303 (definitions, "consumer"): https://colorado.public.law/statutes/crs_6-1-1303 |
| S-03 | California Privacy Protection Agency, Updated Monetary Thresholds in CCPA (effective 1 January 2025): https://www.cppa.ca.gov/regulations/cpi_adjustment.html |
| S-04 | California Business and Professions Code 22575 (CalOPPA): https://law.justia.com/codes/california/code-bpc/division-8/chapter-22/section-22575/ |
| S-05 | Texas Attorney General, Texas Data Privacy and Security Act: https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/enforcing-privacy-and-data-security-laws-protect-texans/texas-data-privacy-and-security-act |
| S-06 | GDPR Article 27 (and Article 3(2)): https://gdpr-info.eu/art-27-gdpr/ ; Art. 27(2) exception text: https://www.legislation.gov.uk/eur/2016/679/article/27/2020-01-31/data.html |
| S-07 | McMillan LLP, OPC finds PIPEDA applies to foreign-incorporated business (real and substantial connection): https://www.mondaq.com/canada/Privacy/884888/ ; Office of the Privacy Commissioner, PIPEDA application: https://priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/lbe_080523 |
| S-08 | Electronic Commerce Protection Regulations (CRTC), SOR/2012-36: https://laws-lois.justice.gc.ca/eng/regulations/sor-2012-36/FullText.html ; CRTC Bulletin 2012-548: https://crtc.gc.ca/eng/archive/2012/2012-548.htm |
| S-09 | FTC, CAN-SPAM Act: A Compliance Guide for Business: https://www.ftc.gov/business-guidance/resources/CAN-SPAM-act-compliance-guide-business |
| S-10 | Clifford Chance, Data (Use and Access) Act: cookies and trackers: https://www.cliffordchance.com/insights/resources/blogs/talking-tech/en/articles/2025/07/what-you-need-to-know-about-the-data-use-and-access-act-cookies-and-trackers.html ; HSF Kramer, UK reform goes live (2026): https://www.hsfkramer.com/en_US/notes/data/2026-posts/uk-data-protection-and-privacy-reform-goes-live-what-you-need-to-know |
| S-11 | EDPB Guidelines 2/2023 on the Technical Scope of Art. 5(3) ePrivacy Directive, v2.0 (7 October 2024): https://edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf |
| S-12 | 16 CFR Part 465, Rule on the Use of Consumer Reviews and Testimonials: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465 ; FTC warning letter template (penalty $53,088): https://search.ftc.gov/system/files/ftc_gov/pdf/2025-Fake-Review-Warning-Template.pdf |
| S-13 | 16 CFR Part 255, Endorsement Guides (revised 26 July 2023): https://www.federalregister.gov/documents/2023/07/26/2023-14795/guides-concerning-the-use-of-endorsements-and-testimonials-in-advertising |
| S-14 | FTC Policy Statement Regarding Advertising Substantiation: https://www.ftc.gov/node/52431 |
| S-15 | C.R.S. 12-100-112, Use of the title "certified public accountant": https://colorado.public.law/statutes/crs_12-100-112 |
| S-16 | C.R.S. 12-100-116 (unlawful acts), 12-100-117 (exceptions), 12-100-118 (single act evidence): https://colorado.public.law/statutes/crs_12-100-116 ; https://colorado.public.law/statutes/crs_12-100-117 ; https://colorado.public.law/statutes/crs_12-100-118 |
| S-17 | Colorado State Board of Accountancy rule 3 CCR 705-1-12 (commission and referral fee disclosure): https://regulations.justia.com/states/colorado/700/705/rule-3-ccr-705-1/section-3-ccr-705-1-12/ ; Journal of Accountancy, SOC engagements: ethics risks with tool providers (April 2026, ET 1.520.001): https://www.journalofaccountancy.com/issues/2026/apr/soc-engagements-ethics-risks-with-tool-providers/ |
| S-18 | C.R.S. 6-1-732: https://colorado.public.law/statutes/crs_6-1-732 ; Ogletree, Colorado updates requirements for consumer- and business-facing automatically renewing contracts (SB25-145): https://ogletree.com/insights-resources/blog-posts/colorado-updates-requirements-for-consumer-and-business-facing-automatically-renewing-contracts/ |
| S-19 | ABA Business Law Today, Digital Accessibility Under Title III of the ADA (August 2025): https://www.americanbar.org/groups/business_law/resources/business-law-today/2025-august/digital-accessibility-under-title-iii-ada/ ; Level Access, 2025 lawsuit figures (Seyfarth Shaw): https://www.levelaccess.com/doj-puts-draft-digital-accessibility-rules-inactive-list/ |
| S-20 | Ninth Circuit Model Civil Jury Instruction 15.26, Nominative Fair Use: https://www.ce9.uscourts.gov/jury-instructions/civil/chapter-15/15-26-defenses-nominative-fair-use/ |
| S-21 | Oracle, Third Party Usage Guidelines for Oracle Trademarks: https://www.oracle.com/legal/trademarks/ ; Oracle Logos: https://www.oracle.com/es/legal/logos/ |
| S-22 | BCLP, Colorado's children's privacy amendments (SB24-041), April 2026: https://www.bclplaw.com/print/v2/content/1575097/colorados-childrens-privacy-amendments-a-compliance-check-at-the-six-month-mark.pdf |

Not separately sourced, so counsel to confirm: Lanham Act clearance for the final name (L-002), copyright fair use for vendor documentation (L-028), right of publicity for team photos (L-036), and the SEC filing rules summarized on IPO Readiness (L-039).
