```
Page 3 of sitemap.md. Route /product/how-we-build-rulesets (was /how-we-map, W-0139). Renamed from How We Map (W-0134): full name on the h1 and title, How We Build Rulesets in menus. Our real product demo until the app exists (PLAN section 4).
Describe the method in plain words. Never publish the playbook, the scripts, review log entries, or file paths.
Facts are NetSuite's (P-01 to P-13); other systems follow the same method (P-13). The 57 open points stay off the site (Connor, Q-05 C).
Aligned with Home's decisions 2026-11-25 (W-0084): the access model and view-only rule, the ruleset's own field names (W-0074),
the audit trail, and the design partner offer. No rule detail on the page, to protect our IP (W-0074, W-0084).
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: How We Build Sensitive Access and SoD Rulesets | Countersign

Meta description: How we build an ERP ruleset: deep research into the vendor's entitlement sources, defined access levels, a written reason for every rule, and a signed release.

## Hero

# How We Build Sensitive Access and SoD Rulesets

Five steps, the same for every ERP we map, from the vendor's own entitlement sources to a signed-off release. Here's each step as we ran it for NetSuite.

Button: Book a Demo

## 1. Build the Entitlement List from the Vendor's Sources

We start from what the vendor publishes, never from a sample account. For NetSuite that meant three Oracle sources: the permissions usage worksheet, the Permission Names and IDs page, and the SuiteCloud SDK permission list. Where they disagree, the list records which source says what.

## 2. Define How the ERP Grants Access

Each ruleset defines how an ERP grants access within its own access model, covering users, roles, entitlements, access levels, and restrictions. Because an entitlement's risk depends on what its access level allows, we define exactly what each level lets a user do. That gives every rule the same meaning across the ERP's access model.

```
Proof: P-29 (Access Model tab). The "Edit or Full" example and the view-only line came out (Connor, 2026-11-27), so the old [CONFIRM] on NetSuite's level names is gone.
```

## 3. Write Each Sensitive Access and SoD Rule

Each sensitive access rule names the entitlements and the minimum access level that carries the risk, with an access description, a risk description, its risk rank, and a ranking rationale. Each SoD conflict pairs two of those rules and gets its own risk description, risk rank, and ranking rationale.

## 4. Check Every Rule Before Release

A validator and our own review process check every rule before a new ruleset release ships.

```
The review log stays internal (Connor, 2026-11-26, W-0093): no log, entry count, or open-question wording on the site.
```

## 5. Sign Off

A Certified Internal Auditor reviews every ruleset and approves it before it's released.

```
P-08. The freeze and checksum detail came out (Connor, 2026-11-27).
```

## Consistent Core Fields in Every Risk Report

Every report is built on a ruleset written for that system and keeps the same core fields from run to run, so control owners and auditors get a consistent, actionable report they can compare over time.

- **Access Description:** what the access lets a person do
- **Risk Description:** what could go wrong if one person holds it
- **Risk Rank and Ranking Rationale:** Critical, High, Medium, or Low, and why
- **Entitlements and Minimum Access Level:** the exact entitlements behind the rule, and the lowest level that carries the risk
- **Suggested Mitigating Controls:** what to put in place if the access can't be removed
- **Compliance Mapping and Financial Statement Assertions:** the frameworks and assertions each rule supports

```
Same list as Home's "What Every Access Report Includes" (W-0074, P-31). Replaces the planned full rule example: no
entitlement mappings, rationale, or mitigation text on the page (Connor, 2026-11-25, W-0084).
```

## From Ruleset to Report

The software compares your ERP's access data to the ruleset and produces a risk report. Each report's audit trail records the ruleset release used, the data read, and how many users, roles, and entitlements that data held, so testers can tie the report back to the ERP. [LAUNCH CHECK C-0073]

```
RPT-012, with PRD-019 (W-0070, W-0086). Formerly "run record"; renamed "audit trail" (W-0124).
```

## A New Release for Every Vendor Release

Each ruleset names the vendor release it covers. For example, NetSuite v1.0 covers NetSuite 2026.2, and the next release will follow Oracle's 2027.1 release, with notes on every rule that changed.

## Mapping a System We Don't Cover Yet

Design partners help us map their system and get 50% off their first year of the software and 20% off their second, on a two-year term. [CONFIRM terms with Jorgen, L-034] [LAUNCH CHECK C-0074]

Link: See the Design Partner Terms

```
P-19, W-0025. Link goes to /pricing#design-partners.
```

## Close

## See the Software Run a Ruleset

A 30-minute demo of the software running a ruleset: the findings, the management summary, and the audit trail behind every report.

Button: Book a Demo
