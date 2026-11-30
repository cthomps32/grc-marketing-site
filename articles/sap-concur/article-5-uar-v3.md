# What to Test in an SAP Concur User Access Review

**Status:** draft 2, 2026-11-27. Topic 5 of 5 (`articles/PLAN.md`), SAP Concur version. For the Countersign Resources page.
**Facts from:** `systems/sap-concur/access-model.md`, SAP Concur Standard Ruleset v1.0, and `articles/research.md`.

---

An SAP Concur user access review often gives the reviewer a name, role codes like EXP_PROCESSOR or INV_PMT_MANAGER, and Approve and Revoke buttons. Even if every role is right, the review can miss who each person approves for, who their delegates are, and which groups their roles reach. A review that holds up needs three things: the right population, a real decision on each line, and proof the decisions were carried out.

User access reviews are the top IT SOX challenge in KPMG's 2026 survey, cited by 36% of respondents ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)).

## What the Review Has to Prove

An auditor doesn't stop at "a review happened." They check that each reviewer makes sense for the access being reviewed, such as an expense manager reviewing the users who hold processor roles. They also check that access marked for removal was removed, and when.

## Start with the Population

Every SAP Concur identity counts, across travel and spend. Include users provisioned through integrations and anyone with administrator or processor roles who never submits an expense. Record each user's edition, because the Standard edition grants access through checkboxes on the user record, not roles.

The user listing is IPE. Keep how you pulled it and when, and show how you know it's complete and accurate.

## Review Everything That Grants Access

Concur roles are already single entitlements, so a role-level review is closer to the entitlement than in most ERPs. The gaps are elsewhere. Four things belong in the review data:

- **Every role and checkbox,** across the Expense, Request, Invoice, Reporting, and Travel tabs. Some roles grant others: Employee Administrator on the Expense tab also grants User Administration on the Travel tab.
- **The groups on each group-aware role.** A role with no group reaches the whole company.
- **Approver assignments:** the manager on each profile, authorized approvers and their limits, and cost object approvers.
- **Delegates and proxies:** who can prepare, submit, view receipts, or approve for whom, and who holds a proxy logon role.

## Give the Reviewer Something They Can Read

Rubber-stamping is usually a data problem. Reviewers approve everything when they get entitlement names they can't read, no usage data, and nothing that ranks the risk. Put the riskiest access at the top.

In practice, show each user's sensitive access and SoD conflicts in plain terms, with a ranking, next to their roles. "Can change reimbursement funding accounts and run payment batches (Critical)" gets a different answer than a role code.

Watch for self-review too. When a reviewer's own access shows up in their list, route those lines to someone else. Some companies also review privileged access, such as Company Administration and Role Administrator, on its own schedule.

## Close the Loop

A revoke decision isn't a control until the access is gone. Give each removal a ticket and an owner, then pull the user's access again and keep that second pull, with its date, as evidence. Check linked roles: removing one may leave the role it granted on another tab.

## An SAP Concur Review Checklist

1. **Population:** every Concur identity, with its edition.
2. **Roles:** every role and checkbox, across every tab.
3. **Groups:** on each group-aware role, with global assignments flagged.
4. **Approvers:** assignments and limits, for every group.
5. **Delegates and proxies:** what each delegate may do, and every proxy logon role.
6. **Risks:** sensitive access and SoD conflicts in plain terms, with rankings, riskiest first.
7. **Reviewers:** the right person for each area of access, with self-review lines routed to someone else.
8. **Evidence:** who reviewed, when, and what they decided on each line.
9. **Follow-through:** every removal carried out and re-pulled, with dates.

Our software shows each SAP Concur user's sensitive access and SoD conflicts in plain terms, with a ranking and the reasoning, so reviewers know what a role can do before they approve it. [Book a demo](#) to see it.
