# What to test in an SAP Concur user access review

**Status:** draft 1, 2026-11-26. Topic 5 of 5 (`articles/PLAN.md`), SAP Concur version. For the Countersign Resources page.
**Facts from:** `systems/sap-concur/access-model.md`, SAP Concur Standard Ruleset v1.0 (2026.11), and `articles/research.md`.

---

A manager opens the quarterly review: a list of names and role codes like EXP_PROCESSOR or INV_PMT_MANAGER. The manager approves every line. Nobody asked who each person can approve for, who their delegates are, or which groups their roles reach. The review covered roles. In Concur, a lot of the access isn't in the roles.

User access reviews are the top IT SOX challenge in KPMG's 2026 survey, cited by 36% of respondents ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). Most of the fixes come down to what the reviewer is shown and what happens after they decide.

## What the review has to prove

An auditor checks that access marked for removal was removed, and when ([Zluri](https://www.zluri.com/eye-on-identity/user-access-reviews-best-practices-successful-audits)). For SOX, they expect sign-off at more than one level: the reviewer, then the system owner or management ([Zluri](https://www.zluri.com/blog/sox-user-access-review)). A review where every line is approved with no comments reads as low-quality evidence ([Zluri](https://www.zluri.com/eye-on-identity/annual-user-access-review-procedure-audit-compliance)).

So the review has to show three things: the right population, a real decision on each line, and proof the decisions were carried out.

## Start with the population

Every SAP Concur identity counts, across travel and spend. Include users provisioned through the User Provisioning Service and anyone with administrator or processor roles who never submits an expense. Service and app-local accounts are the usual misses in any system ([tray.ai](https://tray.ai/blog/user-access-review/)). Record each user's edition, because the Standard edition grants access through checkboxes on the user record, not roles.

The user listing is a key report. Keep how you pulled it, when, and how you know it's complete.

## Review everything that grants access

Concur roles are already single entitlements, so a role-level review is closer to the entitlement than in most ERPs. The gaps are elsewhere. Four things belong in the review data:

- Every role and checkbox, across the Expense, Request, Invoice, Reporting, and Travel tabs. Some roles grant others: Employee Administrator on the Expense tab also grants User Administration on the Travel tab.
- The groups on each group-aware role. A role with no group defaults to the global group ([SAP](https://developer.concur.com/api-reference/user-provisioning/spend/v4.spend-role-code-definition.html)), which reaches the whole company.
- Approver assignments: the manager on each profile, authorized approvers and their limits, and cost object approvers. These decide who approves what, and they sit outside the role list.
- Delegates and proxies: who can prepare, submit, view receipts, or approve for whom, and who holds a proxy logon role. A delegate for an authorized approver uses that approver's limits ([SAP](https://help.sap.com/docs/CONCUR_EXPENSE/bb83754b1c5541808d50c09901e11475/c185b537657f496f905c9a56ceec4af9.html)).

The User Provisioning Service API returns each user's roles with their groups, along with approvers and delegates ([SAP](https://developer.concur.com/api-reference/user-provisioning/spend/v4.spend-user-provisioning.html)). Its Approver Limit extension returns only the global group's limits unless asked for more, so ask for all of them.

## Give the reviewer something they can read

Rubber-stamping is a data problem. Reviewers approve everything when they get entitlement names they can't read, no usage data, and nothing that ranks the risk ([SecurityWeek](https://www.securityweek.com/your-line-business-hates-access-certifications-you-should-too/)). Put the riskiest access at the top ([Safeguard](https://safeguard.sh/resources/blog/access-reviews-that-actually-revoke-something)).

That means showing the sensitive access rules and SoD conflicts each user meets, by name and ranking, next to their roles. "Meets Process Expense Reimbursement Payments (Critical, SA-E2R-0027)" gets a different answer than a role code. So does "meets Process Expense Reimbursement Payments vs Approve Expense Reports (Critical, SOD-E2R-0030)."

Two more rules. Nobody reviews their own access: send self-review lines to another reviewer ([Zluri](https://www.zluri.com/eye-on-identity/annual-user-access-review-procedure-audit-compliance)). And review privileged access on its own, more often ([Zluri](https://zluri.com/blog/itgc-audit)). In Concur that includes Company Administration, Role Administrator, Permission Administrator, Password Manager, SSO Manager, and the configuration admin roles.

## Close the loop

A revoke decision isn't a control until the access is gone. Give each removal a ticket and an owner, then pull the user's access again and keep that second pull as evidence, with its date. Remember the linked roles: removing one may leave the role it granted on another tab.

## An SAP Concur review checklist

1. Population: every Concur identity, with its edition.
2. Every role and checkbox, across every tab.
3. Groups on each group-aware role, with global assignments flagged.
4. Approver assignments and limits, for every group.
5. Delegates, what each may do, and every proxy logon role.
6. Sensitive access rules and SoD conflicts met, by name and ranking, riskiest first.
7. A second reviewer for self-review lines, and a separate, more frequent review for privileged access.
8. Sign-off by the reviewer, then the system owner.
9. Every removal carried out and re-pulled, with dates.

Our SAP Concur ruleset is published, with the roles, ranking, and reasoning behind every rule, so your reviewers see what a role can do, not only its code. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
