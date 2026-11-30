# Article Plan

**Purpose:** the five articles we write for every ERP we advertise. NetSuite is the base set; each other system reuses the same five topics, rewritten from that system's own access model and our ruleset for it. Research: `research.md`.

**Agreed:** Connor, 2026-11-26. The topics stay general enough to replicate for systems we know less about, without going deep into each system's technical details.

## The five topics

| # | Topic | What the article covers |
|---|---|---|
| 1 | Access model | How the system grants access: the smallest right, how rights are bundled into roles, how users get them, and the paths that skip the role. |
| 2 | Why sensitive access matters | Why some single rights are risky on their own, with 5 to 10 examples from that system's ruleset, described in plain terms with their ranking and reasoning (no rule names or IDs; Connor, 2026-11-26). |
| 3 | The five areas to control | Master data, high-risk configurations that affect controls, customization and development, high-risk transactions, and access to sensitive data, with examples from that system (development added by Connor, 2026-11-27). |
| 4 | Mitigating controls for SoD risks | When a conflict can't be removed: system versus manual mitigation, what holds up in testing, and what doesn't. |
| 5 | What to test in a UAR | What a thorough review checks, tied to the system's access model, and the level of detail to test at (entitlement and access level, not just role name). |

## Each article ships as

1. The full article on the Countersign site (Resources).
2. A 6 to 10 slide PDF carousel for LinkedIn.
3. A first-person text post from Connor's profile, link in the first comment.

## Process

1. Draft from `research.md`, our ruleset, and Connor's experience.
2. Run the voice skill and the anti-slop pass.
3. Connor edits.
4. Final fact check against sources before publishing.

## Status

Drafts (article, LinkedIn post, and carousel outline per topic) are in `netsuite/`, `business-central/`, `fusion-cloud/`, and `sap-concur/`. Connor edits the NetSuite set first; his changes are then carried into the other three systems' drafts, followed by the final fact check. The other three systems' drafts carry no first-person stories (Connor, 2026-11-26).

| System | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| NetSuite | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 |
| Business Central | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 |
| Fusion Cloud | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 |
| SAP Concur | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 | Drafted 2026-11-26 |

**General (not per ERP):** SOX Access Testing (`general/sox-access-testing.md`), drafted 2026-11-26 for the website's `/solutions/sox-access-testing` page (website W-0122). Same process: Connor edits, then the final fact check.

**Rewrite pass (2026-11-27):** NetSuite articles 1 to 5 rewritten with Connor's edits as `-v3` files beside the originals; Business Central, Fusion Cloud, and SAP Concur articles 1 to 5, and `general/sox-access-testing.md`, rewritten the same way (Connor to edit). Rules for the pass: `lessons-learned.md`. LinkedIn posts and carousels wait until the articles are final.
