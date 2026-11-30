# How Oracle Fusion Cloud access works, and where a role review misses it

**Status:** draft 1, 2026-11-26. Topic 1 of 5 (`articles/PLAN.md`), Fusion Cloud version. For the Countersign Resources page.
**Facts from:** `systems/fusion-cloud/access-model.md`, Oracle Fusion Cloud Standard Ruleset v1.0 (26D), and `articles/research.md` section 7.

---

A worker transfers from purchasing to accounts payable. Nobody files an access request, and nobody approves one. The next time the role mappings run, Fusion removes the roles the worker no longer matches and gives them the ones the new assignment does ([Oracle](https://docs.oracle.com/en/cloud/saas/sales/famur/role-provisioning-options.html)). Their access changed because HR data changed.

That's one of several ways Fusion access works differently from what a role list suggests. Access always comes through roles, but which roles a user holds, what those roles contain, and which records they reach are each decided in a different place.

## Users and roles

A user is a person with a Fusion user account, and access always comes through the roles assigned to them, never directly ([Oracle](https://docs.oracle.com/cd/E36909_01/fusionapps.1111/e16689/F323388AN16D1D.htm)). Job roles fit a specific job, such as Accounts Payable Manager. Abstract roles fit everyone in a group, such as Employee or Line Manager ([Oracle](https://oracle.hydrogen.sagittarius.connect.product.adaptavist.com/en/cloud/saas/applications-common/25a/facsa/role-types.html)).

Job and abstract roles inherit duty roles, which hold the privileges, and duty roles can't be assigned to users directly. The hierarchy can run several levels deep, so a role's real access is its whole tree, expanded down to privileges.

## Privileges, and why there are no levels

The smallest right is a privilege. A function privilege lets a user act on pages, tasks, reports, or processes. An aggregate privilege is a predefined bundle of one function privilege with its data security policies, named after the privilege it holds ([Oracle](https://docs.oracle.com/en/cloud/saas/human-resources/ochus/aggregate-privileges.html)).

Fusion has no View, Create, Edit, or Full ladder. A user holds a privilege or doesn't, and the action lives in the privilege's name: Create Supplier, View Supplier. So our ruleset groups privileges into entitlements, one business action each, and every rule is written on those. Create and Maintain Vendor Master Data (High, SA-P2P-0001), for example, lists every privilege that lets a user create or change suppliers.

## Data security: which records

Function privileges say what a user can do. Data security says on which records. By default a user can reach no data in a secured business object. A data security policy grants a role actions on that object's data under a condition, such as the business units the user is assigned ([Oracle](https://docs.oracle.com/en/cloud/saas/public-sector-compliance-regulation-common/25a/pssci/managing-data-security-policies.html)). Where the function and data grants differ, the more restrictive one applies ([Oracle](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/faumf/overview-of-data-security-for-work-definitions.html)).

Users then get data access by security context: business unit, ledger, data access set, asset book, inventory organization, and in HCM, security profiles ([Oracle](https://docs.oracle.com/en/cloud/saas/applications-common/24c/faser/data-access.html)). Two defaults catch people. A data access set created automatically for a ledger grants full read and write access ([Oracle](https://docs.oracle.com/en/cloud/saas/financials/24b/facsf/overview-of-data-access-set-security.html)). And with segment value security, a user no rule matches can reach every value of the secured value set, not none ([Oracle](https://docs.oracle.com/en/cloud/saas/financials/24d/faigl/overview-of-segment-value-security.html)).

Our ruleset shows data access as the scope of a finding, such as "US Operations," so a reviewer can see where the access applies.

## Predefined roles and their copies

Oracle's predefined roles have codes starting with ORA_, and they can't be edited, only copied ([Oracle](https://docs.oracle.com/en/cloud/saas/student-management/fassm/create-roles-in-the-security-console.html)). Oracle updates them at each upgrade, which is why edits aren't allowed ([Oracle](https://docs.oracle.com/en/cloud/saas/risk-management-and-compliance/24c/fasor/copy-or-edit-risk-management-roles-in-the-security-console.html)). Most companies run on copies, which drop the prefix and get a "Custom" suffix by default ([Oracle](https://docs.oracle.com/en/cloud/saas/applications-common/23d/faser/role-preferences.html)).

So role names in a real tenant won't match Oracle's, and a copied role can drift a long way from its source. Our ruleset matches at the privilege level for that reason, never on role names.

## Several roles, all at once

A user can hold many job, abstract, and data roles, and their access is the combined set. There's no current role to switch between. Our ruleset reads that combined access, and each finding names the roles that grant it. If supplier bank accounts come from one role and payment runs from another, the user meets Create and Maintain Vendor Banking Detail Master Data vs Process Vendor Payments (Critical, SOD-P2P-0002): one person could change where a supplier's money goes and send it.

## How roles reach users

Roles are assigned by hand in the Security Console, requested, or provisioned automatically. A role mapping autoprovisions a role when one of the user's assignments matches all its conditions ([Oracle](https://docs.oracle.com/en/cloud/saas/human-resources/ochus/role-mappings.html)), and removes it when the user stops matching. That's why Set Up and Maintain Role Provisioning Rules (Critical, SA-ADM-0017) is Critical in our ruleset: one rule gives its roles to every user whose assignment matches, now and as people are hired later, with no role request.

## The side doors

The Security Console is where roles are created, copied, compared, and assigned, and it needs the IT Security Manager job role ([Oracle](https://docs.oracle.com/en/cloud/saas/public-sector-compliance-regulation-common/22c/pssci/WorkingWithRolesInTheSecurityConsole.html)). Anyone who can use it meets Administer Users (Critical, SA-ADM-0001) or Administer Roles (Critical, SA-ADM-0002). Administer Permission Assignments (Critical, SA-ADM-0012) covers data access for users, which widens every role a user holds without touching the roles.

Oracle's Security Reference guides also suggest assigning Application Implementation Consultant only during setup and removing it afterward (Oracle Security Reference for Procurement 26D, advisory note). It's a broad setup role, so leftover implementation access is worth a search.

## What to test, in order

1. The population: every user account, with every role assigned.
2. Every role expanded through its hierarchy to privileges and aggregate privileges.
3. Data access per user: business units, ledgers, data access sets, and HCM security profiles, with auto-created data access sets flagged.
4. Role mappings: which roles they autoprovision, and to whom.
5. Who holds IT Security Manager, Application Implementation Consultant, and anyone who meets Administer Users (Critical, SA-ADM-0001) or Administer Roles (Critical, SA-ADM-0002).
6. Custom roles compared at the privilege level against the predefined roles they came from.

The User and Role Access Audit Report gives the function and data security privileges for a user, a role, all users, or all roles, matching what the Security Console shows ([Oracle](https://docs.oracle.com/en/cloud/saas/applications-common/23d/faser/Chunk475973616.html)). It's the natural extract. Keep how and when you ran it. The auditor will ask.

Our Fusion Cloud rules are published. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
