# Mitigating SoD conflicts in SAP Concur: what holds up in testing

**Status:** draft 1, 2026-11-26. Topic 4 of 5 (`articles/PLAN.md`), SAP Concur version. For the Countersign Resources page.
**Facts from:** SAP Concur Standard Ruleset v1.0 (2026.11), `systems/sap-concur/access-model.md`, and `articles/research.md`.

---

A finance manager reviews the reimbursement batches each month and signs off. It looks like a good mitigating control for a team where the same people approve reports and run payments. Then the tester asks whether the manager also approves expense reports, or acts as a delegate for someone who does. If so, the reviewer is checking their own work, and the signature doesn't prove much.

## When a conflict can't be removed

The first answer to an SoD conflict is to remove it. Split the roles, and the risk is gone. In Concur that's often easier than in an ERP, because each role is one entitlement: removing a role removes exactly that access. A mitigating control is the fallback when you can't, and it's usually detective: it catches misuse of the conflict in time to fix it before a loss ([SAPinsider](https://sapinsider.org/designing-effective-mitigating-control/)).

Keeping a conflict should be a decision management makes and writes down, before the auditor finds it.

## System mitigation versus manual mitigation

A system mitigation uses configuration to block the misuse, and change control keeps it in place. A manual mitigation is a person reviewing a report. The system kind costs more to set up ([Mastering SAP](https://masteringsap.com/designing-effective-mitigating-control/)) and often less to run.

Concur has several system controls built in. SAP blocks a delegate approver from approving their own expense reports ([SAP](https://help.sap.com/docs/sap-concur/delegate-configuration-setup-guide)). In cost object approval, SAP never lets a report's originator share approval of that report: their own step is approved automatically and an exception is logged ([SAP](https://help.sap.com/docs/CONCUR_EXPENSE/bb83754b1c5541808d50c09901e11475/815c855ae97044a7b91bb7cd69c5b18e.html)). Audit rules flag reports for review, and groups limit where a role reaches. SAP also blocks some role pairs from being assigned together at all ([SAP](https://developer.concur.com/api-reference/user-provisioning/spend/v4.spend-role-code-definition.html)).

Manual mitigation leans on audit trails and reports. SAP keeps every delegate action in an audit trail ([SAP](https://help.sap.com/docs/sap-concur/delegate-configuration-setup-guide)), which makes delegate use reviewable.

Manual controls aren't free. Someone runs them every period, someone tests them every year, and each one adds to the cost of the audit. Removing one role usually costs less over time than a review run twelve times a year.

System mitigation has its own catch. Once an approval workflow or audit rule is your control, the people who can change it are part of the control. That's why our ruleset ranks Set Up and Maintain Workflows vs Approve Expense Reports (Critical, SOD-E2R-0042) a level above the approval side. If you mitigate with configuration, check who holds Set Up and Maintain Workflows (Critical, SA-CFG-0001) and Set Up and Maintain Expense Approver Limits and Audit Rules (Critical, SA-CFG-0025).

## What holds up in testing

Design the control around what could happen if someone used the conflict, and cover every path ([Mastering SAP](https://masteringsap.com/designing-effective-mitigating-control/)). Concur gives you a few paths to watch:

- Delegates. The self-approval block checks who submitted a report, not who prepared it, according to a Concur Support answer in the community ([SAP Concur Community](https://community.concur.com/t5/Concur-Expense-Forum/Compliance-issues-when-the-same-preparer-approving-the-expense/m-p/97891)). A delegate who prepares for one person and approves for another may not be stopped.
- Inherited limits. A delegate for an authorized approver uses that approver's limits, and nothing re-checks if limits change later ([SAP](https://help.sap.com/docs/CONCUR_EXPENSE/bb83754b1c5541808d50c09901e11475/c185b537657f496f905c9a56ceec4af9.html)).
- Workflow settings. Letting employees choose their own approvers, or skipping steps once an approver has approved, changes the control for everyone ([SAP](https://help.sap.com/docs/CONCUR_EXPENSE/bb83754b1c5541808d50c09901e11475/13a30b410ebb49c69df1317229a7aae8.html)).
- Proxy logon. A proxy submits as the other employee, so a review by submitter name won't show who did the work.
- Vendor bank details can come in through Invoice Payment Manager's imports, not only through the vendor master page.

The performer has to be independent. Every mitigation in our ruleset ends the same way: the review is done by someone who holds neither side. For Process Expense Reimbursement Payments vs Approve Expense Reports (Critical, SOD-E2R-0030), the suggested controls are approval of funding account and batch changes by someone without approval access, and a periodic review of reimbursement batches against approved reports.

The report has to be complete. The report behind a review is IPE, and KPMG's 2026 IT SOX survey puts key report and IPE deficiencies second among IT SOX challenges, at 28% ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)).

The timing has to fit the risk. A year-end manual review can't restore reliance on automated controls the system supports ([BD Emerson](https://www.bdemerson.com/article/itgc)).

## What doesn't hold up

A detective control lowers the risk. It doesn't remove the conflict ([Zluri](https://www.zluri.com/eye-on-identity/segregation-of-duties-journal-entries-audit)).

Other patterns that don't survive testing:

- The reviewer holds one side of the conflict, acts as a delegate for someone who does, or can change the settings under review.
- The review is scoped to one group while the role's group is global.
- The review has a sign-off but no evidence of what was looked at, or exceptions were never followed up.
- The control covers roles but ignores delegates and proxies.

## Write it down

For each conflict you keep, auditors want the full trail: the conflict identified and assessed, the process it affects, the specific control with an owner and a frequency, and evidence that it ran ([NHI Mgmt Group](https://nhimg.org/articles/segregation-of-duties-is-becoming-a-continuous-identity-control/)). Our ruleset gives every SoD conflict a ranking, the reasoning behind it, and a suggested mitigation to start from.

Then revisit it each year. Concur releases monthly, roles change, and people move jobs, so a conflict you had to accept last year may be removable now.

Our SAP Concur SoD conflicts are published, each with its ranking, reasoning, and suggested mitigation. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
