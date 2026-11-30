# The four areas of NetSuite access to control

**Status:** draft 1, 2026-11-26. Topic 3 of 5 (`articles/PLAN.md`). For the Countersign Resources page.
**Facts from:** NetSuite Standard Ruleset v1.0, `systems/netsuite/access-model.md`, and `articles/research.md`.

---

Picture a journal entry approval control that tests clean all year. Every sampled entry has an approver, and none of the approvers entered their own. Then you learn that someone with Set Up and Maintain Accounting Preferences could have turned off the requirement for journal entry approval at any point, and nobody reviews who holds that access. The transaction control was fine. The setting underneath it wasn't controlled.

That is why sensitive access in NetSuite is worth sorting into four areas: master data, high-risk configuration, high-risk transactions, and sensitive data. Each one goes wrong in its own way, so each needs its own kind of control.

## Master data

Master data is the baseline every transaction runs on. Vendors decide who gets paid, customers decide who gets credit, and the chart of accounts decides where every amount lands.

Create and Maintain Vendor Master Data (Critical, SA-P2P-0001) is the obvious one. NetSuite governs vendor records through one permission, Vendors, so the people who can edit a vendor can also put the change into effect. Approval of vendor changes usually has to come from a SuiteFlow workflow ([Houseblend](https://www.houseblend.io/articles/en/roles-permissions-netsuite-audit-sod)). The rule fires at View, because View shows full Tax IDs, which for individual (1099) vendors are often Social Security numbers.

Create and Maintain Chart of Accounts (High, SA-R2R-0005) gets less attention than it should. An account's type decides whether its balance sits on the balance sheet or the income statement, so one change can turn expenses into assets. Create and Maintain Customer Master Data (High, SA-O2C-0001) covers credit limits and terms, which decide whether orders ship to customers who may never pay. Create and Maintain Company Bank Details (Critical, SA-TRE-0009) covers the company's own account in payment and direct debit files.

The control for master data is approval before first use, plus a periodic review of changes by someone without the access. NetSuite's system notes record who changed what, when, and by which role ([Houseblend](https://www.houseblend.io/articles/en/roles-permissions-netsuite-audit-sod)), so the review has a source.

## High-risk configuration

Configuration is where one person can change how controls behave for everyone. It's also the area that looks least like finance access, so it's easy to leave to IT and forget.

Set Up and Maintain Enabled Features (Critical, SA-CFG-0002) turns NetSuite features on or off for the whole account, including approval routing and accounting periods. Some features can't be turned back off once in use. Set Up and Maintain SOAP Web Services Preferences (Critical, SA-DEV-0014) can turn off server scripts, workflows, and mandatory field checks for every record saved through SOAP web services. Manage Accounting Periods (High, SA-R2R-0003) lets reported numbers change after the fact once a closed period is reopened.

Our ruleset treats settings as a multiplier when they meet a business side. Set Up and Maintain Workflows vs Record and Maintain Manual Journal Entries (Critical, SOD-CFG-0004) starts at the journal side's High and moves up one level, because the same user could remove the approval and then post entries no one approves.

The control here is change management: approval before the change, testing outside production, and a review of the change log afterward. In ITGC terms, most of these rules sit under program change, and that's where your auditor will look for them. Our ruleset maps 32 of its sensitive access rules there.

## High-risk transactions

Transactions are where money moves and the ledger changes. Record and Maintain Manual Journal Entries (High, SA-R2R-0001) changes the ledger directly. Issue Customer Refunds (High, SA-O2C-0012) sends company money to the customer, card, or address on record. Post Into Locked Periods (High, SA-R2R-0029) lets entries land after the close review has started, without reopening the period.

Two are easy to miss because they act on many records at once. Run Mass Updates (High, SA-DEV-0003) changes or deletes every record matching a search, and a running update can't be stopped. Bulk Import with Custom Scripts and Workflows Switched Off (High, SA-DEV-0001) lets a user clear the script and workflow options on a CSV import, so the approvals on those records don't run.

Most transaction rules rank High alone, not Critical. Finishing a theft usually takes a second piece of access, like a payee you control. The Critical cases are the conflicts. Record and Maintain Manual Journal Entries vs Approve Journal Entries (Critical, SOD-R2R-0001) lets one user record a misstatement and approve it.

The control for transactions is the business process itself: approvals, SoD, and review of what posted.

## Sensitive data

Sensitive data is about exposure. View is often enough. That makes this area different from the other three, because SoD conflicts don't fire on View alone, so the only place this risk shows up is a sensitive access rule.

View Payroll Summary Reports and Tax Forms (Critical, SA-H2R-0003) shows alien numbers, birth dates, and pay for everyone on payroll. View Unencrypted Payment Tokens (Critical, SA-O2C-0003) shows full card token values, which can be used to charge or refund a card through the company's own gateway. Export Employee Social Security Numbers via REST (Critical, SA-GEN-0051) covers the bulk path: an integration that can read SSNs can copy all of them out at once.

Employee data has an extra wrinkle. With Advanced Employee Permissions on, employee access splits into Self, Public, Confidential, Compensation, System Access, and others ([Oracle](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N325094.html)). The standard Lists > Employees permission still takes precedence over all of them and gives full-record access ([Oracle](https://oracle.hydrogen.sagittarius.connect.product.adaptavist.com/en/cloud/saas/netsuite/ns-online-help/section_1495116029.html)), so one leftover permission undoes the split.

The control for data is least privilege, plus watching the exits: Export Lists, saved searches, workbooks, and web services.

## What to do with the four areas

Run each area against its own control, in this order:

1. High-risk configuration first. One change here affects every user, and these rules often sit outside the finance review. Confirm who holds them and that change management covers each one.
2. Master data next. Confirm there's an approval before first use for vendor, vendor bank, and customer changes, and that someone without the access reviews the change history.
3. High-risk transactions. Check that approvals run for manual journals and refunds, and look hard at who can run mass updates or switch off scripts on imports.
4. Sensitive data. List who can see and export SSNs, government IDs, bank details, and card tokens, and cut anyone whose job doesn't need it.

For each area, expect the auditor to ask for the population of users, the approval behind their access, and evidence that the control ran during the period. A clean transaction sample doesn't answer the question if nobody controlled the setting it depends on.

Our NetSuite ruleset covers all four areas, and every rule carries its permissions, ranking, and reasoning. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
