# Results Call Decks: Free Access Risk Check

**Purpose:** the 20 key access risks for the free access risk check (W-0099, W-0103) and one internal PowerPoint deck per Ready ERP for the 30-minute results call. The decks are internal: shown on the call by screen share, never sent or posted.

**Built:** 2026-11-26, from the signed-off v1.0 client copies in `systems/<system>/ruleset-<system>-v1.0.xlsx` (read only). Picked by Connor in chat.

## Files

| File | What it is |
|---|---|
| `access-risk-check-results-netsuite.pptx` | NetSuite deck (NetSuite Standard Ruleset v1.0, NetSuite 2026.2) |
| `access-risk-check-results-sap-concur.pptx` | SAP Concur deck (SAP Concur Standard Ruleset v1.0, SAP Concur 2026.11) |
| `access-risk-check-results-fusion-cloud.pptx` | Oracle Fusion Cloud deck (Oracle Fusion Cloud Standard Ruleset v1.0, 26D) |
| `access-risk-check-results-business-central.pptx` | Business Central deck (Business Central Standard Ruleset v1.0, 29.2, W1) |
| `_source/build_results_decks.js` | Builds all four decks from the data file (pptxgenjs, plus the pptx skill's `apply_theme.js`) |
| `_source/deck_data.json` | Each ERP's 20 risks: rule name, ID, ranking, cycle, Risk Description, and Suggested Mitigating Controls, pulled from the v1.0 client copies |

Each deck has 11 slides: title; how the check works; results at a glance (four count placeholders); the 20 risks by business cycle; four risk slides with Users and Roles count placeholders; free check vs a plan; one user-level finding (synthetic data, SEC-007); and next steps. Speaker notes carry each risk's Risk Description from that ERP's ruleset.

Before each call, fill every `[#]` and the bracketed placeholders (company name, call date, presenter, deletion date). Rebuild the decks when a ruleset gets a new version (pull the data again, then run the script).

## The 20 key risks

Rule name first, ID beside it. NS = NetSuite, SC = SAP Concur, FC = Oracle Fusion Cloud, BC = Business Central. Each ERP shows its own rule name in its deck (for example "Administer Roles / Permission Sets" in BC).

### Sensitive access (12)

| # | Rule name (ID) | NS | SC | FC | BC |
|---|---|---|---|---|---|
| 1 | Administer Users (SA-ADM-0001) | Critical | Critical | Critical | Critical |
| 2 | Administer Roles (SA-ADM-0002) | Critical | Critical | Critical | Critical |
| 3 | Set Up and Maintain Workflows (SA-CFG-0001) | Critical | Critical | Critical | Critical |
| 4 | Set Up and Maintain Keys, Certificates, and API Secrets (SA-DEV-0006) | Critical | Critical | Critical | Critical |
| 5 | Purge Archived Transactions (SA-GEN-0003) | High | High | High | High |
| 6 | Create and Maintain Vendor Master Data (SA-P2P-0001) | Critical | Critical | High | High |
| 7 | Create and Maintain Vendor Banking Detail Master Data (SA-P2P-0002) | Critical | stand-in | Critical | Critical |
| 8 | Process Vendor Payments (SA-P2P-0006) | High | Critical | High | High |
| 9 | Create and Maintain Company Bank Details (SA-TRE-0009) | Critical | stand-in | Critical | Critical |
| 10 | Record and Maintain Manual Journal Entries (SA-R2R-0001) | High | stand-in | High | High |
| 11 | Manage Accounting Periods (SA-R2R-0003) | High | stand-in | High | High |
| 12 | View and Maintain Employee SSNs and Government IDs (SA-H2R-0001) | Critical | stand-in | Critical | Critical |

### SoD conflicts (8)

| # | Conflict name (ID) | NS | SC | FC | BC |
|---|---|---|---|---|---|
| 13 | Create and Maintain Vendor Master Data vs Process Vendor Payments (SOD-P2P-0001) | Critical | Critical | High | Critical |
| 14 | Create and Maintain Vendor Banking Detail Master Data vs Process Vendor Payments (SOD-P2P-0002) | Critical | stand-in | Critical | Critical |
| 15 | Record and Maintain AP Invoices vs Process Vendor Payments (SOD-P2P-0003) | High | Critical | High | High |
| 16 | Record and Maintain Purchase Orders vs Record and Maintain Goods and Services Receipts vs Record and Maintain AP Invoices (SOD-P2P-0004) | Critical | Critical | Critical | Critical |
| 17 | Create and Maintain Vendor Master Data vs Record and Maintain AP Invoices (SOD-P2P-0005) | High | High | High | High |
| 18 | Administer Users vs Administer Roles (SOD-ADM-0001) | High | High | High | High |
| 19 | Record and Maintain Manual Journal Entries vs Approve Journal Entries (SOD-R2R-0001) | Critical | stand-in | High | stand-in |
| 20 | Record and Maintain Manual Journal Entries vs Manage Accounting Periods (SOD-R2R-0002) | High | stand-in | High | High |

### Stand-ins (no close match in that ERP)

SAP Concur has no general ledger, treasury, or HR records. Its vendor bank details are part of Create and Maintain Vendor Master Data (SA-P2P-0001), which is already slot 6.

| Slot | ERP | Stand-in (ID) | Ranking |
|---|---|---|---|
| 7 | SC | Process Expense Reimbursement Payments / Expense Pay (SA-E2R-0027) | Critical |
| 9 | SC | View Expense Reimbursement Payments and Funding Accounts / Expense Pay (SA-E2R-0028) | High |
| 10 | SC | Set Up and Maintain Account Mapping and Posting Rules / Account Codes (SA-R2R-0006) | High |
| 11 | SC | Set Up and Maintain Expense Approver Limits and Audit Rules / Restricted Configuration (SA-CFG-0025) | Critical |
| 12 | SC | Act as Other Employees in Expense / Proxy Logon (SA-E2R-0015) | High |
| 14 | SC | Submit Own Expense Reports vs Approve Expense Reports (SOD-E2R-0020) | High |
| 19 | SC | Record and Maintain AP Invoices vs Approve AP Invoices (SOD-P2P-0013) | High |
| 20 | SC | Submit Own Expense Reports vs Approve Expense Reports for Accounting / Process Expense Reports (SOD-E2R-0019) | High |
| 19 | BC | Record and Maintain Manual Journal Entries vs Set Up and Maintain User Posting Dates and Approval Limits (SOD-R2R-0018) | Critical |

Business Central has no Approve Journal Entries rule: it approves journals through workflows and approval limits.

## Grouping in the decks

NetSuite, Fusion Cloud, and Business Central: Procure to Pay; Treasury and Cash; Record to Report; Hire to Retire; IT and Access Administration (ADM, CFG, DEV, and GEN). SAP Concur: Procure to Pay; Record to Report; Expense to Reimburse; IT and Access Administration.
