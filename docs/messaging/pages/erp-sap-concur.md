```
Page 4b of sitemap.md. Route /erp-systems/sap-concur. ERP Systems dropdown, Ready ERPs column (W-0087, W-0111). Launch-site copy (Q-08 B, W-0023). Base layout (count band
cut, W-0125), shared by all four ERP pages so they compare side by side. Access model lines summarize
articles/sap-concur/article-1-access-model.md (which cites the vendor's own docs); no article wording copied. The example
rule is one the article drafts already name: rule name, ID, and ranking only, no rationale or risk text (W-0102 spirit)
Each system page uses that system's own word for its smallest right (NetSuite and Business Central: permission;
Fusion Cloud: privilege; SAP Concur keeps entitlement), while general and ruleset talk says entitlement (W-0126).
[CONFIRM Connor is fine with rule names on the ERP pages, as on Product]. Re-check every fact against STATUS.md before
launch. No graphics (3D paused).
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: SAP Concur | Countersign

Meta description: Countersign's SAP Concur ruleset: sensitive access and SoD rules for Expense, Request, Invoice, and Travel, both editions, with groups and delegates in scope.

Layout: base (heading left, copy right) (W-0116)

## Hero

# Sensitive Access and SoD Reporting for SAP Concur

A full sensitive access and SoD ruleset for SAP Concur, mapped to every entitlement in the vendor's published sources for the release it covers, with every finding traced to the user, role, and entitlement behind it. [LAUNCH CHECK C-0046]

Button: Book a Demo

Button: Get a Starter Pack

## How SAP Concur Grants Access

In SAP Concur, one identity is shared across Expense, Request, Invoice, and Travel. SAP defines the roles and customers assign them, so a role works like a single entitlement, with no access levels. Groups decide where a role reaches, and delegates, proxies, and approver assignments let one person act with another's access.

```
Summarizes article 1 (SAP docs: entitlements and base roles, role code definitions, groups, delegates). Professional and Standard editions both covered (checkbox permissions treated as entitlements), per the article.
```

## What the Ruleset Covers

Sensitive access risks in system administration, development, configurations that affect controls, high-risk transactions, sensitive data, and master data, and SoD conflicts across expense, invoice, payment, IT administration, and other key business processes, in both the Professional and Standard editions. Groups show as the scope of each finding. [LAUNCH CHECK C-0047]

## One Rule, Explained

Create and Maintain Vendor Master Data vs Process Vendor Payments is ranked Critical. A user who holds both Invoice Vendor Manager and Invoice Payment Manager could set up a payee, or change a real vendor's bank details, and send the payment. [LAUNCH CHECK C-0048]

```
Rule, ID, ranking, and the two roles as named in articles/sap-concur/article-1-access-model.md. Concur has no ledger, treasury, or HR records (W-0103b), so the SoD areas differ from the other three.
```

## Each Release, Named

The SAP Concur Standard Ruleset v1.0 names the SAP Concur release it covers [TBD] and was approved by a Certified Internal Auditor. A new ruleset release follows each SAP Concur release, with notes on every rule that changed. [LAUNCH CHECK C-0049]

Link: See the Release Notes

## One Page to Forward

A one-page PDF with the ruleset's counts and what we offer for securing your SAP Concur environment, from reporting to consulting, ready to share with anyone on your team who wants a closer look.

Link: Download the SAP Concur Datasheet

```
PDF at website/assets/datasheets/sap-concur-datasheet.pdf, built 2026-11-27 from _tools/datasheets/ (W-0125). Counts read from the v1.0 client copy; re-check and rebuild the day the site goes live. Footer holds [TBD domain] and [TBD legal entity].
```

## How Your Data Gets In

Connect SAP Concur with a read-only integration role, or upload an export of its users, roles, and entitlements. Every report's audit trail records which way the data came in. [LAUNCH CHECK C-0050]

Link: See Integrations

## Read the Access Guide

Five short guides on how SAP Concur access works, what to control, and what to test in a user access review.

Link: See the SAP Concur Guides

```
Links to ERP Access Guides (W-0118). Guides are the article drafts in articles/.
```

## Close

## See SAP Concur Findings in a 30-Minute Demo

We show you the software and its reports in a demo environment built on made-up SAP Concur data, learn where access risk hurts most for your team, and explain how we'd help.

Button: Book a Demo
