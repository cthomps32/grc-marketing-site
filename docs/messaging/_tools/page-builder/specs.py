"""Every built W-0111 page as one spec: the copy file and the artboard both come from it.

Layouts per Connor (2026-11-26, W-0116): base, B, C, D, E mixed so no two neighbors in a menu match.
Batch 1 specs carry the same words and notes as the hand-written copy files they replace.
"""

from batch2 import SPECS as TEAM
from batch3 import SPECS as ERP
from batch4 import SPECS as RESOURCES
from batch5 import SPECS as WHO
from batch6 import SPECS as PRICING
from batch7 import SPECS as W122
from batch8 import SPECS as ARTICLE_PAGES

COMMON_B1 = """Launch-site copy (Q-08 B, W-0023). Every claim about the software is a [LAUNCH CHECK]. No graphics (3D paused).
Synthetic data only in any screen (SEC-007)."""

INTEGRATIONS = dict(
    file="integrations.md", artboard="ProductIntegrations.dc.html", layout="base",
    title="Integrations: API and Upload",
    top_note="""Page 2a of sitemap.md. Route /product/integrations. Product dropdown, How It Works column (W-0087, W-0111).
The two ways in match Home and Product word for word (W-0074). The API option needs DB-011 (ingestion per ERP) and
SEC-013 (connector credential security) built for every ERP the page names; the upload option needs DB-011's file
validation. """ + COMMON_B1,
    meta="Bring your ERP's users, roles, and entitlements into Countersign by read-only API connection or by file upload, with every file checked before a report runs.",
    eyebrow="Product", h1="How Your Access Data Gets into Countersign",
    sub="Connect your ERP with a read-only API connection, or upload an export of your users, roles, and entitlements. Either way, we read only what the ruleset needs, and every file is checked before a report runs.",
    sub_lc=True,
    rows=[
        dict(h2="Connect by API", lc=True, parts=[
            ("p", "Countersign reads users, roles, and entitlements straight from your ERP through a read-only integration role."),
            ("ul", ["We publish the integration role for each ERP, with the minimum level of access it needs to read security data, so your admin sees exactly what it can reach.",
                    "Connections use OAuth 2.0 where the ERP supports it.",
                    "Credentials are kept in a separate secrets vault for each customer and rotated on a schedule.",
                    "You can switch the connection off at any time from your ERP."])],
            note="SEC-013: per-tenant secrets vault, certificate rotation, OAuth 2.0 (not NetSuite TBA; NetSuite ends support for new TBA\nintegrations in 2027.1), and a published read-only, least-privilege integration role spec. Each bullet is a launch check."),
        dict(h2="Upload an Export", lc=True, parts=[
            ("p", "Export your ERP's users, roles, and entitlements and upload the file. Training and Docs has a downloadable export guide for each ERP, the same guides that walk you through pulling reports for the free access risk check. [LAUNCH CHECK: guides built, W-0134]"),
            ("p", "Before a report runs, every file is checked:"),
            ("ul", ["The file type is confirmed from the file's own contents, never from its name.",
                    "Every row is parsed strictly, with the columns the ruleset needs checked for and duplicates flagged.",
                    "Size limits and a malware scan apply to every upload.",
                    "A file that fails tells you which row and column to fix."]),
            ("link", "See Training and Docs", "Resources.dc.html")],
            note="DB-011 and standards 5.5 (file signature and strict parsing; CSV has no signature, so it is checked by strict parsing).\nExport steps per ERP: OPS-006 and the starter pack's export guide (W-0082, still [TBD]). The link moves to the\nTraining and Docs page once batch 4 builds it."),
        dict(h2="What We Read, and What We Don't", lc=True, parts=[
            ("p", "We read users, their status, the roles they hold, and the entitlements and access levels behind each role, including non-employee and integration users. We never ask for transactions, balances, or your customers' records.")],
            note="Matches Security's \"users, roles, and entitlements, never transactions\" line. Restrictions are read only where a\nruleset's access model uses them (P-29)."),
        dict(h2="By ERP", lc=True, parts=[
            ("table", ["ERP", "Connect by API", "Upload an export"], [
                ["Oracle NetSuite", "[TBD]", "Yes"], ["SAP Concur", "[TBD]", "Yes"], ["Oracle Fusion Cloud", "[TBD]", "Yes"],
                ["Microsoft Dynamics 365 Business Central", "[TBD]", "Yes"]])],
            note="DB-011 decides upload versus API pull per ERP. Upload is shown as Yes for all four, since the starter pack check already\nruns on exports; the API column stays [TBD] until each connector is built, and a row with no API at launch says \"Upload\nonly\". Same order as the forms' Ready list (W-0100)."),
        dict(h2="Every Run Is Recorded", lc=True, parts=[
            ("p", "Whichever way your data comes in, the report records where it came from, when, and how many users, roles, and entitlements it held."),
            ("link", "See the Audit Trail", "ProductRunRecord.dc.html")]),
    ],
    close_h2="See How Your Data Would Get In",
    close_p="In a 30-minute demo, we walk you through the product, show both ways in for your ERP, and talk through your access risk and compliance needs.",
)

RUN_RECORD = dict(
    file="run-record.md", artboard="ProductRunRecord.dc.html", layout="E",
    title="Report Audit Trail",
    top_note="""Page 2b of sitemap.md. Route /product/audit-trail (was /product/run-record; the page's old term, "run record", was renamed "audit trail"
site-wide, Connor, 2026-11-27, W-0124). Product dropdown, How It Works column (W-0087, W-0111). RPT-012 is the
customer-facing audit trail; PRD-019 captures the metadata (W-0070, W-0086); RPT-013 seals each report so any later
change shows (W-0124, launch check). Never "auditors accept our
evidence" or any claim that an auditor has reviewed the rules (PRD-023, proof inventory "Not yet"). Release facts (P-08,
P-09, P-10) are true today; everything the software does is a [LAUNCH CHECK]. Margin facts are true today or tagged.
""" + COMMON_B1,
    meta="Every Countersign risk report carries an audit trail and a seal, so testers can confirm it hasn't changed since it ran and tie its counts back to the ERP.",
    eyebrow="Product", h1="Access Reports Testers Can Trust",
    sub="Every risk report carries an audit trail: the ruleset release it used, the data it read, and how many users, roles, and entitlements that data held. Each report is sealed when it runs, so testers can confirm it hasn't changed since it ran and tie its counts back to the ERP.",
    sub_lc=True,
    pull="If testers can't be sure a report is complete, accurate, and untouched, they can't trust it.", pull_after=1,
    rows=[
        dict(h2="What the Audit Trail Holds", lc=True, margin="NetSuite's current ruleset release, v1.0, covers NetSuite 2026.2.", parts=[
            ("ul", ["The sensitive access and SoD ruleset release used, and the ERP release it covers",
                    "Where the data came from: the API connection, or the export file's name and upload date",
                    "When the report ran", "How many users, roles, and entitlements the data held",
                    "How many findings it raised, by ranking",
                    "The report's seal, which shows whether anything changed after it ran"])],
            note="RPT-012 fields (release, export file name and upload date, user, role, and entitlement counts); run date and findings\nby ranking come from PRD-019's run metadata [CONFIRM both are in the built report]. Margin fact: P-01, P-09."),
        dict(h2="Why It Matters for Testing", margin="IPE, information produced by the entity, is any report a company hands its auditors as evidence.", parts=[
            ("p", "When a report is used as audit evidence, testers check that it's complete and accurate, often called information produced by the entity (IPE). The audit trail gives them what they need to tie the report's counts back to the ERP. Whether a report is relied on is always your auditor's call.")],
            note="Describes what testers do, not what any auditor has said about us (PRD-023). The pulled line echoes Problems row 2."),
        dict(h2="Sealed When It Runs", lc=True, margin="A seal is a fingerprint of the report: change one cell, and it no longer matches.", parts=[
            ("p", "Each report and the data it read are sealed with a cryptographic fingerprint the moment it runs. If anyone edits the report or its data afterward, the fingerprint no longer matches, so a tester can confirm the report is exactly what the software produced.")],
            note=("RPT-013 (W-0124): tamper-evident reports, a launch check. Worded as tamper-evident, which is what a seal can prove: "
                  "a change always shows. Mechanism not designed yet (Connor, 2026-11-27); reword to match the build.")),
        dict(h2="Every Finding Shows Its Work", lc=True, margin="Every rule carries an Access Description, Risk Description, Risk Rank, and Risk Ranking Rationale.", parts=[
            ("p", "Each finding names the user, the role, the entitlement, and the access level behind it, with its risk ranking and ranking rationale. An SoD finding shows both sides. Where a mitigating control covers a risk, you record your own control ID, and the finding is cleared with a reason on record.")],
            note="Proof: P-30 (mitigating control fields), P-31 (rule fields; also the margin fact). Clearing a covered conflict in the\nsoftware is a launch check."),
        dict(h2="Runs Kept Between Quarters", lc=True, parts=[
            ("p", "Every run is kept. Compare two runs to see which findings were fixed, which are new, and what changed between quarters.")],
            note="Progress between runs: RPT-010 (W-0076)."),
        dict(h2="Rulesets Released Like Software", margin="Each release ships with notes on every rule that changed.", parts=[
            ("p", "Each ruleset release names the ERP release it covers, ships with release notes, and is approved by a Certified Internal Auditor before it's frozen. Your report always says which release it used."),
            ("link", "Read How We Build Rulesets", "HowWeMap.dc.html")],
            note="P-08 (CIA approval), P-09 (System Release field), P-10 (release notes; also the margin fact). True today for NetSuite v1.0."),
    ],
    close_h2="See a Report's Audit Trail in a 30-Minute Demo",
    close_p="We walk you through the product and its reports, learn what your auditors ask for, and show how we'd help you answer it.",
)

ACCESS_REVIEWS = dict(
    file="access-reviews.md", artboard="ProductAccessReviews.dc.html", layout="B",
    title="User Access Reviews",
    top_note="""Page 2c of sitemap.md. Route /product/access-reviews. Product dropdown, Product column; the nav keeps its "In Development"
tag until access reviews ship (Q-09 C, W-0111, W-0296). Written as the full page under [LAUNCH CHECK] (Connor, 2026-11-26, W-0112):
until they're built, the hero says we're building them, with release planned in the near future (Connor, 2026-12-14, W-0296). Included from Professional up
(pricing.md, W-0094). Ideas drawn from the article drafts' topic 5 (articles/*/article-5-uar.md); no article wording
copied. """ + COMMON_B1,
    meta="User access reviews where reviewers see every entitlement and access level, with sensitive access and SoD conflicts marked and every decision kept as evidence.",
    eyebrow="Product", h1="User Access Reviews Reviewers Can Actually Judge",
    sub="Reviewers see what each person can do, entitlement by entitlement, with sensitive access and SoD conflicts marked. Every decision is kept, and follow-up reports show whether access was actually removed. We're building user access reviews now, with release planned in the near future.",
    sub_lc=True,
    path_h2="Five Steps in Every Review",
    path_p="Each review runs on the same ruleset and rankings as your access risk reports.",
    path_link=("See the Product", "Product.dc.html"),
    rows=[
        dict(h2="Start with the Whole Population", lc=True, parts=[
            ("p", "A review covers every account that can sign in, including non-employee logins and integration accounts, not just the employee list. The user listing is kept with its audit trail, so you can show the population was complete.")]),
        dict(h2="Review at the Level the ERP Grants Access", lc=True, parts=[
            ("p", "A role name tells a reviewer very little. Each line shows the entitlements and access levels behind the role, with every role a person holds shown together, so the reviewer can make an informed decision.")]),
        dict(h2="Risk Marked Before Anyone Decides", lc=True, parts=[
            ("p", "Sensitive access and SoD conflicts are marked on the review, with their risk ranking, so reviewers spend their time on the lines that matter.")]),
        dict(h2="A Real Decision on Every Line", lc=True, parts=[
            ("p", "Each review goes to the person responsible for those users or roles, such as a procurement manager reviewing everyone with procurement roles. Who is responsible for which users and roles is written down. Reviewers keep or remove each line and give a reason, and nobody reviews their own access.")],
            note=("Connor, 2026-11-27: auditors look for approvers who make sense for the users and roles they review and clear "
                  "ownership, not several sign-offs, so the second sign-off came out. Self-review routing from "
                  "articles/netsuite/article-5-uar.md. The software doesn't provision, so decisions aren't applied "
                  "automatically; step 5 tracks each removal. Article 5's \"sign-off at more than one level\" lines now "
                  "disagree with this page: update the articles.")),
        dict(h2="Close the Loop", lc=True, parts=[
            ("p", "Every remove decision is tracked until it's done, and a follow-up report confirms the access is gone. Every decision is kept as evidence, with who made it and when.")]),
        dict(h2="Get Ready Before Your Next Review", outro=True, parts=[
            ("p", "The UAR readiness checklist and a sample access review report are free on the Resources page."),
            ("link", "See the Free Tools", "Resources.dc.html"),
            ("p", "Included from the Professional plan up."),
            ("link", "See the Plans", "Pricing.dc.html")],
            note="Free tools: /resources (built before launch, W-0019). Plans: /pricing#plans (W-0094; access reviews from Professional up,\nalready in the Pricing launch gate row). Sits below the numbered path as a plain row."),
    ],
    close_h2="See Access Reviews in a 30-Minute Demo",
    close_p="We walk you through the product, learn how your reviews run today, and show how we'd help.",
)

T = {s["artboard"]: s for s in TEAM}

# Internal Audit: C, questions first.
T["TeamInternalAudit.dc.html"].update(layout="C", q_h2="Questions Audit Leaders Ask Us")
for r, q in zip(T["TeamInternalAudit.dc.html"]["rows"], [
        "Can we defend these rules to the audit committee?",
        "Can our testers check the reports are complete and accurate?",
        "We run more than one ERP. Will each one report differently?",
        "Will management know what to fix first?",
        "What will it cost, and can we see the price?"]):
    r["q"] = q

# IT Audit: D, topic explorer.
T["TeamItAudit.dc.html"].update(layout="D", tabs_h2="What IT Audit Gets, Topic by Topic")

# SOX and Compliance: base.
T["TeamSoxCompliance.dc.html"].update(layout="base")

# Security and IAM: E, editorial.
sec = T["TeamSecurityIam.dc.html"]
sec.update(layout="E", pull="Least privilege starts with knowing exactly which entitlement to take away.", pull_after=1)
for r, m in zip(sec["rows"], [
        "Every finding is ranked Critical, High, Medium, or Low, with the reason for its ranking written down.",
        "Findings show the entitlement and access level, not just the role name.",
        "Every ruleset release is approved by a Certified Internal Auditor.",
        "We never ask for transactions, balances, or your customers' records.",
        None]):
    if m:
        r["margin"] = m
sec["rows"][0]["note"] += " Margin fact: P-04 and the four ranking badges (PLAN section 5)."
sec["rows"][1]["note"] += " Margin fact: W-0102 (Critical)."
sec["rows"][2]["note"] += " Margin fact: P-19."
sec["rows"][3]["note"] += " Margin fact: the integrations page (launch check, already tagged)."

# Finance Systems: B, numbered path.
T["TeamFinanceSystems.dc.html"].update(
    layout="B", path_h2="From Finding to a Cleaner Role",
    path_p="Five steps from the first report to roles that hold up at the next review.",
    path_link=("See Access Cleanup and Role Redesign", "Solutions.dc.html"))

# Talk to an Auditor beside Book a Demo on the two audit team pages (W-0121): Book a Demo stays first, the call link
# takes the Starter Pack's place in the hero, and the close offers both.
for name in ("TeamInternalAudit.dc.html", "TeamItAudit.dc.html"):
    T[name].update(
        hero_buttons=[("btn", "Book a Demo", "Demo.dc.html"), ("lnk", "Talk to an Auditor", "TalkToAuditor.dc.html")],
        close_buttons=[("btn", "Book a Demo", "Demo.dc.html"), ("lnk", "Talk to an Auditor", "TalkToAuditor.dc.html")],
        close_note=("Talk to an Auditor (W-0121) goes to /talk-to-an-auditor, a 30-minute call with a certified internal "
                    "auditor (P-08, P-21, true today)."),
    )

SPECS = [INTEGRATIONS, RUN_RECORD, ACCESS_REVIEWS] + TEAM + ERP + RESOURCES + WHO + PRICING + W122 + ARTICLE_PAGES
