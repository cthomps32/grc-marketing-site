"""Batch 6 (W-0120): Pricing Questions on its own page, so the Pricing dropdown keeps two links (Plans, Pricing
Questions) once every menu has one link per page (Connor, 2026-11-26). The questions and answers moved word for word
from pricing.md's Pricing Questions section, tags and notes included. Layout C (questions first, W-0116).
"""

FAQ = dict(
    file="pricing-questions.md", artboard="PricingQuestions.dc.html", layout="C", title="Pricing Questions",
    top_note="""Page 5f of sitemap.md. Route /pricing/questions. Pricing dropdown, More column (W-0085, W-0120). Moved from
pricing.md's #questions section word for word (W-0120); /pricing#questions redirects here once the site is built,
if anything links to it. Layout C (W-0116). No graphics (3D paused).""",
    meta="Answers to Countersign pricing questions: free trials, payment, adding systems or users, renewal, which systems you can buy, and your data if you leave.",
    eyebrow="Pricing", h1="Pricing Questions",
    sub="How contracts, payment, renewal, and your data work, before you ask for a quote.",
    starter=False,
    q_h2="What Buyers Ask Before a Quote",
    rows=[
        dict(q="Is there a free trial?", h2="Free Trial", parts=[
            ("p", "No. Our free access risk check runs 20 key access risks against your own data and walks you through the results on a 30-minute call, down to the users, roles, and entitlements behind 5 key SoD conflicts, with clean-up suggestions. The demo shows you the software."),
            ("link", "Get a Starter Pack", "StarterPack.dc.html")]),
        dict(q="Can we pay by card?", h2="Payment", parts=[
            ("p", "No. Every customer signs an order form with the scope of work clearly laid out and agreed by both parties, and is invoiced annually in advance.")]),
        dict(q="Can we add systems or users during the contract?", h2="Adding Systems or Users", parts=[
            ("p", "Yes. Add-ons are prorated for the rest of your term and renew with your plan. User counts are trued up once a year."),
            ("link", "See the Add-Ons", "Pricing.dc.html")]),
        dict(q="How does renewal work?", h2="Renewal", parts=[
            ("p", "The contract renews each year unless either side gives 60 days' notice. We send a written reminder before that window opens.")],
            note="[CONFIRM notice window, PRV-018]"),
        dict(q="Which systems can we buy?", h2="Systems", lc=True, parts=[
            ("p", "Any system at the Ready stage on our ERP Systems page: NetSuite, Oracle Fusion Cloud, Microsoft Dynamics 365 Business Central, and SAP Concur."),
            ("p", "For a system we're still mapping, the design partner terms on the Pricing page apply."),
            ("link", "See the Design Partner Terms", "Pricing.dc.html")],
            note="The [LAUNCH CHECK] sits on the Ready list (W-0084); it is tagged after the row's last paragraph here."),
        dict(q="What happens to our data if we leave?", h2="Your Data", parts=[
            ("p", "You can export it before the contract ends, and we delete it within 30 days after.")],
            note="[CONFIRM, PRV-013, PRV-003] Customer data, not the starter pack check (60 days, W-0082)."),
    ],
    close_h2="Get a Quote for Your Systems",
    close_p="Tell us which systems you run and roughly how many users. We send a written quote after the call.",
)

SPECS = [FAQ]
