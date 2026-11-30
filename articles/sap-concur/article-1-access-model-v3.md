# How SAP Concur Access Works, and Where a Role Review Misses It

**Status:** draft 2, 2026-11-27. Topic 1 of 5 (`articles/PLAN.md`), SAP Concur version. For the Countersign Resources page.
**Facts from:** `systems/sap-concur/access-model.md`, SAP Concur Standard Ruleset v1.0, and `articles/research.md`.

---

In SAP Concur, roles are only part of a user's access. Groups decide where each role reaches, and approver assignments, delegates, and proxies let one person act with another person's authority. A review that reads only the role list misses who can approve for whom, and with what limits.

## Who Counts as a User

A user is one SAP Concur identity shared by the travel and spend services. Granting a product (Expense, Request, Invoice, or Travel) gives the user that product's base role, which lets them create and submit their own reports, requests, or invoices. Every other role adds to that.

Your population is every Concur identity, not only the people who submit expenses. Approvers, processors, administrators, and users provisioned through integrations all count.

## Roles Are the Entitlements

In the Professional edition, access comes from roles on the Expense, Request, Invoice, and Reporting tabs, plus permissions on the Travel tab. SAP defines the roles, and customers assign them rather than build them. So a Concur role works like a single entitlement, not a container of permissions.

The Standard edition uses checkbox permissions on each user's record instead, such as Can Approve Expense Reports. Our software covers both editions.

There are no View, Create, Edit, or Full levels. A role is held or it isn't, and SAP puts the action in the role's name. Expense Processor (Audit) views reports, Expense Processor views and updates them, and Expense Processor Manager can also delete them.

## Roles Add Up

A user can hold many roles across the product tabs, and their access is the combined set. SAP blocks a few pairs from being assigned together, but most risky pairs are allowed.

Our software reviews that combined access. For example, a user might hold Invoice Vendor Manager and Invoice Payment Manager. Neither role has that SoD conflict by itself, but the user holding both can set up a vendor, or change a real vendor's bank details, and pay it.

## Groups Decide Where a Role Reaches

A group-aware role is assigned with one or more groups, such as one country or one business unit, and reaches only those parts of the company. A group-aware role assigned with no group defaults to the global group, which means the whole company. The same pair of roles can be harmless in separate groups and a conflict in the same one.

## Approvers, Delegates, and Proxies

Concur approvals come from several places: the manager on each user's profile, approver roles, authorized approvers with limits, and cost object approvers. Those assignments are access, even though they live in workflow and profile setup.

Delegates are named per person, with options such as preparing, submitting, viewing receipts, and approving. A delegate for an authorized approver approves with that approver's limits, and those limits may not be rechecked if they change later. SAP blocks a delegate from approving their own expense reports, but confirm how that check handles reports a delegate prepared for someone else.

Proxy logon roles let a user log in as employees in their groups and work on their behalf, so reports and changes carry the other employee's name.

## Access That Changes Access

**Company Administration.** This Travel tab role opens user and permission administration together with payment card and approval queue administration.

**Role Administrator.** This role grants roles on the Expense, Invoice, and Request tabs.

**Restricted configuration roles.** These sound limited, but they can make anyone, including the holder, an authorized approver with any limit.

**Linked roles.** Granting Employee Administrator on the Expense tab also grants User Administration on the Travel tab, so one assignment can carry more than its name says.

Keep the list of users holding these roles short and make sure each one has a business reason.

## What to Test, in Order

1. **Population.** Every Concur identity, with each user's edition. Keep how and when you pulled it.
2. **Roles per user.** Every role and checkbox, across all tabs.
3. **Groups.** The group on each group-aware role, with no-group assignments flagged as global.
4. **Approvers.** Managers, authorized approvers and their limits, and cost object approvers.
5. **Delegates and proxies.** What each delegate may do, and every proxy logon role.
6. **Who can change access.** Company Administration, Role Administrator, Permission Administrator, Password Manager, and the configuration admin roles.

For each pull, expect the auditor to ask how the data was pulled and when, who reviewed it, and whether access marked for removal was removed, with the date.

Our software checks each of these paths for every SAP Concur user. [Book a demo](#) to see it.
