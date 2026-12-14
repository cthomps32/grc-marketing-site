"""Batch 5 (W-0111): the Who We Are menu. Layouts per W-0116; Connor's answers in W-0119.

News: a simple list (the Articles layout), made-up company news as it would read about two months on, newest first,
every item [CONFIRM] for Connor to fix or cut before launch; no customer names, quotes, or logos (ban 3, WEB-008).
Trust Center (/trust): layout C, written as done; it holds the documents and links to Security for the controls
(W-0112, W-0119); SOC 2 shows as a roadmap item only (W-0111).
"""

NEWS_NOTE = """Every item here is made up as the news would read about two months on (W-0111) [CONFIRM each: fix the date and
wording, or cut it, before launch]. No customer names, quotes, or logos (ban 3, WEB-008). Facts true today: the
NetSuite v1.0 sign-off on 17 November 2026 (P-01). Never a date for a future release (P-10)."""


def _n(date, headline, text):
    return (headline, None, text, date, "")


NEWS = dict(
    file="who-we-are-news.md", artboard="WhoWeAreNews.dc.html", layout="list", title="News",
    top_note="""Page 6a of sitemap.md. Route /who-we-are/news. Who We Are dropdown, Company column (W-0087, W-0111).
Dated items on one page, no item pages (W-0119, 1A). Layout: simple list (W-0116), grouped by month, newest first.
The LinkedIn link waits on the company page (WEB-005) [TBD]. No graphics (3D paused).""",
    meta="Countersign news: ruleset releases, the ERPs we map, free resources, and company updates for SoD and sensitive access reporting, newest first.",
    eyebrow="Who We Are", h1="Countersign News",
    sub="Ruleset releases, the ERPs we map, free resources, and company updates, newest first.",
    starter=False,
    rows=[
        dict(h2="January 2027", parts=[("guides", [
            _n("January 2027", "Countersign Opens for Customers",
               "Sensitive access and SoD reporting are live for NetSuite, SAP Concur, Oracle Fusion Cloud, and Business Central, by read-only connection or upload."),
            _n("January 2027", "Three More Rulesets Signed Off",
               "The SAP Concur, Oracle Fusion Cloud, and Business Central Standard Rulesets v1.0 are approved by a Certified Internal Auditor, joining NetSuite."),
            _n("January 2027", "The Free Starter Pack Check Opens",
               "Send us user access reports from your ERP, and we run 20 key access risks against them and walk you through the results on a 30-minute call, down to the users, roles, and entitlements behind 5 key SoD conflicts, with clean-up suggestions."),
        ])], note=NEWS_NOTE),
        dict(h2="December 2026", parts=[("guides", [
            _n("December 2026", "20 Articles on ERP Access Risk",
               "Articles for each ERP we map, from how it grants access to what to test in a user access review, now in Resources."),
            _n("December 2026", "Design Partner Spots Open",
               "Up to five companies can work with us to map a system we don't cover yet, with 50% off their first year of the software and 20% off their second once it passes our acceptance check."),
        ]), ("link", "Read the Articles", "ResourcesArticles.dc.html")]),
        dict(h2="November 2026", parts=[("guides", [
            _n("17 November 2026", "NetSuite Standard Ruleset v1.0 Released",
               "Our first ruleset release covers NetSuite 2026.2 and is approved by a Certified Internal Auditor."),
        ]), ("link", "See the Release Notes", "ErpReleaseNotes.dc.html")],
            note="True today: P-01, P-08. Counts moved to the datasheet (W-0125)."),
        dict(h2="Follow Along", parts=[
            ("p", "We post each new release and article on LinkedIn."),
            ("link", "Follow Countersign on LinkedIn", "#")],
            note="[TBD] The company LinkedIn page (WEB-005); the link comes off until it exists."),
    ],
    close_h2="See What's New in a 30-Minute Demo",
    close_p="We show you the software on test data and what the latest ruleset release means for your reports.",
)

TRUST = dict(
    file="trust-center.md", artboard="TrustCenter.dc.html", layout="C", title="Trust Center",
    top_note="""Page 7a of sitemap.md. Route /trust. Who We Are dropdown, Trust column (W-0087, W-0111). RSK-008 owns the content;
WEB-007 the public pages. Written as done (W-0111): every document is a [LAUNCH CHECK] and comes off the page if it
doesn't exist at launch. Security (/security) says how we protect data; this page holds the documents and links there
for the controls (W-0112, W-0119, 3A). One request form for every document, the pen test summary under NDA (W-0122,
item 7; replaces W-0119 2A's "no form"). A dated Updates list holds true items only, newest first (W-0122).
**SOC 2 is a roadmap item only, never a status** (W-0111; proof-inventory Not yet). Layout C (W-0116). No graphics
(3D paused).""",
    meta="Countersign's Trust Center: security questionnaires, whitepaper, pen test summary, policies, and subprocessors for your security review, sent on request.",
    eyebrow="Who We Are", h1="Trust Center",
    sub="The documents your security review asks for, in one place: completed questionnaires, our security whitepaper, policies, and test results. Ask for any of them with one request form.",
    starter=False,
    q_h2="What Security Reviews Ask Us",
    rows=[
        dict(q="What's changed lately?", h2="Updates", parts=[
            ("table", ["Date", "Update"], [
                ["9 November 2026", "Our compliance roadmap now covers a SOC 1 Type II report as well as SOC 2 Type II, since customers may use our reports in their SOX controls."],
                ["6 November 2026", "We set OWASP ASVS 5.0 Level 2 as the security target for the application, tracked requirement by requirement."]])],
            note=("True items only, newest first (W-0122): add an entry the day a document is first published or changed, a "
                  "report lands, or an advisory goes out; never a future item, and an entry's date never changes. 9 November: "
                  "RSK-005 (root PROJECT_LOG decisions) (Connor confirmed naming SOC 1, W-0133; roadmap only, never a "
                  "status). 6 November: SEC-001 and the ASVS tracker. Launch adds an entry for each document published "
                  "(RSK-008).")),
        dict(q="Can we see your security documents before we sign?", h2="Questionnaires, Ready to Send", lc=True, parts=[
            ("p", "We keep a completed Consensus Assessments Initiative Questionnaire (CAIQ) and Standardized Information Gathering (SIG) Lite questionnaire, updated whenever how we run changes, and send them on request. Most security reviews can start with these."),
            ("link", "Request Documents", "#request")],
            note="RSK-008 (pre-filled CAIQ and SIG Lite). The link jumps to the request form below (W-0122)."),
        dict(q="How do you protect our data?", h2="Security Whitepaper", lc=True, parts=[
            ("p", "The whitepaper sets out how we keep each customer's data apart, encrypt it, and limit what we collect. The Security page has the short version."),
            ("link", "See How We Protect Your Data", "Security.dc.html")],
            note="RSK-008 (security whitepaper). Controls themselves stay on Security (W-0119, 3A)."),
        dict(q="Has anyone tested the application?", h2="Penetration Test Summary", lc=True, parts=[
            ("p", "An independent firm has tested the application. We share the summary letter under NDA.")],
            note="W-0111: pen test summary on request [LAUNCH CHECK]. Proof inventory Not yet: pen tested."),
        dict(q="Do you have a SOC 1 or SOC 2 report?", h2="SOC 1 and SOC 2: On Our Roadmap", lc=True, parts=[
            ("p", "Not yet. A SOC 1 Type II report comes first, since customers may use our reports in their SOX controls, followed by a SOC 2 Type II report for security reviews. We're building toward both sets of controls. Until we have the reports, the questionnaires, whitepaper, and policies answer the same questions.")],
            note="Roadmap only (W-0111). Never \"SOC 1 or SOC 2 compliant\" or \"ready\" as a status (proof inventory). SOC 1 first (Connor, 2026-11-28, W-0133). The launch check is the documents named in the last sentence."),
        dict(q="What policies do you follow?", h2="Policy Set", lc=True, parts=[
            ("p", "Our information security, access control, incident response, vendor management, and data retention policies, sent on request.")],
            note="RSK-008 (policy set). Data retention: docs/form-data-retention.md and PRV-003."),
        dict(q="Who else handles our data?", h2="Subprocessors", lc=True, parts=[
            ("p", "Every company that processes customer data for us, what it does, and where, kept current on its own page."),
            ("link", "See Subprocessors", "Subprocessors.dc.html")],
            note="PRV-004; /subprocessors (W-0020), legal page, no artboard."),
        dict(q="Is the software accessible, and how do you use AI?", h2="Accessibility and AI Statements", lc=True, parts=[
            ("p", "Our accessibility conformance report (VPAT), and our AI development statement, which sets out that the AI tools we use to write code never see customer data.")],
            note="FE-016 (VPAT), PRV-007 (AI statement). The AI line is true today (P-26)."),
        dict(q="Where do we check whether the service is up?", h2="Status Page", lc=True, parts=[
            ("p", "Live status and past incidents for the application, on its own page.")],
            note="OPS-005."),
        dict(q="How do we report a vulnerability?", h2="Vulnerability Disclosure", parts=[
            ("p", "Email the security team with what you found and how to reproduce it. We confirm we got it within one business day. The same address is listed in the security.txt file on our website, the standard place security researchers look for it."),
            ("link", "See Reporting a Vulnerability", "Security.dc.html")],
            note="Matches Security, Reporting a Vulnerability [CONFIRM, OPS-004]."),
        dict(q="Can we ask for every document at once?", h2="Request Documents", lc=True, id="request", parts=[
            ("p", "Name the documents your review needs, or ask for all of them. The security team replies within three business days, and the pen test summary goes out once our NDA is signed."),
            ("form", "Security document request", [
                ("t-name", "Name", "text", None),
                ("t-email", "Work email", "email", "We'll send the documents here."),
                ("t-company", "Company", "text", None),
                ("t-docs", "Which documents?", "text", "All of them, or the ones your review needs, such as the CAIQ or the pen test summary.")],
             "Request Security Documents", "ThankYouSecurity.dc.html",
             "We use these details only to send the documents and follow up on your review.")],
            note=("Anchor #request (W-0122, item 7). Four fields, inside ban 12; the documents are typed in, like the system on "
                  "Request a System. Launch check: every document exists (RSK-008) and the form is built with WEB-011's protections "
                  "and a retention row in docs/form-data-retention.md. Reply time matches the demo form (W-0024). Errors: Name: "
                  "Enter your name. Work email: Enter an email address, like name@company.com. Company: Enter your company's name. "
                  "Which documents?: Enter the documents you need, or \"all\". Too many requests and server errors as on the demo "
                  "form. Sent: redirect to /thank-you/security-documents. Privacy line links to /privacy.")),
    ],
    close_h2="Send Us Your Security Questionnaire",
    close_p="Email security@[TBD domain] with your questionnaire, or book a 30-minute demo and bring your security lead.",
)

TRUST_THANKS = dict(
    file="thank-you-security-documents.md", artboard="ThankYouSecurity.dc.html", layout="base",
    title="Document Request Received",
    top_note="""Page 11d of sitemap.md. Route /thank-you/security-documents. noindex, not in the XML sitemap (WEB-016,
WEB-019). Shown after the Trust Center request form (W-0122, item 7). Analytics: a conversion event (WEB-015), once a
tool is chosen. No graphics.""",
    meta="Your security document request reached us. Our security team replies within three business days; the pen test summary goes out once our NDA is signed.",
    eyebrow="Trust Center", h1="Your Document Request Is In",
    sub="Our security team replies within three business days with the documents you asked for. If you asked for the pen test summary, our NDA comes first.",
    starter=False,
    rows=[
        dict(h2="While You Wait", parts=[
            ("p", "The Security page sets out how we keep each customer's data apart, encrypt it, and limit what we collect."),
            ("link", "See How We Protect Your Data", "Security.dc.html")]),
    ],
    close_h2="Bring Your Security Lead to a Demo",
    close_p="A 30-minute overview of the software, with time for your security questions.",
)

SPECS = [NEWS, TRUST, TRUST_THANKS]
