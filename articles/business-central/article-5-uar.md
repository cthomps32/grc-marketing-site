# What to test in a Business Central user access review

**Status:** draft 1, 2026-11-26. Topic 5 of 5 (`articles/PLAN.md`), Business Central version. For the Countersign Resources page.
**Facts from:** `systems/business-central/access-model.md`, Business Central Standard Ruleset v1.0 (release 29.2, W1), and `articles/research.md`.

---

A manager opens the quarterly review: a list of names, each next to permission sets like "D365 BUS FULL ACCESS" or a user-defined set called "FINANCE-2." The manager knows the people, not the objects inside the sets, so every line gets approved. The review is complete, signed, and on time, and it says very little about whether the access is right.

User access reviews are the top IT SOX challenge in KPMG's 2026 survey, cited by 36% of respondents ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). Most of the fixes come down to what the reviewer is shown and what happens after they decide.

## What the review has to prove

An auditor checks that access marked for removal was removed, and when ([Zluri](https://www.zluri.com/eye-on-identity/user-access-reviews-best-practices-successful-audits)). For SOX, they expect sign-off at more than one level: the reviewer, then the system owner or management ([Zluri](https://www.zluri.com/blog/sox-user-access-review)). A review where every line is approved with no comments reads as low-quality evidence ([Zluri](https://www.zluri.com/eye-on-identity/annual-user-access-review-procedure-audit-compliance)).

So the review has to show three things: the right population, a real decision on each line, and proof the decisions were carried out.

## Start with the population

A user is a person or an app in the Users list, and online each comes from Microsoft Entra ID with a license ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-how-users-permissions)). Three groups get missed:

- App users, such as integrations and AI agents, which act with the permission sets they're given.
- Partners' delegated administrators. They're created as users automatically, can hold any permissions, and show under pseudonymized names, so the review needs the partner to name each person ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-define-granular-permissions)).
- Users who left but still have an enabled account and a license.

Service and app-local accounts are the usual misses in any system ([tray.ai](https://tray.ai/blog/user-access-review/)). The user listing is a key report. Keep how you pulled it, when, and how you know it's complete.

## Review at the level Business Central grants access

A permission set name tells the reviewer very little, especially after a flat copy breaks the link to Microsoft's set. Business Central grants access per object and action: Read, Insert, Modify, and Delete on table data, and Execute on other objects, each direct or indirect ([Microsoft](https://learn.microsoft.com/en-ca/dynamics365/business-central/dev-itpro/developer/devenv-permissions-on-database-objects)). Read on the Vendor Bank Account table and Modify on it are different decisions. So are indirect and direct access to G/L entries.

A set-level review can work, but only if the sets themselves were reviewed at the entitlement level first ([Linford & Co](https://linfordco.com/blog/user-access-review-best-practices/)).

Four Business Central details belong in the review data:

- Every set from every source, combined: direct, security groups, and legacy user groups ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-security-groups)).
- The company on each assignment. A blank company means every company ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-define-granular-permissions)).
- The license, which caps what the sets can do. SUPER on a Team Member license still stops at the Team Member license ([Microsoft](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/public/access-controls-d365-business-central)).
- User Setup posting dates and approval limits, which aren't permissions but decide who can post into a closed period and approve what.

The Effective Permissions page shows a user's effective permissions, the sets that grant them, and any security filters, which makes it a good source for review data. Viewing another user's page needs SECURITY or SUPER ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-define-granular-permissions)).

## Give the reviewer something they can read

Rubber-stamping is a data problem. Reviewers approve everything when they get entitlement names they can't read, no usage data, and nothing that ranks the risk ([SecurityWeek](https://www.securityweek.com/your-line-business-hates-access-certifications-you-should-too/)). Put the riskiest access at the top ([Safeguard](https://safeguard.sh/resources/blog/access-reviews-that-actually-revoke-something)).

That means showing the sensitive access rules and SoD conflicts each user meets, by name and ranking, next to their sets. "Meets Hold Wildcard Access to All Objects (Critical, SA-ADM-0042)" gets a different answer than "SUPER." So does "meets Create and Maintain Vendor Banking Detail Master Data vs Process Vendor Payments (Critical, SOD-P2P-0002)" next to two harmless-sounding set names.

Two more rules. Nobody reviews their own access: send self-review lines to another reviewer ([Zluri](https://www.zluri.com/eye-on-identity/annual-user-access-review-procedure-audit-compliance)). And review privileged access on its own, more often ([Zluri](https://zluri.com/blog/itgc-audit)). In Business Central that includes SUPER, SECURITY, and anyone who meets Administer Users (Critical, SA-ADM-0001) or Administer Roles (Critical, SA-ADM-0002).

## Close the loop

A revoke decision isn't a control until the access is gone. Give each removal a ticket and an owner, then pull the user's access again and keep that second pull as evidence, with its date. Check the License Configuration page while you're there: changes to it affect only new users ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-how-users-permissions)), so a fix made there doesn't clean up anyone who already has access.

## A Business Central review checklist

1. Population: every user in the Users list, including app users, delegated administrators named by the partner, and users who left but remain enabled.
2. Each user's license.
3. Every permission set from every source, expanded to objects and actions, direct and indirect.
4. The company on each assignment, with blank-company assignments flagged.
5. User Setup posting dates and approval limits.
6. Sensitive access rules and SoD conflicts met, by name and ranking, riskiest first.
7. A second reviewer for self-review lines, and a separate, more frequent review for privileged access.
8. Sign-off by the reviewer, then the system owner.
9. Every removal carried out and re-pulled, with dates.

Our Business Central ruleset is published, with the objects, ranking, and reasoning behind every rule, so your reviewers see what a permission set can do, not only its name. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
