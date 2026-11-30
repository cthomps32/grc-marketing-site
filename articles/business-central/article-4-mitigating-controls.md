# Mitigating SoD conflicts in Business Central: what holds up in testing

**Status:** draft 1, 2026-11-26. Topic 4 of 5 (`articles/PLAN.md`), Business Central version. For the Countersign Resources page.
**Facts from:** Business Central Standard Ruleset v1.0 (release 29.2, W1), `systems/business-central/access-model.md`, and `articles/research.md`.

---

A monthly review of vendor bank account changes, signed every month, looks like a good mitigating control. Then the tester asks two questions. Can the reviewer change vendor bank accounts? And was the Vendor Bank Account table on the change log for the whole year? If either answer is wrong, the signatures don't prove much.

## When a conflict can't be removed

The first answer to an SoD conflict is to remove it. Split the duties, fix the permission set, and the risk is gone. A mitigating control is the fallback when you can't, and it's usually detective: it catches misuse of the conflict in time to fix it before a loss or a misstatement ([SAPinsider](https://sapinsider.org/designing-effective-mitigating-control/)).

Business Central's customers are often smaller finance teams, where splitting duties isn't always possible. Keeping a conflict should be a decision management makes and writes down, before the auditor finds it.

## System mitigation versus manual mitigation

A system mitigation uses configuration to block the misuse, and change control keeps it in place. A manual mitigation is a person reviewing a report. The system kind costs more to set up ([Mastering SAP](https://masteringsap.com/designing-effective-mitigating-control/)) and often less to run.

Business Central gives you several system options:

- Approval workflows on purchase documents, journals, vendors, and customers.
- Approval User Setup, which holds each user's purchase, sales, and request approval limits ([Microsoft](https://learn.microsoft.com/dynamics365/business-central/across-how-to-set-up-approval-users)).
- Posting dates, set for the company and overruled per user in User Setup ([Microsoft](https://learn.microsoft.com/dynamics365/business-central/finance-how-specify-posting-periods)).
- Reduce to indirect, which turns direct access to an object into indirect. Microsoft's own example is limiting users to indirect access to G/L entries ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-define-granular-permissions)), so they reach the ledger only by posting.
- Security filters, which limit the records a user reaches ([Microsoft](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/security/security-filters)).

Manual mitigation leans on the change log. It records only the tables and fields you set it up for, and turning it on or off is itself logged ([Microsoft](https://learn.microsoft.com/dynamics365/business-central/across-log-changes)). Changes to users, permissions, and permission sets are always logged ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/security/security-auditing)). The change log is also turned off while Business Central upgrades to the next version ([Microsoft](https://learn.microsoft.com/ko-kr/dynamics365/business-central/across-log-changes)), which is worth knowing when you test a full year.

Manual controls aren't free. Someone runs them every period, someone tests them every year, and each one adds to the cost of the audit. A permission set fixed once usually costs less over time than a review run twelve times a year.

System mitigation has its own catch. Once a workflow or a User Setup line is your control, the people who can change it are part of the control. That's why our ruleset ranks Set Up and Maintain Workflows vs Record and Maintain Manual Journal Entries (Critical, SOD-CFG-0004) a level above the journal side, and why Set Up and Maintain User Posting Dates and Approval Limits (Critical, SA-CFG-0059) meets so many conflicts. If you mitigate with configuration, check who can edit it.

## What holds up in testing

Design the control around what could happen if someone used the conflict, and cover every path ([Mastering SAP](https://masteringsap.com/designing-effective-mitigating-control/)). Business Central gives you a few paths to watch:

- Vendor bank accounts live in their own table, separate from the vendor card. A review of vendor changes alone misses them.
- The payment journal can pay a vendor without a purchase invoice. A control built on reviewing invoices doesn't cover someone who can create a vendor and pay it through the journal, which is why Create and Maintain Vendor Master Data vs Record and Maintain Manual Journal Entries (Critical, SOD-P2P-0102) is Critical.
- Configuration packages can write records with Skip Table Triggers switched on, through Bulk Import with Custom Scripts and Workflows Switched Off (High, SA-DEV-0001). The checks in the tables' own code don't run for those records.
- Direct write access to ledger entry tables skips posting entirely. A review of posted documents won't see it.

The performer has to be independent. Every mitigation in our ruleset ends the same way: the review is done by someone who holds neither side. For Create and Maintain Vendor Banking Detail Master Data vs Process Vendor Payments (Critical, SOD-P2P-0002), the suggested controls are independent verification of bank detail changes with the vendor, independent approval of payment files, and a periodic review of payments to recently changed bank accounts.

The report has to be complete. The report behind a review is IPE, and KPMG's 2026 IT SOX survey puts key report and IPE deficiencies second among IT SOX challenges, at 28% ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). For a change log report, that includes showing the table was being logged for the whole period.

The timing has to fit the risk. A year-end manual review can't restore reliance on automated controls the system supports ([BD Emerson](https://www.bdemerson.com/article/itgc)).

## What doesn't hold up

A detective control lowers the risk. It doesn't remove the conflict, and executive review of journal entries is a common example of a control that helps but leaves the conflict in place ([Zluri](https://www.zluri.com/eye-on-identity/segregation-of-duties-journal-entries-audit)).

Other patterns that don't survive testing:

- The reviewer holds one side of the conflict, or can change the records, data, or settings under review.
- The review relies on a change log that wasn't set up for the table, or was off for part of the period.
- The review has a sign-off but no evidence of what was looked at, or exceptions were never followed up.
- The control covers one path while the conflict has several.

## Write it down

For each conflict you keep, auditors want the full trail: the conflict identified and assessed, the process it affects, the specific control with an owner and a frequency, and evidence that it ran ([NHI Mgmt Group](https://nhimg.org/articles/segregation-of-duties-is-becoming-a-continuous-identity-control/)). Our ruleset gives every SoD conflict a ranking, the reasoning behind it, and a suggested mitigation to start from.

Then revisit it each year. Permission sets get redesigned and people change jobs, so a conflict you had to accept last year may be removable now.

Our Business Central SoD conflicts are published, each with its ranking, reasoning, and suggested mitigation. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
