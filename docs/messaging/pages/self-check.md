```
Page 5g of sitemap.md. Route /resources/self-check. Resources dropdown, Free Tools column (W-0122). One general,
ERP-agnostic checklist (Connor, 2026-11-26). Scored in the browser: no form, no network call, nothing stored, not
even in browser storage. Main action points to the Starter Pack, since this page is the step before it. Quiz layout
(quiz.py, W-0122). No graphics (3D paused). Built from competitor-pages.md section 5 (studied, nothing copied, W-0045).
```

Voice: technical-dry with proof (positioning.md section 6)

## Meta

Title: Access Control Self-Check | Countersign

Meta description: A free two-minute check of your ERP access controls: 20 questions on users, sensitive access, SoD, and reviews, scored in your browser with nothing sent.

Layout: quiz (questions answered on the page, W-0122) (W-0116)

## Hero

# Access Control Self-Check

Twenty questions on how your ERP access is granted, ranked, and reviewed. Your score shows on this page. Nothing you pick leaves your browser.

Button: Start the Self-Check

```
The button scrolls to question 1. "Nothing leaves your browser" is a build check: the page makes no network call
and keeps nothing after the tab closes [CONFIRM in the Phase 5 build check, as P-27].
```

## How It Works

Answer each question Yes, No, or Not Sure. Each Yes scores one point. Not Sure scores zero, since an auditor treats an answer you can't show the same way as a No. This self-check is a guide, not an audit or assessment.

Options: Yes, No, Not Sure

```
The options are each question's toggle labels, in order; the first scores the point.
```

## Who Has Access

1. Can you pull a complete list of every active user in your ERP, including integration, service, and non-employee users?
2. Can you show how that list was pulled, when, and from where, so a tester can check it's complete?
3. Do you have a written deprovisioning policy that sets how quickly access is removed when someone leaves or changes jobs, and can you show it was followed?
4. Does every role have a named approver who is responsible for changes to it?
5. Is administrator access limited to a small, approved group and reviewed monthly on its own?

## Sensitive Access

6. Do you have a written list of the access you treat as sensitive or key when it comes to access controls, such as changing permissions, editing vendor bank details, or posting journals?
7. Is each item on that list ranked by risk, with a reason for the ranking?
8. Can you trace sensitive access down to the exact entitlement and access level, not just the role name?
9. Is sensitive access reviewed at least once a quarter?
10. Are integration and service accounts limited to what they need?

## Segregation of Duties

11. Do you have a written SoD ruleset for this ERP?
12. Was that ruleset built for how this ERP grants access, not copied from another system?
13. Has the ruleset been updated since the ERP's last major release?
14. Does each conflict you can't remove have a documented mitigating control?
15. Does your ruleset leave view-only access out of conflicts, unless seeing the data is the risk itself?

## Reviews and Evidence

16. Do reviewers see what each line of access does and why it's risky, not just a role name?
17. Is every review decision recorded, with who decided and why, and can you prove no individual reviews their own access?
18. Are access removal decisions from a review automated or checked on a follow up access report to confirm they happened?
19. Do you regularly match ERP users against your HR system to catch people who left but still have access?
20. Do you keep each quarter's report, so you can compare one run with the last?

```
Questions come from our method (How We Build Rulesets), common ITGC access testing, and the pains in buyer-research.md (ranks 1 to 3, 7, and 8). They make
no claim about Countersign. Each group is a stacked list, never cards (ban 2). Each question's Yes, No, and Not Sure
are toggle buttons in a labelled group, keyboard reachable, with a visible label (WCAG 2.2 AA, ban 25).
```

## Your Score

Your lowest score is in [group]. Start there.

```
Shown after the last question, and updated as answers change. Total out of 20, plus a score per group out of 5;
one band message, below. The line above shows under the band once any question is answered; the page fills
[group] with the group's heading as answers change.
```

### 0 to 7: Start With the Population

Most access findings start with who has access. Start by pulling a complete, provable list of active users and what they hold, then check it against a ruleset built for your ERP.

### 8 to 14: The Basics Are There

You have the pieces, but a tester could still question how the list was pulled, why a rule is ranked the way it is, or whether a removal happened.

### 15 to 20: Strong Foundations

Your answers point to strong habits. The next step is checking them against a full ruleset on your own data.

```
Band names and lines are ours; no percentages or outcomes claimed (proof inventory, Not yet).
```

## Close

## See It on Your Own Data

Our free access risk check runs 20 key access risks against your own export, then walks you through the results on a 30-minute call: the users, roles, and entitlements behind 5 key SoD conflicts, with clean-up suggestions, plus high-level stats on the rest. Your export and results are deleted within 60 days.

Button: Get a Starter Pack

Link: Book a Demo

```
Starter pack claims repeat starter-pack.md and clear with the Resources launch gate row (W-0078, W-0082).
```
