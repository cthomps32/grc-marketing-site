# The Five Areas of SAP Concur Access to Control

**Status:** draft 2, 2026-11-27. Topic 3 of 5 (`articles/PLAN.md`), SAP Concur version. For the Countersign Resources page.
**Facts from:** SAP Concur Standard Ruleset v1.0, `systems/sap-concur/access-model.md`, and `articles/research.md`.

---

Sensitive access in SAP Concur falls into five key areas: master data, high-risk configurations, customization and development, high-risk transactions, and sensitive data. Concur is a spend system, not a general ledger, so the areas look a little different than in an ERP. Each one still goes wrong in its own way and needs its own kind of control.

## Master Data

In Concur, master data is mostly about who gets paid and who approves.

- **Vendors (Critical).** The invoice vendor list and, where the setup allows it, vendor bank details.
- **Employee profiles (High).** Each profile holds the user's approver and delegates, so changing it changes who approves that person's reports.
- **Account mapping (High).** Account codes decide how expenses post when they leave Concur for the ledger.

The control is approval before first use or a periodic review of changes by someone without the access. For employee profiles, that includes the approver and delegate fields, not only names and addresses.

## High-Risk Configurations

High-risk configurations let one person change how every report, invoice, or request is checked.

- **Configuration admin roles (Critical).** These manage policies, audit rules, expense types, and approval workflows.
- **Restricted configuration roles (Critical).** They can't change workflows, but they can add authorized approvers with any limit and switch off audit rules.
- **Travel policies and automated expense audit (High).** These decide which exceptions get flagged.

Watch the workflow settings too. One lets employees choose their own approvers, and another skips an approver's later steps once they've approved.

Settings get riskier when they sit with business access. We rank approver limit setup combined with expense approval higher than either alone, because one user could raise their own approval limit and then approve reports up to it.

## Customization and Development

Concur doesn't run custom code the way an ERP does, so in Concur this area is mostly integrations and data loads.

- **Stored integration passwords (Critical).** A user who can read or replace them can connect as the integration.
- **Partner applications (High).** An enabled partner app can read and change company data outside the screens and their checks.
- **Master data field mappings (High).** One mapping change applies to every record each sync loads, such as cost objects and employee details.
- **Integration bypasses (High).** Bypassing an obligation document lets it move on without the connected system's funds check.

For both high-risk configurations and customization, the control is change management: approval before the change, testing, and a review of what changed afterward. In ITGC terms this is program change, and that's where your auditor will look for it.

## High-Risk Transactions

Transactions are where reports are approved and money goes out.

- **Reimbursement and vendor payments (Critical)** control the accounts and batches that send company money out.
- **Expense report approval (High)** decides which reports get paid, including the processor step.
- **Cash advances and company cards (High)** cover money that goes out before any report.
- **Acting as other employees (High)** lets a proxy submit as someone else.

Approval risks rank High on their own, because getting paid usually takes a second piece of access. The Critical cases are SoD conflicts, like approving a report and controlling the account and batch that pay it. The control is the business process itself: approvals, the processor review, audit rules, and SoD.

## Sensitive Data

Concur holds employee records, travel profiles, receipts, and payment details. SoD conflicts don't catch viewing access by itself, so this risk only shows up when you look for sensitive access.

- **Employee records (High)** are visible to the read-only administrator roles.
- **Reimbursement payments and funding accounts (High)** show payees and employees' banking status.
- **Delegates who can view receipts** see another person's receipts.

The control is least privilege, plus watching exports and integrations.

## Where to Start

1. **High-risk configurations and customization.** One change here can switch off or bypass a key control for every user, which can lead to a deficiency in internal control over financial reporting (ICFR). Confirm who holds this access and that change management covers it.
2. **Master data.** Confirm vendor, vendor bank, and profile approver changes are approved before first use or periodically reviewed by someone without the access.
3. **High-risk transactions.** Keep access to high-risk transactions tight, and make sure approval workflows are in place where the risk calls for them.
4. **Sensitive data.** List who can view employee records, receipts, and payment details, and remove anyone whose job doesn't need it.

For each area, expect the auditor to ask for the population of users, the approval behind their access, and evidence that the control ran during the period.

Our software covers all five areas and shows each risk in plain terms, with its ranking and the reasoning behind it. [Book a demo](#) to see it.
