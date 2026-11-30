# The four areas of Oracle Fusion Cloud access to control

**Status:** draft 1, 2026-11-26. Topic 3 of 5 (`articles/PLAN.md`), Fusion Cloud version. For the Countersign Resources page.
**Facts from:** Oracle Fusion Cloud Standard Ruleset v1.0 (26D), `systems/fusion-cloud/access-model.md`, and `articles/research.md`.

---

Picture a payables invoice approval that tests clean all year. Every sampled invoice routed to an approver, and none of the approvers entered their own. Then you ask who can change the approval rules those invoices route through, and nobody has pulled that list. The transaction control was fine. The rules underneath it weren't controlled.

That's why sensitive access in Fusion is worth sorting into four areas: master data, high-risk configuration, high-risk transactions, and sensitive data. Each goes wrong in its own way and needs its own kind of control.

## Master data

Master data is the baseline every transaction runs on. Create and Maintain Vendor Master Data (High, SA-P2P-0001) covers suppliers, their sites, contacts, and terms, including through the supplier REST and web services. The bank accounts sit in their own rule, Create and Maintain Vendor Banking Detail Master Data (Critical, SA-P2P-0002), because changing one redirects the next payment with no other access needed.

Create and Maintain Chart of Accounts (High, SA-R2R-0005) covers the chart, account combinations, cross validation rules, and balancing segment values. The chart decides where every entry posts. Create and Maintain Company Bank Details (Critical, SA-TRE-0009) covers the company's own bank accounts.

The control for master data is approval before first use, plus a review of changes by someone without the access. In Fusion, the approval rules can route new and changed supplier bank accounts to an approver, and that review needs audit history behind it. Auditing is disabled by default for all applications ([Oracle](https://docs.oracle.com/en/cloud/saas/financials/24b/fafcf/audit-policies.html)), so confirm the supplier and bank objects are being audited.

## High-risk configuration

Configuration is where one person can change how controls behave for everyone. In Fusion, a lot of it is security setup that looks like IT work.

Set Up and Maintain Workflows (Critical, SA-CFG-0001) covers the approval rules. Set Up and Maintain Security Profiles and Data Security (Critical, SA-ADM-0003) covers security profiles, segment value security, and data access sets, which decide which records every role reaches. Assign General Ledger Data Access Sets (High, SA-ADM-0046) widens the ledgers a user reaches within the roles they already hold. Manage Accounting Periods (High, SA-R2R-0003) lets entries post into a period already reported once it's reopened. Set Up and Maintain Audit Policies (High, SA-GEN-0090) decides whether anything is recorded at all.

Remember the data access defaults. A data access set created automatically for a ledger grants full read and write access ([Oracle](https://docs.oracle.com/en/cloud/saas/financials/24b/facsf/overview-of-data-access-set-security.html)), and with segment value security, a user no rule matches reaches every value ([Oracle](https://docs.oracle.com/en/cloud/saas/financials/24d/faigl/overview-of-segment-value-security.html)).

Our ruleset treats settings as a multiplier when they meet a business side. Set Up and Maintain Workflows vs Record and Maintain AP Invoices (Critical, SOD-CFG-0002) starts at the invoice side's High and moves up one level, because the same user could change who approves invoices and then enter them.

The control here is change management: approval before the change, testing outside production, and a review afterward. Most of these rules sit under program change or access to programs and data in ITGC terms.

## High-risk transactions

Transactions are where money moves and the ledger changes. Record and Maintain Manual Journal Entries (High, SA-R2R-0001) covers entering, importing, and posting journals, including by spreadsheet. Record and Maintain AP Invoices (High, SA-P2P-0005) covers invoices, credit memos, and prepayments. Process Vendor Payments (High, SA-P2P-0006) covers payment runs, single payments, and voids and reissues.

Most transaction rules rank High alone, because finishing a theft usually takes more access. Fusion's payables flow adds a step of its own: a payment always settles an invoice, so our ruleset keeps Create and Maintain Vendor Master Data vs Process Vendor Payments (High, SOD-P2P-0001) at High. The Critical cases are where one person can finish the job. Record and Maintain Ad Hoc Payments (Critical, SA-TRE-0011) sets up a payee and pays it outside payables. Create and Maintain Vendor Banking Detail Master Data vs Approve AP Invoices (Critical, SOD-P2P-0028) lets a user redirect a supplier's payments and force-approve the invoice that triggers one.

The control for transactions is the business process: approvals, SoD, and review of what posted.

## Sensitive data

Sensitive data is about exposure. Fusion splits much of it into data security policies of its own, so the risk often sits in a "Data Access to" rule rather than a page privilege. Data Access to Employee Government IDs (Critical, SA-H2R-0055) and View Individual Vendor Tax IDs (Critical, SA-P2P-0030) are two examples. View Employee Bank Details (Critical, SA-H2R-0039) and Create and Maintain Customer Payment Instruments (Critical, SA-O2C-0002) cover bank and card details.

SoD conflicts don't fire on viewing alone, so the only place this risk shows up is a sensitive access rule. Watch the bulk exits: Export HCM Data in Bulk (Critical, SA-H2R-0040) can copy the whole workforce's identifiers, bank details, and pay in one extract.

The control for data is least privilege, plus watching extracts, reports, and integrations.

## What to do with the four areas

Run each area against its own control, in this order:

1. High-risk configuration first. Confirm who can change approval rules, security profiles, data access sets, and audit policies, and that change management covers each one.
2. Master data next. Confirm approval before first use for suppliers and supplier bank accounts, and that those objects are audited.
3. High-risk transactions. Check approvals on journals, invoices, and payments, and list everyone with ad hoc payment access.
4. Sensitive data. List who holds the "Data Access to" rules and the bulk extract and load rules, and cut anyone whose job doesn't need them.

For each area, expect the auditor to ask for the population of users, the approval behind their access, and evidence the control ran during the period. A clean transaction sample doesn't answer the question if nobody controlled the rules it depends on.

Our Fusion Cloud ruleset covers all four areas, and every rule carries its privileges, ranking, and reasoning. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
