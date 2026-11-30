# SOX access testing for ERP systems: what testers ask, and what fails

**Status:** draft 1, 2026-11-26 (W-0122). One general, ERP-agnostic article, the long read behind `/solutions/sox-access-testing`. Humanizer, no-ai-slop, and stop-slop passes done. Waiting on Connor's edit, then the final fact check (PLAN.md process). No first-person stories: add one where marked if you have it. Route at publish: `/resources/articles/sox-access-testing` [CONFIRM].

---

An auditor sends a one-line request: the list of every user in the ERP, with their roles, as of year end. You export it, send it, and a week later the follow-up arrives. How was this pulled? Who ran it? How do we know nobody is missing? That second email is where most access testing goes wrong, and it has nothing to do with a conflict.

In KPMG's 2026 poll of more than 2,900 audit and risk leaders, user access review problems ranked first among SOX IT challenges (36%), and problems with key reports and information produced by the entity ranked second (28%). The two are closely tied. The access report is the key report.

## What a tester is actually testing

User access sits inside your IT general controls. A tester wants to know three things: that the right people hold the right access, that someone checked, and that the evidence for both can be trusted.

The last part trips companies up. Any report a company produces and the auditor relies on has to be shown complete and accurate. PCAOB staff have called out auditors who didn't test the information companies gave them. So your tester will test your user list before they test anything in it.

## The population comes first

Is this every user who can sign in? Most lists miss someone. The usual gaps are integration and service accounts, users who were deactivated mid-year, contractors, and accounts that live only inside one module or a connected app.

What holds up:

- The list is pulled straight from the ERP, not rebuilt in a spreadsheet.
- It records how it was pulled, when, by whom, and from which environment.
- It includes inactive, integration, and non-employee users, marked as such.
- Someone tied the count to a second source, such as the license count or the identity provider.

If you can't show that, the review built on the list has a weak foundation, however carefully the reviewers worked.

## The rules have to explain themselves

Why is this access treated as sensitive? Why is this pair a conflict? A tester who gets "the tool flagged it" as the answer will keep asking.

Every rule in your ruleset should carry a ranking (Critical, High, Medium, or Low), a reason for that ranking, and the risk it covers. A rule that says a user can maintain vendor bank details and pay vendors is clear. A rule that fires on a role name with no reason is not.

Rulesets also go stale. Vendors ship releases, add entitlements, and rename them. A ruleset written for last year's release can miss access that didn't exist then. Write down which vendor release each ruleset covers, and update it when the vendor moves.

## Test at the level the ERP grants access

A role name is a label. What a user can do comes from the entitlements inside the role and the access level on each one. Two roles with the same name in two subsidiaries can hold very different access.

So a finding has to name the user, the role, the entitlement, and the access level on both sides of a conflict. That's what lets a tester trace it back to the ERP and agree with it. It also cuts noise. A conflict that fires because someone can view vendor records and view payments usually isn't a risk. Leave view-only access out of conflicts unless seeing the data is the risk itself, as with payroll or bank account numbers.

## Covered conflicts need a real control

Some conflicts can't be removed. A small finance team may need one person who can do both sides of a process. Then the question becomes: what covers it?

A mitigating control holds up when it's specific to the conflict, performed by someone who holds neither side, run on a complete report, and evidenced each time it runs. Watch for controls that depend on the access they're meant to cover. If a workflow approval is your control, the people who can edit that workflow are part of the risk. In our NetSuite ruleset, Set Up and Maintain Workflows paired with Record and Maintain Manual Journal Entries is ranked Critical for exactly that reason.

Manual controls also cost money. Each one adds work every period and adds testing every year. Removing a conflict is almost always cheaper than covering it.

## Reviews that a tester can rely on

An access review fails testing more often from how it was done than from what it found. The common problems:

- Reviewers approve every line because the list shows role names with no context.
- Decisions carry no reason and no reviewer name.
- Access marked for removal is never checked again.
- The review ran on a list nobody proved was complete.

A review holds up when the reviewer sees what each line of access does and why it's risky, records keep or remove with a reason, and the next run confirms the removals happened. That last step is the one most often skipped, and the one a tester will look for.

[STORY: if you have a review you tested where every line was approved, a sentence on what the follow-up found would fit here.]

## Keep each quarter's evidence

Testers compare periods. What changed since the last test? Who gained access? Was the conflict from Q2 fixed by Q3?

That only works if each run is kept with the rules it used, the data it read, and the date it ran. Rerun the same report on the same data and you should get the same result. If you can't, the tester can't rely on either run.

## Where to start

Start with the population. Pull a complete list, write down how you pulled it, and tie the count to a second source. Then rank your sensitive access with a reason for each item, write SoD rules for how your ERP grants access, and make sure every review leaves a decision, a name, and a reason on every line.

If you want to see where you stand, our free self-check takes a few minutes, and the starter pack runs 20 key access risks against your own export.

---

## Sources

- KPMG, "Mastering IT Scoping for SOX Compliance" (2026), February 2026 webcast poll, 2,900+ audit and risk leaders: https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf
- PCAOB staff spotlight on testing information produced by companies (April 18, 2024): https://pcaobus.org/news-events/news-releases/news-release-detail/pcaob-staff-report-shares-observations-to-help-auditors-with-testing-of-information-produced-by-companies-and-external-sources
- ISACA Journal, IS Audit Basics on computer-generated reports (October 1, 2014): https://www.isaca.org/resources/isaca-journal/past-issues/2014/is-audit-basics-what-every-it-auditor-should-know-about-computer-generated-reports
- Population gaps (service and app-local accounts): research.md topic 5.
- NetSuite rule: NetSuite Standard Ruleset v1.0 (SOD-CFG-0004), via article-4 draft.

## For Connor to confirm

1. The workflow rule's name and Critical ranking (SOD-CFG-0004), against the v1.0 release.
2. "Tie the count to a second source": fine as written, or too strong a must?
3. The story slot in the reviews section: fill it or cut the bracket.
4. Route and whether it lists under a new "General" topic on Articles.
