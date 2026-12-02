```
Page 2b of sitemap.md. Route /product/audit-trail (was /product/run-record; the page's old term, "run record", was renamed "audit trail"
site-wide, Connor, 2026-11-27, W-0124). Product dropdown, How It Works column (W-0087, W-0111). RPT-012 is the
customer-facing audit trail; PRD-019 captures the metadata (W-0070, W-0086); RPT-013 seals each report so any later
change shows (W-0124, launch check). Never "auditors accept our
evidence" or any claim that an auditor has reviewed the rules (PRD-023, proof inventory "Not yet"). Release facts (P-08,
P-09, P-10) are true today; everything the software does is a [LAUNCH CHECK]. Margin facts are true today or tagged.
Launch-site copy (Q-08 B, W-0023). Every claim about the software is a [LAUNCH CHECK]. No graphics (3D paused).
Synthetic data only in any screen (SEC-007).
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: Report Audit Trail | Countersign

Meta description: Every Countersign risk report carries an audit trail and a seal, so testers can confirm it hasn't changed since it ran and tie its counts back to the ERP.

Layout: E, editorial (W-0116)

## Hero

# Access Reports Testers Can Trust

Every risk report carries an audit trail: the ruleset release it used, the data it read, and how many users, roles, and entitlements that data held. Each report is sealed when it runs, so testers can confirm it hasn't changed since it ran and tie its counts back to the ERP. [LAUNCH CHECK C-0133]

Button: Book a Demo

Button: Get a Starter Pack

## What the Audit Trail Holds

- The sensitive access and SoD ruleset release used, and the ERP release it covers
- Where the data came from: the API connection, or the export file's name and upload date
- When the report ran
- How many users, roles, and entitlements the data held
- How many findings it raised, by ranking
- The report's seal, which shows whether anything changed after it ran

[LAUNCH CHECK C-0134]

Margin fact: NetSuite's current ruleset release, v1.0, covers NetSuite 2026.2.

```
RPT-012 fields (release, export file name and upload date, user, role, and entitlement counts); run date and findings
by ranking come from PRD-019's run metadata [CONFIRM both are in the built report]. Margin fact: P-01, P-09.
```

## Why It Matters for Testing

When a report is used as audit evidence, testers check that it's complete and accurate, often called information produced by the entity (IPE). The audit trail gives them what they need to tie the report's counts back to the ERP. Whether a report is relied on is always your auditor's call.

Margin fact: IPE, information produced by the entity, is any report a company hands its auditors as evidence.

```
Describes what testers do, not what any auditor has said about us (PRD-023). The pulled line echoes Problems row 2.
```

Pulled line: If testers can't be sure a report is complete, accurate, and untouched, they can't trust it.

## Sealed When It Runs

Each report and the data it read are sealed with a cryptographic fingerprint the moment it runs. If anyone edits the report or its data afterward, the fingerprint no longer matches, so a tester can confirm the report is exactly what the software produced. [LAUNCH CHECK C-0135]

Margin fact: A seal is a fingerprint of the report: change one cell, and it no longer matches.

```
RPT-013 (W-0124): tamper-evident reports, a launch check. Worded as tamper-evident, which is what a seal can prove: a change always shows. Mechanism not designed yet (Connor, 2026-11-27); reword to match the build.
```

## Every Finding Shows Its Work

Each finding names the user, the role, the entitlement, and the access level behind it, with its risk ranking and ranking rationale. An SoD finding shows both sides. Where a mitigating control covers a risk, you record your own control ID, and the finding is cleared with a reason on record. [LAUNCH CHECK C-0136]

Margin fact: Every rule carries an Access Description, Risk Description, Risk Rank, and Risk Ranking Rationale.

```
Proof: P-30 (mitigating control fields), P-31 (rule fields; also the margin fact). Clearing a covered conflict in the
software is a launch check.
```

## Runs Kept Between Quarters

Every run is kept. Compare two runs to see which findings were fixed, which are new, and what changed between quarters. [LAUNCH CHECK C-0137]

```
Progress between runs: RPT-010 (W-0076).
```

## Rulesets Released Like Software

Each ruleset release names the ERP release it covers, ships with release notes, and is approved by a Certified Internal Auditor before it's frozen. Your report always says which release it used.

Link: Read How We Build Rulesets

Margin fact: Each release ships with notes on every rule that changed.

```
P-08 (CIA approval), P-09 (System Release field), P-10 (release notes; also the margin fact). True today for NetSuite v1.0.
```

## Close

## See a Report's Audit Trail in a 30-Minute Demo

We walk you through the product and its reports, learn what your auditors ask for, and show how we'd help you answer it.

Button: Book a Demo
