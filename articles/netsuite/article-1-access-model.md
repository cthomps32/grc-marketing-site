# How NetSuite access works, and where a role review misses it

**Status:** draft 1, 2026-11-26. Topic 1 of 5 (`articles/PLAN.md`). For the Countersign Resources page.
**Facts from:** `systems/netsuite/access-model.md`, NetSuite Standard Ruleset v1.0, `articles/research.md`, and Oracle's Standard Roles Permissions Table (added to `research.md` topic 1).

---

A user's default role looks clean: vendor maintenance and not much else. Then you open the second role on their Access subtab and find Pay Bills. Neither role breaks a rule by itself, but the person holding both can set up a payee and send it money. I've seen that pattern with vendors and payments, with journal entries, and with customers and credits. Each time, the conflict only showed up when someone looked at the user instead of the role.

That is the center of NetSuite's access model. Access belongs to the user, and a role is only one of the ways it gets there.

## Who counts as a user

NetSuite has no separate user record. A user is any entity record (an employee, vendor, partner, or customer) with Give Access checked on its Access subtab ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N321756.html)).

So your population is bigger than the employee list. Vendor Center, Partner Center, and Customer Center logins are users, and integrations log in as a user through a role. If your user listing came from employees only, it was incomplete before testing started. That listing is a key report, and the auditor will ask how you know it's complete. KPMG's 2026 IT SOX survey puts user access review deficiencies first among IT SOX challenges (36%) and key report and IPE deficiencies second (28%) ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). A short user list hits both.

## Permissions and access levels

The smallest right NetSuite grants is a permission. Each one covers a record type, task, report, or page, and it's granted at View, Create, Edit, or Full. Each level includes the ones below it: Create adds new records, Edit changes existing ones, and Full adds delete ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N326341.html)).

Some permissions don't follow the pattern. Perform Search has only View and Full, and Export Lists has only Create ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N664557.html)). View carries its own risk. Any user with View on a transaction or list record type can print those records ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N326485.html)). View on the Vendors permission also shows full Tax IDs, which for individual (1099) vendors are often Social Security numbers. That's why our ruleset ranks Create and Maintain Vendor Master Data (SA-P2P-0001) Critical starting at View.

Test the level, not only the permission name. Vendors at View and Vendors at Full are different findings.

## Roles, and users who hold several

A role is a named set of permissions plus restrictions. An employee can hold several roles, picks a default for login, and switches with the Change Roles list ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/bridgehead_3705025749.html)). Customer logins hold one role.

NetSuite applies the permissions of the role in use, plus any global permissions. Nothing stops the user from switching, though, so the SoD question is what the user can do across all of their roles. Our ruleset reads that combined access, and each finding names the role behind each side. The opening example, vendors in one role and Pay Bills in the other, is Create and Maintain Vendor Master Data vs Process Vendor Payments (Critical, SOD-P2P-0001). One person could create a payee and pay it, and a check doesn't need an AP bill first.

## Standard roles are templates

Oracle's own setup guidance says not to assign standard roles to users. Customize a copy and assign that ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/subsect_157590081585.html)). Standard roles can't be edited, so if you assign one, you can't change its access later; a custom copy you can ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N295396.html)).

The standard Buyer role is the one I point to first. Oracle's Standard Roles Permissions Table gives it Purchase Order at Full, plus Item Receipt, Bills, and Vendors at Edit ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N295396.html)). That is ordering, receiving, recording the bill, and maintaining the vendor in one role. In our ruleset it meets Record and Maintain Purchase Orders vs Record and Maintain Goods and Services Receipts vs Record and Maintain AP Invoices (Critical, SOD-P2P-0004). One user could order, confirm receipt, and record the debt, and the bill then pays in the routine payment run. The same role also carries SOAP and REST Web Services at Full and Export Lists.

The Buyer isn't alone. From the same table:

- A/P Clerk: Vendors, Bills, and Pay Bills. That meets SOD-P2P-0001 (Critical) and Record and Maintain AP Invoices vs Process Vendor Payments (High, SOD-P2P-0003).
- A/R Clerk: Customers, Invoice, and Customer Payment. That meets three High conflicts, including Create and Maintain Customer Master Data vs Record and Apply Customer Payments (High, SOD-O2C-0001).
- Bookkeeper: vendors and payments, customers and receipts, Make Journal Entry, and Employees. In an account without Advanced Employee Permissions, the employee access alone meets Administer Users Through Employee Records (Critical, SA-ADM-0010).

Oracle notes that permissions on certain standard roles changed with the 2025.1 release ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N326209.html)), so check the table for your release before you rely on it. Each standard role you assign as is becomes a mitigating control somebody has to run and an auditor has to test. That work costs more every year than building the custom role once.

## The paths that skip the role

A review that reads only roles misses access that arrives four other ways.

Global permissions come first. Where the feature is on, permissions set on the employee record apply across every role that employee holds. When the global level and the role level differ, the global permission takes precedence, even at a lower level, and Oracle advises against using the feature ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N326630.html)). I've seen global permissions create SoD conflicts that a scan reading only role permissions would have missed. Our ruleset counts them as part of the user's access, and a finding says when it comes from one.

The Administrator role has every permission at every level, and global permissions can't reduce it ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N326630.html)). Oracle recommends a custom administrator role over the standard one ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/bridgehead_4610746707.html)). Anyone holding it meets most of our rules, so review those users first.

Employee records are the third path. Without Advanced Employee Permissions, editing an employee also gives login access and assigns roles, so Employees at Edit is user administration. With the feature on, employee access splits into permissions such as Employee Public, Confidential, Compensation, and System Access. The standard Lists > Employees permission still takes precedence over all of them ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1495116029.html)).

Integrations and AI connectors are the fourth. An integration logs in as a user and gets what its role has. The NetSuite AI Connector Service runs AI tools with the connected user's role. Oracle blocks the Administrator role there and advises separate, narrower roles for AI connections ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_9002708453.html)). Our ruleset covers both with Log In Through Access Tokens (Medium, SA-DEV-0009) and Use the AI Connector Service (Medium, SA-DEV-0011). An AI agent inherits whatever is wrong with the role it runs under.

## Restrictions limit records

Subsidiary, department, class, location, and employee restrictions narrow which records a role reaches. They don't change what the role can do to those records ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_3781107123.html)). Two defaults catch people. In OneWorld, the subsidiary restriction defaults to User Subsidiary, which follows the employee record, so two users with the same role can see different subsidiaries ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/bridgehead_N286421.html)). And Allow Viewing lets a role see records outside its restriction ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/bridgehead_4637695352.html)). Our ruleset writes each rule on what a permission allows and shows restrictions as the scope of the finding.

## What to test, in order

1. The population: every entity with Give Access: employees, vendors, partners, customers, and integration users. Keep the search criteria and run date so you can show the listing is complete.
2. Every role per user, including the ones they rarely use, with each permission and its level.
3. Global permissions: check whether the feature is enabled, then pull them from employee records.
4. Who can change access: Administrator users, plus anyone with Administer Users (Critical, SA-ADM-0001) or Administer Roles (Critical, SA-ADM-0002).
5. Advanced Employee Permissions, on or off. It decides whether Employees at Edit counts as user administration.
6. Standard roles in use. For custom roles, Setup > Users/Roles > Show Role Differences compares them with the role they came from ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N325094.html)).
7. Integration and AI connector users: which role each one runs under, and who owns it.

For each step, expect the auditor to ask how the data was pulled, when, who reviewed it, and whether the access marked for removal was removed, and when ([Zluri](https://www.zluri.com/eye-on-identity/user-access-reviews-best-practices-successful-audits)). Keep the evidence as you go.

Our NetSuite ruleset is released and signed off. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
