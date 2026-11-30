"""Build the customer-facing PDF access model guide for each Ready ERP (WEB-023, W-0139).

Usage: python build_guides.py ARTICLES_DIR OUT_DIR

Each guide reads that ERP's topic 1 article (articles/<erp>/article-1-access-model-v3.md, Connor's first-pass copy)
and adds an At a Glance table written from the article and systems/<erp>/access-model.md. The article's "What to
Test, in Order" list becomes a checklist panel; its final demo line becomes the dark close. Letter pages, printed
with headless Chrome. No rule IDs or counts (copy-lessons-learned.md). Fonts self-hosted from ./fonts.
"""

import html
import re
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

GLANCE = {
    "netsuite": ("NetSuite", "permission", [
        ("Who counts as a user", "Any entity record with Give Access checked: employees, vendors, partners, customers, and integration users."),
        ("Smallest entitlement", "A permission on a record type, transaction, report, or setup page."),
        ("Access levels", "View, Create, Edit, or Full. Each level includes the ones below it."),
        ("How rights are bundled", "Roles: permissions plus restrictions. A user can hold several roles and switch between them."),
        ("Access outside the role", "Global permissions, the Administrator role, employee records, and integrations and AI connectors."),
        ("What limits records", "Subsidiary, department, class, location, and employee restrictions on each role."),
    ]),
    "sap-concur": ("SAP Concur", "entitlement", [
        ("Who counts as a user", "One SAP Concur identity shared by Expense, Request, Invoice, and Travel, including approvers, processors, and administrators."),
        ("Smallest entitlement", "An SAP-defined role (Professional edition) or a checkbox permission on the user record (Standard edition)."),
        ("Access levels", "None. A role is held or it isn't, and its name says what it does."),
        ("How rights are bundled", "Roles add up across the product tabs; the user's access is the combined set."),
        ("Access outside the role", "Approver assignments and limits, delegates, proxy logon roles, and linked roles."),
        ("What limits records", "Groups on each group-aware role. A role assigned with no group reaches the whole company."),
    ]),
    "fusion-cloud": ("Oracle Fusion Cloud", "privilege", [
        ("Who counts as a user", "Every person with a Fusion user account. Access always comes through assigned roles."),
        ("Smallest entitlement", "A privilege: function privileges for actions, aggregate privileges bundled with their data security."),
        ("Access levels", "None. A user holds a privilege or doesn't, and its name says what it does."),
        ("How rights are bundled", "Job and abstract roles inherit duty roles, which hold the privileges, several levels deep."),
        ("Access outside the request", "Role mappings that grant roles automatically from HR data, and data access administration."),
        ("What limits records", "Data security policies and each user's security context: business unit, ledger, data access set, and HCM security profiles."),
    ]),
    "business-central": ("Business Central", "permission", [
        ("Who counts as a user", "Every person or app in the Users list, including partners' delegated administrators. Each needs a license."),
        ("Smallest entitlement", "A permission: one object plus one action, direct or indirect."),
        ("Access levels", "Read, Insert, Modify, and Delete on table data, Execute on other objects. Each is granted on its own."),
        ("How rights are bundled", "Permission sets, assigned per company, directly or through security groups and user groups. The license sets the ceiling."),
        ("Access outside the sets", "SUPER, SECURITY, User Setup posting dates, and Approval User Setup limits."),
        ("What limits records", "The company on each assignment, and security filters on table permissions. There is no field-level security."),
    ]),
}

CSS = """
@font-face { font-family: "Host Grotesk"; src: url("fonts/host-grotesk-latin-wght-normal.woff2") format("woff2"); font-weight: 300 800; }
@font-face { font-family: "JetBrains Mono"; src: url("fonts/jetbrains-mono-latin-wght-normal.woff2") format("woff2"); font-weight: 100 800; }
@page { size: letter; margin: 0; }
html { background: #FBF1EE; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: "Host Grotesk", sans-serif; color: #1A0820; background: #FBF1EE; font-size: 10.5pt; line-height: 1.5;
       -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.cover { height: 11in; display: flex; flex-direction: column; background: #FBF1EE; page-break-after: always; }
.hero { background: linear-gradient(160deg, #1A0820 55%, #541740 140%); color: #FBF1EE; padding: 0.6in 0.65in 0.5in; }
.topline { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.55in; }
.wordmark { font-weight: 500; font-size: 13pt; }
.label { font-size: 8.5pt; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: #B98047; }
h1 { font-weight: 500; font-size: 32pt; line-height: 1.07; letter-spacing: -0.035em; }
.sub { margin-top: 12pt; font-size: 12pt; max-width: 6.4in; color: #EBDCE2; }
.byline { margin-top: 18pt; font-size: 9.5pt; color: #C4ABBB; }
.glance { padding: 0.4in 0.65in 0; flex: 1; }
.glance h2, main h2 { font-weight: 500; font-size: 15pt; letter-spacing: -0.02em; color: #541740; margin-bottom: 8pt; }
table { width: 100%; border-collapse: collapse; }
td { padding: 8pt 0; border-top: 1px solid #E6D3D2; vertical-align: top; font-size: 10pt; }
tr:last-child td { border-bottom: 1px solid #E6D3D2; }
td.k { width: 1.9in; font-weight: 500; color: #8A5A2B; padding-right: 12pt; }
.intro { margin-top: 14pt; font-size: 10.5pt; color: #3a2536; }
main section { margin-bottom: 14pt; break-inside: auto; }
main h2 { margin-top: 6pt; break-after: avoid; }
main p + p, main p + ul, main ul + p { margin-top: 6pt; }
main ul { margin-left: 14pt; }
main li { margin-top: 3pt; }
a { color: #541740; }
.check { background: #F3E4E0; border: 1px solid #E6D3D2; border-radius: 10px; padding: 14pt 16pt; break-inside: avoid; margin-bottom: 14pt; }
.check ol { list-style: none; counter-reset: s; }
.check li { counter-increment: s; position: relative; padding: 6pt 0 6pt 26pt; border-top: 1px solid #E6D3D2; }
.check li:first-child { border-top: 0; }
.check li::before { content: counter(s, decimal-leading-zero); position: absolute; left: 0; top: 6pt;
                    font-family: "JetBrains Mono", monospace; font-size: 9pt; color: #8A5A2B; }
.close { background: #1A0820; color: #FBF1EE; border-radius: 10px; padding: 16pt 18pt; break-inside: avoid; margin-top: 8pt; }
.close h2 { color: #FBF1EE; margin: 0 0 4pt; }
.close p { color: #EBDCE2; }
.close .btn { display: inline-block; margin-top: 10pt; background: #A63B5B; color: #fff; padding: 6pt 14pt; border-radius: 8px;
              font-weight: 500; text-decoration: none; box-shadow: 0 0 0 1px #FBF1EE; }
main { padding: 0.6in 0.65in 0.7in; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.foot { font-size: 8pt; color: #6b4a5c; margin-top: 12pt; }
"""


def inline(text):
    t = html.escape(text)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    return re.sub(r"\[(.+?)\]\((.+?)\)", r'<a href="\2">\1</a>', t)


def parse(path):
    lines = path.read_text(encoding="utf-8").splitlines()
    h1 = next(l[2:] for l in lines if l.startswith("# "))
    body = lines[lines.index("---") + 1:]
    sections, cur = [], [None, []]
    for line in body:
        s = line.strip()
        if s.startswith("## "):
            sections.append(cur); cur = [s[3:], []]
        elif s:
            cur[1].append(s)
    sections.append(cur)
    return h1, sections


def blocks(lines):
    out, lst = [], None
    for s in lines:
        m = re.match(r"(- |\d+\. )(.*)", s)
        if m:
            kind = "ul" if m[1] == "- " else "ol"
            if not lst or lst[0] != kind:
                lst = [kind, []]; out.append(lst)
            lst[1].append(m[2])
        else:
            lst = None; out.append(["p", s])
    html_out = []
    for b in out:
        if b[0] == "p":
            html_out.append(f"<p>{inline(b[1])}</p>")
        else:
            html_out.append(f"<{b[0]}>" + "".join(f"<li>{inline(i)}</li>" for i in b[1]) + f"</{b[0]}>")
    return "".join(html_out)


def guide_html(erp, path):
    name, term, rows = GLANCE[erp]
    h1, sections = parse(path)
    intro = " ".join(sections[0][1])
    parts = []
    for heading, lines in sections[1:]:
        if heading.startswith("What to Test"):
            steps = [l for l in lines if re.match(r"\d+\. ", l)]
            rest = [l for l in lines if not re.match(r"\d+\. ", l) and not l.startswith("Our software checks")]
            parts.append(f'<div class="check"><h2>What to Test, in Order</h2>{blocks(steps)}{blocks(rest)}</div>')
        else:
            parts.append(f"<section><h2>{html.escape(heading)}</h2>{blocks(lines)}</section>")
    table = "".join(f'<tr><td class="k">{html.escape(k)}</td><td>{html.escape(v)}</td></tr>' for k, v in rows)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{name} Access Model Guide | Countersign</title>
<style>{CSS}</style></head><body>
<div class="cover"><div class="hero"><div class="topline"><span class="wordmark">Countersign</span><span class="label">Access Model Guide</span></div>
<h1>How {name} Grants Access</h1>
<p class="sub">A practical guide to who counts as a user, how each {term} reaches them, where a role review misses access, and what to test, in order.</p>
<p class="byline">By Connor Thompson, CIA, CISA, CISSP</p></div>
<div class="glance"><h2>{name} at a Glance</h2><table>{table}</table><p class="intro">{inline(intro)}</p></div></div>
<main>{"".join(parts)}
<div class="close"><h2>See Every Path Checked in the Software</h2><p>Our software checks each of these paths for every {name} user, and shows the user, role, {term}, and level behind each finding. We walk you through it in a 30-minute demo built on made-up {name} data.</p><a class="btn" href="#">Book a Demo</a></div>
<p class="foot">Countersign [TBD domain]. Based on {name} as documented by the vendor at the time of writing. Check your own release before relying on any setting.</p>
</main></body></html>"""


if __name__ == "__main__":
    src, out = Path(sys.argv[1]), Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for erp in GLANCE:
            page_html = guide_html(erp, src / erp / "article-1-access-model-v3.md")
            html_path = out / f"{erp}-access-guide.html"
            html_path.write_text(page_html, encoding="utf-8")
            page = browser.new_page()
            page.goto(html_path.resolve().as_uri())
            page.evaluate("document.fonts.ready")
            pdf = out / f"{erp}-access-guide.pdf"
            page.pdf(path=str(pdf), format="Letter", print_background=True, prefer_css_page_size=True)
            print(pdf.name, len(PdfReader(str(pdf)).pages), "pages")
        browser.close()
