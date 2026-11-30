# How Business Central Access Works, and Where a Permission Set Review Misses It

**Status:** draft 2, 2026-11-27. Topic 1 of 5 (`articles/PLAN.md`), Business Central version. For the Countersign Resources page.
**Facts from:** `systems/business-central/access-model.md`, Business Central Standard Ruleset v1.0 (release 29.2, W1), and `articles/research.md` section 6.

---

A Business Central user's access comes from several places at once: their license, every permission set that reaches them, the company on each assignment, and setup pages that aren't permissions at all. A review that reads permission sets by name misses most of that. Two users with the same permission set can have very different access, depending on which companies each assignment covers.

## Who Counts as a User

A user is a person or an app in the Users list. Online, users come from Microsoft Entra ID, and each needs a license. App users count, and so do partners. A partner's delegated administrator is created as a user automatically, can be given any permissions, and shows under a pseudonymized name, so naming the real person means asking the partner.

Your population is the Users list, app users and delegated administrators included, not the HR list.

## The License Sets the Ceiling

Each license, such as Essentials, Premium, or Team Member, caps what a user can reach, and customers can't edit how a license maps to objects. Even SUPER stops at the license: a Team Member user given SUPER is still limited by the Team Member license.

Access a license blocks is still worth knowing about, because one license change switches it on.

## Permissions, Objects, and Actions

Business Central calls its smallest entitlement a permission: one object plus an action. Table data takes Read, Insert, Modify, and Delete, and pages, reports, and other objects take Execute. Each action is granted on its own, so Insert doesn't include Modify.

Each action can also be direct or indirect. Indirect means the user can change data only through another object, such as posting a sales order through the posting routine. That's how normal posting reaches ledger entries. Direct write access to a ledger is different, because it can change balances with no document or journal behind it.

Read carries risk too. Read on vendor bank accounts shows the account numbers vendor payments go to, so that access is a risk even if the user can't change anything. Most organizations wouldn't flag read-only access like this, but risks like it only show up when you examine the ERP closely.

## Permission Sets, and How They're Built

A permission set is a named list of permissions. It can include and exclude other sets. Microsoft's System sets and an app's Extension sets can't be edited, only copied. User-Defined sets are the company's own.

A copied set often has no link back to the Microsoft set it came from, and a user-defined set called "AP Clerk" can hold anything. Review what a set reaches, object by object, not its name.

## How Sets Reach a User

Permission sets reach a user directly, through Microsoft Entra security groups, or through the older user groups. New users also get the default sets configured for their license, and changing that configuration affects only new users. Check what new users get by default.

There's no role to switch between. A user holds everything from every source at once, within each company. Our software reviews that combined access and shows which permission set supplies each side of a conflict. For example, a user might get vendor bank accounts from one set and payment files from another. Neither set has that SoD conflict by itself, but the user holding both can change a vendor's bank account and create the payment that goes to it.

## Access Outside the Permission Sets

**SUPER.** SUPER removes every limit beyond the license, and Business Central requires at least one SUPER user. Keep that list short and make sure each user has a business reason.

**SECURITY.** SECURITY lets a user manage permission sets and see other users' effective permissions.

**User Setup and Approval User Setup.** These aren't permissions. User Setup can give a user their own allowed posting dates, which overrule the company's, and Approval User Setup holds each user's approval limits. Whoever can edit those lines can widen their own window, so treat that access as Critical.

## Security Filters Limit Records

A security filter on a table permission limits which records a user reaches, such as one salesperson's sales. There's no field-level security, so a user who can read a table reads every field on it.

## What to Test, in Order

1. **Population.** Every user in the Users list, app users and delegated administrators included, with each user's license. Keep how and when you pulled it.
2. **Permission sets per user.** Every set from every source, expanded to objects and actions, direct and indirect.
3. **Companies.** The company on each assignment, and every assignment that covers all companies.
4. **Who can change access.** SUPER and SECURITY users, plus anyone who can administer users or permission sets.
5. **Defaults.** What new users get through their license configuration.
6. **User Setup and Approval User Setup.** Who can edit them, and whose posting dates are wider than the company's.
7. **User-defined sets.** Compared object by object, not by name.

The Effective Permissions page shows a user's effective permissions and the sets that grant them, which makes it a good source for each step. For each pull, expect the auditor to ask how the data was pulled and when, who reviewed it, and whether access marked for removal was removed, with the date.

Our software checks each of these paths for every Business Central user. [Book a demo](#) to see it.
