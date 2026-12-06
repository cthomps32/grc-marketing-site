<!--
Source for the free PDF "A Guide to Common Mitigating Controls" (W-0283, claims C-0121 and C-0122), linked
from Training and Docs. Build: python build_controls_guide.py (see its docstring). Built from the four
topic 4 articles (articles/<erp>/article-4-mitigating-controls-v3.md); the ERP notes repeat only what those
articles say. [CONFIRM] Connor's edit of the control list before launch. Generic examples only: no rule IDs,
no ruleset counts (copy-lessons-learned.md).

Format the builder reads: "# " title, "Sub:" line, "---", then "## " sections. In the cycles section,
"### " is a business cycle, "Conflicts:" its common conflicts, and "#### " a control, followed by
"Key: value" rows. Lines starting "- " or "1. " are lists. "**bold**" and "[text](url)" work inline.
-->

# A Guide to Common Mitigating Controls

Sub: What makes a mitigating control hold up in testing, and the controls teams use most often in each business cycle when an SoD conflict can't be removed.

---

## When a Conflict Can't Be Removed

The first answer to an SoD conflict is to remove it. Split the duties or fix the role, and the risk is gone. A mitigating control is the fallback when you can't, which is common in small finance teams and in standard roles that bundle a lot together.

Most mitigating controls are detective: they catch misuse in time to correct it before a loss or misstatement. Keeping a conflict should be a documented management decision, made before the auditor finds it.

## System Versus Manual Mitigation

A system mitigation uses configuration, such as approvals, limits, and restrictions, to prevent the misuse, and change management keeps it in place. A manual mitigation is a person reviewing a report. System controls cost more to set up and usually less to run.

Manual controls aren't free. Someone has to perform them every period, the auditor has to test them every year, and each one adds to audit cost. A role fixed once costs less over time than a review run twelve times a year.

System mitigation has a catch too. Once a workflow is your control, anyone who can edit the workflow is part of the control. If you mitigate with configuration, check who can change it.

## What Holds Up in Testing

1. **The control covers every path.** Design it around what could happen if someone used the conflict. Imports, integrations, delegates, and records stored outside the main page are easy to miss.
2. **The performer is independent.** The person performing the review holds neither side of the conflict and can't change the records under review.
3. **The report is complete.** A review is only as good as the population behind it, and that report is IPE. KPMG's 2026 IT SOX survey puts key report and IPE deficiencies second among IT SOX challenges, at 28% ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). Keep the search criteria, the run date, and how you showed the report was complete and accurate.
4. **The timing fits the risk.** The review runs often enough to catch misuse before it turns into a loss or a misstatement. If a conflict lets someone pay vendors every week, a quarterly review could find the problem months after the money is gone.

## What Doesn't Hold Up

- The reviewer holds access to the data they are reviewing, removing their independence.
- The review relies on a change log or audit history that wasn't turned on for that record, or was off for part of the period.
- The review has a sign-off but no evidence of what was looked at, or exceptions were never followed up.
- The control covers one path while the conflict has several.
- The control exists in a policy, but nobody can show it ran during the period.

## Common Controls by Business Cycle

Each control below names what it checks, who should run it, a typical frequency, and the evidence to keep. Frequencies are starting points: set yours by how fast the conflict could cause a loss.

### Procure to Pay

Conflicts: maintaining vendors and paying them; entering bills and approving or paying them; creating purchase orders and receiving goods.

#### Approval of New and Changed Vendors

Checks: Each new vendor, and each change to bank details, remit-to address, or payment terms, is approved before the vendor is first paid.
Run by: Someone who can't maintain vendors or release payments.
Frequency: Each new vendor or change, through an approval workflow where the ERP supports one.
Evidence: The approval history for each vendor, or the vendor change report with its run date and criteria, signed and dated.
In NetSuite: If you use Electronic Bank Payments, vendor bank details live in entity bank records as well as on the vendor record. A review of vendor record changes alone can miss them.
In Business Central: Vendor bank accounts live in their own table, separate from the vendor card.
In Oracle Fusion Cloud: Supplier changes can come through integrations and imports, not only through the supplier pages.

#### Independent Approval of Payment Runs

Checks: Each payment run matches approved bills before it's released, and payees match the approved vendor list.
Run by: A manager outside accounts payable who can't edit vendors.
Frequency: Each payment run.
Evidence: The approved payment proposal or batch, with the approver and date.

#### Review of Payments to New or Recently Changed Vendors

Checks: Payments to vendors created or changed during the period are expected and supported.
Run by: Someone outside both vendor maintenance and payments.
Frequency: Monthly, or each payment run for high volumes.
Evidence: The vendor change report joined to the payment report, with each item ticked and exceptions followed up.
In Oracle Fusion Cloud: Ad hoc payments set up a payee and pay it outside payables, so a control built on reviewing invoices won't see them.

#### Bill Approval Limits

Checks: Bills above a set amount route to an approver who didn't enter them.
Run by: The ERP, through approval routing, with limits approved by the controller.
Frequency: Each bill; review the limits and approvers at least yearly.
Evidence: The approval routing setup, its change history, and a sample of approved bills.
In Business Central: Approval limits are set per user in Approval User Setup.

### Order to Cash

Conflicts: maintaining customers and credit limits and entering sales orders; applying cash and issuing credit memos; billing and adjusting invoices.

#### Approval of Credit Memos and Write-Offs

Checks: Credit memos and write-offs above a set amount have a business reason and an approver outside cash application.
Run by: A credit or finance manager who doesn't apply cash.
Frequency: Each item above the limit; a monthly review below it.
Evidence: The approval history, or the credit memo report with its run date and criteria, signed and dated.

#### Review of Customer Master Changes

Checks: Changes to credit limits, payment terms, and customer bank or address details are expected and approved.
Run by: Someone outside sales order entry and cash application.
Frequency: Monthly.
Evidence: The customer change report with each change ticked and exceptions followed up.

#### Independent Cash Reconciliation

Checks: Cash applied in the ERP agrees to bank deposits.
Run by: Someone outside cash application.
Frequency: Monthly at least; daily or weekly for high volumes.
Evidence: The signed reconciliation, with reconciling items explained and cleared.

### Record to Report

Conflicts: entering and approving journal entries; posting journal entries and changing posting periods or the chart of accounts; editing approval workflows and posting manual journal entries.

#### Journal Entry Approval

Checks: Every manual journal entry, or every entry above a set amount, is approved by someone other than the preparer before it posts.
Run by: The ERP, through approval routing, or a controller outside journal entry.
Frequency: Each entry.
Evidence: The approval history for each entry, or a signed journal entry listing tied to the trial balance.
In NetSuite: Approval routing on journal entries does this, if the user can't approve their own entries or change the workflow.
In Business Central: Approval workflows on journals do this.

#### Review of Changes to Approval Settings

Checks: Changes to approval workflows, approval limits, and accounting settings are authorized, since anyone who can edit them is part of the control.
Run by: Someone outside finance system administration.
Frequency: Monthly, or each change through change management.
Evidence: The change history or audit trail for the settings, reviewed and signed.
In NetSuite: Check who can edit workflows and accounting preferences. A CSV import can switch off the workflows on the records it loads.
In Business Central: Configuration packages can write records with the tables' own checks switched off.

#### Review of Postings Outside the Normal Path

Checks: Entries posted to closed periods, posted by users who hold a conflict, or written straight to ledger entries are expected and supported.
Run by: A controller who holds neither side of the conflict.
Frequency: Monthly, before close is signed off.
Evidence: The report with its run date and criteria, and each item ticked and followed up.
In Business Central: Posting dates are set for the company and per user in User Setup. Direct write access to ledger entries skips posting, so a review of posted documents won't see it; indirect-only access closes that path.

### Payroll and HR

Conflicts: maintaining employee bank accounts or pay rates and running payroll; hiring employees and paying them.

#### Review of Employee Bank Account and Pay Changes

Checks: Changes to bank accounts, pay rates, and identifiers are expected and approved.
Run by: An HR or payroll manager outside payroll processing.
Frequency: Each pay cycle.
Evidence: The change report for the cycle, ticked and signed, with exceptions followed up.
In Oracle Fusion Cloud: HCM Data Loader can change workers' bank accounts, identifiers, and pay outside the pages that validate them.

#### Payroll Register Review

Checks: The register agrees to the prior cycle, with new hires, terminations, and rate changes explained.
Run by: A finance or HR manager who can't edit employee records.
Frequency: Each pay cycle, before payment.
Evidence: The signed register review, with variances explained.

### Travel and Expense

Conflicts: submitting expense reports and approving them; approving reimbursements and processing or paying them.

#### Self-Approval Block and Approval Limits

Checks: No one approves their own expense report, and amounts above a limit go to a second approver.
Run by: The expense system, with limits and approvers set by finance.
Frequency: Each report; review the settings at least yearly.
Evidence: The workflow settings, their change history, and a sample of approved reports.
In SAP Concur: Confirm how the self-approval block handles a delegate who prepares for one person and approves for another. A delegate for an authorized approver uses that approver's limits, and letting employees choose their own approvers changes the control for everyone.

#### Review of Reimbursements by Approver and Processor

Checks: No user approved and processed, or approved and paid, the same reimbursement.
Run by: Someone outside expense approval and processing.
Frequency: Monthly.
Evidence: The report of approvals and payments by user, with each overlap followed up.
In SAP Concur: A proxy submits as the other employee, so a review by submitter name won't show who did the work. A review scoped to one group misses users whose role reaches the whole company.

### Security Administration

Conflicts: administering users and roles and holding any finance duty; holding administrator access for daily work.

#### Review of User and Role Changes

Checks: Each new user, role change, and role edit during the period was requested and approved.
Run by: Someone outside security administration, such as a finance or IT manager.
Frequency: Monthly.
Evidence: The user and role change report, matched to approved requests, signed and dated.

#### Review of Administrator Activity

Checks: Activity under administrator roles was expected and approved, and no one used one for daily finance work.
Run by: Someone who doesn't hold administrator access.
Frequency: Monthly.
Evidence: The audit trail for administrator sessions, reviewed and signed.
In NetSuite: System notes record who changed what, when, and under which role, and the Login Audit Trail shows who logged in.
In Business Central: Include users with SUPER or SECURITY.

## Document It

For each conflict you keep, auditors want the full trail: the conflict identified and assessed, the process it affects, the mitigating control with an owner and a frequency, and evidence that the control ran.

Then revisit it. Roles change and people move jobs, so a conflict you had to accept last year may be removable now, and new conflicts can appear between annual reviews.
