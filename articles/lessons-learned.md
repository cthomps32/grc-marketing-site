# Article lessons learned

Connor's edits on the NetSuite article set, 2026-11-26. Apply to every article, post, and carousel, for every system. These sit on top of the connor-voice skill and win where they differ.

## Openings and length

- Open on the point in two or three sentences. No story or scene.
- Never open on a truism that holds for every ERP ("access belongs to the user").
- Keep the body around 800 to 1,000 words. Concise beats complete: cut any fact that doesn't support the section's point.
- Cut trivia: facts that are true but don't change what the reader tests (which logins hold one role, extra permissions on a role already shown as a problem).

## Rules, rankings, and examples

- No rule names or IDs in published copy. Describe each risk or conflict in plain, generic terms ("vendor bank details", "vendor maintenance and vendor payments").
- Rankings (Critical, High, Medium, Low) are fine when the reasoning comes with them.
- Don't publish ruleset counts (number of rules, conflicts, or rules per ranking or ITGC area).
- Pick concrete business examples: master data records and transactions a finance reader knows (vendors, sales orders, journal entries). Avoid technical or abstract examples (payment file templates, audit logs, integration connections) unless the article is about that topic.
- Don't include a Low example just to show the range. Every example should be one the reader would act on.

## Claims and accuracy

- No bold or absolute claims. If a statement could be wrong in some accounts ("a check can be written without a bill", "a mass update can't be stopped"), cut it or qualify it ("usually", "generally", "if you use...").
- Integration users often can't log in through the UI. Describe them as running under a user and a role, usually through token-based authentication.
- Scope conflict statements precisely. A role can hold other conflicts, so write "neither role has that SoD conflict by itself", not "neither role has a conflict".
- Describe the mechanics correctly. Users hold permissions through a role; the system doesn't "apply" them. Ask whether an ERP admin would nod or wince at each sentence about how access works.
- Make the nuance point in plain language. When a risk is surprising (View on Vendors exposing tax IDs), say why it matters and that risks like this only show up when you examine the ERP closely.
- Cite only surveys or reports from someone else (like the KPMG IT SOX survey) or material quoted directly. No links for facts taken from Oracle docs or other websites. When a citation is needed, use the official source, not a mirror.

- Even a true technical claim can be too much. Drop mechanism details that sound alarming or invite debate ("a deployment can run as Administrator") and state the risk at a business level ("custom scripting can introduce malicious code").
- Tie action steps to why they matter for audit: a change that bypasses a key control can lead to an ICFR deficiency. Don't set ICFR against transaction controls; transaction controls are part of ICFR.
- Keep action steps general where the reader's setup varies ("keep access to high-risk transactions tight, with approval workflows where the risk calls for them") instead of naming specific transactions to check.
- Master data controls: approval before first use or a periodic review by someone without the access (either one, not both required).

- A system-enforced independent approval (the transaction can't post until someone else approves it) largely mitigates the SoD risk, as long as the user can't approve their own work or change the workflow. Don't describe it as leaving the risk in place.
- Explain timing and frequency points in plain cause and effect ("a quarterly review could find the problem months after the money is gone"), not audit shorthand.
- Pitch frequent access review where it fits: access changes constantly, so it should be reviewed often, not once a year.

- Connor's audit experience beats vendor blogs. Don't state vendor-blog claims (multi-level UAR sign-off, "no comments means weak evidence", more frequent privileged reviews) as audit requirements. For UARs, auditors check that the reviewer makes sense for the access (e.g. procurement manager reviews procurement users) and that removals happened, with dates.
- Present common practices that aren't requirements as optional ("some companies also...").

## Selling

- Our software is the actor, not "our ruleset". It reviews combined access, includes global permissions, and shows each risk with its ranking, reasoning, and a suggested mitigation.
- Don't claim features that aren't built. UAR comes later, so don't say the software runs access reviews.
- No internal-sounding lines ("meets most of our rules"). Give the reader an action instead.
- Close with one line on what the software shows or checks, then the demo link. No slogan.

## Audit terms

- The user listing is IPE; the auditor tests that it is complete and accurate.
- A mitigating control is performed every period and tested every year.
- Evidence means how and when the data was pulled, who reviewed it and when, and proof that removals happened, with the date.

## Headings and structure

- All headings are title case (Connor, 2026-11-27). This overrides the voice skill's sentence case.
- The four areas topic is now five areas: master data, high-risk configurations, customization and development, high-risk transactions, and sensitive data. Say "high-risk configurations", not just "configuration".
- Keep each area short: a few bullet examples, then one line on the control.

## First person

- No "I've seen" or "I've tested" lines unless Connor supplies the story.

## Final check before handing over

Search the draft for: em and en dashes, "accesses", rule IDs (SA-, SOD-), "our ruleset", "I've", and absolute words (always, never, cannot, can't). Recheck every hit.
