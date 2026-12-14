"""Batch 7 (W-0121, W-0122): the competitor gap pages, moved from hand-written copy files into specs (2026-11-26).

Words moved as written, tags and notes included, with three fixes: Talk to an Auditor's "a working call, not a sales
pitch" line broke ban 20 and was reworded; the two thank you titles moved to Title Case; form errors moved into each
form row's note (as on Request a System). Layouts: Self-Check quiz (quiz.py); IPO Readiness and Partners B; SOX Access
Testing and the Buyer's Guide C; For Audit and Advisory Firms E; Talk to an Auditor and the thank you pages base rows.
"""

PLAIN = "Voice: plain (copy-moves.md, the plain zone)"
MICRO = "Voice: plain (copy-moves.md, microcopy)"
DEMO = ("btn", "Book a Demo", "Demo.dc.html")
STARTER = ("lnk", "Get a Starter Pack", "StarterPack.dc.html")
AUDITOR = ("lnk", "Talk to an Auditor", "TalkToAuditor.dc.html")


def form_note(sent, errors, extra=""):
    """Form rules and errors, kept in the form row's note (the copy file shows them there)."""
    lines = "; ".join(f"{k}: {v}" for k, v in errors)
    return (f"{extra}Four fields (ban 12), labels always visible, honeypot plus rate limits (W-0007), errors per standards "
            f"3.17, matching demo.md. Errors: {lines}. Sent: redirect to {sent}. Privacy line links to /privacy.")


COMMON_ERRORS = [
    ("Too many requests", "That's a lot of requests from one place. Wait a few minutes and send it again."),
]

# 5g. Access Control Self-Check
SELF_CHECK = dict(
    file="self-check.md", artboard="SelfCheck.dc.html", layout="quiz", title="Access Control Self-Check",
    top_note="""Page 5g of sitemap.md. Route /resources/self-check. Resources dropdown, Free Tools column (W-0122). One general,
ERP-agnostic checklist (Connor, 2026-11-26). Scored in the browser: no form, no network call, nothing stored, not
even in browser storage. Main action points to the Starter Pack, since this page is the step before it. Quiz layout
(quiz.py, W-0122). No graphics (3D paused). Built from competitor-pages.md section 5 (studied, nothing copied, W-0045).""",
    meta="A free two-minute check of your ERP access controls: 20 questions on users, sensitive access, SoD, and reviews, scored in your browser with nothing sent.",
    eyebrow="Resources", h1="Access Control Self-Check",
    sub="Twenty questions on how your ERP access is granted, ranked, and reviewed. Your score shows on this page. Nothing you pick leaves your browser.",
    hero_buttons=[("btn", "Start the Self-Check", "#q1")],
    hero_note="""The button scrolls to question 1. "Nothing leaves your browser" is a build check: the page makes no network call
and keeps nothing after the tab closes [CONFIRM in the Phase 5 build check, as P-27].""",
    intro=[dict(h2="How It Works", parts=[
        ("p", "Answer each question Yes, No, or Not Sure. Each Yes scores one point. Not Sure scores zero, since an auditor treats an answer you can't show the same way as a No. This self-check is a guide, not an audit or assessment.")])],
    groups=[
        dict(h2="Who Has Access", questions=[
            "Can you pull a complete list of every active user in your ERP, including integration, service, and non-employee users?",
            "Can you show how that list was pulled, when, and from where, so a tester can check it's complete?",
            "Do you have a written deprovisioning policy that sets how quickly access is removed when someone leaves or changes jobs, and can you show it was followed?",
            "Does every role have a named approver who is responsible for changes to it?",
            "Is administrator access limited to a small, approved group and reviewed monthly on its own?"]),
        dict(h2="Sensitive Access", questions=[
            "Do you have a written list of the access you treat as sensitive or key when it comes to access controls, such as changing permissions, editing vendor bank details, or posting journals?",
            "Is each item on that list ranked by risk, with a reason for the ranking?",
            "Can you trace sensitive access down to the exact entitlement and access level, not just the role name?",
            "Is sensitive access reviewed at least once a quarter?",
            "Are integration and service accounts limited to what they need?"]),
        dict(h2="Segregation of Duties", questions=[
            "Do you have a written SoD ruleset for this ERP?",
            "Was that ruleset built for how this ERP grants access, not copied from another system?",
            "Has the ruleset been updated since the ERP's last major release?",
            "Does each conflict you can't remove have a documented mitigating control?",
            "Does your ruleset leave view-only access out of conflicts, unless seeing the data is the risk itself?"]),
        dict(h2="Reviews and Evidence", questions=[
            "Do reviewers see what each line of access does and why it's risky, not just a role name?",
            "Is every review decision recorded, with who decided and why, and can you prove no individual reviews their own access?",
            "Are access removal decisions from a review automated or checked on a follow up access report to confirm they happened?",
            "Do you regularly match ERP users against your HR system to catch people who left but still have access?",
            "Do you keep each quarter's report, so you can compare one run with the last?"]),
    ],
    groups_note="""Questions come from our method (How We Build Rulesets), common ITGC access testing, and the pains in buyer-research.md (ranks 1 to 3, 7, and 8). They make
no claim about Countersign. Each group is a stacked list, never cards (ban 2). Each question's Yes, No, and Not Sure
are toggle buttons in a labelled group, keyboard reachable, with a visible label (WCAG 2.2 AA, ban 25).""",
    score=dict(
        h2="Your Score",
        note="""Shown after the last question, and updated as answers change. Total out of 20, plus a score per group out of 5;
the lowest group is named first. One band message, below.""",
        bands=[
            (0, 7, "Start With the Population", "Most access findings start with who has access. Start by pulling a complete, provable list of active users and what they hold, then check it against a ruleset built for your ERP."),
            (8, 14, "The Basics Are There", "You have the pieces, but a tester could still question how the list was pulled, why a rule is ranked the way it is, or whether a removal happened."),
            (15, 20, "Ready to Test", "Your answers point to strong habits. The next step is checking them against a full ruleset on your own data."),
        ],
        lowest_line="Your lowest score is in [group]. Start there.",
        after_note=""""Your lowest group" line, shown under the band: "Your lowest score is in [group]. Start there."
Band names and lines are ours; no percentages or outcomes claimed (proof inventory, Not yet).""",
    ),
    rows=[],
    close_h2="See It on Your Own Data",
    close_p="Our free access risk check runs 20 key access risks against your own export, then walks you through the results on a 30-minute call: the users, roles, and entitlements behind 5 key SoD conflicts, with clean-up suggestions, plus high-level stats on the rest. Your export and results are deleted within 60 days.",
    close_buttons=[("btn", "Get a Starter Pack", "StarterPack.dc.html"), ("lnk", "Book a Demo", "Demo.dc.html")],
    close_note="Starter pack claims repeat starter-pack.md and clear with the Resources launch gate row (W-0078, W-0082).",
)

# 3h. IPO Readiness
IPO = dict(
    file="ipo-readiness.md", artboard="IpoReadiness.dc.html", layout="B", title="IPO Readiness for ERP Access Controls",
    top_note="""Page 3h of sitemap.md. Route /solutions/ipo-readiness. Solutions dropdown, By Job column (W-0122). Deepens the
"Audit and IPO readiness" row on Solutions, which links here. Layout B, numbered path beside a pinned heading
(W-0116). No graphics (3D paused). Studied from competitor-pages.md (nothing copied, W-0045). Not legal or
accounting advice: the timing section says to confirm with counsel and the auditor.""",
    meta="Get ERP access controls ready before your first SOX year: a complete user list, ranked rules, SoD, reviews, and evidence, in order, with a readiness worksheet.",
    eyebrow="Solutions", h1="Get Your ERP Access Controls Ready Before the First SOX Year",
    sub="A company going public has to show who can do what in its ERP, and prove it. Here is the order we'd build it in.",
    hero_buttons=[DEMO, STARTER],
    intro=[dict(h2="Why the First Year Exposes Access Gaps", parts=[
        ("p", "Before an IPO, access is often granted by whoever set up the ERP and rarely written down. A private company can live with that. A public one has to show its controls work, and testers start with access: who holds what, who approved it, and whether anyone checked."),
        ("p", "Testers also ask how the access list itself was pulled. A list you can't prove is complete is a finding on its own, before anyone looks at a conflict.")],
        note="""Sources (buyer-research.md theme 2): KPMG, "Mastering IT Scoping for SOX Compliance" (2026); PCAOB staff spotlight
on information produced by the company (April 18, 2024). No claim about any auditor's view of Countersign.""")],
    path_h2="Build It in This Order",
    path_p="Five steps, in the order a first SOX year tests them.",
    rows=[
        dict(h2="Get a Complete List of Users and Access", parts=[
            ("p", "Every user, including integration accounts and non-employee users, with every role and what each role grants. Record how and when the list was pulled, so a tester can check it's complete.")]),
        dict(h2="Decide What Counts as Sensitive", parts=[
            ("p", "Write down the access that could change the financial statements or the controls themselves, such as editing vendor bank details, posting journals, or changing permissions. Rank each item and give the reason. We'll help you build out your RACM and map its key controls back to the access controls in each system you connect to Countersign. [LAUNCH CHECK]")]),
        dict(h2="Finalize the Risks in Scope", parts=[
            ("p", "Finalize the in-scope population of sensitive access and SoD risks you'll prioritize: the ones management has determined are key controls for this ERP. For each conflict you can't remove, name the control that covers it.")]),
        dict(h2="Run Access Reviews Approvers Can Judge", parts=[
            ("p", "Our consulting helps you decide who is responsible for which users and roles, then set up reviews where each approver sees what the access does and why it's risky. Nobody reviews their own access, and every keep or remove decision is recorded with who made it and why, then confirmed on the next run. The goal is access controls that are stable by the end of your first year. [LAUNCH CHECK]")]),
        dict(h2="Keep the Evidence as You Improve", parts=[
            ("p", "Save each run, with the rules it used and the data it read, so you can show the same result again and compare runs as you improve your access controls over time.")]),
        dict(h2="When Each Piece Is Due", outro=True, parts=[
            ("dl", [
                ("First periodic report after the IPO:", "the CEO and CFO certify the report under Sections 302 and 906."),
                ("First annual report:", "newly public companies can usually leave out management's report on internal control over financial reporting."),
                ("Second annual report:", "management's assessment under Section 404(a) is generally due. The auditor's attestation under 404(b) follows for most filers."),
                ("Emerging growth companies:", "the auditor's attestation isn't required while the company stays an emerging growth company.")]),
            ("p", "This is a summary, not legal advice. Confirm your dates with your counsel and auditor.")],
            note="""Short, plain timeline. Every line cites its source in this note; the page shows "Confirm your dates with your
counsel and auditor" under the list. EGC thresholds are not quoted, since they change. Sources: KPMG, "The IT SOX and IPO journey"
(302 and 906 with the first periodic report), https://assets.kpmg.com/content/dam/kpmg/bm/pdf/2024/01/kpmg-it-sox-journey-summary.pdf ;
Deloitte DART 7.5 (Regulation S-K Item 308 phase-in: not before the second annual report),
https://dart.deloitte.com/USDART/tree/vsid/435527 ; Marcum, 2021-12-02 (EGC relief from the auditor's attestation),
https://www.marcumllp.com/insights/going-public-what-companies-need-to-know-about-sox-compliance . Read 2026-11-26.
[CONFIRM wording with counsel before launch.]"""),
        dict(h2="Readiness Worksheet", outro=True, parts=[
            ("p", "A blank worksheet to fill in with your team, built around the key sensitive access and SoD risks management sees as vital to ICFR and your ERP controls: one row per item, with an owner, the evidence you'll keep, and a target date."),
            ("table", ["Step", "Owner", "Evidence you'll keep", "Target date"], [
                ["Complete user and access list, with how and when it was pulled", "", "", ""],
                ["Key sensitive access risks over ICFR, ranked with reasons", "", "", ""],
                ["Key SoD risks in scope, with the controls that cover them", "", "", ""],
                ["RACM with key controls mapped to access controls", "", "", ""],
                ["Approvers named for each set of users or roles", "", "", ""],
                ["Access reviews with recorded decisions", "", "", ""],
                ["Saved runs compared over time", "", "", ""]]),
            ("link", "Take the Access Control Self-Check", "SelfCheck.dc.html")],
            note="Shown on the page as a table, plus a download (CSV or PDF) built with the page [TBD format]. No form in front of it."),
        dict(h2="How We Help", outro=True, parts=[
            ("p", "Each step above maps to something in every report: the complete population, ranked sensitive access risks, SoD conflicts at the entitlement and access level, reviews with a decision on every line, and an audit trail on every report. [LAUNCH CHECK]"),
            ("p", "Each ruleset sets out how its ERP grants access, and every rule carries its ranking, the reason behind it, and suggested mitigating controls."),
            ("link", "See the Product", "Product.dc.html")],
            note="""First paragraph repeats Product and Audit Trail claims (RPT-012; access reviews are being built, release planned in the near future, W-0296;
if not built by launch, say so). Second paragraph is true today: P-04, P-29, P-30, P-31."""),
    ],
    close_h2="Start Your First SOX Year With Access Evidence in Order",
    close_p="A 30-minute overview of how the reports work on your ERP, and what an auditor would see.",
)

# 3i. SOX Access Testing
SOX = dict(
    file="sox-access-testing.md", artboard="SoxAccessTesting.dc.html", layout="C", title="SOX Access Testing for ERP Systems",
    top_note="""Page 3i of sitemap.md. Route /solutions/sox-access-testing. Solutions dropdown, By Job column (W-0122). Deepens the
"SOX ITGC access testing" row on Solutions, which links here. Layout C, questions first (W-0116): each row opens
with what a tester asks. No graphics (3D paused). Never claims an auditor accepts our evidence (proof inventory,
Not yet). Studied from competitor-pages.md (nothing copied, W-0045).""",
    meta="What testers ask when they test ERP user access and SoD as SOX ITGCs, where those tests most often fail, and how every finding shows the evidence behind it.",
    eyebrow="Solutions", h1="SOX Access Testing for ERP Systems",
    sub="What a tester asks when they test user access and SoD, and what you need in hand before they ask.",
    hero_buttons=[DEMO, STARTER],
    intro=[dict(h2="Where Access Tests Fail", parts=[
        ("p", "Access testing rarely fails on the conflict itself. It fails on the report: a user list nobody can prove is complete, rules nobody can explain, or a review where every line was approved without a reason."),
        ("p", "In KPMG's 2026 poll of more than 2,900 audit and risk leaders, user access review problems ranked first among SOX IT challenges, and problems with key reports ranked second."),
        ("link", "Read the Full SOX Access Testing Article", "ArticleSoxAccessTesting.dc.html"),
        ("link", "Read the KPMG Report", "https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf")],
        note="""Source: KPMG, "Mastering IT Scoping for SOX Compliance" (2026), webcast poll, February 2026 (36% and 28%):
https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf . Read 2026-11-25
(buyer-research.md theme 2). Shown with its source link on the page (ban 11).""")],
    q_h2="What Testers Ask",
    rows=[
        dict(q="Is this every user who can sign in, and how do you know?", h2="The Population", lc=True, parts=[
            ("p", "The list has to include integration accounts and non-employee users, and show how, when, and from where it was pulled. Testers check that the report is complete and accurate before they test anything in it."),
            ("p", "Every run starts from the full user list, and its audit trail names the source, the date, and the ruleset release it used.")],
            note=("Answers say what the company needs; the last line of each says what our report gives, tagged where it waits "
                  "on the build. PCAOB staff spotlight, April 18, 2024 (testing information produced by the company); RPT-012.")),
        dict(q="Why is this access treated as sensitive, and this pair as a conflict?", h2="The Rules", parts=[
            ("p", "A ruleset is only as strong as the reasons behind it. Each rule needs a ranking, a reason for that ranking, and a link to the risk it covers."),
            ("p", "Every rule we ship carries its Access Description, Risk Description, Risk Rank, Risk Ranking Rationale, Compliance Mapping, and Financial Statement Assertions."),
            ("link", "See How We Build Rulesets", "HowWeMap.dc.html")],
            note="P-31, true today."),
        dict(q="What exactly does this user hold that makes it a conflict?", h2="The Level of Detail", lc=True, parts=[
            ("p", "A role name isn't enough. The finding has to name the entitlement and access level on both sides, so the tester can trace it back to the ERP."),
            ("p", "Every finding names the user, role, entitlement, access level, risk ranking, and risk description.")],
            note="Audit Trail launch check. View-only sentence cut (W-0128)."),
        dict(q="This conflict is still here. What covers it?", h2="Covered Conflicts", lc=True, parts=[
            ("p", "Some conflicts can't be removed. The tester then needs the control that covers the risk, and evidence it ran."),
            ("p", "Each rule carries suggested mitigating controls and a field for your own control ID. A covered conflict is cleared with its control ID and a reason, and stays on the record. You choose whether mitigated results are left out of the report or reported with clear documentation.")],
            note="Fields: P-30, true today. Clearing in the software, and leaving out or showing mitigated results: launch checks (RPT-014, W-0128)."),
        dict(q="Who approved this access, and did the removals happen?", h2="Reviews and Removals", lc=True, parts=[
            ("p", "A review holds up when every line has a decision, a name, and a reason, and when removed access is gone on the next run."),
            ("p", "Access reviews record a keep or remove decision on every line, from the approver responsible for those users or roles and never from the user under review, and reports track progress over time.")],
            note="""Access reviews are being built, release planned in the near future (Connor, 2026-12-14, W-0296; was ships after launch,
Q-09 C): if not built by launch, the last paragraph says so."""),
        dict(q="What changed since the last time we tested?", h2="Changes Between Quarters", lc=True, parts=[
            ("p", "Testers compare periods. That needs each run kept, with the rules it used, so two runs can be set side by side."),
            ("p", "Every run is kept, and two runs can be compared. When the ERP vendor ships a release, we offer an updated ruleset to address new risks the release has introduced.")],
            note="Run keeping and comparison: RPT-010, launch check. Release per vendor release: P-09, P-10 (no date promised)."),
    ],
    outro=[dict(h2="What We Don't Claim", parts=[
        ("p", "Your auditor decides what evidence they rely on. We share our release notes and proof that the software works as intended, such as an administrator's guide and, once complete, our SOC 1 Type II report, so they can judge it. [LAUNCH CHECK]"),
        ("link", "See the Release Notes", "ErpReleaseNotes.dc.html")],
        note='Keeps the page true to the proof inventory: "auditors accept our evidence" is on the Not yet list until PRD-023.')],
    close_h2="Have the Evidence Ready Before the Tester Asks",
    close_p="A 30-minute overview of a full report, its audit trail, and how a finding traces back to the ERP.",
)

# 3j. For Audit and Advisory Firms
AUDIT_FIRMS = dict(
    file="audit-firms.md", artboard="AuditFirms.dc.html", layout="E", title="For Audit and Advisory Firms",
    top_note="""Page 3j of sitemap.md. Route /solutions/audit-firms. Solutions dropdown, By Team column (W-0122). For external audit
and advisory firms. Two actions (W-0121): Book a Demo first, Talk to an Auditor second. Layout E, editorial with
margin facts (W-0116). No graphics (3D paused). Never says auditors accept, approve, or rely on our evidence
(proof inventory, Not yet, until PRD-023). Never names a firm or shows a logo (ban 3). Pitch changed (Connor, 2026-11-28,
W-0128): rulesets are our IP and are never shared with firms; the page pitches partnering with us and the ruleset as
a premium model. The method row is cut to one line and the source list is gone (replaces W-0125's "kept on purpose").""",
    meta="For audit and advisory firms: partner with Countersign to serve your clients better, with a premium ruleset model that maps every published entitlement and ranks what's worth reviewing.",
    eyebrow="Solutions", h1="For Audit and Advisory Firms",
    sub="Partner with us on your clients' access control work. Our rulesets are a premium model that maps every entitlement in the vendor's published sources and ranks each risk with a written reason, so your team reviews what matters first.",
    hero_buttons=[DEMO, AUDITOR],
    rows=[
        dict(h2="A Premium Ruleset Model", parts=[
            ("p", "Every rule is mapped to the most granular entitlement and carries its Access Description, Risk Description, Risk Rank, Risk Ranking Rationale, Compliance Mapping, and Financial Statement Assertions, plus suggested mitigating controls. Your clients' reports show that detail on every finding, so your team spends its time on the access worth reviewing. The rulesets stay in the software and aren't shared outside it."),
            ("link", "See the Product", "Product.dc.html")],
            margin="Each ready system has a one-page datasheet with its ruleset's counts.",
            note="P-31, P-30, true today. Counts moved to each system's datasheet (W-0125)."),
        dict(h2="Built From the Vendor's Own Sources", parts=[
            ("p", "Every ruleset is built from the ERP vendor's own published sources and approved by a Certified Internal Auditor before release.")],
            note="P-07, P-08, true today. Source list cut (W-0128)."),
        dict(h2="Release Notes You Can Cite", parts=[
            ("p", "Each ruleset release names the vendor release it covers and ships with its release notes. When the vendor ships its next release, a new ruleset release follows."),
            ("link", "See the Release Notes", "ErpReleaseNotes.dc.html")],
            note="P-09, P-10 (no date promised), true today."),
        dict(h2="The Same Report Across Your Clients", lc=True, parts=[
            ("p", "Your clients may run different ERPs. Each one gets its own access model and the same core report fields, and every finding names the user, role, entitlement, access level, ranking, and rationale.")],
            margin="Four ERPs ready. [LAUNCH CHECK]",
            note="Any-ERP line and four Ready ERPs (W-0084); finding detail repeats the Audit Trail row."),
        dict(h2="What We Don't Claim", parts=[
            ("p", "You decide what evidence you rely on. We publish our release notes and walk you through how any finding was produced, so you can judge it.")]),
        dict(h2="Talk It Through With a Certified Internal Auditor", parts=[
            ("p", "Connor Thompson holds the CIA, CISA, and CISSP certifications and approves every ruleset release. Book a 30-minute consulting call on your clients' biggest ITGC problems and how we might be able to help."),
            ("button", "Talk to an Auditor", "TalkToAuditor.dc.html")],
            note="P-21, P-08, true today. Button goes to /talk-to-an-auditor (W-0121)."),
        dict(h2="Partner With Us", parts=[
            ("p", "Partner with us to serve your clients better: refer clients, work on client projects together, and bring our software and consulting into your access control work. Each firm decides how its independence rules apply before working with us. [TBD terms, Jorgen]"),
            ("link", "See the Partner Program", "Partners.dc.html")]),
    ],
    close_h2="See the Software in Action or Discuss Partnership Opportunities",
    close_p="In 30 minutes, we show you the software and its reports, and talk through how we could work together on your client work.",
)

# 6b. Partners
PARTNERS = dict(
    file="partners.md", artboard="Partners.dc.html", layout="B", title="Partners", voice=PLAIN,
    top_note="""Page 6b of sitemap.md. Route /who-we-are/partners. Who We Are dropdown, Company column (W-0122). A Become a Partner
path for consultants, implementers, and audit and advisory firms. No partner list, names, or logos until one
signs with written approval (ban 3, WEB-008). Partner terms [TBD, Jorgen]. Layout B, numbered path (W-0116).
No graphics (3D paused).""",
    meta="Become a Countersign partner: consultants, ERP implementers, and audit and advisory firms who refer clients or work with us on access control projects.",
    eyebrow="Who We Are", h1="Become a Partner",
    sub="For consultants, ERP implementers, and audit and advisory firms whose clients need access control reporting.",
    hero_buttons=[("btn", "Apply to Partner", "#apply")],
    hero_note="Button scrolls to the form below.",
    intro=[dict(h2="Who It's For", parts=[("ul", [
        "Consultants who help clients with SOX, internal audit, or access cleanup",
        "ERP implementers who set up roles and security during a rollout",
        "Audit and advisory firms that test or design access controls"])])],
    path_h2="How It Works",
    path_p="Four steps from the first form to working on client projects together.",
    rows=[
        dict(h2="Tell Us About Your Firm", parts=[("p", "Send the short form below. We reply within one business day.")]),
        dict(h2="Talk It Through", parts=[("p", "A 30-minute call on your clients, the systems they run, and how you'd like to work together.")]),
        dict(h2="Agree the Terms", parts=[("p", "Referral or joint project terms, in writing, before any client work. Each firm decides how its independence rules apply before working with us. [TBD terms, Jorgen]")]),
        dict(h2="Work Together", lc=True, parts=[
            ("p", "Once the terms are signed, your firm gets its own Countersign tenant, set up under your partner contract, so your team can run reports for your clients. We walk your team through the software and its reports first.")],
            note="Partner tenant under the partner contract (Connor, 2026-11-28, W-0133); a tenant is one customer organization, hard isolated, so client data stays inside the partner tenant; needs the app (launch check)."),
        dict(h2="What Partners Get", outro=True, parts=[("ul", [
            "Release notes for every system we map",
            "A named contact for client questions",
            "Partner terms set out in writing [TBD, Jorgen]"])]),
        dict(h2="Apply to Partner", outro=True, id="apply", parts=[
            ("form", "Partner request", [
                ("p-name", "Name", "text", None),
                ("p-email", "Work email", "email", "We'll reply here within one business day."),
                ("p-firm", "Firm", "text", None),
                ("p-systems", "Which systems do your clients run?", "text", "Type one or more, like NetSuite or Workday.")],
             "Send Partner Request", "ThankYouPartner.dc.html",
             "We use these details only to reply and follow up on your request.")],
            note=form_note("/thank-you/partner", [
                ("Name", "Enter your name."), ("Work email", "Enter an email address, like name@company.com."),
                ("Firm", "Enter your firm's name."), ("Which systems?", "Type at least one system.")] + COMMON_ERRORS + [
                ("Server error", "The request didn't go through on our side. Send it again, or email partners@[TBD domain].")],
                "Retention: docs/form-data-retention.md, partner request row. ")),
    ],
    close_h2="Not Ready to Apply?",
    close_p="See the software and its reports first.",
    close_buttons=[DEMO, ("lnk", "See the Product", "Product.dc.html")],
)

# 5h. How to Choose Access Control Software
BUYERS_GUIDE = dict(
    file="buyers-guide.md", artboard="BuyersGuide.dc.html", layout="C", title="How to Choose Access Control Software",
    top_note="""Page 5h of sitemap.md. Route /resources/buyers-guide. Resources dropdown, Learn column (W-0122, item 5). Ten
questions a buyer should ask any SoD and sensitive access vendor, each with how we answer it and its proof ID or a
[LAUNCH CHECK]. Names no competitor and compares with no one (W-0015); built from competitor-pages.md section 5 and
buyer-research.md section 2 (studied, nothing copied, W-0045). Never says auditors accept our evidence (proof
inventory, Not yet). Layout C, questions first (W-0116). No graphics (3D paused).""",
    meta="Ten questions to ask any SoD and sensitive access vendor before you buy, from who wrote the rules to what it costs, with how Countersign answers each one.",
    eyebrow="Resources", h1="How to Choose Access Control Software",
    sub="Ten questions to ask every SoD and sensitive access vendor on your shortlist, us included. Under each one is how we answer it, with the proof beside the answer.",
    hero_buttons=[DEMO, STARTER],
    q_h2="Ten Questions to Ask Any Vendor",
    rows=[
        dict(q="Can we see what's in a rule before we sign?", h2="What's Inside a Rule", parts=[
            ("p", "How we answer: Every rule carries its Access Description, Risk Description, Risk Rank, Risk Ranking Rationale, Compliance Mapping, and Financial Statement Assertions."),
            ("link", "See the NetSuite Ruleset", "ErpNetSuite.dc.html")],
            note="P-31, true today. The one rule explained is on erp-netsuite.md (W-0117); no other rule detail is public (W-0074). The order follows buyer-research.md: the rules first, then evidence, then data and price."),
        dict(q="Does every rule say why it's ranked the way it is?", h2="The Reason Behind Each Ranking", parts=[
            ("p", "How we answer: Each rule carries its ranking, Critical, High, Medium, or Low, and the written reasoning behind it.")],
            note="P-04, P-05, true today."),
        dict(q="Does a finding name the exact entitlement, or only the role?", h2="Findings at the Entitlement Level", lc=True, parts=[
            ("p", "How we answer: Each rule points at the entitlements and access levels behind it. Every finding names the user, the role, the entitlement, the access level, the ranking, and the rationale.")],
            note="P-03b true today; re-check the count the day copy goes live. Finding detail repeats the Audit Trail row."),
        dict(q="Will view-only access fill the report with SoD conflicts?", h2="View-Only Access", lc=True, parts=[
            ("p", "How we answer: You choose which access levels are reported against, so view-only access can stay out of SoD conflicts. You can also use our rulesets or build your own. [LAUNCH CHECK]")],
            note="P-32, launch check (W-0128); P-28 stays the default ruleset behavior."),
        dict(q="Which vendor release do the rules cover, and what happens when the vendor ships the next one?", h2="Tied to the Vendor's Release", parts=[
            ("p", "How we answer: Each ruleset release names the vendor release it covers. NetSuite Standard Ruleset v1.0 covers NetSuite 2026.2. Each release ships with release notes, and a new ruleset release follows the vendor's next release."),
            ("link", "See the Release Notes", "ErpReleaseNotes.dc.html")],
            note="P-01, P-09, P-10, true today. No date promised (P-10)."),
        dict(q="Who wrote the rules, from what sources, and who signed them off?", h2="Who Built the Rules", parts=[
            ("p", "How we answer: Every ruleset follows the same written method, starting from the vendor's own published sources. That means the vendor's published entitlement lists and security documentation for each ERP. Each release is approved by Connor Thompson, who holds the CIA, CISA, and CISSP certifications."),
            ("link", "See How We Build Rulesets", "HowWeMap.dc.html")],
            note='P-13, P-07, P-08, P-21, true today. Say "a certified internal auditor", never "auditors" (Not yet list).'),
        dict(q="When access can't be removed, can we record the control that covers it?", h2="Mitigating Controls", lc=True, parts=[
            ("p", "How we answer: Each rule carries suggested mitigating controls and fields for your own control ID and description. A covered conflict is cleared in the software with your control ID and a reason on record, then left out of the report or shown with its documentation.")],
            note="P-30, true today for the fields; clearing a covered conflict in the software is the launch check."),
        dict(q="Can we show a tester how each report was produced?", h2="Evidence a Tester Can Follow", parts=[
            ("p", "How we answer: Every report carries an audit trail: the ruleset release used, the export read, and its row counts. Every run is kept, so you can compare two runs between quarters. [LAUNCH CHECK] Whether that's enough evidence is your auditor's call, so we publish the method and release notes for them to judge."),
            ("link", "See the Audit Trail", "ProductRunRecord.dc.html")],
            note="RPT-012, RPT-010, launch check. Never claims auditor acceptance (Not yet, PRD-023)."),
        dict(q="What do you read from our ERP, and who can see it?", h2="What You Read From Our ERP", parts=[
            ("p", "How we answer: Data comes in by a read-only connection or an upload. We read users, roles, and entitlements, never transactions, balances, or customer records. [LAUNCH CHECK] AI tools used to write our code never see customer data, and our screenshots and demos use made-up data only."),
            ("link", "See How Your Data Gets In", "ProductIntegrations.dc.html")],
            note="Integrations page launch check (DB-011, SEC-013); P-26 and P-25, true today."),
        dict(q="What does it cost, and what's in the price?", h2="The Full Price", lc=True, parts=[
            ("p", "How we answer: Our list prices are on the Pricing page, per year, set by users in scope and the ERPs you cover. Every plan includes our premium ruleset for each ERP, every new ruleset release, training and onboarding, and at least 20 hours of consulting, and add-ons are priced on the same page."),
            ("link", "See Pricing", "Pricing.dc.html")],
            note="Four-tier list prices (W-0094), revisited after the first deals; launch check as on Pricing."),
    ],
    outro=[dict(h2="Where We'll Say No", parts=[
        ("p", "Some answers are no. We don't do provisioning, access requests, or privileged access management. We don't have a SOC 2 report yet; it's on our roadmap, and the Trust Center shows where we stand."),
        ("link", "See the Trust Center", "TrustCenter.dc.html")],
        note="""Not yet list (provisioning and access requests not on the roadmap; SOC 2 a roadmap item, never a status);
positioning.md section 1 (who it's not for).""")],
    close_h2="Ask Us All Ten on a Call",
    close_p="A 30-minute overview where we answer each question with a report in front of you.",
)

# 8b. Talk to an Auditor
TALK = dict(
    file="talk-to-an-auditor.md", artboard="TalkToAuditor.dc.html", layout="rows", title="Talk to an Auditor", voice=PLAIN,
    top_note="""New page (W-0121). Route /talk-to-an-auditor. Reached only from the Talk to an Auditor button on IT Audit, Internal
Audit, and For Audit and Advisory Firms; not in the nav. Same form rules as demo.md: 4 fields (ban 12), labels
always visible, honeypot plus rate limits (W-0007), errors per standards 3.17. The system is typed in, since
auditors test more ERPs than the four Ready ones. Retention: docs/form-data-retention.md, auditor call row.""",
    meta="Book a 30-minute consulting call with a certified internal auditor to plan how to solve your biggest ITGC problems, and how we might be able to help.",
    eyebrow="Talk to an Auditor", h1="Talk to an Auditor",
    sub="A 30-minute consulting call with Connor Thompson (CIA, CISA, CISSP) to plan how to solve your biggest ITGC problems, and how we might be able to help.",
    hero_buttons=[],
    hero_note="P-21, P-08, true today.",
    rows=[
        dict(h2="Call Request", parts=[
            ("form", "Call request", [
                ("a-name", "Name", "text", None),
                ("a-email", "Work email", "email", "We'll send the call details here."),
                ("a-company", "Company or firm", "text", None),
                ("a-system", "Which system?", "text", "Type the ERP you'd like to talk about, like NetSuite or Workday.")],
             "Send Call Request", "ThankYouAuditor.dc.html",
             "We use these details only to arrange the call and follow up on it.")],
            note=form_note("/thank-you/auditor-call", [
                ("Name", "Enter your name."), ("Work email", "Enter an email address, like name@company.com."),
                ("Company or firm", "Enter your company or firm's name."),
                ("Which system?", "Type the system you'd like to talk about.")] + COMMON_ERRORS + [
                ("Server error", "The request didn't go through on our side. Send it again, or email audit@[TBD domain].")])),
        dict(h2="What the Call Covers", parts=[
            ("ul", [
                "Your biggest ITGC problems, starting with access controls",
                "Where testing or reviews keep breaking down, and what companies should be doing about it",
                "How our software and consulting might help, from access reports to authentication, change management, key control mapping, and building a RACM [LAUNCH CHECK]"]),
            ("p", "We come with set questions to find the problems quickly, so you leave with a plan to work from. It's an introductory call, not an audit, an assurance engagement, or legal advice. For a walkthrough of the product, book a demo."),
            ("link", "Book a Demo", "Demo.dc.html")],
            note='Reworded 2026-11-26: the old line, "a working call, not a sales pitch", broke ban 20. Now a consulting call (Connor, 2026-11-28, W-0128, changes W-0121); the set questions and answers are a WEB build item.'),
    ],
    close_h2="Want the Product Walkthrough Instead?",
    close_p="A 30-minute overview of a full report, its audit trail, and how a finding traces back to the ERP.",
)

# 11b. Auditor call thank you
THANKS_AUDITOR = dict(
    file="thank-you-auditor-call.md", artboard="ThankYouAuditor.dc.html", layout="rows", title="Call Request Received",
    voice=MICRO,
    top_note="""Page 11b of sitemap.md. Route /thank-you/auditor-call. noindex, not in the XML sitemap (WEB-016, WEB-019). Booking
link is a plain link to the calendar tool, never an embed (PRV-019). [TBD] calendar tool. Same shape as
thank-you-demo.md.""",
    meta="Your call request reached us. We reply within one business day with times for a 30-minute call, or you can pick a time right now from our booking calendar.",
    eyebrow="Talk to an Auditor", h1="Your Call Request Is In",
    sub="We reply within one business day with times for a 30-minute call. If you'd rather pick a time now, the calendar is one click away.",
    hero_buttons=[("btn", "Book a Time", "#")],
    rows=[
        dict(h2="Before the Call", parts=[
            ("p", "If you have specific topics you would like to discuss, let us know in the reply and we will come ready to address your concerns.")]),
        dict(h2="One Next Step", parts=[("link", "See How We Build Rulesets", "HowWeMap.dc.html")]),
    ],
)

# 11c. Partner thank you
THANKS_PARTNER = dict(
    file="thank-you-partner.md", artboard="ThankYouPartner.dc.html", layout="rows", title="Partner Request Received",
    voice=MICRO,
    top_note="""Page 11c of sitemap.md. Route /thank-you/partner. noindex, not in the XML sitemap (WEB-016, WEB-019). Same shape as
thank-you-demo.md.""",
    meta="Your partner request reached us. We reply within one business day to set up a 30-minute call about your clients, the systems they run, and working together.",
    eyebrow="Partners", h1="Your Partner Request Is In",
    sub="We reply within one business day to set up a 30-minute call about your clients and how you'd like to work together.",
    hero_buttons=[],
    rows=[
        dict(h2="Before the Call", parts=[
            ("p", "Book a demo to see the software and its features before the call, so you can be confident we will provide value to your clients.")]),
        dict(h2="One Next Step", parts=[("link", "Book a Demo", "Demo.dc.html")]),
    ],
)

SPECS = [SELF_CHECK, IPO, SOX, AUDIT_FIRMS, PARTNERS, BUYERS_GUIDE, TALK, THANKS_AUDITOR, THANKS_PARTNER]
