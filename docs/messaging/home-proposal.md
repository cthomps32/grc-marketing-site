# Home Page Proposal

**Purpose:** proposed changes to `pages/home.md`, built from `buyer-research.md`. Each buyer concern is mapped to a home section and the line that answers it, with its proof next to it. Internal working doc. `pages/home.md` is untouched until Connor approves (W-0068).

**Status:** applied to `pages/home.md` on 2026-11-25 with Connor's changes (W-0069): his hero line, "entitlement" for "permission", pain-first concern rows, the ERP research and no-charge line, a shorter close with no made-up company or pricing lines, and the run record as RPT-012 (W-0070). Kept for the reasoning; `pages/home.md` is now the source. Written as launch-site copy (W-0023): [LAUNCH CHECK] marks a line that has to be proven or cut before publishing, and [CONFIRM] marks a fact to check. Proof IDs (P-xx) point to `proof-inventory.md`; theme numbers (T1 to T11) point to `buyer-research.md` section 2.

**Ground rules kept:** h1 unchanged (W-0046); no competitor named (W-0015); proof next to every claim (ban 11); NetSuite used only as a labeled example (W-0044); no "fewer false positives", no time saved, no percentage, no claim that auditors accept our evidence, no cross-system SoD, no count of systems covered (proof inventory, Not yet); no "It's not X, it's Y" lines (ban 20); headings in Title Case (W-0042).

---

## 1. Concern Map

| Concern (theme) | Where the home page answers it | The line that answers it (short form) | Proof |
|---|---|---|---|
| Reviews get rubber-stamped (T1) | Hero sub-line; Problem row 1; What a Finding Looks Like | Every finding says what the access lets a person do, why it's a risk and how it's ranked | P-04 via the rule sample; finding screen [LAUNCH CHECK] |
| Evidence auditors can't rely on (T2) | Hero sub-line; Problem row 2; How It Works step 2; Built by a Certified Internal Auditor | Rules from the vendor's own sources, a CIA-approved release, and a report that records what it read and which release it ran | P-07, P-08, P-09; run record [LAUNCH CHECK, new product item] |
| Admin and sensitive access (T3) | Problem row 3; proof strip | Sensitive access rules for admin rights, setup, payments and data exports, beside the SoD conflicts | P-02 |
| Long setup (T4) | Problem row 5; Read the Rules Before You Buy; How It Works step 1 | Finished rulesets you can read before buying; an export upload; 20 consulting hours in every plan | P-01, the rule sample, the starter pack; W-0026; upload [LAUNCH CHECK] |
| Several ERPs (T5) | Problem row 6; One Method for Every ERP | The any-ERP line, plus one written method for every system | W-0046 [LAUNCH CHECK]; P-13; P-14 to P-19 |
| False positives (T8) | Problem row 4; What a Finding Looks Like | A conflict means one user holds the permission and level on both sides; every one is ranked | P-03b [CONFIRM wording], P-04; matching logic [LAUNCH CHECK] |
| Reports management can't act on (T6) | What a Finding Looks Like | Summary ranked by risk and grouped by owner | [LAUNCH CHECK] (already on Product) |
| Ruleset drift (T7) | Built by a Certified Internal Auditor | Each release names the vendor release it covers, with release notes | P-09, P-10 |
| Role design is the root cause (T9) | What a Finding Looks Like; How It Works step 4 | The finding names the role that grants each side; change it, run again | Role on finding and rerun [LAUNCH CHECK] |
| Opaque pricing (T10) | Close | Plans and their starting prices are on the pricing page | W-0026 (placeholders) [LAUNCH CHECK: final prices, PRD-027] |
| The ERP doesn't flag SoD (T11) | Problem intro | Someone has to decide which combinations are risky before anything can flag them | Background line, no claim about us |

Three more points that help buyers want to work with us, and fit without new sections:

- **Read before you buy** (answers T2 and T4 for CAEs and IT audit, who check "who built the rules, and how" before booking, `positioning.md` section 1): the rule sample heading becomes "Read the Rules Before You Buy".
- **No data shared to see the product** (answers the CISO's first question): the close says the demo runs on a made-up company (P-25).
- **Nothing hidden** (answers the black-box enemy, `positioning.md` section 2): open questions are logged and decided or listed in the release notes (P-05).

## 2. Proposed Section Order

| # | Section | Change from today's `home.md` |
|---|---|---|
| 1 | Hero | Sub-line rewritten (**override: needs your OK**, section 3); h1, label and buttons kept |
| 2 | Proof strip (new) | The "NetSuite Standard Ruleset v1.0" section shrinks to one line of figures and moves up, right under the hero, so the hero's claim has proof next to it |
| 3 | Most Access Reviews End in an Argument | Heading kept; body becomes a short intro plus six concern rows |
| 4 | What a Finding Looks Like | Body rewritten to answer T1, T6, T8 and T9 |
| 5 | Read the Rules Before You Buy | Was "Rules from the NetSuite Ruleset"; agnostic heading, NetSuite named as the example shown |
| 6 | How It Works | Steps reworded for T2, T4 and T9 |
| 7 | One Method for Every ERP | Was "ERP Systems We Map"; same any-ERP line, plus the method line |
| 8 | Built by a Certified Internal Auditor | Adds release and open-question lines (T7, P-05) |
| 9 | A Starter Pack of Five Conflicts | Unchanged |
| 10 | Close | Adds the made-up company line and the pricing link |

Still ten sections. If approved, `sitemap.md` (Home, sections in order) and `positioning.md` section 3 (which line is the home sub-line) change to match.

```
Layout notes for Phase 3: the proof strip is one row of figures, never three cards (ban 2). The six concern rows are
full-width rows stacked, each with a short heading, one or two lines and a link: a list, not a card grid. No badges
above headlines (ban 13).
```

## 3. Hero Sub-line Options

The h1 stays "SoD and Sensitive Access Reporting for ERP Systems" (W-0046). Today's sub-line is the proof-led line from `positioning.md` section 3, built on NetSuite's counts. **Changing it overrides that call, so it needs your OK.**

**A. Review and evidence led (Claude's pick):**

> Every finding traces to the exact permission and the role behind it, with its ranking and reason written down for reviewers and auditors. [LAUNCH CHECK]

Answers T1 and T2, the top two concerns, in one sentence, with no system named. Proof sits right under it in the proof strip and the rule sample. The launch check covers "finding", since that's the software.

**B. Method led, true today:**

> Our rules map each ERP's permissions to the access risks your auditors test, with the reason for every ranking written down. Read them before your first call.

Nothing in it waits on the build. Weaker on reviews (T1).

**C. Keep the counts, labeled as an example:**

> Our rules map each ERP permission to the access risks your auditors test, and every finding shows why it's a risk and how it's ranked. NetSuite's ruleset alone has 400 sensitive access rules and 328 SoD conflicts.

Today's line, kept. Hard numbers on the first screen, but NetSuite leads.

**Hero label (optional):** "For internal audit, IT audit and SOX teams" could become "For audit, SOX and security teams", since sensitive access (T3) is the CISO's concern. Claude's lean: keep it as is unless you want CISOs on the first screen.

## 4. Proposed Copy

```
Page 1 of sitemap.md. Route /. Launch-site copy (Q-08 B). Proposal only: replaces pages/home.md once Connor approves.
Heading levels here sit one step down so they nest in this doc; in pages/home.md each ### becomes ## and each #### becomes ###.
```

Voice: technical-dry with proof (positioning.md section 6)

### Meta

Title: SoD and sensitive access reporting for ERP systems | Countersign

Meta description: SoD and sensitive access reporting for ERP systems. Every finding traces to the permission and role behind it, with its ranking and reason written down.

```
152 characters (standards 3.16). Drops NetSuite from the description (W-0044); WEB-012's draft changes with it. Override of the drafted description: needs Connor's OK.
```

### Hero

Label: For internal audit, IT audit and SOX teams

# SoD and Sensitive Access Reporting for ERP Systems

[Sub-line: option A, B or C from section 3]

Button: Book a Demo

Button: Get a starter pack

### Proof Strip

Shown: NetSuite Standard Ruleset v1.0, covering NetSuite 2026.2

- 400 sensitive access rules, 70 ranked Critical
- 328 SoD conflicts, 85 ranked Critical
- Built from Oracle's published permission lists
- Approved by a Certified Internal Auditor

Link: See every system's stage

```
P-01, P-02, P-03, P-07, P-08. "Shown:" labels NetSuite as the example (W-0044). Counts and release re-checked at launch.
The link carries the any-ERP context so the strip never reads as "we only do NetSuite".
[CONFIRM] P-08 says "Yes, after the registry link is ready", but P-21 says Connor needs no registry links. Which stands?
```

### Most Access Reviews End in an Argument

A report says two accesses conflict and stops there. Reviewers approve what they can't read, auditors ask how the report was built, and someone rebuilds the reasoning in a spreadsheet. Before any tool can flag a conflict, someone has to decide which combinations are risky. That's the ruleset, and it's where we start.

#### Reviewers Approve What They Can't Read

Each finding says what the access lets a person do, why it's a risk and how it's ranked, so the reviewer has something to decide on. [LAUNCH CHECK]

Link: See a finding

```
T1. Proof: the rule sample on this page (P-04); the finding screen is the launch check. "See a finding" jumps to section 4.
```

#### Auditors Question the Report

Each rule names the vendor permissions it covers and the published source they come from. Each run records the ruleset release it used and what it read from your export, so testers can tie it back. [LAUNCH CHECK]

Link: Read how we map

```
T2, the IPE concern (KPMG 2026, PCAOB 2024). Proof: P-07, P-09. The run record is a NEW PRODUCT ITEM, not just copy:
each report shows the ruleset release, the export file name and date, and the user, role and permission row counts it read.
Needs a PRD checklist item and Connor's OK before this line can stay. Never "auditors accept" (PRD-023).
```

#### Admin Access Slips Through

Sensitive access rules cover admin rights, setup changes, payments and data exports one access at a time, beside the finance SoD conflicts. NetSuite's ruleset has 400 of them, 70 ranked Critical.

Link: See the rules

```
T3. Proof: P-02, and the enable features configuration rule in the rule sample. True today.
```

#### Too Many Conflicts to Work

A conflict is raised only when one user holds the permission and access level on both sides. Every conflict carries a ranking, so the Critical ones come first. [LAUNCH CHECK]

Link: Read how we map

```
T8 (false positives). Proof: rules mapped to permission and level (P-03b, [CONFIRM] wording; How We Map step 2); ranking (P-04).
The launch check covers "raised only when", since that's the software's matching logic. Never "fewer false positives" or a number.
```

#### Setup Takes Months

For each system marked Ready, the ruleset is finished before you buy, and you can read five of its rules first. You upload an export of users, roles and permissions, and every plan includes 20 consulting hours to fit the rules to your roles. [LAUNCH CHECK]

Link: Get a starter pack

```
T4. Proof: P-01 (finished ruleset), the starter pack, W-0026 (20 hours, re-check against final plans, PRD-027).
Launch check: the upload. No go-live time claimed.
```

#### Every ERP Grants Access Its Own Way

The same written method maps each ERP's own permissions, so every system's report reads the same way. Each system's stage is on the ERP Systems page. [LAUNCH CHECK]

Link: See every system's stage

```
T5. Proof: P-13 (one method), P-14 to P-19 (stages). Launch check: "every system's report reads the same way" needs the
software running on more than one system. No count of systems, no cross-system SoD (PRD-024).
```

### What a Finding Looks Like

Each finding names the user, the role that gave them each side, the exact permissions and levels, the risk, the ranking and the reason for it. Management gets a summary ranked by risk and grouped by owner, so the fix starts with the roles that matter most. [LAUNCH CHECK]

```
T1, T6, T8, T9. Product screen: one SoD finding from a synthetic tenant (SEC-007); the made-up "Create journals and post
journals" mockup stays (W-0041). Same launch check as today, plus the owner summary (already on Product).
```

### Read the Rules Before You Buy

Pick a conflict to see both accesses, the permissions behind each one, the risk, and why it carries its ranking.

Shown: NetSuite Standard Ruleset v1.0

```
Interactive rule sample, unchanged (7 items, W-0004). The heading answers T2 and T4 and the CAE's "who built the rules,
and how". The "Shown:" label keeps NetSuite as the example, not the subject.
```

### How It Works

1. Upload an export of your ERP's users, roles and permissions. There's no connector to install. [LAUNCH CHECK]
2. The software runs that system's ruleset and records the release it used and what it read. [LAUNCH CHECK]
3. Each sensitive access and SoD finding comes back with its permissions, role, owner, ranking and reasoning.
4. Change the role, run it again, and the conflict drops off. Each run is kept as evidence for your SOX file. [LAUNCH CHECK]

Link: Read how we map

```
T2 (step 2, same new product item as Problem row 2), T4 (step 1), T9 (step 4). "No connector to install" holds while
integrations stay undesigned (proof inventory, Not yet); cut it if a connector ships.
```

### One Method for Every ERP

Built to read any ERP's users, roles and permissions. NetSuite's ruleset is ready today, and the rest are moving through our five stages. [LAUNCH CHECK]

Each system gets the same five steps, from the vendor's own permission sources to a signed-off release.

Link: See every system's stage

```
The any-ERP line is word for word (W-0046). The second line is P-13. Heading reused from the removed ERP Systems section
(W-0055); it's free on Home.
```

### Built by a Certified Internal Auditor

Connor Thompson holds the CIA, CISA and CISSP certifications, built the mapping method and approved the NetSuite release. He runs Countersign with Daniel Holthus and Jorgen Mandl.

Every open question in a release is logged and decided, or listed in its release notes. Each ruleset release names the vendor release it covers, and a new one follows each vendor release.

Link: Meet the team

```
T2 and T7. Proof: P-21, P-08, P-05 (no count, so the 57 Waiting on Account stay off the site, Q-05 C), P-09, P-10 (no date).
```

### A Starter Pack of Five Conflicts

Five high-risk SoD conflicts from your system's ruleset, each with the two conflicting accesses, the permissions behind them, why it's a risk and its ranking. NetSuite's pack is ready now; for systems we're still mapping, we email it the day the ruleset is ready.

Button: Get a starter pack

```
Unchanged.
```

### Close

#### See Your ERP's Access Risk in One Report

A 30-minute call on a made-up company, so you share no data to see the report. Plans and their starting prices are on the pricing page.

Button: Book a Demo

Link: See the plans

```
P-25 (synthetic data), W-0024 (30 minutes). Pricing link: T10; W-0026 placeholders [LAUNCH CHECK: final prices, PRD-027].
```

## 5. What Needs Your Call

1. **Hero sub-line:** A, B or C (section 3). Overrides `positioning.md` section 3.
2. **Meta description:** take the NetSuite-free version (section 4). Changes WEB-012's draft.
3. **Section order and the two retitled sections** (section 2). Changes `sitemap.md`.
4. **The run record** (Problem row 2, How It Works step 2): a new product item. Approve it as a PRD checklist item, or cut both lines.
5. **P-08 vs P-21:** does the CIA claim need a registry link?
6. **P-03b wording:** is "permission and access level" the right plain wording? It backs Problem row 4.

## 6. Launch Checks This Adds

New, on top of the Home row in `proof-inventory.md`'s launch gate:

- The run record (release used, export read, row counts) on every report.
- "Raised only when one user holds the permission and level on both sides" (matching logic).
- "Every system's report reads the same way" (software running on more than one system).
- "There's no connector to install" (holds only while integrations stay undesigned).
- Final prices behind the pricing link (PRD-027).
