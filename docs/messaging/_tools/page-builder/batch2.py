"""Batch 2 (W-0111): Solutions By Team, one page per buyer role in positioning.md section 1.

Every claim reuses one already on Home, Product, Solutions, or the batch 1 pages, with the same proof IDs.
Writes artboards to argv[1] and copy files to argv[2].
"""

import sys
from pathlib import Path

from cs_spec import to_artboard, to_markdown


COMMON = """Solutions dropdown, By Team column (W-0087, W-0111). Launch-site copy (Q-08 B, W-0023): every [LAUNCH CHECK] is proven
before publishing. Every claim reuses one already on Home, Product, Solutions, or the batch 1 pages, with the same proof;
nothing new is claimed. Concerns from buyer-research.md section 4 (themes {themes}). Words the job, never a company size
(W-0015). Never "auditors accept our evidence", "SOX compliant", time saved, or fewer false positives (proof inventory,
Not yet). No graphics (3D paused)."""

SPECS = [
    dict(
        file="team-internal-audit.md", route="/solutions/internal-audit", page_no="3c", artboard="TeamInternalAudit.dc.html",
        title="Internal Audit",
        meta="For chief audit executives and internal audit directors: access risk rules you can defend, reports that tie back to the ERP, and the same reports for every ERP.",
        themes="2, 5, 6, and 10; role: chief audit executive, internal audit director",
        eyebrow="Solutions for Internal Audit",
        h1="Access Risk Coverage Internal Audit Can Stand Behind",
        sub="Rules built from each vendor's own sources and approved by a Certified Internal Auditor, reports that tie back to the ERP, and the same reports across every ERP you run.",
        sub_lc=True,
        rows=[
            dict(h2="Rules You Can Defend to the Audit Committee", parts=[
                ("p", "Every rule carries an access description, risk description, risk rank, and ranking rationale. Each release is built from the vendor's own published sources and approved by a Certified Internal Auditor. You can also build your own custom rulesets, so reports cover only the risks your team sees as relevant. [LAUNCH CHECK]"),
                ("link", "Read How We Build Rulesets", "HowWeMap.dc.html")],
                note="P-31 (rule fields), P-07 (vendor sources), P-08 (CIA approval). True today for NetSuite v1.0."),
            dict(h2="Evidence That Ties Back to the ERP", lc=True, parts=[
                ("p", "Every access risk report carries an audit trail of the ruleset release it used, the data it read, and how many users, roles, and entitlements that data held, so your testers can check it's complete and accurate."),
                ("link", "See the Audit Trail", "ProductRunRecord.dc.html")],
                note="RPT-012, PRD-019 (batch 1 audit trail page)."),
            dict(h2="Consistent Reports Across Every ERP", lc=True, parts=[
                ("p", "Each ERP gets its own access model, and every report shares the same core fields, so your team reads each one the same way. Where a system needs more, such as access level columns for an ERP that grants access by level, its report adds those fields."),
                ("link", "See the ERP Systems We Cover", "ErpSystems.dc.html")],
                note="P-13 (one written method), P-29 (access model). Four Ready ERPs is the ERP Systems launch check (W-0084)."),
            dict(h2="A Summary Management Can Act On", lc=True, parts=[
                ("p", "We help your team decide what matters most for the ERP you run, so findings are ranked by the risks you care about and management gets a clear, actionable view of which roles to fix first. Every run is kept, so you can show what changed between quarters.")],
                note="Product's Reports Management Can Act On; RPT-010."),
            dict(h2="Pricing You Can Plan Around", lc=True, parts=[
                ("p", "List prices are on the pricing page, set by users in scope and the ERPs you connect, with consulting hours in every plan."),
                ("link", "See the Plans", "Pricing.dc.html")],
                note="W-0094 list prices, revisited after the first deals (already in the Pricing launch gate row)."),
        ],
        close_h2="Bring Your Audit Plan to a 30-Minute Demo",
        close_p="We show you the software and its reports, learn where your audit plan needs access coverage, and explain how we'd help.",
    ),
    dict(
        file="team-it-audit.md", route="/solutions/it-audit", page_no="3d", artboard="TeamItAudit.dc.html",
        title="IT Audit",
        meta="For IT audit teams: test user access and SoD at the entitlement and access level, with every finding's ranking and reason written down and tied to the ERP.",
        themes="1, 2, 3, 7, and 8; role: IT audit manager or senior",
        eyebrow="Solutions for IT Audit",
        h1="Test User Access and SoD Down to the Entitlement",
        sub="Every finding traces to the user, role, entitlement, and access level behind it, with its ranking and reason clearly documented, so your testing starts from evidence instead of high-level role names.",
        sub_lc=True,
        rows=[
            dict(h2="Findings That Show Their Work", lc=True, parts=[
                ("p", "Each finding names the user, the role, the entitlement, and the access level behind it, with its risk ranking and ranking rationale. An SoD finding shows both sides, and every report carries an audit trail you can tie back to the ERP."),
                ("link", "See the Audit Trail", "ProductRunRecord.dc.html")],
                note="Batch 1 audit trail page; P-04, P-31."),
            dict(h2="Conflicts You Can Act On", parts=[
                ("p", "You choose which access levels count toward SoD conflicts, so view-only access can stay out, and every ruleset is written for how that ERP actually works, set out in its own access model. Each conflict carries suggested mitigating controls and a place for your own control IDs, and a conflict covered by a documented control can be left out of the report or shown clearly within it. [LAUNCH CHECK]"),
                ("link", "See the Access Control Problems We Solve", "Problems.dc.html")],
                note="P-32 (customer picks the access levels reported against; P-28 the default ruleset behavior), P-29 (access model), P-30 (mitigating control fields), RPT-014 (leave out or show mitigated conflicts), W-0128. Heading avoids \"fewer false positives\" (Not yet)."),
            dict(h2="Sensitive Access Beyond SoD", parts=[
                ("p", "Sensitive access risks cover system administration, development, configurations that affect controls, high-risk transactions, sensitive data, and master data, one entitlement at a time."),
                ("link", "See the Product", "Product.dc.html")],
                note="Solutions row 3 wording (W-0081)."),
            dict(h2="Rules That Keep Up with Each Release", parts=[
                ("p", "Each ruleset release names the ERP release it covers and ships with release notes. A new ruleset release follows each ERP vendor release, with a note on each rule that changed."),
                ("link", "See the Release Notes", "ErpReleaseNotes.dc.html")],
                note="P-09, P-10. Never promise a date."),
            dict(h2="Access Reviews Reviewers Can Judge", lc=True, parts=[
                ("p", "Each approver reviews the users or roles they're responsible for, with every entitlement and access level shown. Sensitive access and SoD risks are clearly marked. Nobody reviews their own access, and every decision is kept as evidence."),
                ("link", "See User Access Reviews", "ProductAccessReviews.dc.html")],
                note="Access reviews are being built, release planned in the near future (Connor, 2026-12-14, W-0296; was ships after launch, Q-09 C): if not built by launch, say so in this row."),
        ],
        close_h2="See How We'd Support Your Testing",
        close_p="In a 30-minute demo, we show you the software and its reports, learn how you test access today, and explain how we'd help.",
    ),
    dict(
        file="team-sox-compliance.md", route="/solutions/sox-compliance", page_no="3e", artboard="TeamSoxCompliance.dc.html",
        title="SOX and Compliance",
        meta="For SOX program and compliance managers: access risk reports built on consistent core fields, each conflict's reason written down, and remediation tracked.",
        themes="1, 2, 4, 6, and 8; role: SOX program or compliance manager",
        eyebrow="Solutions for SOX and Compliance",
        h1="Consistent Access Control Reporting for Your SOX Program",
        sub="Reports built on the same core fields each run, a written reason for every conflict, and an audit trail your testers can tie back to the ERP. Countersign supports the access control work behind your SOX program.",
        sub_lc=True,
        rows=[
            dict(h2="Reports You Can Compare, Quarter to Quarter", lc=True, parts=[
                ("p", "Every access risk report fits the way that ERP grants access and keeps the same core fields from run to run, so control owners and auditors can compare results quarter after quarter. Some fields differ by ERP, since each system grants access its own way.")],
                note="Home's What Every Access Report Includes (W-0077); P-29."),
            dict(h2="Track Remediation Between Quarters", lc=True, parts=[
                ("p", "Change a user's access, run it again, and the conflict drops off the next report. Every run is kept, so you can track your progress toward clean access controls.")],
                note="RPT-010 (W-0076). Progress, never a claim the tool makes a company SOX compliant."),
            dict(h2="Covered Risks Cleared with a Reason", lc=True, parts=[
                ("p", "Each conflict carries suggested mitigating controls and a place for your own control IDs, so a risk your controls already cover is cleared with a reason on record.")],
                note="P-30 (the fields are true today); clearing in the software is the launch check."),
            dict(h2="Start Without Building Rules from Scratch", lc=True, parts=[
                ("p", "Countersign customers get our full sensitive access and SoD ruleset for every ready system, built and kept current by our team, with every entitlement in the vendor's published sources mapped. Your team gets training guides, on-demand onboarding classes, and consulting hours to get you up and running as soon as possible."),
                ("link", "See the Plans", "Pricing.dc.html")],
                note="Problems row 5 wording; OPS-006; consulting hours W-0094. No go-live time (buyer-research.md section 5)."),
            dict(h2="Access Reviews on the Same Rules", lc=True, parts=[
                ("p", "When your access reviews run in Countersign, each approver reviews the users or roles they're responsible for, against the same rules and rankings. Nobody reviews their own access, and every decision is kept with who made it and when."),
                ("link", "See User Access Reviews", "ProductAccessReviews.dc.html")],
                note="Access reviews are being built, release planned in the near future (Connor, 2026-12-14, W-0296; was ships after launch, Q-09 C): if not built by launch, say so in this row."),
        ],
        close_h2="Talk Through Your SOX Access Controls",
        close_p="In a 30-minute demo, we show you the software, talk through the access control problems on your plate, and show how we can help solve them.",
    ),
    dict(
        file="team-security-iam.md", route="/solutions/security-iam", page_no="3f", artboard="TeamSecurityIam.dc.html",
        title="Security and IAM",
        meta="For CISOs and IAM leads: sensitive access risks in admin, development, configuration, and sensitive data in every ready ERP, via a read-only connection.",
        themes="3, 4, and 5; role: CISO, IAM or security lead",
        eyebrow="Solutions for Security and IAM",
        h1="Least Privilege for Your ERPs, One Entitlement at a Time",
        sub="Sensitive access risks in system administration, development, configuration, and sensitive data, not only finance conflicts, in every ERP you run.",
        sub_lc=True,
        rows=[
            dict(h2="Sensitive Access Risks, Ranked", parts=[
                ("p", "Sensitive access risks cover system administration, development, configurations that affect controls, high-risk transactions, sensitive data, and master data. Each ready system's datasheet lists its ruleset's counts."),
                ("link", "See the Product", "Product.dc.html")],
                note="W-0081 rule areas. Counts moved to each system's datasheet (W-0125)."),
            dict(h2="The Exact Entitlement Behind Each Finding", lc=True, parts=[
                ("p", "A finding names the exact entitlement and access level that put a user there, not just the role, so you know exactly which access to take away.")],
                note="Kept generic, no system example (Connor, W-0136). P-28 fields."),
            dict(h2="Each ERP Read on Its Own Terms", parts=[
                ("p", "Every ruleset sets out how that ERP grants access, through users, roles, entitlements, access levels, and restrictions, so sensitive access is judged the way that system actually works."),
                ("link", "See the ERP Systems We Cover", "ErpSystems.dc.html")],
                note="P-29."),
            dict(h2="A Read-Only Connection", lc=True, parts=[
                ("p", "Countersign reads users, roles, and entitlements through a read-only integration role we publish for each ERP, with credentials kept in a separate vault for each customer. We never ask for transactions."),
                ("link", "See Integrations", "ProductIntegrations.dc.html")],
                note="Batch 1 integrations page; SEC-013, DB-011."),
            dict(h2="How We Handle Your Data", parts=[
                ("p", "The security page says exactly how we handle your users, roles, and entitlements, and what we're still working toward."),
                ("link", "See Security", "Security.dc.html")],
                note="Security page claims carry their own launch checks."),
        ],
        close_h2="See Sensitive Access Reporting in a 30-Minute Demo",
        close_p="We show you the software and its reports, learn where least privilege matters most in your ERPs, and explain how we'd help.",
    ),
    dict(
        file="team-finance-systems.md", route="/solutions/finance-systems", page_no="3g", artboard="TeamFinanceSystems.dc.html",
        title="ERP and Finance Systems Teams",
        meta="For controllers, CAOs, and ERP owners: access findings grouped by role and owner, each with the entitlement behind it and why it matters, plus consulting hours.",
        themes="6, 8, 9, and 11; role: controller, CAO, ERP or finance systems owner",
        eyebrow="Solutions for ERP and Finance Systems Teams",
        h1="Clean Up ERP Access with a Clear Reason for Every Fix",
        sub="Findings grouped by role and owner, each with the entitlement behind it and why it's a risk, so you know which role to change first.",
        sub_lc=True,
        rows=[
            dict(h2="Rules Your ERP Doesn't Ship With", parts=[
                ("p", "ERPs grant access through roles and entitlements, but most don't flag SoD conflicts on their own, so someone has to define the rules first. Countersign customers get our complete sensitive access and SoD ruleset for every ready system, built and kept current by our team.")],
                note="Buyer research theme 11 (positioning.md section 2, Netwrix for NetSuite); softened to \"most\" for other ERPs."),
            dict(h2="Findings Grouped by Role and Owner", lc=True, parts=[
                ("p", "A summary ranks findings by risk and groups them by role and owner, so you can see which roles cause the most risk and fix those first.")],
                note="Solutions row 2; Product's Reports Management Can Act On."),
            dict(h2="Change the Role, Then Check It", lc=True, parts=[
                ("p", "Change a user's access or a role, run the report again, and the conflict drops off. Every run is kept, so you can show the fix held.")],
                note="RPT-010; buyer research theme 9 (fixes don't stick)."),
            dict(h2="When Access Can't Be Removed", parts=[
                ("p", "Each conflict carries suggested mitigating controls and a place for your own control IDs, so a risk you accept is covered and on record.")],
                note="P-30."),
            dict(h2="Consulting Hours to Fit the Rules to Your Roles", parts=[
                ("p", "Every plan includes consulting hours, from 20 to 100 a year, to help you redesign roles and clean up risk as effectively as possible."),
                ("link", "See the Plans", "Pricing.dc.html")],
                note="W-0094 hours by plan (20, 40, 60, 100)."),
        ],
        close_h2="Talk Through Your Role Cleanup",
        close_p="In a 30-minute demo, we show you the software and its reports, learn where access cleanup is stuck, and explain how we'd help.",
    ),
]

for s in SPECS:
    s["top_note"] = (f"Page {s['page_no']} of sitemap.md. Route {s['route']}. " + COMMON.format(themes=s["themes"]))

if __name__ == "__main__":
    ART, MD = Path(sys.argv[1]), Path(sys.argv[2])
    for s in SPECS:
        html, h = to_artboard(s)
        (ART / s["artboard"]).write_text(html)
        (MD / s["file"]).write_text(to_markdown(s))
        print(s["artboard"], h, len(s["meta"]))
