```
Page 1 of sitemap.md. Route /. Written as the launch site: the software exists and works for several ERPs (Connor, Q-08 B, 2026-11-25).
[LAUNCH CHECK] = written as true at launch; prove it before publishing (proof-inventory.md, Launch gate). [TBD] = not decided yet.
Countersign is the placeholder name (W-0001). Proof IDs (P-xx) point to ../proof-inventory.md; theme numbers (T1 to T11) to ../buyer-research.md.
Rebuilt 2026-11-25 (W-0069, W-0073, W-0074): six problem rows, each "The problem" then "How we solve it"; generic stats lower down.
Wording follows the NetSuite Standard Ruleset's own field names (W-0074). "Entitlement" replaces "permission" site-wide (W-0071),
except where a vendor's own source is named. Never "accesses" (Connor). Lists of three or more take a comma before "and" (Connor).
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: Sensitive access and SoD reporting for ERP systems | Countersign

Meta description: Sensitive access and SoD reporting for ERP systems. Every finding traces to the user, role, and entitlement behind it, with its ranking and reason written down.

```
160 characters (standards 3.16). NetSuite-free (W-0044).
```

## Hero

Label: For internal audit, IT audit, and SOX teams

# Sensitive Access and SoD Reporting for ERP Systems

Every finding traces to the exact user, role, and entitlement behind it. [LAUNCH CHECK C-0057] Our software and consulting services turn insights into action, supporting your SOX program in reaching a stable state quickly and helping you build more effective internal controls. [LAUNCH CHECK C-0198]

Button: Book a Demo

Button: Get a Starter Pack

Graphic line: Secure Your ERP

Graphic line: Better IT General Controls

Graphic line: Stabilize Your SOX Program [LAUNCH CHECK C-0197]

```
Sub-line (Connor, 2026-12-03, W-0187): replaces "...with its risk ranking and reason written down for management and auditors." "Supporting your SOX program in reaching a stable state quickly" is Connor's wording (2026-12-14, W-0296; was "helping you achieve SOX compliance"); it carries claim C-0198 until proven. Graphic line C-0197 was "Reach SOX Compliance Faster" (W-0296). This updates the How It Works note's rule for the hero only.
Graphic lines: the three lines that fade in beside the settled lock (W-0141, docs/home-hero.md); real text, hidden at 900px and under.
h1: sensitive access first (Connor, 2026-11-25, W-0076; changes W-0046's wording). Sub-line: Connor's line, tightened (W-0069); answers T1 and T2. Proof: the finding screen and the rule fields further down.
"Get a Starter Pack" is in Title Case on every button and link (Connor, 2026-11-25, W-0074; changes W-0046's sentence case).
```

## The Access Control Problems We Solve

Seven problems that slow down audit, SOX, and security teams, and how we solve each one.

- **Reviewers Approve Access They Can't Judge:** every finding explains what the access allows, why it poses a risk, and its risk ranking. [LAUNCH CHECK C-0058]
- **Auditors Can't Rely on the Report:** every report carries an audit trail of the ruleset release and the data it read. [LAUNCH CHECK C-0059]
- **Rules Fall Behind the ERP:** a new ruleset release follows each ERP vendor release.
- **Too Many SoD Conflicts to Work Through:** we help you scope the conflicts that apply and map mitigating controls, so false positives drop out. [LAUNCH CHECK C-0060]
- **Slow Setup and Little Training:** full rulesets, training, and consulting hours from day one. [LAUNCH CHECK C-0061]
- **Every ERP Grants Access Its Own Way:** each Risk Analysis engine is built to report against an ERP's distinct access model. [LAUNCH CHECK C-0207]
- **Software That Finds Risks but Leaves You to Fix Them:** we consult with your team on fixing each risk. [LAUNCH CHECK C-0062]

Link: See More Details on the Problems We Solve

```
Summary of `pages/problems.md` (Connor, 2026-11-26, W-0103): the full rows, links, and proof notes moved there. Design:
"cross out and countersign". Six large problem lines on night; on first hover or keyboard focus a line is drawn through
the problem and the fix is written in beside it, like a countersignature, and the row stays signed (W-0104). Every fix is in the page's text at all times (screen
readers and search read it); touch screens and reduced motion show the struck-through problem and its fix, still. No
scroll-triggered motion (standards 3.18). Link goes to /solutions/problems. Proof for each line: see the matching row in
problems.md (P-04, P-03b, RPT-012, P-09, P-10, P-28 to P-30, P-07, P-13, OPS-006).
```

## What a Finding Looks Like

Each finding names the user, the role or roles that gave them access, the exact entitlements and access levels, an access description, a risk description, risk ranking, and more. Supportive analytics and clear reporting give management the ability to take action on the users, roles, and entitlements that matter most. [LAUNCH CHECK C-0063]

```
T1, T6, T9 (Connor's wording, 2026-11-25). Product screen: one SoD finding from a synthetic tenant (SEC-007). Mockup (W-0041):
a made-up "Record and Maintain Manual Journal Entries vs Approve Journal Entries" finding.
```

## What Every Access Report Includes

Every access risk report fits the way that ERP grants access and keeps the same core reporting fields from run to run, so control owners and auditors can compare results run after run. [LAUNCH CHECK C-0064]

- **Access Description:** what the access lets a person do
- **Risk Description:** what could go wrong if one person holds it
- **Risk Rank and Ranking Rationale:** Critical, High, Medium, or Low, and why
- **Entitlements and Minimum Access Level:** the exact entitlements behind the risk, and the lowest access level that carries it
- **Suggested Mitigating Controls:** what to put in place if the access can't be removed
- **Compliance Mapping and Financial Statement Assertions:** the frameworks and assertions each rule supports

A few rules from our NetSuite ruleset:

- Create and Maintain Purchase Orders vs Approve Purchase Orders
- Set Up and Maintain Workflows
- Set Up and Maintain Enabled Features
- Create and Maintain Vendor Master Data vs Process Vendor Payments
- Create and Maintain Vendor Banking Detail Master Data
- Record and Maintain Manual Journal Entries vs Approve Journal Entries
- Create and Maintain Customer Master Data vs Record and Maintain Credit Memos

Button: Get a Starter Pack

```
Heading and intro: Connor, 2026-11-25 (W-0077); "fits the way that ERP grants access" is backed by each ruleset's access model (P-29).
Replaces the interactive rule sample "Read the Rules Before You Buy" (Connor, 2026-11-25, W-0074: don't give away our IP).
Shows the fields (from the ruleset's Column Guide) and rule names only, in Title Case as the ruleset spells them. No
entitlement mappings, rationale, or mitigation text on the page; five full rules stay in the starter pack. The seven names
cover the same high-risk areas as before (W-0004): user and role administration; workflows; enabled features; payments;
vendor master data; journals; credit memos.
```

## How It Works

Two ways to bring in your data:

- **Connect by API:** Countersign reads users, roles, and entitlements straight from your ERP. [LAUNCH CHECK C-0065]
- **Upload an export:** export your ERP's users, roles, and entitlements and upload the file. [LAUNCH CHECK C-0066]

1. Bring in your users, roles, and entitlements by API or upload. [LAUNCH CHECK C-0067]
2. The software runs that system's ruleset and records the ruleset release and the data it read in the report's audit trail. [LAUNCH CHECK C-0068]
3. Each sensitive access and SoD finding comes back with its entitlements, role, owner, risk ranking, and reasoning.
4. Change a user's access, run it again, and track your progress, run after run. Every risk report and audit trail is preserved, giving you a clear record of remediation over time and the documentation to confidently address auditor requests. [LAUNCH CHECK C-0069]

Link: See the Report Audit Trail

```
W-0125 (Connor, 2026-11-27): ruleset and entitlement counts live on each system's datasheet, not the pages.
How It Works now links the Report Audit Trail (the site sells the software, not the mapping method).
```

```
Two options (Connor, 2026-11-25, W-0074). The API option is a new launch claim: DB-011 (upload vs API pull per ERP) and SEC-013
(connector credential security) must be built for each ERP the page implies; proof inventory's "Not yet: integrations" row
updated. "There's no connector to install" is cut, since an API option now exists.
Step 4 (W-0076): progress tracking across runs is RPT-010 (change tracking). "Toward SOX compliance" is progress, never a claim
that the tool makes a company SOX compliant or SOX ready (proof inventory, Not yet).
```

## Built for Every ERP

- **Ready** major ERPs mapped and ready to run, with new systems added regularly [LAUNCH CHECK C-0070]
- **Thorough** each vendor's published entitlement list reviewed, release by release [LAUNCH CHECK C-0071]
- **Next** running a system we haven't mapped? We'll onboard it with you as a design partner, with the software at a discounted rate. [Become a Design Partner](/erp-systems#design-partners)

Built to read any ERP's users, roles, and entitlements. Each system gets the same five steps, from the vendor's own published sources to a signed-off release.

Link: See the ERP Systems We Cover

```
Generic wording (Connor, 2026-12-03, W-0188): no counts or system names, since more systems may be mapped by launch; the second figure is Complete (full coverage), and the third pitches the Design Partner Offer: we onboard an unmapped system with the reader, software at a discount (Connor, 2026-12-03; terms in pricing.md, L-034). A systems hub graphic loops beside the row (W-0166 rules).
W-0073. Numbers are where we'll be at launch (W-0023). The 20,000+ entitlements stat is cut (W-0125): counts live on each
system's datasheet. Heading changed from "One Method for Every ERP" (the site sells the software). Product and ERP Systems drop "NetSuite's ruleset is ready today" too (W-0084).
Stat row: three plain figures with top rules, never cards (ban 2).
```

## Built by a Certified Internal Auditor

Connor Thompson holds the CIA, CISA, and CISSP certifications, built the mapping method, and approved the NetSuite release. He runs Countersign with Jorgen Mandl.

Every ruleset release is approved by a Certified Internal Auditor before it reaches your reports.

Link: Meet the Team

```
Proof: P-21, P-08 (the review-log line, P-05, is cut as internal process). The release sentence moved to the "Rules Fall Behind the ERP" row.
```

## 20 Key Access Risks, Checked Against Your Data

Send us user access reports from your ERP, and we'll run 20 key access risks from our premium ruleset against them. Then we walk you through the results on a 30-minute call: how many of your users and roles hold Critical and High risk access, and the users, roles, and entitlements behind 5 key SoD conflicts, with suggestions to clean them up. We delete your reports and results within 60 days. [LAUNCH CHECK C-0072]

Button: Get a Starter Pack

```
New starter pack model (Connor, 2026-11-25, W-0078): short form, then a secure upload link and a results call; replaces the
emailed five-rule pack (W-0004, W-0019). The form stays at four fields (ban 12). Launch check: the secure upload, the
60-day deletion job (form-data-retention.md, W-0082), and the privacy policy wording (PRV-015). NDA on request.
```

## Close

## See Your ERP's Access Risk in One Report

In 30 minutes, we show you the software and the reports it produces, learn where access risk and compliance hurt most for your team, and show how we'd help.

Button: Book a Demo

```
Connor's wording (2026-11-25), with "hurt" to agree with "access risk and compliance". 30 minutes (W-0024).
```
