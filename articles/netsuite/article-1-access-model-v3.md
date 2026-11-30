# How NetSuite Access Works, and Where a Role Review Misses It

**Status:** draft 3, 2026-11-26. Topic 1 of 5 (`articles/PLAN.md`). For the Countersign Resources page.
**Facts from:** `systems/netsuite/access-model.md`, NetSuite Standard Ruleset v1.0, `articles/research.md`, and Oracle's Standard Roles Permissions Table (added to `research.md` topic 1).

---

A NetSuite user's access can come from several places: every role they hold, global permissions on their employee record, and the ability to edit employee records. A review that tests one role at a time will miss SoD conflicts split across two roles, and it will miss access that never came from a role at all.

## Who Counts as a User

NetSuite has no separate user record. A user is any entity record (employee, vendor, partner, or customer) with Give Access checked on its Access subtab.

That makes the population larger than the employee list. Vendor Center, Partner Center, and Customer Center logins are users, and so are integration users. A listing pulled from employee records alone is incomplete before testing starts.

The auditor will treat that listing as information produced by the entity (IPE) and ask how you showed it was complete and accurate. KPMG's 2026 IT SOX survey ranks user access review deficiencies as the top IT SOX challenge (36%) and key report and IPE deficiencies second (28%) ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). An incomplete user listing contributes to both.

## Permissions and Access Levels

NetSuite calls its smallest entitlement a permission. Each one covers a record type, transaction, report, or setup page, and it is granted at View, Create, Edit, or Full. Each level includes the ones below it: Create adds new records, Edit changes existing ones, and Full adds delete.

View still carries risk. A user with View on a transaction or list record type can generally print those records. View on the Vendors permission also shows full tax IDs, and for individual (1099) vendors those are often Social Security numbers.

So vendor master data is a risk even at View. Most organizations wouldn't flag read-only vendor access, but access controls are nuanced, and risks like this only show up when you examine the ERP closely. Test the level, not just the permission name.

## Roles, and Users Who Hold Several

A role is a named set of permissions plus restrictions. An employee can hold several roles and switch between them at any time from the Change Roles list. While working in a role, the user has that role's permissions plus any global permissions on their employee record.

Because switching is that easy, the SoD question is what the user can do across all of their roles combined. Our software reviews each user's combined access and shows which role supplies each side of a conflict.

For example, a user might have vendor maintenance in one role and Pay Bills in another. In this case, neither role has that SoD conflict by itself, but the user holding both can create a vendor and pay it.

## Standard Roles Are Templates

Oracle's setup guidance says not to assign standard roles to users. Customize a copy and assign that instead. Standard roles can't be edited, so once you assign one, you can't tighten it later.

The standard Buyer role shows why. Oracle's Standard Roles Permissions Table gives it Purchase Order at Full, plus Item Receipt, Bills, and Vendors at Edit. That is ordering, receiving, recording the invoice, and maintaining the vendor in one role, which is a purchasing, receiving, and AP conflict.

Other standard roles in the same table have similar problems:

- **A/P Clerk:** Vendors, Bills, and Pay Bills. That combines vendor maintenance, AP invoices, and vendor payments.
- **A/R Clerk:** Customers, Invoice, and Customer Payment. That combines customer maintenance, billing, and cash receipts.
- **Bookkeeper:** vendors and payments, customers and receipts, Make Journal Entry, and Employees. In an account without Advanced Employee Permissions, the Employees permission alone lets the user administer other users.

Oracle changed permissions on some standard roles in the 2025.1 release, so check the table for your release before relying on it.

Every SoD conflict left in a standard role needs a mitigating control. Someone has to perform it every period, and the auditor has to test it every year. Building the custom role once costs less.

## Access That Doesn't Come from a Role

A review that reads only role permissions misses four other paths.

**Global permissions.** Where the feature is enabled, permissions set on the employee record apply to every role that employee holds. When the global level and the role level differ, the global level wins, even when it is lower. Oracle advises against using the feature. Our software includes global permissions in each user's access and shows when a conflict comes from one.

**The Administrator role.** It holds every permission at every level, and global permissions can't reduce it. Oracle recommends a custom administrator role over the standard one. Keep the list of Administrator users short and make sure each one has a business reason.

**Employee records.** Without Advanced Employee Permissions, a user who can edit employee records can also grant login access and assign roles, so Employees at Edit is user administration. With the feature on, employee access splits into permissions such as Employee Public, Confidential, Compensation, and System Access. The standard Lists > Employees permission still takes precedence over all of them.

**Integrations and AI connectors.** An integration runs under a user and a role, usually through token-based authentication rather than a UI login, so the role defines what the integration can do. The NetSuite AI Connector Service runs AI tools under the connected user's role. Oracle blocks the Administrator role there and recommends separate, narrower roles for AI connections. An AI agent can do whatever its role allows, so review that role like any other user's.

## Restrictions Limit Records, Not Actions

Subsidiary, department, class, location, and employee restrictions narrow which records a role can reach. They don't change what the role can do to those records.

Two settings are easy to miss. In OneWorld, the subsidiary restriction defaults to User Subsidiary, which follows the employee record, so two users with the same role can reach different subsidiaries. And Allow Viewing lets a role view records outside its restriction.

## What to Test, in Order

1. **Population.** Every entity with Give Access: employees, vendors, partners, customers, and integration users. Keep the search criteria and run date so you can show the listing is complete.
2. **Roles per user.** Every role each user holds, including ones they rarely use, with each permission and its level.
3. **Global permissions.** Confirm whether the feature is enabled, then pull them from employee records.
4. **Who can change access.** Administrator users, plus anyone who can administer users or roles.
5. **Advanced Employee Permissions.** Note whether it is on or off. It decides whether Employees at Edit counts as user administration.
6. **Standard roles in use.** For custom roles, Setup > Users/Roles > Show Role Differences compares each one with the role it was copied from.
7. **Integration and AI connector users.** The role each one runs under, and who owns it.

For each step, expect the auditor to ask how the data was pulled and when, who reviewed it and when, and whether access marked for removal was removed, with the date. Keep the evidence as you go.

Our software checks each of these paths for every NetSuite user. [Book a demo](#) to see it.
