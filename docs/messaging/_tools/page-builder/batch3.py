"""Batch 3 (W-0111): the ERP Systems menu. Layouts per W-0116.

ERP pages: base layout; the count band is gone (W-0125, Connor 2026-11-27): counts live on each system's datasheet,
linked from a "One Page to Forward" row (NetSuite's true today, the other three at sign-off, [LAUNCH CHECK]). How each ERP grants access is summarized from the article drafts' topic 1, which cite the
vendors' own docs. Example rules are the ones the article drafts already name (rule name, ID, and ranking only).
"""

ERP_COMMON = """ERP Systems dropdown, Ready ERPs column (W-0087, W-0111). Launch-site copy (Q-08 B, W-0023). Base layout (count band
cut, W-0125), shared by all four ERP pages so they compare side by side. Access model lines summarize
articles/{slug}/article-1-access-model.md (which cites the vendor's own docs); no article wording copied. The example
rule is one the article drafts already name: rule name, ID, and ranking only, no rationale or risk text (W-0102 spirit)
Each system page uses that system's own word for its smallest right (NetSuite and Business Central: permission;
Fusion Cloud: privilege; SAP Concur keeps entitlement), while general and ruleset talk says entitlement (W-0126).
[CONFIRM Connor is fine with rule names on the ERP pages, as on Product]. Re-check every fact against STATUS.md before
launch. No graphics (3D paused)."""


def erp(slug, artboard, file, page_no, name, short, meta, access_p, access_note, covers, example, example_note,
        release_p, release_lc, band, band_lc, term="entitlement"):
    return dict(
        file=file, artboard=artboard, layout="base", title=name, meta=meta,
        top_note=f"Page {page_no} of sitemap.md. Route /erp-systems/{slug}. " + ERP_COMMON.format(slug=slug),
        eyebrow="ERP Systems", h1=f"Sensitive Access and SoD Reporting for {name}",
        sub=(f"A full sensitive access and SoD ruleset for {short}, mapped to every {term} from the vendor's own "
             f"published sources, with every finding traced to the user, role, and {term} behind it."),
        sub_lc=True,
        band=band, band_lc=band_lc,
        rows=[
            dict(h2=f"How {short} Grants Access", parts=[("p", access_p)], note=access_note),
            dict(h2="What the Ruleset Covers", lc=True, parts=[("p", covers)]),
            dict(h2="One Rule, Explained", lc=True, parts=[("p", example)], note=example_note),
            dict(h2="Each Release, Named", lc=release_lc, parts=[
                ("p", release_p), ("link", "See the Release Notes", "ErpReleaseNotes.dc.html")]),
            dict(h2="How Your Data Gets In", lc=True, parts=[
                ("p", f"Connect {short} with a read-only integration role, or upload an export of its users, roles, and {term}s. Every report's audit trail records which way the data came in."),
                ("link", "See Integrations", "ProductIntegrations.dc.html")]),
            dict(h2="Read the Access Guide", parts=[
                ("p", f"Five short guides on how {short} access works, what to control, and what to test in a user access review."),
                ("link", f"See the {short} Guides", "ResourcesAccessGuides.dc.html")],
                note="Links to ERP Access Guides (W-0118). Guides are the article drafts in articles/."),
        ],
        close_h2=f"See {short} Findings in a 30-Minute Demo",
        close_p=f"We show you the software and its reports in a demo environment built on made-up {short} data, learn where access risk hurts most for your team, and explain how we'd help.",
    )


SIX = ("system administration, development, configurations that affect controls, high-risk transactions, sensitive "
       "data, and master data")

NETSUITE = erp(
    "netsuite", "ErpNetSuite.dc.html", "erp-netsuite.md", "4a", "Oracle NetSuite", "NetSuite",
    "Countersign's NetSuite ruleset: sensitive access and SoD reporting mapped to every NetSuite permission and access level, covering NetSuite 2026.2.",
    "In NetSuite, any employee, vendor, partner, or customer record with access turned on is a user. Access comes from permissions at View, Create, Edit, or Full, bundled into roles, and a person can hold several roles and switch between them. So the ruleset reads what each user can do across all of their roles, at the level each permission is granted.",
    "Summarizes article 1 (Oracle docs: Give Access, permission levels, Change Roles). Global permissions and restrictions are in the access model (P-29) but not named here.",
    f"Sensitive access risks in {SIX}, and SoD conflicts across procure to pay, order to cash, record to report, IT administration, and other key business cycles.",
    "Create and Maintain Vendor Master Data vs Process Vendor Payments is ranked Critical: one person could set up a payee and pay it. The ruleset checks every role and global permission a user holds, so a conflict split across two roles still shows. Role analysis also flags any role that holds both sides on its own, so you can clean that role up. [LAUNCH CHECK]",
    "Rule, ID, and ranking as named in articles/netsuite/article-1-access-model.md. SoD areas: [CONFIRM against the v1.0 SoD tab's cycles].",
    "The NetSuite Standard Ruleset v1.0 covers NetSuite 2026.2 and was approved by a Certified Internal Auditor. The next ruleset release follows Oracle's NetSuite 2027.1 release, with notes on every rule that changed.",
    False,
    None,
    False,
    term="permission",
)

# Datasheet row on every ERP page (W-0122 item 6; W-0125: counts live on the datasheets, not the pages).
NETSUITE["rows"].insert(4, dict(
    h2="One Page to Forward",
    parts=[
        ("p", "A one-page PDF with the ruleset's counts and what we offer for securing your NetSuite environment, from reporting to consulting, ready to share with anyone on your team who wants a closer look."),
        ("link", "Download the NetSuite Datasheet", "assets/datasheets/netsuite-datasheet.pdf")],
    note=("PDF at website/assets/datasheets/netsuite-datasheet.pdf, built from _tools/datasheets/ (W-0122). True-today "
          "claims only (P-01 to P-03b, P-07 to P-10, P-28, P-29, P-31); its footer holds [TBD domain] and [TBD legal "
          "entity]. Re-check the counts against STATUS.md and rebuild it the day the site goes live."),
))

def datasheet_row(short, pdf):
    return dict(
        h2="One Page to Forward",
        parts=[
            ("p", f"A one-page PDF with the ruleset's counts and what we offer for securing your {short} environment, from reporting to consulting, ready to share with anyone on your team who wants a closer look."),
            ("link", f"Download the {short} Datasheet", pdf)],
        note=f"PDF at website/{pdf}, built 2026-11-27 from _tools/datasheets/ (W-0125). Counts read from the v1.0 client copy; re-check and rebuild the day the site goes live. Footer holds [TBD domain] and [TBD legal entity].")


CONCUR = erp(
    "sap-concur", "ErpSapConcur.dc.html", "erp-sap-concur.md", "4b", "SAP Concur", "SAP Concur",
    "Countersign's SAP Concur ruleset: sensitive access and SoD rules for Expense, Request, Invoice, and Travel, both editions, with groups and delegates in scope.",
    "In SAP Concur, one identity is shared across Expense, Request, Invoice, and Travel. SAP defines the roles and customers assign them, so a role works like a single entitlement, with no access levels. Groups decide where a role reaches, and delegates, proxies, and approver assignments let one person act with another's access.",
    "Summarizes article 1 (SAP docs: entitlements and base roles, role code definitions, groups, delegates). Professional and Standard editions both covered (checkbox permissions treated as entitlements), per the article.",
    f"Sensitive access risks in {SIX}, and SoD conflicts across expense, invoice, payment, IT administration, and other key business processes, in both the Professional and Standard editions. Groups show as the scope of each finding.",
    "Create and Maintain Vendor Master Data vs Process Vendor Payments is ranked Critical. A user who holds both Invoice Vendor Manager and Invoice Payment Manager could set up a payee, or change a real vendor's bank details, and send the payment.",
    "Rule, ID, ranking, and the two roles as named in articles/sap-concur/article-1-access-model.md. Concur has no ledger, treasury, or HR records (W-0103b), so the SoD areas differ from the other three.",
    "The SAP Concur Standard Ruleset v1.0 names the SAP Concur release it covers [TBD] and was approved by a Certified Internal Auditor. A new ruleset release follows each SAP Concur release, with notes on every rule that changed.",
    True,
    None,
    True,
)

FUSION = erp(
    "fusion-cloud", "ErpFusionCloud.dc.html", "erp-fusion-cloud.md", "4c", "Oracle Fusion Cloud", "Fusion Cloud",
    "Countersign's Oracle Fusion Cloud ruleset: sensitive access and SoD rules written on privileges, read through the full role hierarchy and data security.",
    "In Oracle Fusion Cloud, access always comes through roles: job and abstract roles inherit duty roles, which hold the privileges, sometimes several levels deep. Privileges have no access levels; the action is in the name, such as Create Supplier. Data security then decides which records a role reaches, by business unit, ledger, and other security contexts.",
    "Summarizes article 1 (Oracle docs: role types, aggregate privileges, data security policies, data access sets).",
    f"Sensitive access risks in {SIX}, and SoD conflicts across procure to pay, order to cash, record to report, treasury, expenses, HR, IT administration, and other key business cycles, written on entitlements that group privileges into one business action each. Data access shows as the scope of each finding.",
    "Create and Maintain Vendor Banking Detail Master Data vs Process Vendor Payments is ranked Critical: one person could change where a supplier's money goes and send it. Reports show the roles behind each finding, but matching happens at the privilege and data security policy level, so a copied or renamed role can't hide a conflict. Role analysis also flags any role that holds both sides on its own. [LAUNCH CHECK]",
    "Rule, ID, and ranking as named in articles/fusion-cloud/article-1-access-model.md. Coverage list from the ERP Systems tile (erp-systems.md). W-0130: covers line now uses the six sensitive access areas like the other pages [CONFIRM against the v1.0 SA tab]; role analysis (PRD-011) is a launch check.",
    "The Oracle Fusion Cloud Standard Ruleset v1.0 names the Fusion release it covers [TBD] and was approved by a Certified Internal Auditor. A new ruleset release follows each Fusion release, with notes on every rule that changed.",
    True,
    None,
    True,
    term="privilege",
)

BC = erp(
    "business-central", "ErpBusinessCentral.dc.html", "erp-business-central.md", "4d", "Microsoft Dynamics 365 Business Central", "Business Central",
    "Countersign's Business Central ruleset: sensitive access and SoD rules built from Microsoft's published permission sets, with licenses and companies in scope.",
    "In Business Central, a user's access is the sum of their license, every permission set that reaches them, and the company on each assignment, where a blank company means every company. The smallest right is one object plus an action, such as Read or Insert, and each action is granted on its own.",
    "Summarizes article 1 (Microsoft docs: granular permissions, licenses and entitlements, permissions on database objects).",
    f"Sensitive access risks in {SIX}, and SoD conflicts across procure to pay, order to cash, record to report, IT administration, and other key business cycles. The license caps what a permission set grants, and the company shows as the scope of each finding.",
    "Create and Maintain Vendor Banking Detail Master Data is ranked Critical and fires at Read, since Read on the Vendor Bank Account table shows the account numbers vendor payments go to. Reports show the permission sets behind each finding, but matching happens on the objects they reach, so a renamed set can't hide a risk. Role analysis also flags any permission set that holds both sides of an SoD conflict on its own. [LAUNCH CHECK]",
    "Rule, ID, ranking, and the Read case as named in articles/business-central/article-1-access-model.md. SoD areas: [CONFIRM against the v1.0 SoD tab].",
    "The Business Central Standard Ruleset v1.0 names the Business Central release it covers [TBD, built from 29.2 (W1)] and was approved by a Certified Internal Auditor. A new ruleset release follows each Business Central release, with notes on every rule that changed.",
    True,
    None,
    True,
    term="permission",
)

RELEASE_NOTES = dict(
    file="erp-release-notes.md", artboard="ErpReleaseNotes.dc.html", layout="E", title="Ruleset Release Notes",
    top_note="""Page 4e of sitemap.md. Route /erp-systems/release-notes. ERP Systems dropdown, Coverage column (W-0087, W-0111).
**A public summary only** (Connor, W-0087): each release's name, the vendor release it covers, its approval, and top-line
counts. The full notes on every rule that changed are a customer benefit and never go on the site. NetSuite's facts are
true today (P-01 to P-03b, P-08 to P-10); the other three are [LAUNCH CHECK] until each is signed off. Never a date for a
future release (P-10). Layout E (W-0116). No graphics (3D paused).""",
    meta="A public summary of each Countersign ruleset release: the ERP release it covers and its approval. Customers get the full notes on every change.",
    eyebrow="ERP Systems", h1="Ruleset Release Notes",
    sub="Every ruleset release names the ERP release it covers and is approved by a Certified Internal Auditor. Here's a summary of each one. Customers get the full notes on every rule that changed.",
    pull="Every report says which ruleset release it used.", pull_after=0,
    rows=[
        dict(h2="NetSuite Standard Ruleset v1.0", margin="Approved 17 November 2026. Next release follows NetSuite 2027.1.", parts=[
            ("p", "The first release, covering NetSuite 2026.2. Its counts are on the NetSuite datasheet.")],
            note="P-01 (signed off 2026-11-17, D-0330), P-10. Counts moved to the datasheet (W-0125)."),
        dict(h2="SAP Concur Standard Ruleset v1.0", lc=True, margin="Covers the Professional and Standard editions.", parts=[
            ("p", "The first release, covering SAP Concur [TBD release] across Expense, Request, Invoice, and Travel. Its counts are on the SAP Concur datasheet. [LAUNCH CHECK]")],
            note="P-14 (final review today). Switch to Ready the day Connor signs it off; never publish draft counts."),
        dict(h2="Oracle Fusion Cloud Standard Ruleset v1.0", lc=True, margin="Rules written on privileges, read through the full role hierarchy and data security policies.", parts=[
            ("p", "The first release, covering Oracle Fusion Cloud [TBD release]. Its counts are on the Fusion Cloud datasheet.")],
            note="P-15 (mapping in progress today)."),
        dict(h2="Business Central Standard Ruleset v1.0", lc=True, margin="Built from Microsoft's published permission sets.", parts=[
            ("p", "The first release, covering Business Central [TBD release]. Its counts are on the Business Central datasheet.")],
            note="P-16 (mapping in progress today; built from 29.2, W1)."),
        dict(h2="What Customers Get with Each Release", lc=True, margin="Full release notes are part of every plan.", parts=[
            ("p", "Customers get the full release notes: every rule added, changed, or retired, and why. The new release is applied to your reports, and each report's audit trail names the release it used.")],
            note="Full notes are a customer benefit (W-0087). Applying a new release in the software and the audit trail are launch checks (RPT-012)."),
    ],
    close_h2="See How a Release Reaches Your Reports",
    close_p="In a 30-minute demo, we show you the software and how each ruleset release flows into your reports.",
)

REQUEST = dict(
    file="erp-request-system.md", artboard="ErpRequestSystem.dc.html", layout="B", title="Request a System",
    top_note="""Page 4f of sitemap.md. Route /erp-systems/request. ERP Systems dropdown, Coverage column (W-0087, W-0111).
**Four-field form with the system typed in** (Connor, 2026-11-26, W-0112): name, work email, company, and the system, so
any system can be named. The demo and starter pack forms keep W-0100's Ready-only list and still point other systems to
/erp-systems#design-partners. Form rules: 4 fields max (ban 12, WEB-010), labels always visible, errors per standards
3.17, honeypot plus rate limits (W-0007), any email domain. Retention: docs/form-data-retention.md, system request row.
Design partner terms W-0296 (50% off year one, 20% off year two, list price from year three, two-year term; Jorgen still to confirm). Layout B (W-0116).
No graphics (3D paused).""",
    meta="Run a system Countersign doesn't map yet? Tell us which one. Design partners help us build its ruleset and get 50% off their first year of the software.",
    eyebrow="ERP Systems", h1="Request a System We Don't Map Yet",
    sub="Countersign is built to read any ERP's users, roles, and entitlements. Tell us which system your company runs, and we'll talk through mapping it with you as a design partner.",
    sub_lc=True, starter=False,
    path_h2="How a New System Gets Mapped",
    path_p="Each system gets the same five-step method as every ruleset we've released.",
    path_link=("Read How We Build Rulesets", "HowWeMap.dc.html"),
    rows=[
        dict(h2="Tell Us the System", parts=[
            ("p", "Send the form below with the system your company runs. Any system is fine, including one we haven't listed.")]),
        dict(h2="Talk It Through", parts=[
            ("p", "A person on the team replies within one business day to set up a 30-minute call about your system, how you use it, and the export we'd need.")],
            note="Reply time matches the demo form (W-0024)."),
        dict(h2="We Map It with You", lc=True, parts=[
            ("p", "We build the sensitive access and SoD ruleset and the Risk Analysis engine with you, from the vendor's own published sources. Where a vendor doesn't publish a full entitlement list, we start from your own export.")],
            note="ERP Systems design partner line (W-0088); P-19 (Workday and Coupa start from an export)."),
        dict(h2="It Passes Our Acceptance Check", lc=True, parts=[
            ("p", "Your system's ruleset and reporting go through the same checks as every release before you rely on them.")],
            note="W-0025: the discount starts once the ruleset and reporting pass our acceptance check."),
        dict(h2="You Get 50% Off Your First Year", lc=True, parts=[
            ("p", "As a design partner, you pay nothing for the software until your system passes, then get 50% off your first year and 20% off your second, on a two-year term. Pricing has the full terms."),
            ("link", "See the Design Partner Terms", "Pricing.dc.html")],
            note="W-0025 terms agreed with Jorgen before launch. Any design partner quote shown discloses the discount (WEB-008)."),
        dict(h2="Request a System", outro=True, parts=[
            ("form", "System request", [
                ("r-name", "Name", "text", None),
                ("r-email", "Work email", "email", "We'll reply about your system here."),
                ("r-company", "Company", "text", None),
                ("r-system", "Which system?", "text", "For example, the ERP or business system and its edition, if you know it.")],
             "Send System Request", "ThankYouSystem.dc.html",
             "We use these details only to reply about your system and follow up on it.")],
            note="Errors: Name: Enter your name. Work email: Enter an email address, like name@company.com. Company: Enter your\ncompany's name. Which system?: Enter the system you'd like us to map. Too many requests and server errors as on the\ndemo form. Sent: redirect to /thank-you/system-request. Privacy line links to /privacy."),
    ],
    close_h2="Running a Ready System Too?",
    close_p="If you also run NetSuite, SAP Concur, Oracle Fusion Cloud, or Business Central, we can show you the reporting our software would offer for that system in a 30-minute demo.",
)

THANKS = dict(
    file="thank-you-system-request.md", artboard="ThankYouSystem.dc.html", layout="base", title="System Request Received",
    top_note="""Page 11a of sitemap.md. Route /thank-you/system-request. noindex, not in the XML sitemap (WEB-016, WEB-019).
Shown after the Request a System form (W-0112). Analytics: a conversion event (WEB-015), once a tool is chosen.
No graphics.""",
    meta="Your system request reached us. A person on the team replies within one business day to set up a 30-minute call about mapping it with you as a design partner.",
    eyebrow="Request a System", h1="Your System Request Is In",
    sub="A person on the team replies within one business day to set up a 30-minute call about your system and the design partner terms.",
    starter=False,
    rows=[
        dict(h2="Before the Call", parts=[
            ("p", "If your IT audit lead or SOX manager will join, send them the method page first. It's the same five steps we'd use for your system."),
            ("link", "Read How We Build Rulesets", "HowWeMap.dc.html")]),
        dict(h2="The Terms", parts=[
            ("p", "Once their system passes our acceptance check, design partners get 50% off their first year of the software and 20% off their second, on a two-year term."),
            ("link", "See the Design Partner Terms", "Pricing.dc.html")]),
    ],
    close_h2="Want to See the Software First?",
    close_p="Book a 30-minute demo on one of our ready systems while we set up your call.",
)

for _spec, _short, _pdf in ((CONCUR, "SAP Concur", "assets/datasheets/sap-concur-datasheet.pdf"), (FUSION, "Fusion Cloud", "assets/datasheets/fusion-cloud-datasheet.pdf"),
                           (BC, "Business Central", "assets/datasheets/business-central-datasheet.pdf")):
    _spec["rows"].insert(4, datasheet_row(_short, _pdf))

SPECS = [NETSUITE, CONCUR, FUSION, BC, RELEASE_NOTES, REQUEST, THANKS]
