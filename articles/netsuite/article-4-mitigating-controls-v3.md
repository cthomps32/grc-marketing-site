# Mitigating SoD Conflicts in NetSuite: What Holds Up in Testing

**Status:** draft 2, 2026-11-26. Topic 4 of 5 (`articles/PLAN.md`). For the Countersign Resources page.
**Facts from:** NetSuite Standard Ruleset v1.0, `systems/netsuite/access-model.md`, and `articles/research.md`.

---

When an SoD conflict can't be removed, a mitigating control has to cover it. In NetSuite that happens often: small finance teams can't always split duties, and standard roles bundle a lot together. Whether the control holds up in testing usually comes down to three things: an independent performer, a complete report, and coverage of every path the conflict opens.

## When a Conflict Can't Be Removed

The first answer to an SoD conflict is to remove it. Split the duties or fix the role, and the risk is gone. A mitigating control is the fallback when you can't, and it's usually detective: it catches misuse in time to correct it before a loss or misstatement.

The standard A/P Clerk role is a common example. It carries Vendors, Bills, and Pay Bills, so one user can maintain vendors and pay them, which is a Critical conflict.

Keeping a conflict should be a documented management decision, made before the auditor finds it.

## System Mitigation Versus Manual Mitigation

A system mitigation uses configuration to prevent the misuse, and change management keeps it in place. A manual mitigation is a person reviewing a report. System controls cost more to set up and usually less to run.

In NetSuite, system mitigation mostly means approvals: a SuiteFlow workflow that routes new and changed vendors for approval, approval routing on bills and journal entries, and restrictions that limit which subsidiaries or departments a role can reach. Manual mitigation relies on NetSuite's audit trails. System notes record who changed what, when, and under which role, and the Login Audit Trail shows who logged in.

Manual controls aren't free. Someone has to perform them every period, the auditor has to test them every year, and each one adds to audit cost. A role fixed once costs less over time than a review run twelve times a year.

System mitigation has a catch too. Once a workflow is your control, anyone who can edit the workflow is part of the control. We rank workflow setup combined with manual journal entries higher than journal entry access alone for this reason: one user could remove the approval and then post entries no one approves. If you mitigate with configuration, check who can edit workflows and accounting preferences.

## What Holds Up in Testing

**The control covers every path.** Design it around what could happen if someone used the conflict. NetSuite has a few paths that are easy to miss:

- If you use Electronic Bank Payments, vendor bank details live in entity bank records as well as on the vendor record. A review of vendor record changes alone can miss them.
- A CSV import can switch off the workflows on the records it loads. An approval workflow doesn't mitigate anything for records that skip it.

**The performer is independent.** The person performing the review should hold neither side of the conflict and shouldn't be able to change the records under review. For vendor maintenance and vendor payments, that means approval of new and changed vendors before first use, independent approval of payment runs, and a periodic review of payments to new or recently changed vendors, all by someone outside the conflict.

**The report is complete.** A review is only as good as the population behind it, and that report is IPE. KPMG's 2026 IT SOX survey puts key report and IPE deficiencies second among IT SOX challenges, at 28% ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). Keep the search criteria, the run date, and how you showed the report was complete and accurate.

**The timing fits the risk.** The review has to run often enough to catch misuse before it turns into a loss or a misstatement. If a conflict lets someone pay vendors every week, a quarterly review could find the problem months after the money is gone.

## What Doesn't Hold Up

Where the system requires independent approval before a transaction posts, such as a workflow that routes every journal entry to someone else, one person can't complete the misuse alone, and the SoD risk is largely mitigated. That only holds if the user can't approve their own work or change the workflow.

Manual, after-the-fact reviews are where most mitigating controls fall short. Patterns that tend to fail testing:

- The reviewer holds access to the data they are reviewing, removing their independence.
- The review has a sign-off but no evidence of what was looked at, or exceptions were never followed up.
- The control covers one path while the conflict has several.
- The control exists in a policy, but nobody can show it ran during the period.

## Document It

For each conflict you keep, auditors want the full trail: the conflict identified and assessed, the process it affects, the mitigating control with an owner and a frequency, and evidence that the control ran.

Then revisit it continuously. Roles change and people move jobs, so a conflict you had to accept last year may be removable now, and new conflicts can appear between annual reviews. Access controls should be reviewed frequently, not once a year.

Our software makes that practical. Check access as often as you need, and see each NetSuite SoD conflict with its ranking, the reasoning behind it, and a suggested mitigating control to start from. [Book a demo](#) to see it.
