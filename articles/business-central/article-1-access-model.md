# How Business Central access works, and where a permission set review misses it

**Status:** draft 1, 2026-11-26. Topic 1 of 5 (`articles/PLAN.md`), Business Central version. For the Countersign Resources page.
**Facts from:** `systems/business-central/access-model.md`, Business Central Standard Ruleset v1.0 (release 29.2, W1), and `articles/research.md` section 6.

---

Two users hold the same permission set. One can post in a single company. The other can post in every company the tenant runs. Nothing in the permission set explains the difference. It sits in the company field on each assignment, where a blank company means every company ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-define-granular-permissions)). A review that reads permission sets by name never sees it.

That's the shape of Business Central access. What a user can do is the sum of several things: their license, every permission set that reaches them, the company on each assignment, and a few settings that sit outside permissions altogether.

## Who counts as a user

A user is a person or an app in the Users list. Online, users come from Microsoft Entra ID, and each needs a license ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-how-users-permissions)). App users count, and so do partners. A partner's delegated administrator signing in for the company is created as a user automatically, can be given any permissions, and shows under a pseudonymized name, so naming the real person means asking the partner ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-define-granular-permissions)).

Your population is the Users list, app and delegated users included, not the HR list.

## The license sets the ceiling

Each license, such as Essentials, Premium, or Team Member, sets the most a user can ever reach. Microsoft turns the license into object permissions through entitlements, which customers and partners can't edit ([Microsoft](https://cloudblogs.microsoft.com/dynamics365/?p=76611)). Even SUPER goes only as far as the license: a Team Member user given SUPER is still limited by the Team Member license ([Microsoft](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/public/access-controls-d365-business-central)).

Our ruleset matches what permission sets grant, then the license caps it. Access a license blocks is still worth knowing about, because one license change switches it on.

## Permissions, objects, and actions

The smallest right is a permission: one object plus an action. Table data takes Read, Insert, Modify, and Delete, and pages, reports, codeunits, and other objects take Execute ([Microsoft](https://learn.microsoft.com/en-ca/dynamics365/business-central/dev-itpro/developer/devenv-permissions-on-database-objects)). Each action is granted on its own: Insert doesn't include Modify, and Modify doesn't include Delete.

Each action can also be direct or indirect. Indirect means the user can change the data only through another object that is allowed to, such as posting a sales order through the posting routine ([Microsoft](https://learn.microsoft.com/en-au/dynamics365/business-central/dev-itpro/developer/properties/devenv-permissions-property)). Posted documents and ledger entries are written this way. So our ruleset treats them in two ways. Indirect access counts toward SoD conflicts, because that's how normal posting works. Direct Insert, Modify, or Delete on a ledger has rules of its own, like Change General Ledger Entries Directly (High, SA-R2R-0052), because it changes balances with no document or journal behind it.

Read carries risk too. Read on the Vendor Bank Account table shows the account numbers vendor payments go to. That's why Create and Maintain Vendor Banking Detail Master Data (Critical, SA-P2P-0002) fires at Read.

## Permission sets, and how they're built

A permission set is a named list of permissions. It can include other sets and exclude them, and on the same level, excluded beats included ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-composing)). Microsoft's System sets and an app's Extension sets can't be edited, only copied. User-Defined sets are the company's own ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-define-granular-permissions)).

The copy is where the trail goes cold. A flat permission copy puts every permission into one list, with no link back to the Microsoft set it came from. So our ruleset matches on the objects a set reaches, never on set names. A user-defined set called "AP Clerk" can hold anything.

## How sets reach a user

Permission sets reach a user directly, through Microsoft Entra security groups, or through the older user groups ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-security-groups)). New users also get the default sets their license is configured with. Changing the License Configuration page affects only new users, not existing ones ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-how-users-permissions)). One partner warns that most licenses give new users broad access by default unless that page is changed ([PA](https://blog.pa.com.au/microsoft-dynamics-365-business-central/how-to-stop-new-users-getting-full-access-in-business-central)), so check it.

There's no current role to switch between. A user holds everything from every source at once. Our ruleset reads that combined access within each company. If vendor bank accounts come from one set and payment files from another, the user meets Create and Maintain Vendor Banking Detail Master Data vs Process Vendor Payments (Critical, SOD-P2P-0002): one person could point a vendor's bank account at their own and create the payment file that pays it.

## The side doors

SUPER removes every limit beyond the license, and Business Central requires at least one user with SUPER in each database ([Microsoft](https://learn.microsoft.com/nb-no/dynamics365/business-central/dev-itpro/administration/administration-special-permission-sets)). Our ruleset covers the same reach through Hold Wildcard Access to All Objects (Critical, SA-ADM-0042), since a wildcard line reaches every object of its type. Review those users first.

SECURITY lets a user manage permission sets and see other users' effective permissions ([Microsoft](https://learn.microsoft.com/nb-no/dynamics365/business-central/dev-itpro/administration/administration-special-permission-sets)). Microsoft also warns against giving Insert or Modify on the user group member and user group permission set tables, because a user could add themselves to other groups ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-define-granular-permissions)).

Some controls aren't permissions at all. User Setup can give a user their own allowed posting dates, which overrule the company's ([Microsoft](https://learn.microsoft.com/dynamics365/business-central/finance-how-specify-posting-periods)), and Approval User Setup holds each user's approval limits ([Microsoft](https://learn.microsoft.com/dynamics365/business-central/across-how-to-set-up-approval-users)). Whoever can edit those lines can widen their own window. Our ruleset ranks Set Up and Maintain User Posting Dates and Approval Limits (Critical, SA-CFG-0059) for that reason.

## Security filters limit records

A security filter on a table permission limits which records a user reaches, such as one salesperson's sales ([Microsoft](https://learn.microsoft.com/dynamics365/business-central/dev-itpro/security/security-filters)). There's no field-level security, so a user who can read a table reads every field on it. A filter on an excluded set narrows nothing ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-permissionset-composing)). Our ruleset shows filters as the scope of a finding.

## What to test, in order

1. The population: every user in the Users list, app users and delegated administrators included, with each user's license.
2. Every permission set per user, from every source (direct, security groups, user groups), expanded to objects and actions, direct and indirect.
3. The company on each assignment, and every assignment with a blank company.
4. SUPER and wildcard holders, SECURITY holders, and anyone with Administer Users (Critical, SA-ADM-0001) or Administer Roles (Critical, SA-ADM-0002).
5. The License Configuration page, and what new users get by default.
6. User Setup and Approval User Setup: who can edit them, and whose posting dates are wider than the company's.
7. User-defined sets, compared object by object, not by name.

The Effective Permissions page shows a user's effective permissions, the sets that grant them, and any security filters. Viewing another user's page needs SECURITY or SUPER ([Microsoft](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-define-granular-permissions)). Keep how and when you pulled each listing. The auditor will ask.

Our Business Central rules are published. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
