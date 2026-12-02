```
Page 4a of sitemap.md. Route /erp-systems/netsuite. ERP Systems dropdown, Ready ERPs column (W-0087, W-0111). Launch-site copy (Q-08 B, W-0023). Base layout (count band
cut, W-0125), shared by all four ERP pages so they compare side by side. Access model lines summarize
articles/netsuite/article-1-access-model.md (which cites the vendor's own docs); no article wording copied. The example
rule is one the article drafts already name: rule name, ID, and ranking only, no rationale or risk text (W-0102 spirit)
Each system page uses that system's own word for its smallest right (NetSuite and Business Central: permission;
Fusion Cloud: privilege; SAP Concur keeps entitlement), while general and ruleset talk says entitlement (W-0126).
[CONFIRM Connor is fine with rule names on the ERP pages, as on Product]. Re-check every fact against STATUS.md before
launch. No graphics (3D paused).
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: Oracle NetSuite | Countersign

Meta description: Countersign's NetSuite ruleset: sensitive access and SoD reporting mapped to every NetSuite permission and access level, covering NetSuite 2026.2.

Layout: base (heading left, copy right) (W-0116)

## Hero

# Sensitive Access and SoD Reporting for Oracle NetSuite

A full sensitive access and SoD ruleset for NetSuite, mapped to every permission in the vendor's published sources for the release it covers, with every finding traced to the user, role, and permission behind it. [LAUNCH CHECK C-0031]

Button: Book a Demo

Button: Get a Starter Pack

## How NetSuite Grants Access

In NetSuite, any employee, vendor, partner, or customer record with access turned on is a user. Access comes from permissions at View, Create, Edit, or Full, bundled into roles, and a person can hold several roles and switch between them. So the ruleset reads what each user can do across all of their roles, at the level each permission is granted.

```
Summarizes article 1 (Oracle docs: Give Access, permission levels, Change Roles). Global permissions and restrictions are in the access model (P-29) but not named here.
```

## What the Ruleset Covers

Sensitive access risks in system administration, development, configurations that affect controls, high-risk transactions, sensitive data, and master data, and SoD conflicts across procure to pay, order to cash, record to report, IT administration, and other key business cycles. [LAUNCH CHECK C-0032]

## One Rule, Explained

Create and Maintain Vendor Master Data vs Process Vendor Payments is ranked Critical: one person could set up a payee and pay it. The ruleset checks every role and global permission a user holds, so a conflict split across two roles still shows. Role analysis also flags any role that holds both sides on its own, so you can clean that role up. [LAUNCH CHECK C-0033] [LAUNCH CHECK C-0034]

```
Rule, ID, and ranking as named in articles/netsuite/article-1-access-model.md. SoD areas: [CONFIRM against the v1.0 SoD tab's cycles].
```

## Each Release, Named

The NetSuite Standard Ruleset v1.0 covers NetSuite 2026.2 and was approved by a Certified Internal Auditor. The next ruleset release follows Oracle's NetSuite 2027.1 release, with notes on every rule that changed.

Link: See the Release Notes

## One Page to Forward

A one-page PDF with the ruleset's counts and what we offer for securing your NetSuite environment, from reporting to consulting, ready to share with anyone on your team who wants a closer look.

Link: Download the NetSuite Datasheet

```
PDF at website/assets/datasheets/netsuite-datasheet.pdf, built from _tools/datasheets/ (W-0122). True-today claims only (P-01 to P-03b, P-07 to P-10, P-28, P-29, P-31); its footer holds [TBD domain] and [TBD legal entity]. Re-check the counts against STATUS.md and rebuild it the day the site goes live.
```

## How Your Data Gets In

Connect NetSuite with a read-only integration role, or upload an export of its users, roles, and permissions. Every report's audit trail records which way the data came in. [LAUNCH CHECK C-0035]

Link: See Integrations

## Read the Access Guide

Five short guides on how NetSuite access works, what to control, and what to test in a user access review.

Link: See the NetSuite Guides

```
Links to ERP Access Guides (W-0118). Guides are the article drafts in articles/.
```

## Close

## See NetSuite Findings in a 30-Minute Demo

We show you the software and its reports in a demo environment built on made-up NetSuite data, learn where access risk hurts most for your team, and explain how we'd help.

Button: Book a Demo
