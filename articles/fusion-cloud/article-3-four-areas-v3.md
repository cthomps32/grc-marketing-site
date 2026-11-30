# The Five Areas of Oracle Fusion Cloud Access to Control

**Status:** draft 2, 2026-11-27. Topic 3 of 5 (`articles/PLAN.md`), Fusion Cloud version. For the Countersign Resources page.
**Facts from:** Oracle Fusion Cloud Standard Ruleset v1.0 (26D), `systems/fusion-cloud/access-model.md`, and `articles/research.md`.

---

Sensitive access in Oracle Fusion Cloud falls into five key areas: master data, high-risk configurations, customization and development, high-risk transactions, and sensitive data. Each one goes wrong in a different way, so each needs a different kind of control. Reviews tend to focus on transactions and miss the settings and code those transactions depend on.

## Master Data

Master data is what every transaction runs on.

- **Supplier bank accounts (Critical).** Changing one changes where the next payment goes, with no other access needed.
- **Company bank accounts (Critical).** The company's own accounts used for payments and receipts.
- **Suppliers (High).** Suppliers, sites, contacts, and terms decide who gets paid, though paying still needs payment access.
- **Chart of accounts (High).** The chart, account combinations, and cross validation rules decide where every entry posts.

The control is approval before first use or a periodic review of changes by someone without the access. Fusion's approval rules can route new and changed supplier bank accounts to an approver. A review needs audit history, and auditing is disabled by default, so confirm the supplier and bank objects are audited.

## High-Risk Configurations

High-risk configurations let one person change how controls behave for everyone. In Fusion, a lot of it is security setup that looks like IT work.

- **Approval rules (Critical).** These decide who approves requisitions, purchase orders, invoices, journals, and expenses.
- **Security profiles and data access sets (Critical).** These decide which records every role reaches. A data access set created automatically for a ledger grants full read and write access.
- **Accounting periods (High).** A user who can reopen a period can post into numbers that were already reported.
- **Audit policies (High).** These decide whether anything is recorded at all.

Settings get riskier when they sit with business access. We rank approval rule setup combined with payables invoices higher than invoice access alone, because the same user could change who approves invoices and then enter them.

## Customization and Development

Fusion is extended through sandboxes, app extensions, and integrations, and those changes can affect what every user sees and does.

- **Bulk HCM loads (Critical).** HCM Data Loader can create or change workers' bank accounts, national identifiers, and pay for the whole workforce, outside the pages that validate them.
- **Certificates and credentials (Critical).** These decide which outside systems and sign-ins the applications accept.
- **App extensions and sandboxes (High).** A published extension changes what every user sees and enters on the pages it touches.
- **Configuration packages and setup imports (High).** One import can replace setup across many areas at once, approval setup included.
- **Integrations (High).** These decide what outside systems and trading partners can create or change, such as inbound invoices.

For both high-risk configurations and customization, the control is change management: approval before the change, testing outside production, and a review of what changed afterward. In ITGC terms this is program change, and that's where your auditor will look for it.

## High-Risk Transactions

Transactions are where money moves and the ledger changes.

- **AP payments (High)** cover payment runs, single payments, and voids and reissues, so this access sends company money out.
- **Payables invoices (High)** cover invoices, credit memos, and prepayments.
- **Manual journal entries (High)** change the ledger directly, including journals loaded from spreadsheets.
- **Ad hoc payments (Critical)** set up a payee and pay it outside payables.

Most transaction risks rank High on their own, because finishing a theft usually takes a second piece of access. Ad hoc payments are the exception, because one privilege covers both halves. The control is the business process itself: approvals, SoD, and review of what posted.

## Sensitive Data

Sensitive data is about exposure. Fusion splits much of it into separate data security policies, so the risk often sits in data access rather than a page privilege. SoD conflicts don't catch viewing access by itself, so this risk only shows up when you look for sensitive access.

- **Employee government IDs (Critical)** cover national identifiers, passports, and visas.
- **Individual supplier tax IDs (Critical)** show an individual's ID unmasked.
- **Employee bank details and customer payment instruments (Critical)** cover bank and card details.
- **Bulk HCM export (Critical)** can copy the whole workforce's identifiers, bank details, and pay in one extract.

The control is least privilege, plus watching extracts, reports, and integrations.

## Where to Start

1. **High-risk configurations and customization.** One change here can switch off or bypass a key control for every user, which can lead to a deficiency in internal control over financial reporting (ICFR). Confirm who holds this access and that change management covers it.
2. **Master data.** Confirm supplier and bank changes are approved before first use or periodically reviewed by someone without the access, and that those objects are audited.
3. **High-risk transactions.** Keep access to high-risk transactions tight, and make sure approval workflows are in place where the risk calls for them.
4. **Sensitive data.** List who can view identifiers and bank details and who can run bulk extracts, and remove anyone whose job doesn't need it.

For each area, expect the auditor to ask for the population of users, the approval behind their access, and evidence that the control ran during the period.

Our software covers all five areas and shows each risk in plain terms, with its ranking and the reasoning behind it. [Book a demo](#) to see it.
