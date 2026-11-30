# SOX Access Testing for ERP Systems: What Testers Ask, and What Fails

**Status:** draft 2, 2026-11-27 (W-0122). One general, ERP-agnostic article, the long read behind `/solutions/sox-access-testing`. Rewritten with `articles/lessons-learned.md`. Waiting on Connor's edit, then the final fact check. Route at publish: `/resources/articles/sox-access-testing` [CONFIRM].

---

Most SOX access testing doesn't fail on a conflict. It fails on evidence: a user list nobody can prove is complete, rules nobody can explain, and reviews that approve every line without showing what the access does. In KPMG's 2026 poll of more than 2,900 audit and risk leaders, user access review problems ranked first among SOX IT challenges (36%), and problems with key reports and information produced by the entity (IPE) ranked second (28%) ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf)). The two are closely tied, because the access report is the key report.

## What a Tester Is Actually Testing

User access sits inside your IT general controls. A tester wants to know three things: that the right people hold the right access, that someone checked, and that the evidence for both can be trusted.

The last part is where companies get caught. Any report the company produces and the auditor relies on has to be shown complete and accurate, and PCAOB staff have called out auditors who didn't test the information companies gave them ([PCAOB](https://pcaobus.org/news-events/news-releases/news-release-detail/pcaob-staff-report-shares-observations-to-help-auditors-with-testing-of-information-produced-by-companies-and-external-sources)). So your tester will test your user list before they test anything in it.

## The Population Comes First

Most user lists miss someone. The usual gaps are integration and service accounts, users deactivated mid-year, contractors, and accounts that live only in one module or a connected app.

A user list holds up when:

- It's pulled straight from the ERP, not rebuilt in a spreadsheet.
- It records how it was pulled, when, by whom, and from which environment.
- It includes inactive, integration, and non-employee users, marked as such.
- Where you can, the count ties to a second source, such as the license count or the identity provider.

If you can't show that, the review built on the list has a weak foundation, however carefully the reviewers worked.

## The Rules Have to Explain Themselves

A tester who asks why access is treated as sensitive, or why a pair is a conflict, won't accept "the tool flagged it."

Every rule should carry a ranking (Critical, High, Medium, or Low), the reason for that ranking, and the risk it covers. A rule that says a user can maintain vendor bank details and pay vendors is clear. A rule that fires on a role name with no reason is not.

Rulesets also go stale. Vendors ship releases and add or rename entitlements, so a ruleset written for last year's release can miss access that didn't exist then. Record which release each ruleset covers, and update it when the vendor moves.

## Test at the Level the ERP Grants Access

A role name is a label. What a user can do comes from the entitlements inside the role and the access level on each one, so two roles with the same name can hold very different access.

A finding has to name the user, the role, the entitlement, and the access level on both sides of a conflict, so a tester can trace it back to the ERP and agree with it. It also cuts noise. A conflict that fires because someone can view vendor records and view payments usually isn't a risk. Leave view-only access out of conflicts unless seeing the data is the risk itself, as with payroll or bank account numbers.

## Covered Conflicts Need a Real Control

Some conflicts can't be removed. A small finance team may need one person who can do both sides of a process, so the question becomes what covers it.

A mitigating control holds up when it's specific to the conflict, performed by someone who holds neither side, run on a complete report, and evidenced each time it runs. Where the system requires independent approval before a transaction posts, the SoD risk is largely mitigated, as long as the user can't approve their own work or change the workflow. The people who can edit that workflow are part of the control.

Manual controls cost money. Someone has to perform them every period, the auditor has to test them every year, and each one adds to audit cost. Removing a conflict is almost always cheaper than covering it.

## Reviews a Tester Can Rely On

An access review fails testing more often from how it was done than from what it found. Common problems:

- Reviewers approve every line because the list shows role names with no context.
- The reviewer isn't the right person for the access being reviewed.
- Decisions aren't recorded with who made them and when.
- Access marked for removal is never checked again.
- The review ran on a list nobody proved was complete.

A review holds up when the right reviewer sees what each line of access does and why it's risky, records keep or remove on each line, and a second pull confirms the removals happened. That last step is the one most often skipped, and the one a tester will look for.

## Keep Each Period's Evidence

Testers compare periods. What changed since the last test? Who gained access? Was last quarter's conflict fixed?

That only works if each run is kept with the rules it used, the data it read, and the date it ran. Rerun the same report on the same data and you should get the same result. If you can't, the tester can't rely on either run.

## Where to Start

1. **Population.** Pull a complete list, write down how you pulled it, and tie the count to a second source where you can.
2. **Sensitive access.** Rank it, with a reason for each item.
3. **SoD rules.** Write them for how your ERP actually grants access, at the entitlement and access level.
4. **Reviews.** Make sure every line has the right reviewer, a decision, and a date, and that removals are confirmed.

Our software ranks sensitive access and SoD conflicts in plain terms, with the reasoning behind each, so testers can trace every finding back to the ERP. To see where you stand, our free self-check takes a few minutes, and the starter pack runs 20 key access risks against your own export.

---

## Sources

- KPMG, "Mastering IT Scoping for SOX Compliance" (2026), February 2026 webcast poll, 2,900+ audit and risk leaders: https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf
- PCAOB staff spotlight on testing information produced by companies (April 18, 2024): https://pcaobus.org/news-events/news-releases/news-release-detail/pcaob-staff-report-shares-observations-to-help-auditors-with-testing-of-information-produced-by-companies-and-external-sources

## For Connor to Confirm

1. Route, and whether it lists under a new "General" topic on Articles.
2. The self-check and starter pack line matches what the site offers at launch.
