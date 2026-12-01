"""Wording fixes from docs/legal-review.md (W-0149). Each pair is (old, new). Applied by apply_legal_fixes.py to copy
files, page-builder specs, and canvas artboards, so all three match. Safe to re-run: a pair is skipped once applied."""
R = [
# L-010 Daniel
("He runs Countersign with Daniel Holthus and Jorgen Mandl.", "He runs Countersign with Jorgen Mandl."),
("run by Connor Thompson, Daniel Holthus, and Jorgen Mandl.", "run by Connor Thompson and Jorgen Mandl."),
("Three People Building ERP Access Risk Software", "The Team Behind Countersign"),
("Countersign is three people building SoD and sensitive access reporting for ERP systems, led by Connor Thompson", "Countersign builds SoD and sensitive access reporting for ERP systems, led by Connor Thompson"),
("The demo is run by one of the three of us.", "The demo is run by one of our founders."),
# L-010 variants missed by the first pass (W-0157): nav side card, Demo page, Who We Are nav line
("A 30-minute call, run by one of the three of us.", "A 30-minute call, run by one of our founders."),
("30 minutes, run by one of the three of us.", "30 minutes, run by one of our founders."),
("Three people building ERP access risk software", "The team behind Countersign"),
("Daniel Holthus, Head of Engineering", "Daniel Holthus, Engineering Advisor"),
("Co-owner. Leads how the software is built: its architecture, code quality, cloud services, and the security controls that keep each customer's data apart.", "Consultant. Advises on how the software is built: its architecture, code quality, cloud services, and the security controls that keep each customer's data apart. [CONFIRM Daniel's written OK to be shown, or remove this entry, L-010]"),
# L-012 auditor call scope
("We come with set questions to find the problems quickly, so you leave with a plan to work from.", "We come with set questions to find the problems quickly, so you leave with a plan to work from. It's an introductory call, not an audit, an assurance engagement, or legal advice."),
# L-013 auditors rely
("since our customers' auditors rely on our reports for their SOX controls", "since customers may use our reports in their SOX controls"),
("since customers' auditors rely on our reports for their SOX controls", "since customers may use our reports in their SOX controls"),
("since our reports feed our customers' SOX controls", "since customers may use our reports in their SOX controls"),
# L-014 analytics
("it uses privacy-friendly, cookie-free analytics, with no ad trackers or third-party tracking scripts. [LAUNCH CHECK, WEB-014]", "it runs no ad trackers or third-party tracking scripts. Any analytics run on our own domain and set no cookies. [LAUNCH CHECK, WEB-014; WEB-026: name the tool, or say the site runs none]"),
("it uses privacy-friendly, cookie-free analytics, with no ad trackers or third-party tracking scripts.", "it runs no ad trackers or third-party tracking scripts. Any analytics run on our own domain and set no cookies."),
# L-015 opt-in
("Email me when you publish a new ruleset or resource. You can unsubscribe from any email.", "Email me when [Company] publishes a new ruleset or resource. You can unsubscribe at any time. [Company], [mailing address], privacy@[TBD domain]."),
# L-022 outcome claims
("we consult with your team on fixing each risk and reaching compliance.", "we consult with your team on fixing each risk."),
("and on the steps to reach compliance and stay there.", "and on keeping access clean between reviews."),
("track your progress toward clean access controls and SOX compliance. Each run is kept with its audit trail, so your SOX evidence is ready when testing starts.", "track your progress, run after run. Each run is kept with its audit trail, so each quarter's report is on hand when testing starts."),
("so you stay audit ready and can show what changed between quarters", "so you can show testers what changed between quarters"),
("We get you set up fast and on your way to clean access and SOX compliance.", "We get you set up fast and on your way to cleaner access."),
("Start Your First SOX Year With the Evidence Ready", "Start Your First SOX Year With Access Evidence in Order"),
("Solutions for Access Risks, ITGCs, and SOX Compliance", "Solutions for Access Risks, ITGCs, and SOX Programs"),
# L-023 seal
("so testers can check it is complete, accurate, and unchanged before they rely on it.", "so testers can confirm it hasn't changed since it ran and tie its counts back to the ERP."),
# L-024 absolutes
("in each ready system reviewed, from the vendor's own published sources", "in each vendor's published list reviewed, release by release"),
("from the vendor's own published sources, with every finding", "in the vendor's published sources for the release it covers, with every finding"),
("A complete sensitive access and SoD ruleset", "A full sensitive access and SoD ruleset"),
("our complete sensitive access and SoD ruleset for every ready system, built and kept current by our team, with every entitlement mapped.", "our full sensitive access and SoD ruleset for every ready system, built and kept current by our team, with every entitlement in the vendor's published sources mapped."),
("complete rulesets, training, and consulting hours from day one.", "full rulesets, training, and consulting hours from day one."),
("maps every entitlement and, from that, accurately prioritizes the entitlements worth reviewing.", "maps every entitlement in the vendor's published sources and ranks each risk with a written reason, so your team reviews what matters first."),
("a premium ruleset model that maps every entitlement and ranks what's worth reviewing.", "a premium ruleset model that maps every published entitlement and ranks what's worth reviewing."),
# L-026 AI
("plus AI insights (analysis of your findings, trends across runs, and remediation suggestions), a quarterly findings briefing", "plus AI insights (analysis of your findings, trends across runs, and remediation suggestions your team reviews before any change), a quarterly findings briefing"),
# L-029 independence
("Referral or joint project terms, in writing, before any client work. [TBD terms, Jorgen]", "Referral or joint project terms, in writing, before any client work. Each firm decides how its independence rules apply before working with us. [TBD terms, Jorgen]"),
("and bring our software and consulting into your access control work. [TBD terms, Jorgen]", "and bring our software and consulting into your access control work. Each firm decides how its independence rules apply before working with us. [TBD terms, Jorgen]"),
# L-030 founder story
("Most access risk tools hand you a long list of conflicts and leave the cleanup to you.", "Too many access reviews end with a long list of conflicts and the cleanup left to the customer."),
# L-032 self-check
("15 to 20: Ready to Test", "15 to 20: Strong Foundations"),
("Your controls look ready for most tests. The next gain is checking them against a full ruleset on your own data.", "Your answers point to strong habits. The next step is checking them against a full ruleset on your own data."),
("since an auditor treats an answer you can't show the same way as a No.", "since an auditor treats an answer you can't show the same way as a No. This self-check is a guide, not an audit or assessment."),
# L-033
("consulting hours with the people who built the ruleset", "consulting hours with our ruleset team"),
# L-034
("[CONFIRM terms with Daniel and Jorgen]", "[CONFIRM terms with Jorgen, L-034]"),
("We consult with your team on fixing each risk and reaching compliance.", "We consult with your team on fixing each risk."),
("Complete rulesets, training, and consulting hours from day one.", "Full rulesets, training, and consulting hours from day one."),
(">Head of Engineering<", ">Engineering Advisor<"),
(">Ready to Test<", ">Strong Foundations<"),
("Ask us for an NDA before you send anything, and we'll sign one.", "Ask us for an NDA before you send anything, and we'll sign one. The check runs under our Free Access Risk Check Terms, which you accept before you upload. [LAUNCH CHECK: terms page live, L-007]"),
("Confirm your dates with your counsel and auditor.", "This is a summary, not legal advice. Confirm your dates with your counsel and auditor."),
]
