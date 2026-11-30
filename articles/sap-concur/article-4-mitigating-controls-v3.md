# Mitigating SoD Conflicts in SAP Concur: What Holds Up in Testing

**Status:** draft 2, 2026-11-27. Topic 4 of 5 (`articles/PLAN.md`), SAP Concur version. For the Countersign Resources page.
**Facts from:** SAP Concur Standard Ruleset v1.0, `systems/sap-concur/access-model.md`, and `articles/research.md`.

---

When an SoD conflict can't be removed, a mitigating control has to cover it. Whether that control holds up in testing usually comes down to three things: an independent performer, a complete report, and coverage of every path the conflict opens. In Concur, delegates and proxies add paths that a role-based control can miss.

## When a Conflict Can't Be Removed

The first answer to an SoD conflict is to remove it. In Concur that's often easier than in an ERP, because each role is one entitlement: removing a role removes exactly that access. A mitigating control is the fallback when you can't, and it's usually detective: it catches misuse in time to correct it before a loss.

Keeping a conflict should be a documented management decision, made before the auditor finds it.

## System Mitigation Versus Manual Mitigation

A system mitigation uses configuration to prevent the misuse, and change management keeps it in place. A manual mitigation is a person reviewing a report. System controls cost more to set up and usually less to run.

Concur has several system controls built in. SAP blocks a delegate from approving their own expense reports. In cost object approval, a report's originator doesn't share approval of their own report. Audit rules flag reports for review, groups limit where a role reaches, and SAP blocks some role pairs from being assigned together.

Manual mitigation relies on audit trails and reports. SAP keeps delegate actions in an audit trail, which makes delegate use reviewable.

Manual controls aren't free. Someone has to perform them every period, the auditor has to test them every year, and each one adds to audit cost. Removing one role costs less over time than a review run twelve times a year.

System mitigation has a catch too. Once an approval workflow or audit rule is your control, anyone who can change it is part of the control. If you mitigate with configuration, check who holds the configuration admin roles and their Restricted versions.

## What Holds Up in Testing

**The control covers every path.** Design it around what could happen if someone used the conflict. Concur has a few paths that are easy to miss:

- **Delegates.** Confirm how the self-approval block handles a delegate who prepares for one person and approves for another.
- **Inherited limits.** A delegate for an authorized approver uses that approver's limits.
- **Workflow settings.** Letting employees choose their own approvers changes the control for everyone.
- **Proxy logon.** A proxy submits as the other employee, so a review by submitter name won't show who did the work.

**The performer is independent.** The person performing the review should hold neither side of the conflict and shouldn't act as a delegate for someone who does. For reimbursement payments and expense approval, that means approval of funding account and batch changes by someone without approval access, plus a periodic review of reimbursement batches against approved reports.

**The report is complete.** A review is only as good as the population behind it, and that report is IPE. KPMG's 2026 IT SOX survey puts key report and IPE deficiencies second among IT SOX challenges, at 28% ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)).

**The timing fits the risk.** The review has to run often enough to catch misuse before it turns into a loss. If a conflict lets someone approve and pay reimbursements every week, a quarterly review could find the problem months after the money is gone.

## What Doesn't Hold Up

Where the system requires independent approval before a report or invoice is paid, one person can't complete the misuse alone, and the SoD risk is largely mitigated. That only holds if the user can't approve their own work, act as a delegate for the approver, or change the workflow.

Manual, after-the-fact reviews are where most mitigating controls fall short. Patterns that tend to fail testing:

- The reviewer holds access to the data they are reviewing, removing their independence.
- The review is scoped to one group while the role's group is global.
- The review has a sign-off but no evidence of what was looked at, or exceptions were never followed up.
- The control covers roles but ignores delegates and proxies.

## Document It

For each conflict you keep, auditors want the full trail: the conflict identified and assessed, the process it affects, the mitigating control with an owner and a frequency, and evidence that the control ran.

Then revisit it continuously. Roles, delegates, and approvers change, and people move jobs, so a conflict you had to accept last year may be removable now, and new conflicts can appear between annual reviews. Access controls should be reviewed frequently, not once a year.

Our software makes that practical. Check access as often as you need, and see each SAP Concur SoD conflict with its ranking, the reasoning behind it, and a suggested mitigating control to start from. [Book a demo](#) to see it.
