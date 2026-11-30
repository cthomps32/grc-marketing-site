# How Oracle Fusion Cloud Access Works, and Where a Role Review Misses It

**Status:** draft 2, 2026-11-27. Topic 1 of 5 (`articles/PLAN.md`), Fusion Cloud version. For the Countersign Resources page.
**Facts from:** `systems/fusion-cloud/access-model.md`, Oracle Fusion Cloud Standard Ruleset v1.0 (26D), and `articles/research.md` section 7.

---

In Oracle Fusion Cloud, access always comes through roles, but three different things decide what a user can do: which roles they hold, what those roles contain several levels down, and which records their data access reaches. Roles can also be granted automatically from HR data, with no access request at all. A review that reads role names misses most of this.

## Users and Roles

A user is a person with a Fusion user account, and access always comes through the roles assigned to them. Job roles fit a specific job, such as Accounts Payable Manager. Abstract roles fit everyone in a group, such as Employee or Line Manager.

Job and abstract roles inherit duty roles, which hold the privileges. The hierarchy can run several levels deep, so a role's real access is its whole tree, expanded down to privileges.

## Privileges, and Why There Are No Levels

Fusion calls its smallest entitlement a privilege. A function privilege lets a user act on pages, tasks, reports, or processes. An aggregate privilege bundles a function privilege with its data security policies.

Fusion has no View, Create, Edit, or Full ladder. A user holds a privilege or doesn't, and the action lives in the privilege's name: Create Supplier, View Supplier. So the review has to read privilege names, not access levels.

## Data Security: Which Records

Function privileges say what a user can do. Data security says on which records. A data security policy grants a role actions on an object's data under a condition, such as the business units the user is assigned.

Users get data access by security context: business unit, ledger, data access set, asset book, inventory organization, and, in HCM, security profiles. Two defaults are easy to miss. A data access set created automatically for a ledger grants full read and write access. And with segment value security, a user no rule matches can reach every value, not none.

## Predefined Roles and Their Copies

Oracle's predefined roles have codes starting with ORA_, and they can't be edited, only copied. Most companies run on copies, so role names in a real tenant won't match Oracle's, and a copied role can drift a long way from its source. Review what a role contains at the privilege level, not its name.

## Several Roles, All at Once

A user can hold many job, abstract, and data roles, and their access is the combined set. There's no role to switch between. Our software reviews that combined access and shows which role supplies each side of a conflict.

For example, a user might get supplier bank accounts from one role and payment runs from another. Neither role has that SoD conflict by itself, but the user holding both can change where a supplier's payments go and run the payment.

## How Roles Reach Users

Roles are assigned by hand in the Security Console, requested, or provisioned automatically. A role mapping gives a user a role when one of their assignments matches its conditions, and removes it when they stop matching. When a worker transfers from purchasing to payables, their roles can change because HR data changed. That's why access to role mappings is Critical: one rule gives its roles to every matching user, including future hires.

## Access That Changes Access

**The Security Console.** This is where roles are created, copied, and assigned, and using it needs the IT Security Manager job role. Keep that list short and make sure each user has a business reason.

**Data access administration.** Giving a user more data access widens every role they hold without touching the roles.

**Implementation roles.** Oracle suggests assigning Application Implementation Consultant only during setup and removing it afterward. Leftover implementation access is worth a search.

## What to Test, in Order

1. **Population.** Every user account, with every role assigned. Keep how and when you pulled it.
2. **Role contents.** Every role expanded through its hierarchy to privileges and aggregate privileges.
3. **Data access.** Business units, ledgers, data access sets, and HCM security profiles per user, with auto-created data access sets flagged.
4. **Role mappings.** Which roles they grant automatically, and to whom.
5. **Who can change access.** IT Security Manager and Application Implementation Consultant holders, plus anyone who can administer users, roles, or data access.
6. **Custom roles.** Compared at the privilege level with the predefined roles they came from.

The User and Role Access Audit Report gives the function and data security privileges for a user, a role, all users, or all roles, which makes it a good source for each step. For each pull, expect the auditor to ask how the data was pulled and when, who reviewed it, and whether access marked for removal was removed, with the date.

Our software checks each of these paths for every Fusion Cloud user. [Book a demo](#) to see it.
