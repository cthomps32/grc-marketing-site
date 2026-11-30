# What to Test in a NetSuite User Access Review

**Status:** draft 2, 2026-11-26. Topic 5 of 5 (`articles/PLAN.md`). For the Countersign Resources page.
**Facts from:** `systems/netsuite/access-model.md`, NetSuite Standard Ruleset v1.0, and `articles/research.md`.

---

A NetSuite user access review often gives the reviewer a name, a role like "Custom A/P Clerk 2," and Approve and Revoke buttons. If the reviewer can't tell what the role allows, every line gets approved and the review proves very little. A review that holds up needs three things: the right population, a real decision on each line, and proof the decisions were carried out.

User access reviews are the top IT SOX challenge in KPMG's 2026 survey, cited by 36% of respondents ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)).

## What the Review Has to Prove

An auditor doesn't stop at "a review happened." They check that each reviewer makes sense for the access being reviewed, such as a procurement manager reviewing the users who hold procurement roles. They also check that access marked for removal was removed, and when.

## Start with the Population

In NetSuite, a user is any employee, vendor, partner, or customer record with Give Access checked. A review built from the employee list misses the rest. Common gaps are terminated employees still holding roles, non-employee logins, and integration users. Service accounts are a usual miss in any system, so include integration users and AI Connector Service users in the review.

The user listing is IPE. Keep the search criteria and run date, and show how you know it's complete and accurate.

## Review at the Level NetSuite Grants Access

A role name tells the reviewer very little. NetSuite grants access through permissions, each at View, Create, Edit, or Full, and the level changes the risk. Vendors at View shows tax IDs. Vendors at Full lets the user create, change, and delete vendors. Those are different decisions for the reviewer.

A role-level review can work, but only if the roles themselves were reviewed at the entitlement level first. If nobody has looked inside "Custom A/P Clerk 2" since it was built, approving the role means approving whatever it holds.

Three NetSuite details belong in the review data:

- **Every role, combined.** Users can switch roles at any time, so the reviewer needs to see all of a user's roles together.
- **Global permissions.** Where the feature is on, permissions on the employee record apply across every role and take precedence over the role's level. A review that reads only roles never shows them.
- **Restrictions.** Subsidiary restrictions default to User Subsidiary, which follows the employee record, so two users with the same role can reach different subsidiaries.

## Give the Reviewer Something They Can Read

Rubber-stamping is usually a data problem. Reviewers approve everything when they get entitlement names they can't read, no usage data, and nothing that ranks the risk. Put the riskiest access at the top.

In practice, show each user's sensitive access and SoD conflicts in plain terms, with a ranking, next to their roles. "Can assign any role to any user (Critical)" gets a different answer than "Administrator (Custom)." Add last login from the Login Audit Trail so the reviewer can spot access nobody uses.

Watch for self-review too. When a reviewer's own access shows up in their list, route those lines to someone else. Some companies also review privileged access, such as Administrator users and anyone who can administer roles, on its own schedule.

## Close the Loop

A revoke decision isn't a control until the access is gone. Give each removal a ticket and an owner, then pull the user's access again and keep that second pull, with its date, as evidence.

## A NetSuite Review Checklist

1. **Population:** every entity with Give Access, including vendors, partners, customers, integration users, and inactive employees still holding roles.
2. **Roles:** every role per user, with each permission and its access level.
3. **Global permissions:** pulled from employee records, where the feature is on.
4. **Restrictions:** subsidiary and other restrictions, shown as scope.
5. **Risks:** sensitive access and SoD conflicts in plain terms, with rankings, riskiest first.
6. **Usage:** last login from the Login Audit Trail.
7. **Reviewers:** the right person for each area of access, with self-review lines routed to someone else.
8. **Evidence:** who reviewed, when, and what they decided on each line.
9. **Follow-through:** every removal carried out and re-pulled, with dates.

Our software shows each NetSuite user's sensitive access and SoD conflicts in plain terms, with a ranking and the reasoning, so reviewers know what a role can do before they approve it. [Book a demo](#) to see it.
