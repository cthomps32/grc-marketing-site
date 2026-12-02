```
Page 4d of sitemap.md. Route /erp-systems/business-central. ERP Systems dropdown, Ready ERPs column (W-0087, W-0111). Launch-site copy (Q-08 B, W-0023). Base layout (count band
cut, W-0125), shared by all four ERP pages so they compare side by side. Access model lines summarize
articles/business-central/article-1-access-model.md (which cites the vendor's own docs); no article wording copied. The example
rule is one the article drafts already name: rule name, ID, and ranking only, no rationale or risk text (W-0102 spirit)
Each system page uses that system's own word for its smallest right (NetSuite and Business Central: permission;
Fusion Cloud: privilege; SAP Concur keeps entitlement), while general and ruleset talk says entitlement (W-0126).
[CONFIRM Connor is fine with rule names on the ERP pages, as on Product]. Re-check every fact against STATUS.md before
launch. No graphics (3D paused).
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: Microsoft Dynamics 365 Business Central | Countersign

Meta description: Countersign's Business Central ruleset: sensitive access and SoD rules built from Microsoft's published permission sets, with licenses and companies in scope.

Layout: base (heading left, copy right) (W-0116)

## Hero

# Sensitive Access and SoD Reporting for Microsoft Dynamics 365 Business Central

A full sensitive access and SoD ruleset for Business Central, mapped to every permission in the vendor's published sources for the release it covers, with every finding traced to the user, role, and permission behind it. [LAUNCH CHECK C-0019]

Button: Book a Demo

Button: Get a Starter Pack

## How Business Central Grants Access

In Business Central, a user's access is the sum of their license, every permission set that reaches them, and the company on each assignment, where a blank company means every company. The smallest right is one object plus an action, such as Read or Insert, and each action is granted on its own.

```
Summarizes article 1 (Microsoft docs: granular permissions, licenses and entitlements, permissions on database objects).
```

## What the Ruleset Covers

Sensitive access risks in system administration, development, configurations that affect controls, high-risk transactions, sensitive data, and master data, and SoD conflicts across procure to pay, order to cash, record to report, IT administration, and other key business cycles. The license caps what a permission set grants, and the company shows as the scope of each finding. [LAUNCH CHECK C-0020]

## One Rule, Explained

Create and Maintain Vendor Banking Detail Master Data is ranked Critical and fires at Read, since Read on the Vendor Bank Account table shows the account numbers vendor payments go to. Reports show the permission sets behind each finding, but matching happens on the objects they reach, so a renamed set can't hide a risk. Role analysis also flags any permission set that holds both sides of an SoD conflict on its own. [LAUNCH CHECK C-0021] [LAUNCH CHECK C-0022]

```
Rule, ID, ranking, and the Read case as named in articles/business-central/article-1-access-model.md. SoD areas: [CONFIRM against the v1.0 SoD tab].
```

## Each Release, Named

The Business Central Standard Ruleset v1.0 names the Business Central release it covers [TBD, built from 29.2 (W1)] and was approved by a Certified Internal Auditor. A new ruleset release follows each Business Central release, with notes on every rule that changed. [LAUNCH CHECK C-0023]

Link: See the Release Notes

## One Page to Forward

A one-page PDF with the ruleset's counts and what we offer for securing your Business Central environment, from reporting to consulting, ready to share with anyone on your team who wants a closer look.

Link: Download the Business Central Datasheet

```
PDF at website/assets/datasheets/business-central-datasheet.pdf, built 2026-11-27 from _tools/datasheets/ (W-0125). Counts read from the v1.0 client copy; re-check and rebuild the day the site goes live. Footer holds [TBD domain] and [TBD legal entity].
```

## How Your Data Gets In

Connect Business Central with a read-only integration role, or upload an export of its users, roles, and permissions. Every report's audit trail records which way the data came in. [LAUNCH CHECK C-0024]

Link: See Integrations

## Read the Access Guide

Five short guides on how Business Central access works, what to control, and what to test in a user access review.

Link: See the Business Central Guides

```
Links to ERP Access Guides (W-0118). Guides are the article drafts in articles/.
```

## Close

## See Business Central Findings in a 30-Minute Demo

We show you the software and its reports in a demo environment built on made-up Business Central data, learn where access risk hurts most for your team, and explain how we'd help.

Button: Book a Demo
