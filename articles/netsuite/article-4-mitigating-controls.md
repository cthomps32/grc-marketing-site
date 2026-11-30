# Mitigating SoD conflicts in NetSuite: what holds up in testing

**Status:** draft 1, 2026-11-26. Topic 4 of 5 (`articles/PLAN.md`). For the Countersign Resources page.
**Facts from:** NetSuite Standard Ruleset v1.0, `systems/netsuite/access-model.md`, and `articles/research.md`.

---

A monthly review of vendor bank changes, signed every month, looks like a good mitigating control on paper. Then the tester asks one more question: can the reviewer edit vendor bank details? I've seen mitigating controls fail in testing on exactly that. The person performing the control had access to the records, data, or settings they were supposed to be overseeing. The signature was there. The independence wasn't.

## When a conflict can't be removed

The first answer to an SoD conflict is to remove it. Split the duties, fix the role, and the risk is gone. A mitigating control is the fallback when you can't, and it's usually detective: it catches misuse of the conflict in time to fix it before a loss or a misstatement ([SAPinsider](https://sapinsider.org/designing-effective-mitigating-control/)).

In NetSuite, the fallback comes up often. Small finance teams can't always split duties, and NetSuite's standard roles bundle a lot together. The standard A/P Clerk role carries Vendors, Bills, and Pay Bills, which meets Create and Maintain Vendor Master Data vs Process Vendor Payments (Critical, SOD-P2P-0001) on its own ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N295396.html)).

Keeping a conflict should be a decision management makes and writes down, before the auditor finds it.

## System mitigation versus manual mitigation

There are two kinds. A system mitigation uses configuration to block the misuse, and change control keeps it in place. A manual mitigation is a person reviewing a report. The system kind costs more to set up ([Mastering SAP](https://masteringsap.com/designing-effective-mitigating-control/)) and often less to run.

In NetSuite, system mitigation mostly means approvals: a SuiteFlow workflow that routes new and changed vendors for approval, approval routing on bills and journal entries, and restrictions that limit which subsidiaries or departments a role reaches ([Houseblend](https://www.houseblend.io/articles/en/roles-permissions-netsuite-audit-sod), [Netwrix](https://blog.netwrix.com/netsuite-roles-and-permissions)). Manual mitigation leans on NetSuite's audit trails. System notes record who changed what, when, and by which role ([Houseblend](https://www.houseblend.io/articles/en/roles-permissions-netsuite-audit-sod)), and the Login Audit Trail shows who logged in.

Manual controls are not free. Someone has to run them every period, someone has to test them every year, and each one adds to the cost of the audit. A role fixed once costs less over time than a review run twelve times a year.

There's a catch with system mitigation, too. Once a workflow is your control, the people who can change the workflow are part of the control. Our ruleset ranks Set Up and Maintain Workflows vs Record and Maintain Manual Journal Entries (Critical, SOD-CFG-0004) a level above its journal side for this reason: one user could remove the approval and then post entries no one approves. If you mitigate with configuration, check who holds Set Up and Maintain Workflows (Critical, SA-CFG-0001) and Set Up and Maintain Accounting Preferences (Critical, SA-CFG-0003).

## What holds up in testing

Design the control around what could happen if someone used the conflict, and cover every path ([Mastering SAP](https://masteringsap.com/designing-effective-mitigating-control/)). I've seen controls fail because they missed a path. NetSuite gives you a few to watch for:

- Vendor bank details live on the vendor record and in Electronic Bank Payments entity bank records. A review of vendor record changes alone misses the second place.
- A check needs no AP bill. A control built on reviewing bills doesn't cover someone who can create a vendor and write it a check, which is why SOD-P2P-0001 is Critical.
- A CSV import can switch off the workflows on the records it loads, through Bulk Import with Custom Scripts and Workflows Switched Off (High, SA-DEV-0001). An approval workflow doesn't mitigate anything for records that skip it.

The performer has to be independent. Every mitigation in our ruleset ends the same way: the review is done by someone who holds neither side of the conflict. For SOD-P2P-0001, the suggested controls are approval of new and changed vendors before first use, independent approval of payment runs, and a periodic review of payments to new or recently changed vendors, by someone who holds neither side.

The report has to be complete. A review is only as good as the population behind it, and that report is IPE. KPMG's 2026 IT SOX survey puts key report and IPE deficiencies second among IT SOX challenges, at 28% ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). Keep the search criteria, the run date, and how you know nothing was left out.

The timing has to fit the risk. A year-end manual review can't restore reliance on automated controls the system supports ([BD Emerson](https://www.bdemerson.com/article/itgc)). If a conflict could move money every week, a quarterly look isn't keeping up.

## What doesn't hold up

A detective control lowers the risk. It doesn't remove the conflict. A common audit dispute is a control like executive approval of journal entries, which helps but leaves the conflict in place ([Zluri](https://www.zluri.com/eye-on-identity/segregation-of-duties-journal-entries-audit)). Expect the finding to stay open, with the control noted against it.

Other patterns that don't survive testing:

- The reviewer holds one side of the conflict, or can change the records under review.
- The review has a sign-off but no evidence of what was looked at, or exceptions were never followed up.
- The control covers one path while the conflict has several.
- The control exists in a policy, but nobody can show it ran during the period.

## Write it down

For each conflict you keep, auditors want the full trail: the conflict identified and assessed, the process it affects, the specific control with an owner and a frequency, and evidence that the control ran ([NHI Mgmt Group](https://nhimg.org/articles/segregation-of-duties-is-becoming-a-continuous-identity-control/)). Our ruleset gives every SoD conflict a ranking, the reasoning behind it, and a suggested mitigation to start from, so the first part of that trail is already written.

Then revisit it each year. Roles get redesigned and people change jobs, so a conflict you had to accept last year may be removable now.

Our NetSuite SoD conflicts are published, each with its ranking, reasoning, and suggested mitigation. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
