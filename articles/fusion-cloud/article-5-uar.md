# What to test in an Oracle Fusion Cloud user access review

**Status:** draft 1, 2026-11-26. Topic 5 of 5 (`articles/PLAN.md`), Fusion Cloud version. For the Countersign Resources page.
**Facts from:** `systems/fusion-cloud/access-model.md`, Oracle Fusion Cloud Standard Ruleset v1.0 (26D), and `articles/research.md`.

---

A manager opens the quarterly review: a list of names, each next to roles like "Accounts Payable Specialist Custom" and "Employee." The manager knows the people, not the duty roles and privileges three levels down, so every line gets approved. The review is complete, signed, and on time, and it says very little about whether the access is right.

User access reviews are the top IT SOX challenge in KPMG's 2026 survey, cited by 36% of respondents ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). Most of the fixes come down to what the reviewer is shown and what happens after they decide.

## What the review has to prove

An auditor checks that access marked for removal was removed, and when ([Zluri](https://www.zluri.com/eye-on-identity/user-access-reviews-best-practices-successful-audits)). For SOX, they expect sign-off at more than one level: the reviewer, then the system owner or management ([Zluri](https://www.zluri.com/blog/sox-user-access-review)). A review where every line is approved with no comments reads as low-quality evidence ([Zluri](https://www.zluri.com/eye-on-identity/annual-user-access-review-procedure-audit-compliance)).

So the review has to show three things: the right population, a real decision on each line, and proof the decisions were carried out.

## Start with the population

Every Fusion user account counts, with every role assigned to it. Include integration and implementation accounts. Oracle suggests assigning Application Implementation Consultant only during setup and removing it afterward (Oracle Security Reference for Procurement 26D, advisory note), so leftover implementation access belongs in the review. Service and app-local accounts are the usual misses in any system ([tray.ai](https://tray.ai/blog/user-access-review/)).

The user listing is a key report. Keep how you pulled it, when, and how you know it's complete.

## Review what the roles contain

A role name tells the reviewer very little, and in Fusion it's often a copy. Oracle's predefined ORA_ roles can't be edited, so most companies run on copies that can drift from the source ([Oracle](https://docs.oracle.com/en/cloud/saas/applications-common/23d/faser/role-preferences.html)). Job and abstract roles inherit duty roles, which hold the privileges. The review data has to expand each role through its hierarchy.

A role-level review can work, but only if the roles themselves were reviewed at the entitlement level first ([Linford & Co](https://linfordco.com/blog/user-access-review-best-practices/)).

Four Fusion details belong in the review data:

- Every role, combined. A user can hold many job, abstract, and data roles at once, with no current role to switch between.
- Data access: business units, ledgers, data access sets, and HCM security profiles. A data access set created automatically for a ledger grants full read and write ([Oracle](https://docs.oracle.com/en/cloud/saas/financials/24b/facsf/overview-of-data-access-set-security.html)).
- How each role was granted. Role mappings autoprovision roles when assignments match and remove them when they stop matching ([Oracle](https://docs.oracle.com/en/cloud/saas/human-resources/ochus/role-mappings.html)). A removal decision on an autoprovisioned role means changing the mapping or the assignment, or the role comes back.
- Abstract roles such as Employee, which reach everyone who matches.

The User and Role Access Audit Report gives the function and data security privileges for a user, a role, all users, or all roles ([Oracle](https://docs.oracle.com/en/cloud/saas/applications-common/23d/faser/Chunk475973616.html)). It's the natural source for review data. Plan for time: the data security part is produced only when you select it, and Oracle warns it's slow to generate.

## Give the reviewer something they can read

Rubber-stamping is a data problem. Reviewers approve everything when they get entitlement names they can't read, no usage data, and nothing that ranks the risk ([SecurityWeek](https://www.securityweek.com/your-line-business-hates-access-certifications-you-should-too/)). Put the riskiest access at the top ([Safeguard](https://safeguard.sh/resources/blog/access-reviews-that-actually-revoke-something)).

That means showing the sensitive access rules and SoD conflicts each user meets, by name and ranking, next to their roles. "Meets Record and Maintain Ad Hoc Payments (Critical, SA-TRE-0011)" gets a different answer than "Cash Manager Custom." So does "meets Create and Maintain Vendor Banking Detail Master Data vs Process Vendor Payments (Critical, SOD-P2P-0002)."

Two more rules. Nobody reviews their own access: send self-review lines to another reviewer ([Zluri](https://www.zluri.com/eye-on-identity/annual-user-access-review-procedure-audit-compliance)). And review privileged access on its own, more often ([Zluri](https://zluri.com/blog/itgc-audit)). In Fusion that includes IT Security Manager and anyone who meets Administer Users (Critical, SA-ADM-0001), Administer Roles (Critical, SA-ADM-0002), or Set Up and Maintain Role Provisioning Rules (Critical, SA-ADM-0017).

## Close the loop

A revoke decision isn't a control until the access is gone. Give each removal a ticket and an owner, then pull the user's access again and keep that second pull as evidence, with its date. For autoprovisioned roles, re-pull after the mappings run, so you know the role didn't come back.

## A Fusion Cloud review checklist

1. Population: every user account, including integration and implementation accounts.
2. Every role, expanded through its hierarchy to privileges and aggregate privileges.
3. Data access per user, with auto-created data access sets flagged.
4. How each role was granted: by hand, by request, or by role mapping.
5. Sensitive access rules and SoD conflicts met, by name and ranking, riskiest first.
6. A second reviewer for self-review lines, and a separate, more frequent review for privileged access.
7. Sign-off by the reviewer, then the system owner.
8. Every removal carried out and re-pulled after the mappings run, with dates.

Our Fusion Cloud ruleset is published, with the privileges, ranking, and reasoning behind every rule, so your reviewers see what a role can do, not only its name. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
