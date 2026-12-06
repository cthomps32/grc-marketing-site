```
Page 4c of sitemap.md. Route /erp-systems/fusion-cloud. ERP Systems dropdown, Ready ERPs column (W-0087, W-0111). Launch-site copy (Q-08 B, W-0023). Base layout (count band
cut, W-0125), shared by all four ERP pages so they compare side by side. Access model lines summarize
articles/fusion-cloud/article-1-access-model.md (which cites the vendor's own docs); no article wording copied. The example
rule is one the article drafts already name: rule name, ID, and ranking only, no rationale or risk text (W-0102 spirit)
Each system page uses that system's own word for its smallest right (NetSuite and Business Central: permission;
Fusion Cloud: privilege; SAP Concur keeps entitlement), while general and ruleset talk says entitlement (W-0126).
[CONFIRM Connor is fine with rule names on the ERP pages, as on Product]. Re-check every fact against STATUS.md before
launch. No graphics (3D paused).
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: Oracle Fusion Cloud | Countersign

Meta description: Countersign's Oracle Fusion Cloud ruleset: sensitive access and SoD rules written on privileges, read through the full role hierarchy and data security.

Layout: base (heading left, copy right) (W-0116)

## Hero

# Sensitive Access and SoD Reporting for Oracle Fusion Cloud

A full sensitive access and SoD ruleset for Fusion Cloud, mapped to every privilege in the vendor's published sources for the release it covers, with every finding traced to the user, role, and privilege behind it. [LAUNCH CHECK C-0025]

Button: Book a Demo

Button: Get a Starter Pack

## How Fusion Cloud Grants Access

In Oracle Fusion Cloud, access always comes through roles: job and abstract roles inherit duty roles, which hold the privileges, sometimes several levels deep. Privileges have no access levels; the action is in the name, such as Create Supplier. Data security then decides which records a role reaches, by business unit, ledger, and other security contexts.

```
Summarizes article 1 (Oracle docs: role types, aggregate privileges, data security policies, data access sets).
```

## What the Ruleset Covers

Sensitive access risks in system administration, development, configurations that affect controls, high-risk transactions, sensitive data, and master data, and SoD conflicts across procure to pay, order to cash, record to report, treasury, expenses, HR, IT administration, and other key business cycles, written on entitlements that group privileges into one business action each. Data access shows as the scope of each finding. [LAUNCH CHECK C-0026]

## One Rule, Explained

Create and Maintain Vendor Banking Detail Master Data vs Process Vendor Payments is ranked Critical: one person could change where a supplier's money goes and send it. Reports show the roles behind each finding, but matching happens at the privilege and data security policy level, so a copied or renamed role can't hide a conflict. Role analysis also flags any role that holds both sides on its own. [LAUNCH CHECK C-0027] [LAUNCH CHECK C-0028]

```
Rule, ID, and ranking as named in articles/fusion-cloud/article-1-access-model.md. Coverage list from the ERP Systems tile (erp-systems.md). W-0130: covers line now uses the six sensitive access areas like the other pages; checked against the v1.0 SA tab, each area has rules (W-0286); role analysis (PRD-011) is a launch check.
```

## Each Release, Named

The Oracle Fusion Cloud Standard Ruleset v1.0 covers Fusion Cloud 26D and was approved by a Certified Internal Auditor. A new ruleset release follows each Fusion release, with notes on every rule that changed. [LAUNCH CHECK C-0029]

Link: See the Release Notes

## One Page to Forward

A one-page PDF with the ruleset's counts and what we offer for securing your Fusion Cloud environment, from reporting to consulting, ready to share with anyone on your team who wants a closer look.

Link: Download the Fusion Cloud Datasheet

```
PDF at website/assets/datasheets/fusion-cloud-datasheet.pdf, built 2026-11-27 from _tools/datasheets/ (W-0125). Counts read from the v1.0 client copy; re-check and rebuild the day the site goes live. Footer holds [TBD domain] and [TBD legal entity].
```

## How Your Data Gets In

Connect Fusion Cloud with a read-only integration role, or upload an export of its users, roles, and privileges. Every report's audit trail records which way the data came in. [LAUNCH CHECK C-0030]

Link: See Integrations

## Read the Access Guide

Five short guides on how Fusion Cloud access works, what to control, and what to test in a user access review.

Link: See the Fusion Cloud Guides

```
Links to ERP Access Guides (W-0118). Guides are the article drafts in articles/.
```

## Close

## See Fusion Cloud Findings in a 30-Minute Demo

We show you the software and its reports in a demo environment built on made-up Fusion Cloud data, learn where access risk hurts most for your team, and explain how we'd help.

Button: Book a Demo
