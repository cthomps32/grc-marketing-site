# The Five Areas of NetSuite Access to Control

**Status:** draft 3, 2026-11-27. Topic 3 of 5 (`articles/PLAN.md`). For the Countersign Resources page.
**Facts from:** NetSuite Standard Ruleset v1.0, `systems/netsuite/access-model.md`, and `articles/research.md`.

---

Sensitive access in NetSuite falls into five key areas: master data, high-risk configurations, customization and development, high-risk transactions, and sensitive data. Each one goes wrong in a different way, so each needs a different kind of control. Reviews tend to focus on transactions and miss the settings and code those transactions depend on.

## Master Data

Master data is what every transaction runs on.

- **Vendors (Critical).** Anyone who can edit a vendor can also put the change into effect, so approval of vendor changes usually has to come from a SuiteFlow workflow. Even View carries risk, because it shows full tax IDs.
- **Company bank details (Critical).** These are the company's own accounts used in payment and direct debit files.
- **Chart of accounts (High).** An account's type decides whether its balance sits on the balance sheet or the income statement, so changing it can misstate both.
- **Customers (High).** Credit limits and terms decide whether orders ship to customers who may not pay.

The control is approval before first use, plus a periodic review of changes by someone without the access. NetSuite's system notes record who changed what, when, and under which role.

## High-Risk Configurations

High-risk configurations let one person change how controls behave for everyone.

- **Enabled features (Critical).** Turns NetSuite features on or off for the whole account, including approval routing and accounting periods.
- **Accounting preferences (Critical).** Includes the preference that requires journal entry approval. Turn it off and the control is gone for every user.
- **Accounting periods (High).** A user who can reopen a closed period can change numbers that were already reported.

Settings get riskier when they sit with business access. We rank workflow setup combined with manual journal entries higher than journal entry access alone, because the same user could remove the approval and then post entries no one approves.

## Customization and Development

NetSuite is built to be customized, and code can change what the system does for every user.

- **Scripts and deployments (Critical).** Custom scripts run inside the account, so a user who can write or deploy them can introduce malicious code. A Custom GL Lines plug-in, for example, can change the general ledger impact of transactions.
- **SuiteCloud project deployments (Critical).** One deployment can add or replace scripts, workflows, and custom objects in the account.
- **SOAP web services preferences (Critical).** Can turn off server scripts, workflows, and mandatory field checks for records saved through SOAP web services.
- **Bundles and SuiteApps (High).** Installing one brings in scripts and records built outside the account.
- **CSV imports with scripts and workflows switched off (High).** Loads records in bulk without running the approvals built on them.

For both high-risk configurations and customization, the control is change management: approval before the change, testing in a sandbox, and a review of what changed afterward. In ITGC terms this is program change, and that's where your auditor will look for it.

## High-Risk Transactions

Transactions are where money moves and the ledger changes.

- **AP payments (High)** cover paying vendor bills, writing checks, and creating the payment files sent to the bank, so this access sends company money out.
- **Manual journal entries (High)** change the ledger directly.
- **Customer refunds (High)** send company money to the customer, card, or address on record.
- **Posting into locked periods (High)** lets entries land after the close review has started.
- **Mass updates (High)** change or delete every record that matches a search.

Most transaction risks rank High on their own, because finishing a theft usually takes a second piece of access. The Critical cases are SoD conflicts, like recording and approving journal entries. The control is the business process itself: approvals, SoD, and review of what posted.

## Sensitive Data

Sensitive data is about exposure, and View is often enough. SoD conflicts don't catch View access by itself, so this risk only shows up when you look for sensitive access.

- **Payroll reports and tax forms (Critical)** show government ID numbers, birth dates, and pay for everyone on payroll.
- **Unencrypted payment tokens (Critical)** show full card token values, which could be misused to charge or refund cards.
- **Bulk export of employee Social Security numbers (Critical)** lets an integration copy all of them out at once.

Watch employee permissions too. With Advanced Employee Permissions on, employee access splits into narrower permissions, but the standard Lists > Employees permission still takes precedence over all of them.

The control is least privilege, plus watching the exits: Export Lists, saved searches, workbooks, and web services.

## Where to Start

1. **High-risk configurations and customization.** One change here can switch off or bypass a key control for every user, which can lead to a deficiency in internal control over financial reporting (ICFR). Confirm who holds this access and that change management covers it.
2. **Master data.** Confirm vendor, bank, and customer changes are approved before first use or periodically reviewed by someone without the access.
3. **High-risk transactions.** Keep access to high-risk transactions tight, and make sure approval workflows are in place where the risk calls for them.
4. **Sensitive data.** List who can view and export SSNs, government IDs, bank details, and card tokens, and remove anyone whose job doesn't need it.

For each area, expect the auditor to ask for the population of users, the approval behind their access, and evidence that the control ran during the period.

Our software covers all five areas and shows each risk in plain terms, with its ranking and the reasoning behind it. [Book a demo](#) to see it.
