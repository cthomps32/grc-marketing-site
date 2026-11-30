# Mitigating SoD Conflicts in Business Central: What Holds Up in Testing

**Status:** draft 2, 2026-11-27. Topic 4 of 5 (`articles/PLAN.md`), Business Central version. For the Countersign Resources page.
**Facts from:** Business Central Standard Ruleset v1.0 (release 29.2, W1), `systems/business-central/access-model.md`, and `articles/research.md`.

---

When an SoD conflict can't be removed, a mitigating control has to cover it. In Business Central that happens often, because many customers run smaller finance teams where duties can't always be split. Whether the control holds up in testing usually comes down to three things: an independent performer, a complete report, and coverage of every path the conflict opens.

## When a Conflict Can't Be Removed

The first answer to an SoD conflict is to remove it. Split the duties or fix the permission set, and the risk is gone. A mitigating control is the fallback when you can't, and it's usually detective: it catches misuse in time to correct it before a loss or misstatement.

Keeping a conflict should be a documented management decision, made before the auditor finds it.

## System Mitigation Versus Manual Mitigation

A system mitigation uses configuration to prevent the misuse, and change management keeps it in place. A manual mitigation is a person reviewing a report. System controls cost more to set up and usually less to run.

Business Central gives you several system options:

- Approval workflows on purchase documents, journals, vendors, and customers.
- Approval limits per user in Approval User Setup.
- Posting dates, set for the company and per user in User Setup.
- Indirect-only access, so a user reaches ledger entries only by posting, not by editing them directly.
- Security filters, which limit the records a user reaches.

Manual mitigation relies on the change log, which records only the tables and fields you set it up for.

Manual controls aren't free. Someone has to perform them every period, the auditor has to test them every year, and each one adds to audit cost. A permission set fixed once costs less over time than a review run twelve times a year.

System mitigation has a catch too. Once a workflow or a User Setup line is your control, anyone who can edit it is part of the control. If you mitigate with configuration, check who can edit workflows, posting dates, and approval limits.

## What Holds Up in Testing

**The control covers every path.** Design it around what could happen if someone used the conflict. Business Central has a few paths that are easy to miss:

- Vendor bank accounts live in their own table, separate from the vendor card. A review of vendor changes alone can miss them.
- Configuration packages can write records with the tables' own checks switched off. An approval workflow doesn't mitigate anything for records that skip it.
- Direct write access to ledger entries skips posting, so a review of posted documents won't see it.

**The performer is independent.** The person performing the review should hold neither side of the conflict and shouldn't be able to change the records under review. For vendor bank accounts and vendor payments, that means verifying bank detail changes with the vendor, independent approval of payment files, and a periodic review of payments to recently changed bank accounts, all by someone outside the conflict.

**The report is complete.** A review is only as good as the population behind it, and that report is IPE. KPMG's 2026 IT SOX survey puts key report and IPE deficiencies second among IT SOX challenges, at 28% ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). For a change log report, that includes showing the table was logged for the whole period.

**The timing fits the risk.** The review has to run often enough to catch misuse before it turns into a loss or a misstatement. If a conflict lets someone pay vendors every week, a quarterly review could find the problem months after the money is gone.

## What Doesn't Hold Up

Where the system requires independent approval before a transaction posts, such as a workflow that routes every journal to someone else, one person can't complete the misuse alone, and the SoD risk is largely mitigated. That only holds if the user can't approve their own work or change the workflow.

Manual, after-the-fact reviews are where most mitigating controls fall short. Patterns that tend to fail testing:

- The reviewer holds access to the data they are reviewing, removing their independence.
- The review relies on a change log that wasn't set up for the table, or was off for part of the period.
- The review has a sign-off but no evidence of what was looked at, or exceptions were never followed up.
- The control covers one path while the conflict has several.

## Document It

For each conflict you keep, auditors want the full trail: the conflict identified and assessed, the process it affects, the mitigating control with an owner and a frequency, and evidence that the control ran.

Then revisit it continuously. Permission sets change and people move jobs, so a conflict you had to accept last year may be removable now, and new conflicts can appear between annual reviews. Access controls should be reviewed frequently, not once a year.

Our software makes that practical. Check access as often as you need, and see each Business Central SoD conflict with its ranking, the reasoning behind it, and a suggested mitigating control to start from. [Book a demo](#) to see it.
