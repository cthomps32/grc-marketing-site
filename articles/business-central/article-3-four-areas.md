# The four areas of Business Central access to control

**Status:** draft 1, 2026-11-26. Topic 3 of 5 (`articles/PLAN.md`), Business Central version. For the Countersign Resources page.
**Facts from:** Business Central Standard Ruleset v1.0 (release 29.2, W1), `systems/business-central/access-model.md`, and `articles/research.md`.

---

Picture a journal approval workflow that tests clean all year. Every sampled entry was approved, and no approver approved their own. Then you check User Setup and find a user whose posting dates run wider than the company's, set by someone who can also post journals. The workflow was fine. The window around it wasn't controlled.

That's why sensitive access in Business Central is worth sorting into four areas: master data, high-risk configuration, high-risk transactions, and sensitive data. Each goes wrong in its own way and needs its own kind of control.

## Master data

Master data is the baseline every transaction runs on. In Business Central, the risk is often split across tables. Create and Maintain Vendor Master Data (High, SA-P2P-0001) covers the vendor card and remit-to addresses. It's High, not Critical, because the worldwide vendor card holds no government ID and paying a vendor still needs payment access. The bank details sit in their own table, under Create and Maintain Vendor Banking Detail Master Data (Critical, SA-P2P-0002).

Create and Maintain Chart of Accounts (High, SA-R2R-0005) covers account type and totaling, which decide where a balance shows in the statements. A new account can hold entries nobody watches. Create and Maintain Company Bank Details (Critical, SA-TRE-0009) covers the company's own bank accounts. Create and Maintain Employee Records (Critical, SA-H2R-0002) covers the employee card, which holds the bank account employee payments use.

The control for master data is approval before first use, plus a review of changes by someone without the access. That review needs a source, and the change log records only the tables and fields you set it up for ([Microsoft](https://learn.microsoft.com/dynamics365/business-central/across-log-changes)). Confirm the vendor, bank, and employee tables are on it.

## High-risk configuration

Configuration is where one person can change how controls behave for everyone, or for themselves.

Set Up and Maintain User Posting Dates and Approval Limits (Critical, SA-CFG-0059) is the one to start with. A user's posting dates in User Setup overrule the company's ([Microsoft](https://learn.microsoft.com/dynamics365/business-central/finance-how-specify-posting-periods)), and the same table holds their approval limits. Set Up and Maintain Workflows (Critical, SA-CFG-0001) covers the approvals themselves. Set Up and Maintain Auto-Generated Numbers (High, SA-CFG-0014) covers number series: allowing manual numbers or resetting a series lets documents skip, repeat, or break sequence. Set Up and Maintain Change Log and Field Monitoring (Critical, SA-CFG-0063) decides what the audit trail records at all.

Our ruleset treats settings as a multiplier when they meet a business side. Record and Maintain Manual Journal Entries vs Set Up and Maintain User Posting Dates and Approval Limits (Critical, SOD-R2R-0018) starts from the journal side's High and moves up one level, because the user could lift their own posting date lock at close.

The control here is change management: approval before the change, testing outside production, and a review of the change log afterward. Most of these rules sit under program change in ITGC terms.

## High-risk transactions

Transactions are where money moves and the ledger changes. Record and Maintain Manual Journal Entries (High, SA-R2R-0001) covers the general journal, which in Business Central can also pay vendors through the payment journal. Process Vendor Payments (High, SA-P2P-0006) covers payment files and credit transfers.

Then come the direct changes. Change General Ledger Entries Directly (High, SA-R2R-0052) and Change Vendor Ledger Entries Directly (High, SA-P2P-0114) cover writing to ledger tables outside posting. Normal posting reaches them indirectly and isn't flagged. Direct access skips every control posting runs.

Bulk paths need a look too. Import Records in Bulk (High, SA-DEV-0002) covers configuration packages. Bulk Import with Custom Scripts and Workflows Switched Off (High, SA-DEV-0001) covers the Skip Table Triggers option, which writes records without the checks the tables' own code runs.

Most transaction rules rank High alone. The Critical cases are the conflicts. Create and Maintain Vendor Master Data vs Record and Maintain Manual Journal Entries (Critical, SOD-P2P-0102) lets one user create a payee and pay it through the payment journal.

The control for transactions is the business process: approvals, SoD, and review of what posted.

## Sensitive data

Sensitive data is about exposure, and Read is often enough. SoD conflicts don't fire on Read alone, so the only place this risk shows up is a sensitive access rule.

Business Central has no field-level security ([Power Platform community](https://community.powerplatform.com/article/KA-24183)), so a user who can read a table reads every field on it. View and Maintain Employee SSNs and Government IDs (Critical, SA-H2R-0001) is a good example: the employee table holds the rest of each employee's record too. View and Maintain Resource Records (Critical, SA-PRJ-0053) catches the same field on resource cards, which is easy to miss because resources look like project setup. Create and Maintain Customer Payment Instruments (Critical, SA-O2C-0002) shows customer bank details at Read.

The control for data is least privilege, plus watching the exits: Export Lists and Search Results (Medium, SA-GEN-0001), Excel export, and API and integration access.

## What to do with the four areas

Run each area against its own control, in this order:

1. High-risk configuration first. Confirm who can edit User Setup, workflows, number series, and the change log, and that change management covers each one.
2. Master data next. Confirm approval before first use for vendors, vendor bank accounts, and customers, and that the change log covers those tables.
3. High-risk transactions. Check approvals on journals and payments, and list everyone with direct write access to ledger entry tables.
4. Sensitive data. List who can read employee, resource, and bank tables, and cut anyone whose job doesn't need it.

For each area, expect the auditor to ask for the population of users, the approval behind their access, and evidence the control ran during the period. A clean transaction sample doesn't answer the question if nobody controlled the setting it depends on.

Our Business Central ruleset covers all four areas, and every rule carries its objects, ranking, and reasoning. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
