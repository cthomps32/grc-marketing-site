# Site Copy Lessons Learned

Connor's corrections from the page reviews (W-0124 to W-0136, 2026-11-27 and 28), turned into rules. Read this before
writing or editing any site copy, spec, or artboard text. It sits on top of `positioning.md`, `website/CLAUDE.md`
(the banned list), and the connor-voice skill, and wins where they differ. Article-only rules live in
`articles/lessons-learned.md`; the two agree, and both apply to anything an article page shows.

## What We Sell

- The site sells the **software and its reports**. Closes say "we show you the software and its reports" or similar,
  then the demo. Don't close on the method page or the rulesets (W-0125).
- The **ruleset comes from us**: say Countersign customers get our complete sensitive access and SoD ruleset for
  each ready system, built and kept current by our team. Never "comes with" as if the ERP shipped it (W-0136).
- Rulesets are our IP: they never go to audit firms or prospects. No rule detail, counts, or source lists beyond what
  a page already shows with Connor's OK (W-0074, W-0128).
- Customers can use our rulesets or their own, and choose which access levels are reported against (P-32, W-0128).
- Name what a demo shows: "a demo environment built on made-up data for that system", never a vendor test tenant (W-0130).
- Don't claim features that aren't built. Every software claim that isn't true today carries a [LAUNCH CHECK] and a
  launch gate row. UAR ships after launch.
- "Risk Analysis engine", not "scanning engine" (W-0129).

## The Free Check (Starter Pack)

- We run 20 key access risks against the lead's own reports (W-0099).
- On the 30-minute call we walk through the results, down to the **users, roles, and entitlements** behind 5 key SoD
  conflicts, with clean-up suggestions, plus high-level stats on the rest (W-0131, W-0134).
- The summary decks show rule name plus role and user counts, no entitlements. The summary sent afterward is counts
  only. Full user-level detail on every risk and suggested mitigating controls come with a plan.
- Three free extras, each an optional box: Sample Access Risk Report (per ERP), UAR Readiness Checklist, Sample UAR
  Report. Frame them as value the lead keeps whether they buy or not, never as "an access review" (W-0134).
- Deletion: within 60 days of the upload.

## Claims and Absolutes

- No absolutes: "never miss", "every time", "tamper-proof", "SOX compliant", "guaranteed". Soften to what is true
  ("the key risks in every area are covered", "tamper-evident") (W-0124).
- Don't promise outcomes or timing. A goal is a goal ("the goal is access controls that are stable by...") (W-0128).
- **Reports keep the same core fields** from run to run; fields can change over time and differ by ERP. Never "the
  same fields every time" or "evidence that reads the same", which can read as if the evidence never changes (W-0136).
- Never say an auditor accepts or relies on our reports. "Whether a report is relied on is always your auditor's call."
- Cite only outside surveys or reports (KPMG) or quoted material; no links for facts from vendor docs.
- When unsure a fact is right, research it or soften it, and tag [CONFIRM] if it still needs Connor.

## Examples and Specificity

- **General pages use generic examples.** No system-specific rule, permission, or level ("Manage Users at Full") on a
  page that isn't about that system (W-0136). System examples belong on that system's pages.
- No rule IDs (SA-, SOD-) in visible copy, except where Product's report sample already shows them with Connor's OK.
- No ruleset counts on pages: counts live on each system's datasheet (W-0125).
- Don't publish lines that only show what we lack or what a vendor doesn't publish ("Workday and Coupa don't publish
  full entitlement lists"). If a line adds no value for the buyer, cut it (W-0136).
- No fixed counts that will change ("five articles", "two extras") unless the number is the point (W-0134).

## Words

- "Entitlement" for general ERP and ruleset talk; on one system's pages use its own word: NetSuite and Business
  Central "permission", Fusion Cloud "privilege", SAP Concur "entitlement" (W-0126).
- "Access level" is the level a user is granted on an entitlement (view, create, edit, delete) (W-0134).
- Approvers are "responsible for" the users or roles they review. Never "owns" or "owners" of users (W-0125).
- A user access review confirms each user is still active and that their access is justified by their job function;
  nobody reviews their own access; each decision is kept with who made it and when. No second sign-off (W-0124).
- "Audit trail" for what each report records; never "run record" (W-0124).
- "Sensitive access risk" for single-entitlement findings.
- "Principle of least privilege" is the default term; "minimum level of access" only where a sentence needs it.
- Never "accesses". No em dashes or en dashes. Serial comma in lists of three or more.
- Inactive users don't matter for access testing: say "active users" (including integration, service, and
  non-employee users). Terminated users who still have access are a separate point (W-0134).
- Deprovisioning: frame around a written deprovisioning policy and showing it was followed, not "a set number of
  days" (W-0134).

## Headings, Labels, and Names

- Every heading, nav link, footer link, button, and text link is Title Case; body copy, form labels, and hints stay
  sentence case (W-0042, W-0083, W-0091).
- Headings should name what the reader gets. A heading that could be misread as something we send or do (e.g. "Two
  Extras for Access Reviews") gets reworded (W-0134).
- Page names Connor has set: How We Build Sensitive Access and SoD Rulesets (menus: How We Build Rulesets); ERP and
  Finance Systems Teams; Report Audit Trail.
- Closes on partner or firm pages offer both paths: see the software or discuss partnering (W-0136).
- Selling tone stays low key: "ready to share with anyone on your team who wants a closer look", not "whoever signs
  off the budget" (W-0132).

## Grammar and Wording Fixes

- When Connor gives new wording, use it, and fix grammar or Title Case without asking (his standing rule).
- When he says "change this whole section", rework the section and any line on the same page that carries the same
  idea, then list those extra lines in the review table.

## Process

- Builder pages change through their specs (`_tools/page-builder/`); a build overwrites copy files. Hand-built pages
  change in the copy file and the artboard together.
- One review table per page: before, after. Flag every line you changed that Connor didn't name.
- Keep `canvas.json` heights in step with the build output, publish, log a W- decision, update Commits owed, and
  re-run `_tools/launch_sweep.py`.
- Before handing over, search the changed text for: em and en dashes, "accesses", "owns" or "owner" next to users,
  rule IDs, counts, absolutes (always, never, every time, guaranteed, tamper-proof, compliant), "same fields", and
  system-specific examples on general pages.
