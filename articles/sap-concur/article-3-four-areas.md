# The four areas of SAP Concur access to control

**Status:** draft 1, 2026-11-26. Topic 3 of 5 (`articles/PLAN.md`), SAP Concur version. For the Countersign Resources page.
**Facts from:** SAP Concur Standard Ruleset v1.0 (2026.11), `systems/sap-concur/access-model.md`, and `articles/research.md`.

---

Picture an expense approval that tests clean all year. Every sampled report has an approver, and none approved their own. Then you ask who can make someone an authorized approver, or raise a limit, and find a Restricted configuration role nobody reviews because it sounds limited. The approval was fine. The setup that decides who approves wasn't controlled.

That's why sensitive access in SAP Concur is worth sorting into four areas: master data, high-risk configuration, high-risk transactions, and sensitive data. Concur is a spend system, not a general ledger, so the areas look a little different. Each still goes wrong in its own way and needs its own kind of control.

## Master data

In Concur, master data is mostly about who gets paid and who approves. Create and Maintain Vendor Master Data (Critical, SA-P2P-0001) covers the Invoice vendor master list and, where the invoice group allows it, vendor bank details. Administer User Profiles and Delegates (High, SA-ADM-0011) covers employee profiles, which hold each user's approver and delegates. Changing a profile changes who approves that person's reports. Set Up and Maintain Account Mapping and Posting Rules (High, SA-R2R-0006) covers account codes, which decide how expenses post when they leave Concur for the ledger.

The control for master data is approval before first use, plus a review of changes by someone without the access. For employee profiles, that includes the approver and delegate fields, not only names and addresses.

## High-risk configuration

Configuration is where one person can change how every report, invoice, or request is checked. Set Up and Maintain Workflows (Critical, SA-CFG-0001) covers the configuration admin roles, which manage policies, audit rules, expense types, and approval workflows. Set Up and Maintain Expense Approver Limits and Audit Rules (Critical, SA-CFG-0025) and Set Up and Maintain Invoice Approver Limits and Audit Rules (Critical, SA-CFG-0057) cover the Restricted twins. They can't change workflows, but they can add authorized approvers with any limit and switch off audit rules. Set Up and Maintain Travel Policies (High, SA-CFG-0027) and Set Up and Maintain Automated Expense Audit (High, SA-CFG-0028) cover the travel policies and the automated audit that flags exceptions.

Watch the workflow settings too. One lets employees choose their own approvers, and another skips an approver's later steps once they've approved ([SAP](https://help.sap.com/docs/CONCUR_EXPENSE/bb83754b1c5541808d50c09901e11475/13a30b410ebb49c69df1317229a7aae8.html)).

Our ruleset treats settings as a multiplier when they meet a business side. Set Up and Maintain Expense Approver Limits and Audit Rules vs Approve Expense Reports Within a Limit (Critical, SOD-E2R-0047) lets one user raise their own approval limit and then approve reports up to it.

The control here is change management: approval before the change, testing, and a review of what changed. Several configuration admin roles are mainly for SAP Concur staff ([SAP](https://developer.concur.com/api-reference/user-provisioning/spend/v4.spend-role-code-definition.html)), so a customer user holding one is worth a question.

## High-risk transactions

Transactions are where reports are approved and money goes out. Approve Expense Reports (High, SA-E2R-0010), Approve Expense Reports Within a Limit (High, SA-E2R-0011), and Approve Expense Reports for Accounting (High, SA-E2R-0001), the processor step, decide which reports get paid. Process Expense Reimbursement Payments (Critical, SA-E2R-0027) and Process Vendor Payments (Critical, SA-P2P-0006) cover the payments themselves. Issue and Manage Cash Advances (High, SA-E2R-0023) and Administer Company Cards (High, SA-E2R-0024) cover money that goes out before any report.

Proxies and delegates belong here too, because they let one person submit as another. Act as Other Employees in Expense (High, SA-E2R-0015) is the proxy case.

The Critical cases are where one person can finish the job. Process Expense Reimbursement Payments vs Approve Expense Reports (Critical, SOD-E2R-0030) lets one user approve a report and control the account and batch that pay it.

The control for transactions is the business process: approvals, the processor review, audit rules, and SoD.

## Sensitive data

Concur holds employee records, travel profiles, receipts, and payment details. View User Accounts and Employee Records (High, SA-ADM-0016) covers the read-only administrator roles. View Expense Reimbursement Payments and Funding Accounts (High, SA-E2R-0028) covers Reimbursement Auditor, which sees payees and employees' banking status. Delegates with Can View Receipts see another person's receipts ([SAP](https://help.sap.com/docs/CONCUR_EXPENSE/85f3db6f3c5945fe8414a08fc5f9e3fc/c42ba7f351c310159a18b9e6d3599f3a.html)).

SoD conflicts don't fire on viewing alone, so the only place this risk shows up is a sensitive access rule. Watch the exits too: Purge Archived Transactions (High, SA-GEN-0003) and the extract roles that send data out to payroll and the ledger.

The control for data is least privilege, plus watching exports and integrations.

## What to do with the four areas

Run each area against its own control, in this order:

1. High-risk configuration first. Confirm who holds the configuration admin roles and their Restricted twins, and check the workflow settings for self-chosen approvers.
2. Master data next. Confirm approval of vendor and vendor bank changes, and review changes to approver and delegate fields on profiles.
3. High-risk transactions. Check that approvers and processors are independent of payments, and list every proxy logon role.
4. Sensitive data. List who can view employee records, receipts, and payment details, and cut anyone whose job doesn't need it.

For each area, expect the auditor to ask for the population of users, the approval behind their access, and evidence the control ran during the period. A clean approval sample doesn't answer the question if nobody controlled who could set the approvers.

Our SAP Concur ruleset covers all four areas, and every rule carries its roles, ranking, and reasoning. Good software running a ruleset you can read gets you to clean, testable access, and on your way to a faster SOX cycle. [Book a demo](#).
