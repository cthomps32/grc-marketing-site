# How SAP Concur access works, and where a role review misses it

**Status:** draft 1, 2026-11-26. Topic 1 of 5 (`articles/PLAN.md`), SAP Concur version. For the Countersign Resources page.
**Facts from:** `systems/sap-concur/access-model.md`, SAP Concur Standard Ruleset v1.0 (2026.11), and `articles/research.md` section 8.

---

An authorized approver with a high limit names a delegate to approve while they're out. The delegate now approves with that approver's limits, currencies, and exception authority. A Delegate Configuration setting can limit approval delegates to approvers with equal or higher limits, but nothing checks again if limits change later ([SAP](https://help.sap.com/docs/CONCUR_EXPENSE/bb83754b1c5541808d50c09901e11475/c185b537657f496f905c9a56ceec4af9.html)). None of that shows on the delegate's own role list.

That's the shape of SAP Concur access. Roles are only part of it. Groups decide where a role reaches, and delegates, proxies, and approver assignments let one person act with another person's access.

## Who counts as a user

A user is one SAP Concur identity shared by the travel and spend services. Granting a product entitlement (Expense, Request, Invoice, or Travel) gives the user that product's base role, which lets them create and submit their own reports, requests, or invoices ([SAP](https://answers.sap.com/t5/enterprise-resource-planning-blogs-by-sap/sap-concur-user-provisioning-assigning-entitlements-and-roles/ba-p/13577292)). Every other role adds to that.

Your population is every Concur identity, not only the people who submit expenses. Approvers, processors, administrators, and anyone provisioned through the User Provisioning Service API count.

## Roles are the entitlements

In the Professional edition, access comes from roles on the Expense, Request, Invoice, and Reporting tabs, plus permissions on the Travel tab. SAP defines the roles, and customers assign them. They don't build them ([SAP](https://developer.concur.com/api-reference/user-provisioning/spend/v4.spend-role-code-definition.html)). So a Concur role works like a single entitlement, not like a container of permissions.

The Standard edition works differently. It uses checkbox permissions on each user's record, such as Can Approve Expense Reports or Is Invoice Payment Manager? Our ruleset covers both editions and treats each checkbox as an entitlement beside the Professional roles.

There are no View, Create, Edit, or Full levels. A role is held or it isn't. SAP often ships one area as a family that differs by action instead: Expense Processor (Audit) views reports, Expense Processor views and updates them, and Expense Processor Manager can also delete them ([SAP](https://developer.concur.com/api-reference/user-provisioning/spend/v4.spend-role-code-definition.html)). The action is in the role's name.

## Roles add up

A user can hold many roles across the product tabs, and access adds up. There's no deny role. SAP does block some pairs from being assigned together, such as each configuration admin role and its Restricted twin ([SAP](https://developer.concur.com/api-reference/user-provisioning/spend/v4.spend-role-code-definition.html)), but most risky pairs are allowed.

Our ruleset reads the user's combined roles. If a user holds Invoice Vendor Manager and Invoice Payment Manager, they meet Create and Maintain Vendor Master Data vs Process Vendor Payments (Critical, SOD-P2P-0001): one person could set up a payee, or change a real vendor's bank details, and send the payment.

## Groups decide where a role reaches

A group-aware role is assigned with one or more groups from a feature hierarchy, such as one country or one business unit, and reaches only those parts of the company. A group-aware role assigned with no group defaults to the global group ([SAP](https://developer.concur.com/api-reference/user-provisioning/spend/v4.spend-role-code-definition.html)). That means the whole company.

Our ruleset shows groups as the scope of a finding. Two traps are worth checking: a role with no group reaches everyone, and the same pair of roles can be harmless in separate groups and a conflict in the same one.

## Approvers, delegates, and proxies

Concur approvals come from several places: the manager on each user's profile, approver roles, authorized approvers with limits, and cost object approvers ([SAP Learning](https://learning.sap.com/courses/setting-up-the-core-configuration-in-concur-expense-standard-edition/exploring-expense-approval-access_c3b009a5-a274-42ae-a7f7-176597c9a245)). Those assignments are access, even though they live in workflow and profile setup.

Delegates are named per person, with options such as Can Prepare, Can Submit Reports, Can View Receipts, and Can Approve ([SAP](https://help.sap.com/docs/CONCUR_EXPENSE/85f3db6f3c5945fe8414a08fc5f9e3fc/c42ba7f351c310159a18b9e6d3599f3a.html)). SAP blocks a delegate approver from approving their own expense reports ([SAP](https://help.sap.com/docs/sap-concur/delegate-configuration-setup-guide)). A community answer from Concur Support says the check is on who submitted a report, not who prepared it ([SAP Concur Community](https://community.concur.com/t5/Concur-Expense-Forum/Compliance-issues-when-the-same-preparer-approving-the-expense/m-p/97891)). If that holds, a delegate who prepares for one person and approves for another isn't stopped. Confirm it in your own configuration.

Proxy logon roles let a user log in as employees in their groups and work on their behalf. Act as Other Employees in Expense (High, SA-E2R-0015) is High in our ruleset because reports and changes carry the other employee's name.

## The side doors

Some single roles carry a lot. Hold Bundled Administration Areas (Critical, SA-ADM-0013) covers the Travel tab's Company Administration, which opens user and permission administration together with payment card and approval queue administration. Administer Users (Critical, SA-ADM-0001) covers Role Administrator, which grants roles on the Expense, Invoice, and Request tabs. Set Up and Maintain Expense Approver Limits and Audit Rules (Critical, SA-CFG-0025) covers the Restricted configuration role that can make anyone, including the holder, an authorized approver with any limit.

SAP links some roles too. Granting Employee Administrator on the Expense tab also grants User Administration on the Travel tab, so one assignment can carry more than its name says.

## What to test, in order

1. The population: every Concur identity, with each user's edition.
2. Every role and checkbox per user, across all tabs.
3. The group on each group-aware role, with no-group assignments flagged as global.
4. Approver assignments: managers, authorized approvers and their limits, and cost object approvers.
5. Delegates and what each may do, and every proxy logon role.
6. Who holds Company Administration, Role Administrator, Permission Administrator, Password Manager, and the configuration admin roles.

In a tenant, the User Provisioning Service API returns each user's roles with their groups, plus approvers and delegates ([SAP](https://developer.concur.com/api-reference/user-provisioning/spend/v4.spend-user-provisioning.html)). Keep how and when you pulled it. The auditor will ask.

Our SAP Concur rules are published. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
