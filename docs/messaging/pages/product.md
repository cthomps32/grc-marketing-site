```
Page 2 of sitemap.md. Route /product. Launch-site copy (Q-08 B). ERP-agnostic framing, four ERPs ready at launch (W-0073,
W-0084). SA and SoD reporting launch first (Q-09 C); access reviews follow, so that section ships only once it's built.
Every [LAUNCH CHECK] is proven before publishing. Aligned with Home's decisions 2026-11-25 (W-0084): API or upload, the run
record, view-only rule and mitigating controls, training and onboarding, the design partner offer, and no "NetSuite's
ruleset is ready today" line. Wording follows the ruleset's own field names in lower case (W-0074).
Screens: real product from a synthetic tenant (SEC-007); Phase 3 mocks them with synthetic data.
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: Product | Countersign

Meta description: Sensitive access and SoD reporting for ERP systems: every finding traced to the entitlement, ranked, explained, and summarized for management to act on.

## Hero

# Access Risk Reporting for ERP Systems

Countersign runs our premium rulesets against your users, roles, and entitlements and shows each sensitive access and SoD finding. Management gets a summary of what to fix first, so every report is clear and actionable. [LAUNCH CHECK C-0099]

Button: Book a Demo

Button: Get a Starter Pack

## Sensitive Access Reporting

Lists who holds each sensitive access risk, by user and by role, and names the entitlement and access level that put them there. System administration, development, configurations that affect controls, high-risk transactions, sensitive data, and master data each have their own rules, so the key risks in every area are covered. [LAUNCH CHECK C-0100]

```
Rule areas match Solutions row 3 (Connor, W-0081).
```

```
Report sample (W-0102): a product screen with a made-up company, users, and roles (SEC-007) and four real sensitive
access rules from the NetSuite Standard Ruleset v1.0 (frozen release). Columns: Rule, User, Role, Entitlement, Minimum
Access Level, Ranking (badges per PLAN section 5). The middle column below is a note and isn't shown on the screen.
```

| Rule (as shown) | Ruleset rule and ID | Entitlement | Minimum Access Level | Risk Rank |
|---|---|---|---|---|
| View and Maintain Employee SSNs and Government IDs | View and Maintain Employee SSNs and Government IDs (SA-H2R-0001) | Advanced Government-Issued IDs | View | Critical |
| Administer Users | Administer Users (SA-ADM-0001) | Manage Users | Full | Critical |
| Post Journals | Approve Journal Entries (SA-R2R-0002) | Journal Approval | Create | High |
| Record and Maintain Purchase Requisitions | Record and Maintain Purchase Requisitions (SA-P2P-0011) | Requisition | Create | Medium |

```
The SSN rule is the view-only case (P-28: a rule flags View only when seeing the data is the risk). In NetSuite,
employee SSNs show unmasked only at Full, so the View row uses the rule's Advanced Government-Issued IDs entitlement.
"Post Journals" is a marketing label (Connor, 2026-11-26); the ruleset has no rule by that name, and the row uses
Approve Journal Entries. Administer Users also covers Employee Access Tab at Create; one entitlement shown per row.
Real entitlement names on Product are OK'd by Connor (2026-11-26); W-0074 and W-0084 still keep rule detail off Home
and How We Map. Rationale, risk text, and mitigating controls stay off the page.
```

## SoD Conflict Reporting

Lists each user who holds both sides of a conflict and the role or roles causing it. Each SoD risk carries a clear risk explanation and suggested controls to address it. You can tie your own control IDs to SoD risks, so a covered risk is cleared with a reason on record, removing false positives. [LAUNCH CHECK C-0101]

```
Proof: P-30 (mitigating control fields), P-31 (risk description). Launch check: clearing a covered conflict in the software. "Removing false positives" (Connor, 2026-11-27) describes what clearing does, a covered conflict no longer shows as open; it is not a measured reduction, which stays on the Not yet list. The Caption line sits under the Second Key animation's paragraph, as on the artboard.
```

Caption: In the animation, a made-up user receives conflicting entitlements from two different roles. Each role is fine on its own, but together they let one person record and approve their own journal entries, so the conflict fires.

## Reports Management Can Act On

A summary ranks findings by risk and groups them by owner, so a controller or CIO sees which roles to fix first. Each run is kept as evidence, so you can show auditors what changed between quarters. [LAUNCH CHECK C-0102]

## An Audit Trail on Every Report

Every risk report compares your ERP's access data to the ruleset. Its audit trail records the ruleset release used, the data read, and how many users, roles, and entitlements that data held, and each report is sealed so any change after it runs shows. Testers can tie the report back to the ERP and trust it hasn't been altered. [LAUNCH CHECK C-0103]

```
RPT-012, with PRD-019 capturing the metadata (W-0070, W-0086); the seal is RPT-013 (W-0124). Formerly "run record"; renamed "audit trail" site-wide (Connor, 2026-11-27, W-0124). Never "auditors accept our evidence" (PRD-023).
```

## User Access Reviews

Shows reviewers who has access to what, flags sensitive access risks and SoD conflicts, and records every decision for audit readiness. [LAUNCH CHECK C-0104]

```
Access reviews ship after SA and SoD reporting (Q-09 C): cut this section from the launch page if they aren't built yet.
```

## Every Ruleset Comes With

- An access description, risk description, risk rank, and ranking rationale for every rule
- Suggested mitigating controls, compliance mapping, and financial statement assertions
- An updated ruleset, with release notes, each time your ERP vendor ships a new release, for as long as your contract runs
- Training guides, on-demand onboarding classes, and consulting hours in every plan [LAUNCH CHECK C-0105]

```
Field names from the ruleset's Column Guide (P-31, P-30). Training: OPS-006 (W-0075). Consulting hours: W-0094 (20, 40, 60, or 100 a year by plan).
```

## How Your Data Gets In

- **Connect by API:** Countersign reads users, roles, and entitlements straight from your ERP. [LAUNCH CHECK C-0065]
- **Upload an export:** export your ERP's users, roles, and entitlements and upload the file. [LAUNCH CHECK C-0066]

Built to read any ERP's users, roles, and entitlements. Each system gets the same five steps, from the vendor's own published sources to a signed-off release.

Link: See the ERP Systems We Cover

```
Same two options and any-ERP line as Home (W-0074, W-0073). The API option needs DB-011 and SEC-013 for each ERP the page implies.
```

## What the Software Doesn't Do

It doesn't provision users, take access requests, or manage privileged accounts. Our software uncovers access risks, explains them, and tracks the fixes.

## Running a System We Don't Cover Yet?

Work with us as a design partner: we build its ruleset and reports with you, and you get 50% off your first year of the software and 20% off your second, on a two-year term. [CONFIRM terms with Jorgen, L-034] [LAUNCH CHECK C-0106]

Link: See the Design Partner Terms

```
W-0025; terms agreed with Jorgen before launch. Link goes to /pricing#design-partners.
```

## Close

## See the Reports in a 30-Minute Demo

We walk you through the product and its features, learn where access risk and compliance hurt most for your team, and show how we'd help.

Button: Book a Demo

```
Matches Home's close (Connor, 2026-11-25, W-0084); replaces the made-up company demo line.
```
