# What to Test in an Oracle Fusion Cloud User Access Review

**Status:** draft 2, 2026-11-27. Topic 5 of 5 (`articles/PLAN.md`), Fusion Cloud version. For the Countersign Resources page.
**Facts from:** `systems/fusion-cloud/access-model.md`, Oracle Fusion Cloud Standard Ruleset v1.0 (26D), and `articles/research.md`.

---

A Fusion user access review often gives the reviewer a name, roles like "Accounts Payable Specialist Custom" and "Employee," and Approve and Revoke buttons. If the reviewer can't see the duty roles and privileges several levels down, every line gets approved and the review proves very little. A review that holds up needs three things: the right population, a real decision on each line, and proof the decisions were carried out.

User access reviews are the top IT SOX challenge in KPMG's 2026 survey, cited by 36% of respondents ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)).

## What the Review Has to Prove

An auditor doesn't stop at "a review happened." They check that each reviewer makes sense for the access being reviewed, such as a payables manager reviewing the users who hold payables roles. They also check that access marked for removal was removed, and when.

## Start with the Population

Every Fusion user account counts, with every role assigned to it. Include integration and implementation accounts. Oracle suggests removing Application Implementation Consultant after setup, so leftover implementation access belongs in the review.

The user listing is IPE. Keep how you pulled it and when, and show how you know it's complete and accurate.

## Review What the Roles Contain

A role name tells the reviewer very little, and in Fusion it's often a copy that has drifted from Oracle's predefined role. Job and abstract roles inherit duty roles, which hold the privileges, so the review data has to expand each role through its hierarchy.

A role-level review can work, but only if the roles themselves were reviewed at the entitlement level first.

Four Fusion details belong in the review data:

- **Every role, combined.** A user can hold many job, abstract, and data roles at once.
- **Data access:** business units, ledgers, data access sets, and HCM security profiles.
- **How each role was granted.** A role from a role mapping comes back unless the mapping or the user's assignment changes, so a removal decision has to fix the source.
- **Abstract roles** such as Employee, which reach everyone who matches.

The User and Role Access Audit Report gives the function and data security privileges for users and roles, which makes it a good source for review data.

## Give the Reviewer Something They Can Read

Rubber-stamping is usually a data problem. Reviewers approve everything when they get entitlement names they can't read, no usage data, and nothing that ranks the risk. Put the riskiest access at the top.

In practice, show each user's sensitive access and SoD conflicts in plain terms, with a ranking, next to their roles. "Can set up and pay an ad hoc payee (Critical)" gets a different answer than "Cash Manager Custom."

Watch for self-review too. When a reviewer's own access shows up in their list, route those lines to someone else. Some companies also review privileged access, such as IT Security Manager holders and anyone who can change role mappings, on its own schedule.

## Close the Loop

A revoke decision isn't a control until the access is gone. Give each removal a ticket and an owner, then pull the user's access again and keep that second pull, with its date, as evidence. For roles granted by role mappings, re-pull after the mappings run so you know the role didn't come back.

## A Fusion Cloud Review Checklist

1. **Population:** every user account, including integration and implementation accounts.
2. **Roles:** every role, expanded through its hierarchy to privileges.
3. **Data access:** per user, with auto-created data access sets flagged.
4. **Source:** how each role was granted, by hand, by request, or by role mapping.
5. **Risks:** sensitive access and SoD conflicts in plain terms, with rankings, riskiest first.
6. **Reviewers:** the right person for each area of access, with self-review lines routed to someone else.
7. **Evidence:** who reviewed, when, and what they decided on each line.
8. **Follow-through:** every removal carried out and re-pulled after the mappings run, with dates.

Our software shows each Fusion Cloud user's sensitive access and SoD conflicts in plain terms, with a ranking and the reasoning, so reviewers know what a role can do before they approve it. [Book a demo](#) to see it.
