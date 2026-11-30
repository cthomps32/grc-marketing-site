# Connor's Review Notes: Resources Pages (2026-11-28)

Saved word for word at the end of the W-0128 to W-0133 chat so a fresh chat can apply them (the chat had grown too long).
Format: "current site text - Connor's note", or Connor's new wording. Next free decision ID: W-0134.

## Notes

- Then we walk you through a summary of the results on a 30-minute call, with the users and roles behind 5 key SoD conflicts. - make it more clear that we legit walk through the results down to the entitlement level and give them suggestions of clean up
- On the call, we name the users and roles behind 5 key SoD conflicts and walk through a deck of high-level stats on the rest. Full user-level detail on every risk and suggested mitigating controls come with a plan. - On the call, we name the users, roles, and the entitlements triggering the results behind 5 key SoD conflicts and walk through a deck of high-level stats on the rest. Full user-level detail on every risk and suggested mitigating controls come with a plan.
- Can you pull a complete list of every user in your ERP, including inactive, integration, and non-employee users? - inactive users are irrelevant because they don't have access to the system. If you want to talk users that were terminated in HR system and still have ERP access that is something else. No need to include inactive.
- Is access removed within a set number of days when someone leaves or changes jobs? - base it more around the organization having a clearly deprovisioning policy
- Do you have a written list of the access you treat as sensitive, such as changing permissions, editing vendor bank details, or posting journals? - Do you have a written list of the access you treat as sensitive or key when it comes to access controls, such as changing permissions, editing vendor bank details, or posting journals?
- Are removals from a review checked on the next run to confirm they happened? - Are removals from a review automated or checked on the next run to confirm they happened?
- If you rerun the same report on the same data, do you get the same result? - pick a better question
- Most access findings start here. Get a complete, provable list of users and what they hold before you write or buy any rules. - change this based on the context you now have. We aren't providing them a complete list before they purchase from us
- The access control self-check questions are alright, but I think you could do some research and use context I have given to makes some of the questions better
- Two Extras for Access Reviews - this sounds like we are sending them an access review. Need a different header moreso around additional resources we send for free so leads get value whether they buy from us or not
- Sample Access Review Report - what is this? Can't remember what we were thinking we would send here...
- I like the layout of ERP Access Guides but it should be a downloadable PDF that literally is one PDF breaking down the access model like our access-model md files but in a more readable and customer facing structure.
- How We Map - How We Build Sensitive Access and SoD Rulesets
- A periodic review where the approver responsible for each set of users or roles confirms that each user still needs the access they hold, and nobody reviews their own access. Each decision is kept as evidence for auditors. - make it more so they confirm users are still active and that access for each user is justifiable base on their job function
- How much an entitlement lets a user do, such as view, create, edit, or delete. The same entitlement can be low risk at view and high risk at edit. - moreso around what level a user has to an entitlement granted to them. rephrase.
- Each ERP's five articles in one place: NetSuite, SAP Concur, Oracle Fusion Cloud, and Business Central. / Five topics written for each ERP we map, from how it grants access to what to test in a user access review. - the number of articles may change over time so no need to list 5
- In a 30-minute demo, we show you the software on test data and how each risk in these articles appears as a finding. - In a 30-minute demo, we show you the software on test data and risks mentioned in the above articles appears as a finding.
- How Your Access Data Gets into Countersign - eventually will need PDF's that walk lead through how to pull reports for their free starter packet / assessment
- Training and Docs for ERP Access Work - I want generic downloadable articles or links to articles that answers each question below. We can also provide links to articles that address similar topics by funneling to the articles page at the bottom of the section with all the questions like "What does a finding actually tell us?"
- What does a finding actually tell us? - note that we need to write an article for this with a screenshot from a fake SA / SoD risk report

## Context for the Next Chat (Claude, 2026-11-28)

- **Sample Access Review Report** (Connor asked what it is): one of the two optional extras on the starter pack form (W-0019, W-0082): a user access review report run on a made-up company, so a lead sees what reviewers and auditors would get (synthetic data only, SEC-007). It was never built. Options: keep it, swap it for a sample sensitive access and SoD risk report (could share the fake report the "What does a finding tell us" article needs), or drop it.
- The free check wording (first two notes) changes W-0131: the call now also names the entitlements and gives clean-up suggestions. The summary sent afterward is still counts only unless Connor says otherwise.
- New build items to log: one customer-facing PDF access model guide per Ready ERP (from the article drafts' topic 1 and the ruleset Access Model tab); export guides per ERP for the free check (already owed, W-0082); generic downloadable articles for each Training and Docs question; the "What Does a Finding Tell Us" article with a fake report screenshot.
- Renaming How We Map touches the page h1 and title, every header menu (`header_src.html`, `Main.dc.html`, `NavDesktop.dc.html`, `cs_site.py` LINKS), and the sitemap.
- Pages: Home, Starter Pack, Resources (extras, glossary), Self-Check (batch7), ERP Access Guides and Articles (batch4), Training and Docs (batch4), Integrations (specs.py), How We Map (hand-built), thank you pages.
