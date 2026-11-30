# The Five Areas of Business Central Access to Control

**Status:** draft 2, 2026-11-27. Topic 3 of 5 (`articles/PLAN.md`), Business Central version. For the Countersign Resources page.
**Facts from:** Business Central Standard Ruleset v1.0 (release 29.2, W1), `systems/business-central/access-model.md`, and `articles/research.md`.

---

Sensitive access in Business Central falls into five key areas: master data, high-risk configurations, customization and development, high-risk transactions, and sensitive data. Each one goes wrong in a different way, so each needs a different kind of control. Reviews tend to focus on transactions and miss the settings and code those transactions depend on.

## Master Data

Master data is what every transaction runs on. In Business Central, the risk is often split across tables.

- **Vendor bank accounts (Critical).** These sit in their own table, separate from the vendor card, so a review of vendor changes alone can miss them.
- **Company bank accounts (Critical).** The company's own accounts used for payments and collections.
- **Employee records (Critical).** The employee card holds the bank account employee payments use.
- **Vendors (High).** The vendor card and remit-to addresses decide who gets paid, though paying a vendor still needs payment access.
- **Chart of accounts (High).** Account type and totaling decide where a balance shows in the financial statements.

The control is approval before first use or a periodic review of changes by someone without the access. The change log records only the tables and fields you set it up for, so confirm the vendor, bank, and employee tables are on it.

## High-Risk Configurations

High-risk configurations let one person change how controls behave for everyone, or for themselves.

- **Posting dates and approval limits (Critical).** A user's posting dates in User Setup overrule the company's, and the same setup holds their approval limits.
- **Approval workflows (Critical).** These decide which documents need approval and by whom.
- **Change log setup (Critical).** Decides what the audit trail records at all.
- **Number series (High).** Allowing manual numbers or resetting a series lets documents skip, repeat, or break sequence.

Settings get riskier when they sit with business access. We rank posting date setup combined with manual journal entries higher than journal entry access alone, because the user could open their own posting window at close.

## Customization and Development

Business Central is built to be extended, and code can change what the system does for every user.

- **Per-tenant extensions (Critical).** Custom code runs for every user, so a user who can upload and deploy it can introduce malicious code or change how postings behave.
- **Marketplace extensions (High).** Installing one brings its own code and permissions into the company.
- **Configuration packages (High).** A package writes records in bulk into any table it lists, and the Skip Table Triggers option writes them without the checks the tables' own code runs.
- **Job queue entries (High).** These run reports and processes in the background on a schedule, including posting batches.
- **Web services and webhooks (High).** Publishing one opens company data to outside systems.

For both high-risk configurations and customization, the control is change management: approval before the change, testing in a sandbox, and a review of what changed afterward. In ITGC terms this is program change, and that's where your auditor will look for it.

## High-Risk Transactions

Transactions are where money moves and the ledger changes.

- **Vendor payments (High)** cover payment files and credit transfers, so this access sends company money out.
- **Manual journal entries (High)** change the ledger directly, and the payment journal can also pay vendors.
- **Direct changes to ledger entries (High)** write to general ledger or vendor ledger entries outside posting, skipping the controls posting runs.

Most transaction risks rank High on their own, because finishing a theft usually takes a second piece of access. The Critical cases are SoD conflicts, like creating a vendor and paying it through the payment journal. The control is the business process itself: approvals, SoD, and review of what posted.

## Sensitive Data

Sensitive data is about exposure, and Read is often enough. SoD conflicts don't catch Read access by itself, so this risk only shows up when you look for sensitive access.

Business Central has no field-level security, so a user who can read a table reads every field on it.

- **Employee Social Security numbers and government IDs (Critical)** sit on the employee table with the rest of each employee's record.
- **Resource records (Critical)** can hold the same field, which is easy to miss because resources look like project setup.
- **Customer bank accounts (Critical)** show at Read.

The control is least privilege, plus watching the exits: list exports, Excel export, and API and integration access.

## Where to Start

1. **High-risk configurations and customization.** One change here can switch off or bypass a key control for every user, which can lead to a deficiency in internal control over financial reporting (ICFR). Confirm who holds this access and that change management covers it.
2. **Master data.** Confirm vendor, bank, and employee changes are approved before first use or periodically reviewed by someone without the access.
3. **High-risk transactions.** Keep access to high-risk transactions tight, and make sure approval workflows are in place where the risk calls for them.
4. **Sensitive data.** List who can read employee, resource, and bank tables, and remove anyone whose job doesn't need it.

For each area, expect the auditor to ask for the population of users, the approval behind their access, and evidence that the control ran during the period.

Our software covers all five areas and shows each risk in plain terms, with its ranking and the reasoning behind it. [Book a demo](#) to see it.
