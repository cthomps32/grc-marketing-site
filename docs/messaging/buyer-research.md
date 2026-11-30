# Buyer Research: Access Control Pain Points

**Purpose:** what buyers of access control tools (SoD, sensitive access, user access reviews) complain about most, ranked, with the role that raises each one, so the home page answers those concerns fast. Internal working doc, like `positioning.md`: it names vendors where a source does, and nothing here is published as written. The site still never names a competitor (W-0015) and every claim on it needs proof next to it (`proof-inventory.md`, ban 11).

**Status:** research done 2026-11-25 (Claude, at Connor's request). Home page proposals come after Connor's go-ahead, in their own file. Framing is ERP-agnostic (W-0044, W-0046): sources were picked for any ERP, and NetSuite shows up only where a source is about it.

---

## 1. How this was done

- **Where we looked:** public reviews (G2, Gartner Peer Insights, Capterra), audit firms (KPMG, Protiviti, Crowe, BDO, Grant Thornton, Schneider Downs, RSM), standard setters and professional bodies (PCAOB, IIA, ISACA), analysts (Gartner, KuppingerCole), practitioner forums (SAP Community, Oracle Customer Connect) and vendor write-ups.
- **Scoring:** each theme gets a **frequency** score (how many of six source types raise it: reviews, audit firms, standard setters and professional bodies, analysts, forums, vendors; 1 to 6) and a **strength** score (1 = mentioned, 2 = stressed as a main problem, 3 = backed by survey numbers or regulator findings). Rank = frequency + strength, ties broken by strength.
- **Vendor sources** sell against these pains, so they show what vendors think buyers feel, not proof that buyers feel it. They count toward frequency but never alone toward strength 3.
- **Recency:** each source carries its date. "Undated" means the page shows none.

### Limits (read before trusting the ranking)

1. **Review sites are thin for this category.** G2 has 133 Fastpath reviews, 31 for SAP Access Control, 15 for Pathlock and none for SafePaaS. G2's own summaries are machine-made and give no counts. Gartner Peer Insights shows ratings and a few snippets, but full review text needs a login, so we read only the public parts. Capterra's search for "segregation of duties" turned up no SoD tools with reviews. So reviews tell us more about usability than about rules.
2. **Reddit was off limits** to the browser tool, so forum coverage is the SAP and Oracle vendor communities only. Worth a manual skim of r/ITAudit and r/sysadmin by Connor or Jorgen before launch.
3. **The best numbers come from one survey** (KPMG's February 2026 webcast poll). It's large (2,900+ audit and risk leaders) but it's a webcast poll, not a formal study.
4. **ISACA Journal 2026 volume 1** ("A Reintroduction to Segregation of Duties") is members only; not read.

---

## 2. Ranked Pain Points

| Rank | Theme | Freq. | Strength | Score | Raised most by (positioning.md section 1) |
|---|---|---|---|---|---|
| 1 | Access reviews get rubber-stamped because reviewers lack context | 4 | 3 | 7 | SOX manager, IT audit manager, control owners |
| 2 | Evidence auditors can't rely on: incomplete or unprovable access reports | 3 | 3 | 6 | IT audit manager, CAE, SOX manager, external auditors |
| 3 | Admin and other sensitive access drive material weaknesses | 3 | 3 | 6 | CISO or IAM lead, IT audit manager |
| 4 | Long, complex setup and ruleset tailoring | 4 | 2 | 6 | CISO or IAM lead, ERP owner, SOX manager |
| 5 | Several ERPs, each with its own security model | 2 | 3 | 5 | CISO, CAE |
| 6 | Reports that don't help management decide what to fix | 3 | 2 | 5 | Controller or CAO, CAE, SOX manager |
| 7 | Rulesets drift as the ERP and roles change | 3 | 2 | 5 | IT audit manager, ERP owner |
| 8 | Too much noise: conflicts flagged that nobody can act on | 2 | 2 | 4 | IT audit manager, SOX manager, controller |
| 9 | Fixes don't stick because role design is the root cause | 2 | 2 | 4 | Controller, ERP owner |
| 10 | Opaque pricing and high total cost | 2 | 2 | 4 | CAE, controller (budget owners) |
| 11 | The ERP doesn't flag SoD conflicts on its own | 2 | 1 | 3 | ERP owner, controller |

Ties are broken by strength, then frequency, then the number of separate sources (that puts 2 above 3). Trade press is counted with vendors.

**Reading the ranking:**

- **Access reviews and their evidence lead.** Ranks 1 and 2 are the only themes with a large survey behind them: KPMG's 2026 poll put access review deficiencies first and key report deficiencies second among SOX IT challenges. Together they say buyers lose more sleep over *proving* access is right than over *finding* conflicts.
- **Sensitive access matters as much as SoD.** Rank 3 comes from material weakness data, not opinion: admin and privileged access keeps showing up in adverse ICFR opinions.
- **Noise ranks lower than its reputation.** Vendors push false positives hardest, but reviewers talk about data volume and usability, and no independent source puts numbers on it. It still belongs on the page, answered by how rules are built, since we can't claim a reduction.
- **Several ERPs (rank 5)** is the theme that backs the any-ERP framing (W-0044, W-0046).

## 3. Each theme, with its sources

### 1. Access Reviews Get Rubber-Stamped

**The pain:** reviewers approve everything because the list doesn't tell them what the access does or why it's risky.

- **KPMG, "Mastering IT Scoping for SOX Compliance"** (2026; full citation under theme 2): 23% named reviewer cooperation and competency as the top access review pain; 21% named the depth of the review (root cause and impact).
- **Schneider Downs, user access reviews and auditor expectations** (undated): make sure owners don't just rubber-stamp access. https://schneiderdowns.com/our-thoughts-on/user-access-reviews-tips-to-meet-auditor-expectations/
- **Cloud Security Alliance IAM working group** (February 10, 2023): rubber stamping is one of the main challenges of access control reviews. https://cloudsecurityalliance.org/articles/access-control-review-addressing-challenges-and-ensuring-compliance-in-cloud-service-consumers
- Vendor: **Zluri** (undated): calls rubber-stamping a data problem; reviewers approve when they lack what they need to decide. https://www.zluri.com/eye-on-identity/user-access-reviews-pain-points-how-to-fix
- Vendor: **JumpCloud** (November 11, 2026): too many items and missing context lead to reviewer fatigue. https://jumpcloud.com/?p=158908
- Review: **G2, Fastpath** (page updated November 4, 2026; 133 reviews): G2's summary of dislikes says approvals and review sign-offs could be clearer and easier. https://www.g2.com/products/fastpath/reviews

**Role:** SOX managers (they chase the sign-offs), IT audit managers (they test them), control owners (they're the reviewers).

### 2. Evidence Auditors Can't Rely On

**The pain:** the access report itself is the weak point. Auditors must show the list of users and access they test is complete and accurate, and many reviews fail on that before anyone looks at a conflict.

- **KPMG, "Mastering IT Scoping for SOX Compliance"** (PDF, 2026; poll from a February 2026 webcast, 2,900+ audit and risk leaders): user access review deficiencies ranked first among SOX ITGC challenges (36%), key report and IPE deficiencies second (28%). Within access reviews, the top pain was identifying all users and roles to review, i.e. completeness and accuracy (39%). 65% said the systems in SOX scope grew. It also lists missing SoD checks as a review weakness. https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf
- **PCAOB staff spotlight on data and reports** (April 18, 2024): inspection deficiencies include not testing the accuracy and completeness of company-produced information. https://pcaobus.org/news-events/news-releases/news-release-detail/pcaob-staff-report-shares-observations-to-help-auditors-with-testing-of-information-produced-by-companies-and-external-sources
- **ISACA Journal, IS Audit Basics on computer-generated reports** (October 1, 2014; old but still the reference): a list of users and accesses is only as good as its completeness and accuracy, and PCAOB inspections keep finding auditors who didn't check. https://www.isaca.org/resources/isaca-journal/past-issues/2014/is-audit-basics-what-every-it-auditor-should-know-about-computer-generated-reports
- **Schneider Downs, user access reviews and auditor expectations** (undated): auditors have grown stricter on what passes for a SOX access review; keep the original security reports. https://schneiderdowns.com/our-thoughts-on/user-access-reviews-tips-to-meet-auditor-expectations/
- **KPMG, "How to lessen the pain points of user access reviews"** (2022): completeness and accuracy is one of four named pain points, with ownership, manual work and frequency. https://kpmg.com/us/en/articles/2022/how-lessen-pain-points-user-access-reviews.html
- Vendor: **SafePaaS via Security Boulevard, Big 4 playbook for Oracle** (April 2026): auditors ask where evidence comes from and how to re-perform it without the system under test. https://securityboulevard.com/2026/04/from-oracle%e2%80%91native-to-audit%e2%80%91ready-a-big%e2%80%914-playbook-for-internal-audit-and-sox/

**Role:** IT audit managers and CAEs raise it as a testing problem; SOX managers as rework; external auditors are the source of it.

### 3. Admin and Other Sensitive Access Drive Material Weaknesses

**The pain:** the findings that hurt most are often not finance SoD pairs but admin, setup and privileged access nobody reviewed.

- **KPMG, "IT controls and ICFR"** (2024, citing Ideagen Audit Analytics): weak access controls over system administration, including SoD, excess privileges and untimely removal, recur in adverse ICFR opinions. https://kpmg.com/us/en/articles/2024/it-controls-and-icfr.html
- **KPMG, "Resolving internal control deficiencies"** (2025): IT access issues are now a primary driver of material weaknesses. https://kpmg.com/us/en/articles/2025/resolving-issues-arising-internal-controls.html
- **Scytale ITGC benchmarking, FY2025 audits** (undated, covers FY2025): decentralized admin access is a recurring gap. https://scytale.ai/resources/insights-from-the-latest-itgc-benchmarking-data/
- **IIA, GTAG Auditing Identity and Access Management, 2nd edition** (December 12, 2024) and **Internal Auditor, "Locking Virtual Doors"** (March 2025): role complexity lets users gather too much access across roles over time. https://internalauditor.theiia.org/en/articles/2025/march/online-exclusive-locking-virtual-doors/

**Role:** CISOs and IAM leads, IT audit managers.

### 4. Long, Complex Setup and Ruleset Tailoring

**The pain:** the tool takes months to stand up, and the shipped ruleset still has to be tailored in workshops before anyone trusts it.

- Review: **G2, Pathlock** (15 reviews, page read 2026-11-25): reviewers put time to implement at 6 months. https://www.g2.com/products/pathlock/reviews
- Review: **G2, Fastpath** (page updated November 4, 2026): most go-lives 1 to 3 months, some 3 to 6; a November 18, 2026 review calls initial setup time-consuming for complex security setups.
- Review: **G2, SAP Access Control** (31 reviews, 4.5 of 5; reviews from April 2022 to April 2023): complexity and setup are the most named dislikes, two reviews each at most. https://www.g2.com/products/sap-access-control/reviews
- **Protiviti, "Establishing a Segregation of Duties Ruleset for ERP Applications"** (March 4, 2021): building a ruleset takes input from process owners across the business, plus agreed ranking definitions; out-of-the-box rulesets are a baseline to tailor. https://tcblog.protiviti.com/2021/03/04/establishing-a-segregation-of-duties-ruleset-for-erp-applications/
- **Crowe, "Reducing Fraud and Errors with ERP Segregation of Duties"** (October 8, 2025): a ruleset should be comprehensive but practical. https://www.crowe.com/id/insights/reducing-fraud-and-errors-with-erp-segregation-of-duties
- Forum: **SAP Community, mitigating controls series part 4** (May 25, 2023): advises against "universal" solutions that generate redundant work. https://blogs.sap.com/2023/05/25/mitigating-controls-is-this-a-cure-for-all-evil-in-redundant-authorizations-in-sap-part-4-5/
- Vendor: **Nagarro ComplianceNow ruleset scope note** (updated April 10, 2024): a fully tailored ruleset needs a dedicated risk advisor. https://nagarro.com/hubfs/ERP%20SAP/Compliance%20Now/ComplianceNow%20Risk%20Ruleset%20&%20Control%20Library.pdf

**Role:** CISOs and IAM leads (they run the project), ERP owners (they staff the workshops), SOX managers (they wait for it).

### 5. Several ERPs, Each with Its Own Security Model

**The pain:** companies run more than one ERP and business app, each grants access its own way, and tools are often strongest on one vendor.

- **KPMG, "Separation of Duties 3.0"** (undated; filed under 2023): buyers face multiple ERPs from many vendors and multiple security models, even within one vendor. https://kpmg.com/us/en/articles/2023/separation-of-duties-3-point-0.html
- Analyst: **KuppingerCole Leadership Compass, Business Application Risk Management** (2026): the market is defined by SoD governance across mixed application estates. https://www.kuppingercole.com/research/lc81036/business-application-risk-management
- **KPMG 2026** (theme 2): 65% saw more systems come into SOX scope.
- **BDO, "Modernizing Segregation of Duties"** (undated): SoD should be judged across the end-to-end process, not one application. https://www.bdo.com/insights/assurance/modernizing-segregation-of-duties-implications-for-internal-audit-leaders

**Note:** this supports the any-ERP line (W-0046). Conflicts *across* two systems are not something we can claim (proof inventory, Not yet: PRD-024), so the answer is one method for every system, not cross-system SoD.

**Role:** CISOs and CAEs (they see the whole estate).

### 6. Reports That Don't Help Management Decide

**The pain:** the report lists conflicts but doesn't say which to fix first, who owns them, or why each one matters, so someone rebuilds that in a spreadsheet.

- Review: **G2, Fastpath** (page updated November 4, 2026): the top dislike theme in G2's summary is reporting and dashboards: users want more customizable reports, filters, exports and views.
- Review: **Gartner Peer Insights, SAP GRC Solutions** (snippet undated; profile updated August 13, 2025): a reviewer cites slow report runs and data that sometimes doesn't show. https://www.gartner.com/reviews/product/grc-solutions
- **KPMG 2026** (theme 2): 21% named the depth of review (root cause and impact) as the top access review pain.
- **NHI Mgmt Group on Oracle EBS SoD evidence** (2026): auditors can't verify remediation that lives in spreadsheets or conversations. https://nhimg.org/?p=284592
- Our own framing (`positioning.md` section 2, point 4): the reasoning is missing. This research supports it rather than proving it.

**Role:** controllers and CAOs (they act on it), CAEs (they report it up), SOX managers (they track the fixes).

### 7. Rulesets Drift as the ERP and Roles Change

**The pain:** vendors add and rename permissions each release, and roles pile up access over time, so last year's ruleset misses this year's risk.

- Vendor: **SafePaaS via Security Boulevard, access policy review** (October 2023): external auditors expect new privileges reviewed and added to SoD rules for completeness and accuracy. https://securityboulevard.com/2023/10/access-policy-review-segregation-of-duty-controls/
- Analyst: **KuppingerCole, Pathlock platform evaluation** (undated report page): the ruleset must be easy to maintain and adjust to process changes. https://kuppingercole.com/research/ev81239/pathlock-platform
- **TechTarget, "ERP access control debt can turn old roles into current risk"** (undated): most organizations govern only the model half (role catalog, ruleset, review cadence). https://www.techtarget.com/it-strategy/news/366650992/ERP-access-control-debt-can-turn-old-roles-into-current-risk
- **ISACA @ISACA newsletter, SAP GRC ARA tips** (2021): the ruleset needs updating as new technologies join the landscape. https://www.isaca.org/resources/news-and-trends/newsletters/atisaca/2021/volume-31/five-easy-technical-tips-for-an-optimized-sap-grc-ara-report
- **SAPinsider, hidden challenges in SAP GRC** (undated): treat the ruleset as a living control. https://sapinsider.org/map/sap-grc-implementations-hidden-challenges-that-undermine-roi

**Role:** IT audit managers (completeness), ERP owners (they apply the release).

### 8. Too Much Noise

**The pain:** the tool flags far more conflicts than anyone can work, many of them conflicts a user can't actually carry out, so real risk gets buried and exceptions get approved by habit.

- Vendor: **SafePaaS, "How to select a segregation of duties tool"** (undated): unfiltered SoD reports can list violations in the millions. https://www.safepaas.com/?p=13559
- Vendor: **SafePaaS before-and-after example** (undated): 3,000+ users flagged each quarter and weeks of spreadsheet triage. https://www.safepaas.com/?p=13861
- Vendor: **SafePaaS via Security Boulevard** (April 2026): reviewers routinely dismiss large parts of the SoD population as not real.
- **NHI Mgmt Group analysis of SafePaaS on Oracle SoD noise** (2026): role-level checks overstate conflicts that users can't exercise; noise weakens ownership and slows audit work. https://nhimg.org/articles/oracle-sod-noise-is-a-control-evidence-problem-not-just-configuration/
- Vendor: **Netwrix on NetSuite SoD** (January 30, 2024, date from the page's Japanese edition): automated processes can create "phantom conflicts" auditors read as deficiencies. https://blog.netwrix.com/netsuite-segregation-of-duties
- Review: **G2, Fastpath** review by an enterprise integration consultant (November 18, 2026): large volumes of access and risk data can feel overwhelming. https://www.g2.com/products/fastpath/reviews

**Note:** this is mostly vendor talk. Reviewers mention volume, not "false positives" by name. We can't claim fewer false positives (proof inventory, Not yet), so the home page answers this with *how* rules are built (mapped to the permission, reason written down), never with a reduction number.

**Role:** IT audit managers and SOX managers (they triage), controllers (they get the list).

### 9. Fixes Don't Stick Because Role Design Is the Root Cause

**The pain:** conflicts come back each quarter because the roles that cause them never change.

- **Grant Thornton UK on Dynamics 365** (undated): common findings are role design, SoD conflicts and under-used controls; good practice narrows standard roles early. https://grantthornton.co.uk/insights/reducing-segregation-of-duties-risks-when-implementing-dynamics-365
- **Security Boulevard on Oracle ERP Cloud role design** (June 2026): role design is a root cause of recurring audit findings; spreadsheet reviews feel circular. https://securityboulevard.com/2026/06/role-design-and-management-in-oracle-erp-cloud-a-root-cause-of-audit-findings/
- **SAP Press on rulesets** (undated): role redesigns are often triggered by SoD and critical access failures in audits. https://blog.sap-press.com/rulesets-in-sap-access-control
- **KPMG 2022** (theme 2): without good role-based access, access reviews become a catch-all.

**Role:** controllers and ERP owners (they own the roles).

### 10. Opaque Pricing and High Total Cost

- Analyst: **Gartner press release** (October 16, 2024): ERM leaders struggle with a lack of GRC tool pricing transparency. https://www.gartner.com/en/newsroom/press-releases/2024-10-16-gartner-says-enterprise-risk-management-leaders-are-challenged-with-a-lack-of-pricing-transparancy-iin-grc-tools
- Analyst: **Gartner Quick Answer** (August 26, 2025): vendors often aren't transparent about pricing. https://www.gartner.com/en/documents/6883066
- Review: **Gartner Peer Insights, Pathlock** (127 ratings, 4.6; snippet undated): one reviewer's dislike is pricing for older customers. https://www.gartner.com/reviews/product/pathlock-1128022334

**Note:** Gartner's work is about GRC tools broadly, not access control tools alone. Our pricing page already shows "from" prices (W-0026), which answers this without saying so.

**Role:** CAEs and controllers.

### 11. The ERP Doesn't Flag SoD Conflicts on Its Own

- Forum: **Oracle Cloud Customer Connect** (April 16, 2025): a customer asks whether Fusion has any SoD conflict report for SOX and audit. https://community.oracle.com/CustomerConnect/discussion/567207/sod-conflicts-report-in-oracle-fusion
- Vendor: **Netwrix on NetSuite** (undated): the native role and permission model won't flag SoD conflicts. https://netwrix.com/en/resources/blog/separation-of-duties-access-controls/

**Role:** ERP owners and controllers. Low score, but it's the first thing a new buyer realizes, so it suits the problem section.

---

## 4. Which buyer role raises what

| Role | Top concerns (theme numbers) |
|---|---|
| Chief audit executive, internal audit director | 2, 5, 6, 10 |
| IT audit manager or senior | 1, 2, 3, 7, 8 |
| SOX program or compliance manager | 1, 2, 4, 6, 8 |
| CISO, IAM or security lead | 3, 4, 5 |
| Controller, CAO, ERP or finance systems owner | 6, 8, 9, 11 |
| External auditors (influence) | 2, 7 |

## 5. What we can answer with proof today

A preview for the home page proposal, not copy. Proof IDs from `proof-inventory.md`.

| Theme | Answer we can prove now | Needs [LAUNCH CHECK] | Can't claim |
|---|---|---|---|
| 1. Rubber-stamping | Every rule carries its reasoning and ranking (P-04) | Access reviews with sensitive access and conflicts marked (ships after SA and SoD, Q-09 C) | Faster reviews, any percentage |
| 2. Evidence | Rules built from vendor sources (P-07); a written method (P-13); release approved by a CIA (P-08) | Each run kept as evidence; a report that traces each finding to permission and role | That auditors accept our evidence (PRD-023) |
| 3. Sensitive access | 400 sensitive access rules, 70 Critical, for NetSuite (P-02) | Sensitive access reporting in the software | |
| 4. Setup | A finished ruleset for one system today (P-01 to P-03); 20 consulting hours in every plan (W-0026) | Upload an export and get a report | A go-live time |
| 5. Several ERPs | One written method for every system (P-13); ERP Systems page stages (P-14 to P-19) | The any-ERP line (W-0046) | A count of systems covered; cross-system SoD |
| 6. Reports | Ranking and reasoning on every rule (P-04) | Management summary by risk and owner | Time saved |
| 7. Drift | Each release names the vendor release it covers, with release notes (P-09, P-10) | A new release for every system, not only NetSuite | A date for the next release |
| 8. Noise | Rules mapped to the permission and level, not the role name (P-03b after wording check, P-04) | Findings ranked and grouped by owner | Fewer false positives |
| 9. Role design | 20 consulting hours to fit rules to roles (W-0026) | Rerun after a role change clears the conflict | |
| 10. Pricing | "From" prices on the pricing page (W-0026, placeholders) | Final prices (PRD-027) | |
| 11. ERP doesn't flag | | | |

## 6. Sources by type and date

All read 2026-11-25. Newest first within each type.

- **Reviews:** G2 Fastpath (updated 2026-11-04; review dated 2026-11-18); Gartner Peer Insights Pathlock (latest review 2026-08-06); G2 Pathlock (read 2026-11-25); Gartner Peer Insights SAP GRC Solutions (profile 2025-08-13); G2 SAP Access Control (reviews 2022 to 2023). Capterra: no SoD tool reviews found.
- **Audit firms:** KPMG IT scoping for SOX (2026); Crowe (2025-10-08); KPMG resolving deficiencies (2025); KPMG IT controls and ICFR (2024); KPMG SoD 3.0 (2023, undated page); KPMG UAR pain points (2022); Protiviti ruleset (2021-03-04); BDO, Grant Thornton UK, Schneider Downs (undated).
- **Standard setters and professional bodies:** IIA Internal Auditor (2025-03); IIA GTAG IAM 2nd ed. (2024-12-12); PCAOB spotlight (2024-04-18); CSA (2023-02-10); ISACA newsletter (2021); ISACA Journal (2014-10-01).
- **Analysts:** KuppingerCole BARM Leadership Compass (2026); Gartner Quick Answer on GRC pricing (2025-08-26); Gartner press release (2024-10-16); KuppingerCole Pathlock evaluation (undated).
- **Forums:** Oracle Customer Connect (2025-04-16); SAP Community (2023-05-25).
- **Vendors and trade press:** JumpCloud (2026-11-11); Security Boulevard (2026-06; 2026-04; 2023-10); NHI Mgmt Group summaries of SafePaaS (2026); Nagarro (2024-04-10); Netwrix (2024-01-30 and undated); SafePaaS, Zluri, TechTarget, SAPinsider, SAP Press, Scytale (undated).
