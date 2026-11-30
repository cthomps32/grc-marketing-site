# What to test in a NetSuite user access review

**Status:** draft 1, 2026-11-26. Topic 5 of 5 (`articles/PLAN.md`). For the Countersign Resources page.
**Facts from:** `systems/netsuite/access-model.md`, NetSuite Standard Ruleset v1.0, and `articles/research.md`.

---

A manager opens the quarterly review. It's a list of names, each next to a role like "Custom A/P Clerk 2," with Approve and Revoke buttons. The manager knows the people and has no idea what the roles can do, so every line gets approved. I've watched that happen more than once. The review is complete, signed, and on time, and it tells you almost nothing about whether the access is right.

User access reviews are the top IT SOX challenge in KPMG's 2026 survey, cited by 36% of respondents ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). Most of the fixes come down to what the reviewer is shown and what happens after they decide.

## What the review has to prove

An auditor doesn't stop at "a review happened." They check that access marked for removal was removed, and when ([Zluri](https://www.zluri.com/eye-on-identity/user-access-reviews-best-practices-successful-audits)). For SOX, they also expect sign-off at more than one level: the reviewer, then the system owner or management ([Zluri](https://www.zluri.com/blog/sox-user-access-review)). A review where every line is approved with no comments reads as low-quality evidence ([Zluri](https://www.zluri.com/eye-on-identity/annual-user-access-review-procedure-audit-compliance)).

So the review has to show three things: the right population, a real decision on each line, and proof the decisions were carried out.

## Start with the population

In NetSuite, a user is any employee, vendor, partner, or customer record with Give Access checked ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N321756.html)). A review built from the employee list misses the rest. I've seen population gaps more than once: terminated employees still holding roles, non-employee logins, and integration users left out of the review.

That last group is a common gap across systems. In one reported case, 18 people with direct database access never showed up in reviews at all ([Zluri](https://www.zluri.com/blog/sox-user-access-review)). Service accounts and app-local accounts are the usual misses ([tray.ai](https://tray.ai/blog/user-access-review/)). In NetSuite, include integration users and anyone connected through the AI Connector Service, since both act through a role.

The user listing is a key report. Keep the search criteria and run date, and show how you know it's complete.

## Review at the level NetSuite grants access

A role name tells the reviewer very little. NetSuite grants access through permissions, each at View, Create, Edit, or Full ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N326341.html)), and the level changes the risk. Vendors at View shows Tax IDs. Vendors at Full lets the user create, change, and delete vendors. Those are different decisions for the reviewer.

Most review tools I've seen cover every role a user holds. In a number of cases, though, they miss the access level, so the reviewer can't tell View from Full.

A role-level review can work, but only if the roles themselves were reviewed at the entitlement level first ([Linford & Co](https://linfordco.com/blog/user-access-review-best-practices/)). If nobody has looked inside "Custom A/P Clerk 2" since it was built, approving it means approving whatever it holds.

Three NetSuite details belong in the review data:

- Every role, combined. Users switch roles at will, so the reviewer needs all of them together, not one at a time.
- Global permissions. Where the feature is on, permissions on the employee record apply across every role and take precedence over the role's level ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N326630.html)). A review that reads only roles never shows them.
- Restrictions. Subsidiary restrictions default to User Subsidiary, which follows the employee record ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/bridgehead_N286421.html)), so two users with the same role can reach different subsidiaries.

## Give the reviewer something they can read

Rubber-stamping is a data problem. Reviewers approve everything when they get entitlement names they can't read, no usage data, and nothing that ranks the risk ([SecurityWeek](https://www.securityweek.com/your-line-business-hates-access-certifications-you-should-too/)). Put the riskiest access at the top ([Safeguard](https://safeguard.sh/resources/blog/access-reviews-that-actually-revoke-something)).

In practice, that means showing the sensitive access rules and SoD conflicts each user meets, by name and ranking, next to their roles. "Meets Administer Users (Critical, SA-ADM-0001)" gets a different answer than "Administrator (Custom)." Add last login from the Login Audit Trail, so the reviewer can see access nobody uses. An integration role needs View Login Audit Trail to pull it ([1Password](https://support.1password.com/saas-manager-netsuite/)).

Two more rules. Nobody reviews their own access: send self-review lines to another reviewer ([Zluri](https://www.zluri.com/eye-on-identity/annual-user-access-review-procedure-audit-compliance)). And review privileged access on its own, more often ([Zluri](https://zluri.com/blog/itgc-audit)). In NetSuite that includes the Administrator role and anyone who meets Administer Roles (Critical, SA-ADM-0002).

## Close the loop

A revoke decision isn't a control until the access is gone. I've seen access marked for removal still in place after the review closed. Give each removal a ticket and an owner, then pull the user's access again and keep that second pull as evidence, with its date.

## A NetSuite review checklist

1. Population: every entity with Give Access, including vendors, partners, customers, integration users, and inactive employees still holding roles.
2. Every role per user, with each permission and its access level.
3. Global permissions from employee records, where the feature is on.
4. Subsidiary and other restrictions, as scope.
5. Sensitive access rules and SoD conflicts met, by name and ranking, riskiest first.
6. Last login from the Login Audit Trail.
7. A second reviewer for self-review lines, and a separate, more frequent review for privileged access.
8. Sign-off by the reviewer, then the system owner.
9. Every removal carried out and re-pulled, with dates.

Our NetSuite ruleset is published, with the permissions, ranking, and reasoning behind every rule, so your reviewers see what a role can do, not only its name. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
