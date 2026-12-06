"""Batch 4 (W-0111): the Resources menu. Layouts per W-0116; Connor's answers in W-0118.

Articles lists the 20 drafts in articles/ by topic; ERP Access Guides groups each ERP's five (layout D, one tab per
ERP); Training and Docs is layout C; the NetSuite Access Model page (layout E) reads articles/netsuite/
article-1-access-model.md at build time, so the article file stays the one source (W-0112). Titles are the drafts'
own headlines in Title Case; summaries are ours. On the canvas only the NetSuite Access Model title links (W-0118, 1A).
"""

ART_PAGE = "ArticleNetSuiteAccessModel.dc.html"

# Article file per topic: the -v3 drafts are the current versions (Connor, 2026-11-28, W-0137).
TOPIC_FILE = {"access-model": "article-1-access-model-v3.md", "sensitive-access": "article-2-sensitive-access-v3.md",
              "four-areas": "article-3-four-areas-v3.md", "mitigating-controls": "article-4-mitigating-controls-v3.md",
              "access-reviews": "article-5-uar-v3.md"}
ERP_CAMEL = {"netsuite": "NetSuite", "sap-concur": "SapConcur", "fusion-cloud": "FusionCloud", "business-central": "BusinessCentral"}
TOPIC_CAMEL = {"access-model": "AccessModel", "sensitive-access": "SensitiveAccess", "four-areas": "FourAreas",
               "mitigating-controls": "MitigatingControls", "access-reviews": "AccessReviews"}
SOX_ARTBOARD = "ArticleSoxAccessTesting.dc.html"


def article_artboard(erp, topic):
    """Every article has its own page and artboard (W-0137); NetSuite's access model keeps its first name."""
    return f"Article{ERP_CAMEL[erp]}{TOPIC_CAMEL[topic]}.dc.html"

# (topic key, topic heading, topic intro)
TOPICS = [
    ("access-model", "Access Models", "How each ERP grants access: the smallest right, how rights are bundled into roles, how users get them, and the paths that skip the role."),
    ("sensitive-access", "Why Sensitive Access Matters", "Why some single entitlements are risky on their own, with examples from each ruleset by rule name and ranking."),
    ("four-areas", "The Five Key Areas to Control", "Master data, high-risk configuration, customization and development, high-risk transactions, and sensitive data, with examples from each ERP."),
    ("mitigating-controls", "Mitigating Controls for SoD Conflicts", "When a conflict can't be removed: system versus manual mitigation, and what holds up in testing."),
    ("access-reviews", "What to Test in a User Access Review", "What a thorough review checks, at the level each ERP grants access, not just the role name."),
]

ERPS = [("netsuite", "NetSuite"), ("sap-concur", "SAP Concur"), ("fusion-cloud", "Oracle Fusion Cloud"), ("business-central", "Business Central")]

# ARTICLES[erp][topic] = (title in Title Case, one-line summary). Titles from each draft's h1.
ARTICLES = {
    "netsuite": {
        "access-model": ("How NetSuite Access Works, and Where a Role Review Misses It", "Access belongs to the user: roles, global permissions, employee records, and integration logins all add to it."),
        "sensitive-access": ("Why One NetSuite Permission Can Be a Finding on Its Own", "How a single permission earns its ranking, starting with who can change vendor bank details."),
        "four-areas": ("The Five Key Areas of NetSuite Access to Control", "Why a journal approval test can pass all year while one accounting preference could have switched it off."),
        "mitigating-controls": ("Mitigating SoD Conflicts in NetSuite: What Holds Up in Testing", "System versus manual mitigation, and why a reviewer who can edit vendor bank details breaks the control."),
        "access-reviews": ("What to Test in a NetSuite User Access Review", "The full population, every permission and access level behind each role, and a list the reviewer can read."),
    },
    "sap-concur": {
        "access-model": ("How SAP Concur Access Works, and Where a Role Review Misses It", "One identity across Expense, Request, Invoice, and Travel, where groups, delegates, and approvers decide what a role reaches."),
        "sensitive-access": ("Why One SAP Concur Role Can Be a Finding on Its Own", "How one role, such as Reimbursement Manager, can reach both the funding accounts and the payment itself."),
        "four-areas": ("The Five Key Areas of SAP Concur Access to Control", "Why a clean expense approval test can miss who is able to make someone an approver or raise a limit."),
        "mitigating-controls": ("Mitigating SoD Conflicts in SAP Concur: What Holds Up in Testing", "System versus manual mitigation, and why a reviewer who also approves, or acts as a delegate, breaks the control."),
        "access-reviews": ("What to Test in an SAP Concur User Access Review", "Roles, plus who each person approves for, who their delegates are, and which groups their roles reach."),
    },
    "fusion-cloud": {
        "access-model": ("How Oracle Fusion Cloud Access Works, and Where a Role Review Misses It", "Job and abstract roles inherit duty roles and privileges several levels deep, and data security decides which records they reach."),
        "sensitive-access": ("Why One Oracle Fusion Cloud Privilege Can Be a Finding on Its Own", "How one privilege can set up an ad hoc payee and pay it from a company bank account."),
        "four-areas": ("The Five Key Areas of Oracle Fusion Cloud Access to Control", "Why a clean invoice approval test can miss who is able to change the approval rules."),
        "mitigating-controls": ("Mitigating SoD Conflicts in Oracle Fusion Cloud: What Holds Up in Testing", "System versus manual mitigation, and why auditing has to be on all year for a bank change review to count."),
        "access-reviews": ("What to Test in an Oracle Fusion Cloud User Access Review", "The duty roles and privileges inside each role, not just its name, and a list the reviewer can read."),
    },
    "business-central": {
        "access-model": ("How Business Central Access Works, and Where a Permission Set Review Misses It", "A user's access is their license, every permission set that reaches them, and the company on each assignment."),
        "sensitive-access": ("Why One Business Central Permission Can Be a Finding on Its Own", "How one permission on the payment file setup can change where every payment it formats is sent."),
        "four-areas": ("The Five Key Areas of Business Central Access to Control", "Why a clean journal approval test can miss a posting date window set wider than the company's."),
        "mitigating-controls": ("Mitigating SoD Conflicts in Business Central: What Holds Up in Testing", "System versus manual mitigation, and why the change log has to cover vendor bank accounts all year."),
        "access-reviews": ("What to Test in a Business Central User Access Review", "The objects inside each permission set, not just its name, and a list the reviewer can read."),
    },
}

ACCESS_LINE = {
    "netsuite": "NetSuite grants access through permissions at View, Create, Edit, or Full, bundled into roles a user can switch between.",
    "sap-concur": "SAP Concur grants access through roles SAP defines, scoped by groups and extended by delegates, proxies, and approver assignments.",
    "fusion-cloud": "Oracle Fusion Cloud grants access through job and abstract roles that inherit duty roles and privileges, limited by data security.",
    "business-central": "Business Central grants access through permission sets on objects and actions, capped by the user's license and scoped by company.",
}

ERP_PAGE = {"netsuite": ("ErpNetSuite.dc.html", "NetSuite"), "sap-concur": ("ErpSapConcur.dc.html", "SAP Concur"),
            "fusion-cloud": ("ErpFusionCloud.dc.html", "Fusion Cloud"), "business-central": ("ErpBusinessCentral.dc.html", "Business Central")}


def _item(erp, erp_name, topic):
    title, desc = ARTICLES[erp][topic]
    route = f"/resources/articles/{erp}-{topic}"
    href = article_artboard(erp, topic)
    return (title, href, desc, erp_name, route)


BYLINE = "By Connor Thompson, CIA, CISA, CISSP"

LIST_NOTE = """Each article: byline "By Connor Thompson, CIA, CISA, CISSP" on its own page; publish date [TBD] in this file only,
never on the canvas (W-0118, 2A). On the canvas only the NetSuite Access Model title links; on the built site each
article has its own page at the route shown (W-0112). Each article ships only after Connor's edit, the voice and
anti-slop pass, and the final fact check (articles/PLAN.md, Process)."""

ARTICLES_PAGE = dict(
    file="resources-articles.md", artboard="ResourcesArticles.dc.html", layout="list", title="Articles",
    top_note="""Page 5b of sitemap.md. Route /resources/articles. Resources dropdown, Learn column (W-0087, W-0111).
Lists the 20 drafts in articles/ by topic (W-0111): the five topics in articles/PLAN.md, each with its four ERP
versions. Titles are each draft's headline in Title Case (W-0042); the one-line summaries are ours, not article
wording. Layout: simple list (W-0116). No graphics (3D paused).""",
    meta="Articles on ERP access risk from Countersign: access models, sensitive access, controls, mitigating controls, and access reviews for NetSuite, SAP Concur, Fusion, and Business Central.",
    eyebrow="Resources", h1="Articles on ERP Access Risk",
    sub="Articles written for each ERP we map: how it grants access, which single entitlements are risky, the four areas to control, mitigating controls that hold up in testing, and what to test in a user access review.",
    byline="Written by Connor Thompson, CIA, CISA, CISSP",
    rows=[dict(h2=heading, lc=True, parts=[("p", intro), ("guides", [_item(e, n, key) for e, n in ERPS])],
               note=(LIST_NOTE if i == 0 else None))
          for i, (key, heading, intro) in enumerate(TOPICS)] + [
        dict(h2="SOX Access Testing", lc=True, parts=[
            ("p", "What testers ask when they test ERP user access and SoD, and where those tests most often fail."),
            ("guides", [("SOX Access Testing for ERP Systems: What Testers Ask, and What Fails", SOX_ARTBOARD,
                         "The population, rules that explain themselves, testing at the entitlement level, covered conflicts, and reviews a tester can rely on.",
                         "Every ERP", "/resources/articles/sox-access-testing")])])],
    close_h2="See These Risks in Your Own Reports",
    close_p="In a 30-minute demo, we show you the software on test data and how the risks in the articles above appear as findings.",
)

GUIDES_PAGE = dict(
    file="resources-erp-access-guides.md", artboard="ResourcesAccessGuides.dc.html", layout="D", title="ERP Access Guides",
    top_note="""Page 5c of sitemap.md. Route /resources/erp-access-guides. Resources dropdown, Learn column (W-0087, W-0111).
Each ERP's five articles grouped under one tab (W-0111), layout D (W-0116). The tab can't be picked from a link on the
canvas; on the built site each ERP page's "See the <ERP> Guides" link opens this page at that ERP's tab
(#netsuite and so on). The access lines summarize each ERP page's access model row. On the canvas only the NetSuite
Access Model title links (W-0118). No graphics (3D paused). W-0134: each tab leads with one downloadable PDF access
model guide for that ERP, built from its topic 1 article and the ruleset Access Model tab in a customer-facing
structure (built W-0139, `assets/access-guides/`, source in `_tools/access-guides/`) [CONFIRM Connor's read of each PDF]; the
articles stay listed under it. On the built site each link downloads its PDF.""",
    meta="A downloadable access model guide for each ERP Countersign maps: NetSuite, SAP Concur, Oracle Fusion Cloud, and Business Central, plus the articles for each.",
    eyebrow="Resources", h1="ERP Access Guides",
    sub="One downloadable guide for each ERP we map that breaks down how it grants access, written for that ERP's own access model, with our articles on what to control and what to test in a user access review.",
    tabs_h2="Pick Your ERP",
    rows=[dict(h2=name, lc=(erp != "netsuite"), parts=[
        ("p", ACCESS_LINE[erp]),
        ("link", f"Download the {name} Access Guide (PDF)", f"assets/access-guides/{erp}-access-guide.pdf"),
        ("guides", [_item(erp, name, key) for key, _h, _i in TOPICS]),
        ("link", f"See the {ERP_PAGE[erp][1]} Page", ERP_PAGE[erp][0])],
        note=("The NetSuite guides cite the NetSuite Standard Ruleset v1.0, signed off (P-01). Each guide still ships only "
              "after Connor's edit and the final fact check." if erp == "netsuite" else
              "These guides cite this ERP's v1.0 ruleset, so they publish only once it is signed off (launch gate, ERP pages)."))
        for erp, name in ERPS],
    close_h2="See Your ERP's Findings in a 30-Minute Demo",
    close_p="We show you the software in a demo environment built on made-up data for your ERP, learn where access risk hurts most for your team, and explain how we'd help.",
)

TRAINING_PAGE = dict(
    file="resources-training.md", artboard="ResourcesTraining.dc.html", layout="C", title="Training and Docs",
    top_note="""Page 5d of sitemap.md. Route /resources/training. Resources dropdown, Learn column (W-0087, W-0111).
Connor's call (2026-11-26, W-0118, 3C): export guides for each ERP are public, plus other free guides that give
real value before a demo; the software's training guides and on-demand onboarding classes are for customers only
(OPS-006). The free guides beyond the export guides are Claude's proposals [CONFIRM each]. Every guide is a
[LAUNCH CHECK]: it exists before launch or comes off the page. Layout C (W-0116). No graphics (3D paused).""",
    meta="Free guides from Countersign for ERP access work: export steps for each ERP, how to read a finding, and common mitigating controls. Customers also get training.",
    eyebrow="Resources", h1="Training and Docs for ERP Access Work",
    sub="Free guides anyone can use, from pulling a complete export to writing a mitigating control that holds up in testing. Customers also get the software's training guides and on-demand onboarding classes.",
    q_h2="What Teams Ask Before and After They Start",
    rows=[
        dict(q="How do we pull a complete export of users, roles, and entitlements?", h2="Free: Export Guides for Each ERP", lc=True, parts=[
            ("p", "A downloadable guide for NetSuite, SAP Concur, Oracle Fusion Cloud, and Business Central: which reports to run, every type of active user to include, and what to keep so you can show the listing is complete. The same guides walk you through pulling the reports for a free access risk check."),
            ("link", "See How Your Data Gets In", "ProductIntegrations.dc.html")],
            note="One PDF per Ready ERP [LAUNCH CHECK: built, W-0082, W-0134]. The same guides go with the starter pack upload link email (lead-magnet.md section 4) and the Integrations page."),
        dict(q="What does a finding actually tell us?", h2="Free Article: What Does a Finding Tell Us?", lc=True, parts=[
            ("p", "One made-up finding walked through field by field, with a screenshot from a sample sensitive access and SoD report: the user, the role, the entitlement and access level, the ranking and its rationale, and the suggested mitigating controls."),
            ("link", "Download the Article", "#")],
            note="[LAUNCH CHECK] article still to write (W-0134), screenshot from the Sample Access Risk Report's made-up data (SEC-007). Fields from P-30 and P-31."),
        dict(q="Which mitigating controls hold up in testing?", h2="Free: A Guide to Common Mitigating Controls", lc=True, parts=[
            ("p", "A free guide to the controls teams use when an SoD conflict can't be removed: what makes one hold up in testing, then common controls for each business cycle, with notes for NetSuite, Business Central, Oracle Fusion Cloud, and SAP Concur."),
            ("link", "Download the Guide", "#")],
            note="[LAUNCH CHECK] generic downloadable guide (W-0134, W-0283), built from the topic 4 articles. [CONFIRM] Connor's edit of the control list."),
        dict(q="How do we get ready for our next access review?", h2="Free: UAR Readiness Checklist", lc=True, parts=[
            ("p", "A checklist for getting a user access review ready before reviewers see their first list, plus a sample access review report and a sample access risk report on a made-up company."),
            ("link", "See the Free Resources", "Resources.dc.html")],
            note="The three extras on the starter pack form (W-0019, W-0082, W-0134). [LAUNCH CHECK: each built]"),
        dict(q="How does our team learn the software?", h2="Customers: Training Guides and On-Demand Classes", lc=True, parts=[
            ("p", "Customers get written training guides and recorded, self-paced onboarding classes on loading data, reading reports, clearing a covered conflict, and comparing runs, so new team members can start without waiting for a live session.")],
            note="OPS-006, customers only (W-0118). Home and Product promise the same (launch gate)."),
        dict(q="Who helps when the rules don't fit our roles?", h2="Customers: Consulting Hours in Every Plan", lc=True, parts=[
            ("p", "Every plan includes consulting hours with our ruleset team, to fit the rules to your roles, plan a cleanup, or prepare for testing."),
            ("link", "See Pricing", "Pricing.dc.html")],
            note="Hours by plan in W-0094 (20, 40, 60, or 100 a year)."),
    ],
    outro=[dict(h2="More Answers in Our Articles", parts=[
        ("p", "Our articles cover access models, sensitive access, SoD, mitigating controls, and access reviews for each ERP we map."),
        ("link", "Read the Articles", "ResourcesArticles.dc.html")])],
    close_h2="See the Software Your Team Would Learn",
    close_p="In 30 minutes, we show you the software on test data, from loading users, roles, and entitlements to a report management can act on.",
)

ARTICLE_MD = """```
Page 5e of sitemap.md. Route /resources/articles/netsuite-access-model. Linked from Articles and ERP Access Guides;
no menu entry. The template for every article page (W-0111). Layout E (W-0116): the article's sections, margin facts,
and one pulled line.
The words are not copied here (W-0112): the article page shows articles/netsuite/article-1-access-model.md as it
stands, with its headings in Title Case and its source links inline (W-0118, 5A). Edit the article file, then rebuild.
[CONFIRM] Connor's edit of the article before launch (articles/PLAN.md, Process). Byline "By Connor Thompson, CIA,
CISA, CISSP"; publish date [TBD], not on the canvas. No graphics (3D paused).
```

Voice: the article's own (articles/skills, Connor's voice)

## Meta

Title: How NetSuite Access Works | Countersign

Meta description: How NetSuite grants access, from roles to global permissions, employee records, and integrations, and what a role review misses. Seven things to test, in order.

Layout: E, editorial, read from the article file (W-0116)

## Hero

Eyebrow: NetSuite Access Guide

# How NetSuite Access Works, and Where a Role Review Misses It

In NetSuite, access belongs to the user. Here's how roles, global permissions, employee records, and integrations add to it, and what to test, in order.

By Connor Thompson, CIA, CISA, CISSP

Published: [TBD]

Button: Book a Demo

Button: Get a Starter Pack

## Body

From `articles/netsuite/article-1-access-model-v3.md`, everything below its `---` line. Headings in Title Case.

Pulled line (after the opening): Access belongs to the user, and a role is only one of the ways it gets there.

Margin facts:
- Who Counts as a User: A user is any entity record with Give Access checked.
- Permissions and Access Levels: Create and Maintain Vendor Master Data (SA-P2P-0001) is ranked Critical starting at View.
- Roles, and Users Who Hold Several: Create and Maintain Vendor Master Data vs Process Vendor Payments (SOD-P2P-0001) is ranked Critical.
- Standard Roles Are Templates: Oracle's setup guidance is to customize a copy of a standard role, then assign the copy.
- The Paths That Skip the Role: Four paths: global permissions, the Administrator role, employee records, and integrations.
- Restrictions Limit Records: Restrictions narrow which records a role reaches, not what it can do to them.
- What to Test, in Order: The NetSuite Standard Ruleset v1.0 covers NetSuite 2026.2.

```
Margin facts restate the article or P-01 and P-09; rule names, IDs, and rankings as the article names them.
```

Link: Read the Other NetSuite Guides

## Close

## See NetSuite Findings in a 30-Minute Demo

We walk you through the software in a demo environment built on made-up NetSuite data, learn where access risk hurts most for your team, and show how we'd help.

Button: Book a Demo
"""

ARTICLE_PAGE = dict(
    file="article-netsuite-access-model.md", artboard=ART_PAGE, layout="article", title="How NetSuite Access Works",
    copy_md=ARTICLE_MD, article="netsuite/article-1-access-model-v3.md",
    eyebrow="NetSuite Access Guide", h1="How NetSuite Access Works, and Where a Role Review Misses It",
    sub="In NetSuite, access belongs to the user. Here's how roles, global permissions, employee records, and integrations add to it, and what to test, in order.",
    byline=BYLINE,
    pull="Access belongs to the user, and a role is only one of the ways it gets there.", pull_after=0,
    margins={
        1: "A user is any entity record with Give Access checked.",
        2: "Create and Maintain Vendor Master Data (SA-P2P-0001) is ranked Critical starting at View.",
        3: "Create and Maintain Vendor Master Data vs Process Vendor Payments (SOD-P2P-0001) is ranked Critical.",
        4: "Oracle's setup guidance is to customize a copy of a standard role, then assign the copy.",
        5: "Four paths: global permissions, the Administrator role, employee records, and integrations.",
        6: "Restrictions narrow which records a role reaches, not what it can do to them.",
        7: "The NetSuite Standard Ruleset v1.0 covers NetSuite 2026.2.",
    },
    after_link=("Read the Other NetSuite Guides", "ResourcesAccessGuides.dc.html"),
    rows=[],
    close_h2="See NetSuite Findings in a 30-Minute Demo",
    close_p="We walk you through the software in a demo environment built on made-up NetSuite data, learn where access risk hurts most for your team, and show how we'd help.",
)

SPECS = [ARTICLES_PAGE, GUIDES_PAGE, TRAINING_PAGE, ARTICLE_PAGE]
