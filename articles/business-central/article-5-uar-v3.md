# What to Test in a Business Central User Access Review

**Status:** draft 2, 2026-11-27. Topic 5 of 5 (`articles/PLAN.md`), Business Central version. For the Countersign Resources page.
**Facts from:** `systems/business-central/access-model.md`, Business Central Standard Ruleset v1.0 (release 29.2, W1), and `articles/research.md`.

---

A Business Central user access review often gives the reviewer a name, a permission set like "D365 BUS FULL ACCESS" or "FINANCE-2," and Approve and Revoke buttons. If the reviewer can't tell what the set allows, every line gets approved and the review proves very little. A review that holds up needs three things: the right population, a real decision on each line, and proof the decisions were carried out.

User access reviews are the top IT SOX challenge in KPMG's 2026 survey, cited by 36% of respondents ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)).

## What the Review Has to Prove

An auditor doesn't stop at "a review happened." They check that each reviewer makes sense for the access being reviewed, such as a purchasing manager reviewing the users who hold purchasing access. They also check that access marked for removal was removed, and when.

## Start with the Population

A user is a person or an app in the Users list, and online each comes from Microsoft Entra ID with a license. Three groups get missed:

- **App users,** such as integrations and AI agents, which act with the permission sets they're given.
- **Partners' delegated administrators,** who show under pseudonymized names, so the review needs the partner to name each person.
- **Users who left** but still have an enabled account and a license.

The user listing is IPE. Keep how you pulled it and when, and show how you know it's complete and accurate.

## Review at the Level Business Central Grants Access

A permission set name tells the reviewer very little, especially after a copy breaks the link to Microsoft's set. Business Central grants access per object and action: Read, Insert, Modify, and Delete on table data, each direct or indirect. Read on vendor bank accounts and Modify on them are different decisions.

A set-level review can work, but only if the sets themselves were reviewed at the entitlement level first.

Four Business Central details belong in the review data:

- **Every set from every source, combined:** direct, security groups, and legacy user groups.
- **The company on each assignment.** An assignment can cover one company or all of them.
- **The license,** which caps what the sets can do.
- **User Setup posting dates and approval limits,** which aren't permissions but decide who can post into a closed period and approve what.

## Give the Reviewer Something They Can Read

Rubber-stamping is usually a data problem. Reviewers approve everything when they get entitlement names they can't read, no usage data, and nothing that ranks the risk. Put the riskiest access at the top.

In practice, show each user's sensitive access and SoD conflicts in plain terms, with a ranking, next to their permission sets. "Can change vendor bank accounts and create payment files (Critical)" gets a different answer than two harmless-sounding set names.

Watch for self-review too. When a reviewer's own access shows up in their list, route those lines to someone else. Some companies also review privileged access, such as SUPER and SECURITY users, on its own schedule.

## Close the Loop

A revoke decision isn't a control until the access is gone. Give each removal a ticket and an owner, then pull the user's access again and keep that second pull, with its date, as evidence. A change to a license's default sets affects only new users, so it doesn't clean up anyone who already has access.

## A Business Central Review Checklist

1. **Population:** every user in the Users list, including app users, delegated administrators named by the partner, and users who left but remain enabled.
2. **Licenses:** each user's license.
3. **Permission sets:** every set from every source, expanded to objects and actions.
4. **Companies:** the company on each assignment, with all-company assignments flagged.
5. **User Setup:** posting dates and approval limits.
6. **Risks:** sensitive access and SoD conflicts in plain terms, with rankings, riskiest first.
7. **Reviewers:** the right person for each area of access, with self-review lines routed to someone else.
8. **Evidence:** who reviewed, when, and what they decided on each line.
9. **Follow-through:** every removal carried out and re-pulled, with dates.

Our software shows each Business Central user's sensitive access and SoD conflicts in plain terms, with a ranking and the reasoning, so reviewers know what a permission set can do before they approve it. [Book a demo](#) to see it.
