# Mitigating SoD Conflicts in Oracle Fusion Cloud: What Holds Up in Testing

**Status:** draft 2, 2026-11-27. Topic 4 of 5 (`articles/PLAN.md`), Fusion Cloud version. For the Countersign Resources page.
**Facts from:** Oracle Fusion Cloud Standard Ruleset v1.0 (26D), `systems/fusion-cloud/access-model.md`, and `articles/research.md`.

---

When an SoD conflict can't be removed, a mitigating control has to cover it. Whether that control holds up in testing usually comes down to three things: an independent performer, a complete report, and coverage of every path the conflict opens. In Fusion there's a fourth: the audit history the control relies on has to exist, because auditing is disabled by default.

## When a Conflict Can't Be Removed

The first answer to an SoD conflict is to remove it. Split the duties or fix the role, and the risk is gone. A mitigating control is the fallback when you can't, and it's usually detective: it catches misuse in time to correct it before a loss or misstatement.

Keeping a conflict should be a documented management decision, made before the auditor finds it.

## System Mitigation Versus Manual Mitigation

A system mitigation uses configuration to prevent the misuse, and change management keeps it in place. A manual mitigation is a person reviewing a report. System controls cost more to set up and usually less to run.

Fusion has strong system options. Approval rules route requisitions, purchase orders, payables invoices, journals, expenses, and supplier bank accounts to approvers. Data access by business unit, ledger, and data access set limits which records a role reaches.

Manual mitigation relies on audit history. Each business object has to be set up for audit before it records anything, so check that before you build a control on it.

Manual controls aren't free. Someone has to perform them every period, the auditor has to test them every year, and each one adds to audit cost. A role fixed once costs less over time than a review run twelve times a year.

System mitigation has a catch too. Once an approval rule is your control, anyone who can change approval rules is part of the control. If you mitigate with configuration, check who can edit approval rules and audit policies.

## What Holds Up in Testing

**The control covers every path.** Design it around what could happen if someone used the conflict. Fusion has a few paths that are easy to miss:

- Ad hoc payments set up a payee and pay it outside payables, so a control built on reviewing invoices won't see them.
- Supplier changes can come through integrations and imports, not only through the supplier pages.
- HCM Data Loader can change workers' bank accounts, identifiers, and pay outside the pages that validate them.
- Data access defaults can give more access than intended, so a control scoped to one business unit may not match what the user reaches.

**The performer is independent.** The person performing the review should hold neither side of the conflict and shouldn't be able to change the records under review. For supplier bank accounts and payments, that means independent verification of bank account changes before the next payment, independent approval of payment runs, and a periodic review of payments made soon after a bank account change, all by someone outside the conflict.

**The report is complete.** A review is only as good as the population behind it, and that report is IPE. KPMG's 2026 IT SOX survey puts key report and IPE deficiencies second among IT SOX challenges, at 28% ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). For an audit history report, that includes showing the object was audited for the whole period.

**The timing fits the risk.** The review has to run often enough to catch misuse before it turns into a loss or a misstatement. If a conflict lets someone pay suppliers every week, a quarterly review could find the problem months after the money is gone.

## What Doesn't Hold Up

Where the system requires independent approval before a transaction posts, such as an approval rule that routes every payables invoice to someone else, one person can't complete the misuse alone, and the SoD risk is largely mitigated. That only holds if the user can't approve their own work or change the approval rules.

Manual, after-the-fact reviews are where most mitigating controls fall short. Patterns that tend to fail testing:

- The reviewer holds access to the data they are reviewing, removing their independence.
- The review relies on audit history for an object nobody set up for audit.
- The review has a sign-off but no evidence of what was looked at, or exceptions were never followed up.
- The control covers one path while the conflict has several.

## Document It

For each conflict you keep, auditors want the full trail: the conflict identified and assessed, the process it affects, the mitigating control with an owner and a frequency, and evidence that the control ran.

Then revisit it continuously. Roles change, role mappings change, and people move jobs, so a conflict you had to accept last year may be removable now, and new conflicts can appear between annual reviews. Access controls should be reviewed frequently, not once a year.

Our software makes that practical. Check access as often as you need, and see each Fusion Cloud SoD conflict with its ranking, the reasoning behind it, and a suggested mitigating control to start from. [Book a demo](#) to see it.
