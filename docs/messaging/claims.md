# Claims Register: Every [LAUNCH CHECK]

**Purpose:** one row per claim the site makes before it's true (W-0180). Each tag in `pages/*.md` carries its ID, as `[LAUNCH CHECK C-0042]`; the same claim on several pages shares one ID. A row closes when its proof is in the "Can claim" tables of `proof-inventory.md`, or the claim comes off every page it's on. Nothing is published while a row is open (launch gate, ban 11).

**Made by:** `_tools/launch_sweep.py number`, run once. New claims get the next free ID by hand. 208 claims (C-0197 and C-0198 added by hand, 2026-12-03; C-0199 and C-0200 too, W-0212; C-0201 to C-0205, W-0213; C-0206, critic review, 2026-12-04; C-0207, 2026-12-04; C-0208, W-0276); 14 legend lines in the file notes explain the tag and carry no ID.

| ID | Pages | Claim | Proof needed | Status | Closes it |
|---|---|---|---|---|---|
| C-0001 | `access-reviews` | Written as the full page under launch check (Connor, 2026-11-26, W-0112): | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0002 | `access-reviews` | Every decision is kept, and follow-up reports show whether access was actually removed | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0003 | `access-reviews` | The user listing is kept with its audit trail, so you can show the population was complete | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0004 | `access-reviews` | Each line shows the entitlements and access levels behind the role, with every role a... | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0005 | `access-reviews` | Sensitive access and SoD conflicts are marked on the review, with their risk ranking,... | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0006 | `access-reviews` | Reviewers keep or remove each line and give a reason, and nobody reviews their own access | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0007 | `access-reviews` | Every decision is kept as evidence, with who made it and when | To fill in | open | Connor |
| C-0008 | `accessibility` | reduced motion) on every page, and claim only what was tested | test pass done and dated, L-037 | open | Connor |
| C-0009 | `accessibility` | The Countersign software has its own accessibility conformance report (VPAT), sent on... | VPAT written from a real test, FE-016 | open | Connor |
| C-0010 | `audit-firms` | Each one gets its own access model and the same core report fields, and every finding... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0011 | `audit-firms` | Margin fact: Four ERPs ready | Each ruleset signed off, with its release (W-0084) | open | Connor |
| C-0012 | `buyers-guide` | Every finding names the user, the role, the entitlement, the access level, the... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0013 | `buyers-guide` | You can also use our rulesets or build your own | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0014 | `buyers-guide` | You can also use our rulesets or build your own (second claim) | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0015 | `buyers-guide` | A covered conflict is cleared in the software with your control ID and a reason on... | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0016 | `buyers-guide` | Every run is kept, so you can compare two runs between quarters | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0017 | `buyers-guide` | We read users, roles, and entitlements, never transactions, balances, or customer records | API connection or upload built per ERP (DB-011, SEC-013) | open | Connor |
| C-0018 | `buyers-guide` | Every plan includes our premium ruleset for each ERP, every new ruleset release,... | Training guides and onboarding built (OPS-006) | open | Connor |
| C-0019 | `erp-business-central` | A full sensitive access and SoD ruleset for Business Central, mapped to every... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0020 | `erp-business-central` | The license caps what a permission set grants, and the company shows as the scope of... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0021 | `erp-business-central` | Role analysis also flags any permission set that holds both sides of an SoD conflict... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0022 | `erp-business-central` | Role analysis also flags any permission set that holds both sides of an SoD conflict... (second claim) | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0023 | `erp-business-central` | A new ruleset release follows each Business Central release, with notes on every rule... | Each ruleset signed off, with its release (W-0084) | open | Connor |
| C-0024 | `erp-business-central` | Every report's audit trail records which way the data came in | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0025 | `erp-fusion-cloud` | A full sensitive access and SoD ruleset for Fusion Cloud, mapped to every privilege in... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0026 | `erp-fusion-cloud` | Data access shows as the scope of each finding | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0027 | `erp-fusion-cloud` | Role analysis also flags any role that holds both sides on its own | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0028 | `erp-fusion-cloud` | Role analysis also flags any role that holds both sides on its own (second claim) | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0029 | `erp-fusion-cloud` | A new ruleset release follows each Fusion release, with notes on every rule that changed | Each ruleset signed off, with its release (W-0084) | open | Connor |
| C-0030 | `erp-fusion-cloud` | Every report's audit trail records which way the data came in | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0031 | `erp-netsuite` | A full sensitive access and SoD ruleset for NetSuite, mapped to every permission in... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0032 | `erp-netsuite` | Sensitive access risks in system administration, development, configurations that... | To fill in | open | Connor |
| C-0033 | `erp-netsuite` | Role analysis also flags any role that holds both sides on its own, so you can clean... | To fill in | open | Connor |
| C-0034 | `erp-netsuite` | Role analysis also flags any role that holds both sides on its own, so you can clean... (second claim) | To fill in | open | Connor |
| C-0035 | `erp-netsuite` | Every report's audit trail records which way the data came in | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0036 | `erp-release-notes` | true today (P-01 to P-03b, P-08 to P-10); the other three are launch check until each... | To fill in | open | Connor |
| C-0037 | `erp-release-notes` | Its counts are on the SAP Concur datasheet | To fill in | open | Connor |
| C-0038 | `erp-release-notes` | Its counts are on the SAP Concur datasheet (second claim) | To fill in | open | Connor |
| C-0039 | `erp-release-notes` | Its counts are on the Fusion Cloud datasheet | To fill in | open | Connor |
| C-0040 | `erp-release-notes` | Its counts are on the Business Central datasheet | To fill in | open | Connor |
| C-0041 | `erp-release-notes` | The new release is applied to your reports, and each report's audit trail names the... | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0042 | `erp-request-system` | Tell us which system your company runs, and we'll talk through mapping it with you as... | Design partner terms agreed (W-0025) | open | Connor |
| C-0043 | `erp-request-system` | Where a vendor doesn't publish a full entitlement list, we start from your own export | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0044 | `erp-request-system` | Your system's ruleset and reporting go through the same checks as every release before... | To fill in | open | Connor |
| C-0045 | `erp-request-system` | Pricing has the full terms | Design partner terms agreed (W-0025) | open | Connor |
| C-0046 | `erp-sap-concur` | A full sensitive access and SoD ruleset for SAP Concur, mapped to every entitlement in... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0047 | `erp-sap-concur` | Groups show as the scope of each finding | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0048 | `erp-sap-concur` | A user who holds both Invoice Vendor Manager and Invoice Payment Manager could set up... | To fill in | open | Connor |
| C-0049 | `erp-sap-concur` | A new ruleset release follows each SAP Concur release, with notes on every rule that... | Each ruleset signed off, with its release (W-0084) | open | Connor |
| C-0050 | `erp-sap-concur` | Every report's audit trail records which way the data came in | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0051 | `erp-systems` | Today only NetSuite is signed off; every Ready row but NetSuite is a launch check, | Each ruleset signed off, with its release (W-0084) | open | Connor |
| C-0052 | `erp-systems` | Map it with us as a design partner, below | Design partner terms agreed (W-0025) | open | Connor |
| C-0053 | `erp-systems` | SAP Concur: Ready | Each ruleset signed off, with its release (W-0084) | open | Connor |
| C-0054 | `erp-systems` | Oracle Fusion Cloud: Ready | Each ruleset signed off, with its release (W-0084) | open | Connor |
| C-0055 | `erp-systems` | Microsoft Dynamics 365 Business Central: Ready | Each ruleset signed off, with its release (W-0084) | open | Connor |
| C-0056 | `erp-systems` | Pricing has the full terms | Design partner terms agreed (W-0025) | open | Connor |
| C-0057 | `home` | Every finding traces to the exact user, role, and entitlement behind it | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0058 | `home` | Reviewers Approve Access They Can't Judge: every finding says what the access does,... | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0059 | `home` | Auditors Can't Rely on the Report: every report carries an audit trail of the ruleset... | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0060 | `home` | Too Many SoD Conflicts to Work Through: we help you scope the conflicts that apply and... | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0061 | `home` | Slow Setup and Little Training: full rulesets, training, and consulting hours from day one | Training guides and onboarding built (OPS-006) | open | Connor |
| C-0062 | `home` | Software That Finds Risks but Leaves You to Fix Them: we consult with your team on... | To fill in | open | Connor |
| C-0063 | `home` | Supportive analytics and clear reporting give management the ability to take action on the users, roles, and entitlements that matter most | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0064 | `home` | Every access risk report fits the way that ERP grants access and keeps the same core... | To fill in | open | Connor |
| C-0065 | `home`, `product` | Connect by API: Countersign reads users, roles, and entitlements straight from your ERP | API connection or upload built per ERP (DB-011, SEC-013) | open | Connor |
| C-0066 | `home`, `product` | Upload an export: export your ERP's users, roles, and entitlements and upload the file | API connection or upload built per ERP (DB-011, SEC-013) | open | Connor |
| C-0067 | `home` | Bring in your users, roles, and entitlements by API or upload | API connection or upload built per ERP (DB-011, SEC-013) | open | Connor |
| C-0068 | `home` | The software runs that system's ruleset and records the ruleset release and the data... | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0069 | `home` | Every risk report and audit trail is preserved, giving a clear record of remediation over time | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0070 | `home` | Major ERPs mapped and ready to run, with new systems added each quarter | Each ruleset signed off, with its release (W-0084), and a quarterly cadence of new systems | open | Connor |
| C-0071 | `home` | Every entitlement in each vendor's published list reviewed, release by release | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0072 | `home` | We delete your reports and results within 60 days | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0073 | `how-we-map` | Each report's audit trail records the ruleset release used, the data read, and how... | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0074 | `how-we-map` | Design partners help us map their system and get 80% off their first year of the software | Design partner terms agreed (W-0025) | open | Connor |
| C-0075 | `integrations` | Either way, we read only what the ruleset needs, and every file is checked before a... | API connection or upload built per ERP (DB-011, SEC-013) | open | Connor |
| C-0076 | `integrations` | Section: Connect by API | API connection or upload built per ERP (DB-011, SEC-013) | open | Connor |
| C-0077 | `integrations` | Training and Docs has a downloadable export guide for each ERP, the same guides that... | guides built, W-0134 | open | Connor |
| C-0078 | `integrations` | Section: Upload an Export | API connection or upload built per ERP (DB-011, SEC-013) | open | Connor |
| C-0079 | `integrations` | We never ask for transactions, balances, or your customers' records | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0080 | `integrations` | Section: By ERP | To fill in | open | Connor |
| C-0081 | `integrations` | Whichever way your data comes in, the report records where it came from, when, and how... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0082 | `ipo-readiness` | We'll help you build out your RACM and map its key controls back to the access... | To fill in | open | Connor |
| C-0083 | `ipo-readiness` | The goal is access controls that are stable by the end of your first year | To fill in | open | Connor |
| C-0084 | `ipo-readiness` | Each step above maps to something in every report: the complete population, ranked... | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0085 | `partners` | We walk your team through the software and its reports first | To fill in | open | Connor |
| C-0086 | `pricing-questions` | For a system we're still mapping, the design partner terms on the Pricing page apply | Design partner terms agreed (W-0025) | open | Connor |
| C-0087 | `pricing-questions` | Any system at the Ready stage: the nine Ready systems on the ERP Systems page | Each Ready row signed off before launch, as on ERP Systems (W-0084, W-0213); the list matches that table | open | Connor |
| C-0088 | `pricing` | Every plan includes our premium ruleset for each ERP, every new ruleset release after... | Training guides and onboarding built (OPS-006) | open | Connor |
| C-0089 | `pricing` | Sensitive access and SoD reporting with an audit trail on every report, a premium... | automated ruleset updates | open | Connor |
| C-0090 | `pricing` | Everything in Essentials, plus user access reviews, cross-system SoD between your two... | UAR built; cross-system SoD, PRD-024 | open | Connor |
| C-0091 | `pricing` | Everything in Professional, plus custom rule changes to your ruleset, reporting across... | To fill in | open | Connor |
| C-0092 | `pricing` | Everything in Enterprise, plus AI insights (analysis of your findings, trends across... | AI insights, PRD-008 | open | Connor |
| C-0093 | `problems` | How we solve it: every finding is mapped to the most granular entitlement and states... | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0094 | `problems` | How we solve it: every access risk report carries an audit trail of the sensitive... | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0095 | `problems` | Our granular reporting model also lets you choose which access levels count toward SoD... | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0096 | `problems` | Your team gets training guides, on-demand onboarding classes, and consulting hours to... | Training guides and onboarding built (OPS-006) | open | Connor |
| C-0097 | `problems` | If we don't cover your system yet, work with us as a design partner: we build its... | Design partner terms agreed (W-0025) | open | Connor |
| C-0098 | `problems` | The software finds the risks, and we help you close them | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0099 | `product` | Management gets a summary of what to fix first, so every report is clear and actionable | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0100 | `product` | System administration, development, configurations that affect controls, high-risk... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0101 | `product` | You can tie your own control IDs to SoD risks, so a covered risk is cleared with a... | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0102 | `product` | Each run is kept as evidence, so you can show auditors what changed between quarters | Runs kept and compared (RPT-010) | open | Connor |
| C-0103 | `product` | Testers can tie the report back to the ERP and trust it hasn't been altered | Report sealing built and tested (RPT-013, W-0124) | open | Connor |
| C-0104 | `product` | Shows reviewers who has access to what, flags sensitive access risks and SoD... | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0105 | `product` | Training guides, on-demand onboarding classes, and consulting hours in every plan | Training guides and onboarding built (OPS-006) | open | Connor |
| C-0106 | `product` | Work with us as a design partner: we build its ruleset and reports with you, and you... | Design partner terms agreed (W-0025) | open | Connor |
| C-0107 | `resources-articles` | Section: Access Models | To fill in | open | Connor |
| C-0108 | `resources-articles` | Section: Why Sensitive Access Matters | To fill in | open | Connor |
| C-0109 | `resources-articles` | Section: The Five Key Areas to Control | To fill in | open | Connor |
| C-0110 | `resources-articles` | Section: Mitigating Controls for SoD Conflicts | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0111 | `resources-articles` | Section: What to Test in a User Access Review | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0112 | `resources-articles` | Section: SOX Access Testing | To fill in | open | Connor |
| C-0113 | `resources-erp-access-guides` | Section: SAP Concur | To fill in | open | Connor |
| C-0114 | `resources-erp-access-guides` | Section: Oracle Fusion Cloud | To fill in | open | Connor |
| C-0115 | `resources-erp-access-guides` | Section: Business Central | To fill in | open | Connor |
| C-0116 | `resources-training` | Every guide is a launch check: it exists before launch or comes off the page | Training guides and onboarding built (OPS-006) | open | Connor |
| C-0117 | `resources-training` | The same guides walk you through pulling the reports for a free access risk check | Training guides and onboarding built (OPS-006) | open | Connor |
| C-0118 | `resources-training` | One PDF per Ready ERP | built, W-0082, W-0134 | open | Connor |
| C-0119 | `resources-training` | One made-up finding walked through field by field, with a screenshot from a sample... | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0120 | `resources-training` | Section: Free Article: What Does a Finding Tell Us? | article still to write (W-0134), screenshot from the Sample Access Risk Report's made-up data (SEC-007). Fields from P-30 and P-31. | open | Connor |
| C-0121 | `resources-training` | A free guide to the controls teams use when an SoD conflict can't be removed: what makes one... | Connor edits the guide's control list (W-0283) | open | Connor |
| C-0122 | `resources-training` | Section: Free: A Guide to Common Mitigating Controls | generic downloadable guide (W-0134, W-0283), built from the topic 4 articles; Connor edits the control list. The PDF's close claims suggested mitigating controls in the software. | open | Connor |
| C-0123 | `resources-training` | A checklist for getting a user access review ready before reviewers see their first... | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0124 | `resources-training` | The three extras on the starter pack form (W-0019, W-0082, W-0134) | each built | open | Connor |
| C-0125 | `resources-training` | Customers get written training guides and recorded, self-paced onboarding classes on... | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0126 | `resources-training` | Every plan includes consulting hours with our ruleset team, to fit the rules to your... | List prices and plans set (W-0094, PRD-027) | open | Connor |
| C-0127 | `resources` | We delete your reports and results within 60 days | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0128 | `resources` | A sensitive access and SoD report on a made-up company for your ERP, with pivot... | built per Ready ERP, W-0134 | open | Connor |
| C-0129 | `resources` | A checklist for getting a user access review ready before reviewers see their first list | built, W-0082 | open | Connor |
| C-0130 | `resources` | An access review report run on a made-up company, so you can see what reviewers and... | built, W-0082 | open | Connor |
| C-0131 | `resources` | Articles written for each ERP we map, from how it grants access to what to test in a... | published, see resources-articles.md | open | Connor |
| C-0132 | `resources` | Free downloadable guides, such as export steps for each ERP and a mitigating control... | see resources-training.md | open | Connor |
| C-0133 | `run-record` | Each report is sealed when it runs, so testers can confirm it hasn't changed since it... | Report sealing built and tested (RPT-013, W-0124) | open | Connor |
| C-0134 | `run-record` | Section: What the Audit Trail Holds | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0135 | `run-record` | If anyone edits the report or its data afterward, the fingerprint no longer matches,... | Report sealing built and tested (RPT-013, W-0124) | open | Connor |
| C-0136 | `run-record` | Where a mitigating control covers a risk, you record your own control ID, and the... | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0137 | `run-record` | Compare two runs to see which findings were fixed, which are new, and what changed... | Runs kept and compared (RPT-010) | open | Connor |
| C-0138 | `security` | "How we protect your data" is a launch check: it ships only with its evidence | To fill in | open | Connor |
| C-0139 | `security` | Each customer's data is kept apart in two layers: the application, and the database... | To fill in | open | Connor |
| C-0140 | `security` | Data is encrypted in transit and at rest | To fill in | open | Connor |
| C-0141 | `security` | We ask only for the export the ruleset needs: users, roles, and entitlements, never... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0142 | `security`, `who-we-are` | Our team can't open a customer's data unless that customer grants access for a support... | SEC-014 | open | Connor |
| C-0143 | `security` | Any analytics run on our own domain and set no cookies | WEB-014; WEB-026: name the tool, or say the site runs none | open | Connor |
| C-0144 | `security` | OWASP ASVS 5.0 Level 2 for the application | move up when tested | open | Connor |
| C-0145 | `security` | WCAG 2.2 AA for the application and this site | move up when tested | open | Connor |
| C-0146 | `security` | Our security documents, from completed questionnaires to our policy set, are in the... | see trust-center.md | open | Connor |
| C-0147 | `solutions` | Find the job closest to the work in front of you | To fill in | open | Connor |
| C-0148 | `solutions` | Each report's audit trail records the ruleset release it used and the data it read, so... | Report sealing built and tested (RPT-013, W-0124) | open | Connor |
| C-0149 | `solutions` | Change a user's access, run it again, and track your progress, with consulting hours... | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0150 | `solutions` | Each run is kept with its audit trail, so you can show testers what changed between... | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0151 | `sox-access-testing` | Every run starts from the full user list, and its audit trail names the source, the... | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0152 | `sox-access-testing` | Every finding names the user, role, entitlement, access level, risk ranking, and risk... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0153 | `sox-access-testing` | You choose whether mitigated results are left out of the report or reported with clear... | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0154 | `sox-access-testing` | Access reviews record a keep or remove decision on every line, from the approver... | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0155 | `sox-access-testing` | When the ERP vendor ships a release, we offer an updated ruleset to address new risks... | Runs kept and compared (RPT-010) | open | Connor |
| C-0156 | `sox-access-testing` | We share our release notes and proof that the software works as intended, such as an... | Training guides and onboarding built (OPS-006) | open | Connor |
| C-0157 | `starter-pack-terms` | Everyone who works on your check is bound by confidentiality | secure upload and storage built, WEB-020 | open | Connor |
| C-0158 | `starter-pack` | Then we walk you through the results on a 30-minute call, down to the users, roles,... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0159 | `starter-pack` | Within one business day, we email you a secure upload link, what to export, and a link... | API connection or upload built per ERP (DB-011, SEC-013) | open | Connor |
| C-0160 | `starter-pack` | Full user-level detail on every risk and suggested mitigating controls come with a plan | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0161 | `starter-pack` | The check runs under our Free Access Risk Check Terms, which you accept before you upload | terms page live, L-007 | open | Connor |
| C-0162 | `starter-pack` | The check runs under our Free Access Risk Check Terms, which you accept before you upload (second claim) | API connection or upload built per ERP (DB-011, SEC-013) | open | Connor |
| C-0163 | `talk-to-an-auditor` | How our software and consulting might help, from access reports to authentication,... | To fill in | open | Connor |
| C-0164 | `team-finance-systems` | Findings grouped by role and owner, each with the entitlement behind it and why it's a... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0165 | `team-finance-systems` | A summary ranks findings by risk and groups them by role and owner, so you can see... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0166 | `team-finance-systems` | Every run is kept, so you can show the fix held | Runs kept and compared (RPT-010) | open | Connor |
| C-0167 | `team-internal-audit` | Rules built from each vendor's own sources and approved by a Certified Internal... | To fill in | open | Connor |
| C-0168 | `team-internal-audit` | You can also build your own custom rulesets, so reports cover only the risks your team... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0169 | `team-internal-audit` | Every access risk report carries an audit trail of the ruleset release it used, the... | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0170 | `team-internal-audit` | Where a system needs more, such as access level columns for an ERP that grants access... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0171 | `team-internal-audit` | Every run is kept, so you can show what changed between quarters | Runs kept and compared (RPT-010) | open | Connor |
| C-0172 | `team-internal-audit` | List prices are on the pricing page, set by users in scope and the ERPs you connect,... | List prices and plans set (W-0094, PRD-027) | open | Connor |
| C-0173 | `team-it-audit` | Every finding traces to the user, role, entitlement, and access level behind it, with... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0174 | `team-it-audit` | An SoD finding shows both sides, and every report carries an audit trail you can tie... | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0175 | `team-it-audit` | Each conflict carries suggested mitigating controls and a place for your own control... | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0176 | `team-it-audit` | Nobody reviews their own access, and every decision is kept as evidence | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0177 | `team-security-iam` | Sensitive access risks in system administration, development, configuration, and... | To fill in | open | Connor |
| C-0178 | `team-security-iam` | A finding names the exact entitlement and access level that put a user there, not just... | Finding detail built: user, role, entitlement, level, ranking | open | Connor |
| C-0179 | `team-security-iam` | We never ask for transactions | API connection or upload built per ERP (DB-011, SEC-013) | open | Connor |
| C-0180 | `team-sox-compliance` | Countersign supports the access control work behind your SOX program | Audit trail on every report built (RPT-012, PRD-019) | open | Connor |
| C-0181 | `team-sox-compliance` | Some fields differ by ERP, since each system grants access its own way | To fill in | open | Connor |
| C-0182 | `team-sox-compliance` | Every run is kept, so you can track your progress toward clean access controls | Runs kept and compared (RPT-010) | open | Connor |
| C-0183 | `team-sox-compliance` | Each conflict carries suggested mitigating controls and a place for your own control... | Clearing a covered conflict built (RPT-014). Also clears the Solutions hero graphic's Removal Confirmed panel and its hidden description in `app/routes/solutions.tsx` (W-0291), which carry no tag since they live in code | open | Connor |
| C-0184 | `team-sox-compliance` | Your team gets training guides, on-demand onboarding classes, and consulting hours to... | Training guides and onboarding built (OPS-006) | open | Connor |
| C-0185 | `team-sox-compliance` | Nobody reviews their own access, and every decision is kept with who made it and when | Access reviews built, or the claim cut (Q-09 C, W-0112) | open | Connor |
| C-0186 | `trust-center` | Written as done (W-0111): every document is a launch check and comes off the page if it | To fill in | open | Connor |
| C-0187 | `trust-center` | Most security reviews can start with these | To fill in | open | Connor |
| C-0188 | `trust-center` | The Security page has the short version | To fill in | open | Connor |
| C-0189 | `trust-center` | We share the summary letter under NDA | To fill in | open | Connor |
| C-0190 | `trust-center` | W-0111: pen test summary on request | To fill in | open | Connor |
| C-0191 | `trust-center` | Until we have the reports, the questionnaires, whitepaper, and policies answer the... | To fill in | open | Connor |
| C-0192 | `trust-center` | Our information security, access control, incident response, vendor management, and... | To fill in | open | Connor |
| C-0193 | `trust-center` | Every company that processes customer data for us, what it does, and where, kept... | To fill in | open | Connor |
| C-0194 | `trust-center` | Our accessibility conformance report (VPAT), and our AI development statement, which... | To fill in | open | Connor |
| C-0195 | `trust-center` | Live status and past incidents for the application, on its own page | To fill in | open | Connor |
| C-0196 | `trust-center` | The security team replies within one business day, and the pen test summary goes out... | To fill in | open | Connor |
| C-0197 | `home` | Reach SOX Compliance Faster (hero graphic line) | Evidence that customers reach SOX readiness faster with the software, or the line reworded or cut (critic review, 2026-12-03) | open | Connor |
| C-0198 | `home` | Our software and consulting services turn insights into action, helping you achieve SOX compliance and build more effective internal controls | Consulting services offered at launch, and customer evidence the software and consulting help reach SOX compliance; or the sentence reworded (W-0187) | open | Connor |
| C-0199 | `team-security-iam` | Every ruleset release is approved by a Certified Internal Auditor | A CIA's sign-off on each Ready ruleset's release (P-19) | open | Connor |
| C-0200 | `team-finance-systems` | Countersign customers get our complete sensitive access and SoD ruleset for every ready system, built and kept current by our team | Each Ready system's ruleset signed off, and an update process for vendor releases | open | Connor |
| C-0201 | `erp-systems` | SAP S/4HANA is Ready: release v1.0 built from SAP's own published sources | SAP S/4HANA's ruleset signed off by a Certified Internal Auditor before launch (W-0213) | open | Connor |
| C-0202 | `erp-systems` | Microsoft Dynamics 365 Finance and Operations is Ready: release v1.0 built from Microsoft's own published sources | Microsoft Dynamics 365 Finance and Operations's ruleset signed off by a Certified Internal Auditor before launch (W-0213) | open | Connor |
| C-0203 | `erp-systems` | Oracle PeopleSoft is Ready: release v1.0 built from Oracle's own published sources | Oracle PeopleSoft's ruleset signed off by a Certified Internal Auditor before launch (W-0213) | open | Connor |
| C-0204 | `erp-systems` | Acumatica is Ready: release v1.0 built from Acumatica's own published sources | Acumatica's ruleset signed off by a Certified Internal Auditor before launch (W-0213) | open | Connor |
| C-0205 | `erp-systems` | Sage Intacct is Ready: release v1.0 built from Sage's own published sources | Sage Intacct's ruleset signed off by a Certified Internal Auditor before launch (W-0213) | open | Connor |
| C-0206 | `contact` | We reply within one business day (hero) | Mailboxes staffed to reply within one business day at launch, matching C-0196 and the demo form (W-0024); or the line reworded (critic review, 2026-12-04) | open | Connor |
| C-0207 | `home`, `problems` | Each Risk Analysis engine is built to report against an ERP's distinct access model | A Risk Analysis engine built for each system the site lists as Ready, before launch (Connor, 2026-12-04) | open | Connor |
| C-0208 | `erp-systems-covered` | Each system below has our sensitive access and SoD ruleset, built and kept current by our team | Every listed system's ruleset signed off, as for C-0051 to C-0055 and C-0201 to C-0205 (W-0276). Cut with the page (W-0281). | cut | Connor |
