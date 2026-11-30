# Mitigating SoD conflicts in Oracle Fusion Cloud: what holds up in testing

**Status:** draft 1, 2026-11-26. Topic 4 of 5 (`articles/PLAN.md`), Fusion Cloud version. For the Countersign Resources page.
**Facts from:** Oracle Fusion Cloud Standard Ruleset v1.0 (26D), `systems/fusion-cloud/access-model.md`, and `articles/research.md`.

---

A monthly review of supplier bank account changes, signed every month, looks like a good mitigating control. Then the tester asks two questions. Can the reviewer change supplier bank accounts? And was the bank account object being audited all year? In Fusion, auditing is disabled by default ([Oracle](https://docs.oracle.com/en/cloud/saas/financials/24b/fafcf/audit-policies.html)). If either answer is wrong, the signatures don't prove much.

## When a conflict can't be removed

The first answer to an SoD conflict is to remove it. Split the duties, fix the role, and the risk is gone. A mitigating control is the fallback when you can't, and it's usually detective: it catches misuse of the conflict in time to fix it before a loss or a misstatement ([SAPinsider](https://sapinsider.org/designing-effective-mitigating-control/)).

Keeping a conflict should be a decision management makes and writes down, before the auditor finds it.

## System mitigation versus manual mitigation

A system mitigation uses configuration to block the misuse, and change control keeps it in place. A manual mitigation is a person reviewing a report. The system kind costs more to set up ([Mastering SAP](https://masteringsap.com/designing-effective-mitigating-control/)) and often less to run.

Fusion gives you strong system options. The approval rules route requisitions, purchase orders, payables invoices, journals, expenses, and supplier bank accounts to approvers. Data access by business unit, ledger, and data access set limits which records a role reaches. And the payables flow itself adds a step: a payment always settles an invoice, which is why our ruleset keeps Create and Maintain Vendor Master Data vs Process Vendor Payments (High, SOD-P2P-0001) at High rather than Critical.

Manual mitigation leans on audit history. Business objects and their attributes have to be configured before audit records anything ([Oracle](https://docs.oracle.com/en/cloud/saas/sales/oasal/audit-policies.html)), and setting the audit level to None stops it ([Oracle](https://docs.oracle.com/en/cloud/saas/human-resources/24b/faich/audit-policies.html)). Check both before you build a control on it.

Manual controls aren't free. Someone runs them every period, someone tests them every year, and each one adds to the cost of the audit. A role fixed once usually costs less over time than a review run twelve times a year.

System mitigation has its own catch. Once an approval rule is your control, the people who can change approval rules are part of the control. Our ruleset ranks Set Up and Maintain Workflows vs Record and Maintain AP Invoices (Critical, SOD-CFG-0002) a level above the invoice side for this reason. If you mitigate with configuration, check who holds Set Up and Maintain Workflows (Critical, SA-CFG-0001) and Set Up and Maintain Audit Policies (High, SA-GEN-0090).

## What holds up in testing

Design the control around what could happen if someone used the conflict, and cover every path ([Mastering SAP](https://masteringsap.com/designing-effective-mitigating-control/)). Fusion gives you a few paths to watch:

- Ad hoc payments set up a payee and pay it outside payables. A control built on reviewing invoices doesn't see them, which is why Record and Maintain Ad Hoc Payments (Critical, SA-TRE-0011) has its own rule.
- Supplier changes can come through the supplier REST and web services, and bank accounts can be imported, not only entered on a page.
- HCM Data Loader can change workers' bank accounts, identifiers, and pay outside the pages that validate them, through Load Any HCM Record in Bulk (Critical, SA-DEV-0045).
- Data access set and segment value security defaults can give more access than intended, so a control scoped to one business unit may not match what the user reaches.

The performer has to be independent. Every mitigation in our ruleset ends the same way: the review is done by someone who holds neither side. For Create and Maintain Vendor Banking Detail Master Data vs Process Vendor Payments (Critical, SOD-P2P-0002), the suggested controls are independent verification of payee bank account changes before the next payment, independent approval of payment runs, and a periodic review of payments made soon after a bank account change.

The report has to be complete. The report behind a review is IPE, and KPMG's 2026 IT SOX survey puts key report and IPE deficiencies second among IT SOX challenges, at 28% ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). For an audit history report, that includes showing the object was audited for the whole period.

The timing has to fit the risk. A year-end manual review can't restore reliance on automated controls the system supports ([BD Emerson](https://www.bdemerson.com/article/itgc)).

## What doesn't hold up

A detective control lowers the risk. It doesn't remove the conflict, and executive review of journal entries is a common example of a control that helps but leaves the conflict in place ([Zluri](https://www.zluri.com/eye-on-identity/segregation-of-duties-journal-entries-audit)).

Other patterns that don't survive testing:

- The reviewer holds one side of the conflict, or can change the records, data, or settings under review.
- The review relies on audit history for an object nobody configured for audit.
- The review has a sign-off but no evidence of what was looked at, or exceptions were never followed up.
- The control covers one path while the conflict has several.

## Write it down

For each conflict you keep, auditors want the full trail: the conflict identified and assessed, the process it affects, the specific control with an owner and a frequency, and evidence that it ran ([NHI Mgmt Group](https://nhimg.org/articles/segregation-of-duties-is-becoming-a-continuous-identity-control/)). Our ruleset gives every SoD conflict a ranking, the reasoning behind it, and a suggested mitigation to start from.

Then revisit it each year. Roles get redesigned, role mappings change, and people move jobs, so a conflict you had to accept last year may be removable now.

Our Fusion Cloud SoD conflicts are published, each with its ranking, reasoning, and suggested mitigation. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
