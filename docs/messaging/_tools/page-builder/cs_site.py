"""Builds Countersign canvas artboards for the W-0111 nav pages.

Each artboard is one self-contained .dc.html page: the shared CSS from Home, Home's working dropdown
header (with every built page linked), a dark hero, paper rows, a dark close, and the footer.
The nav logic is the same as Home's (W-0109): click, Enter, or Space toggles a menu; hover opens it;
Escape, pointer leaving the header, or focus leaving it closes it.
"""

import html
import re
from pathlib import Path

GEN = Path(__file__).parent

# Planned nav item -> artboard file, filled in batch by batch (W-0111).
LINKS = {
    "Integrations: API and Upload": "ProductIntegrations.dc.html",
    "Report Audit Trail": "ProductRunRecord.dc.html",
    "User Access Reviews": "ProductAccessReviews.dc.html",
    "Internal Audit": "TeamInternalAudit.dc.html",
    "IT Audit": "TeamItAudit.dc.html",
    "SOX and Compliance": "TeamSoxCompliance.dc.html",
    "Security and IAM": "TeamSecurityIam.dc.html",
    "ERP and Finance Systems Teams": "TeamFinanceSystems.dc.html",
    "Oracle NetSuite": "ErpNetSuite.dc.html",
    "SAP Concur": "ErpSapConcur.dc.html",
    "Oracle Fusion Cloud": "ErpFusionCloud.dc.html",
    "Microsoft Dynamics 365 Business Central": "ErpBusinessCentral.dc.html",
    "Ruleset Release Notes": "ErpReleaseNotes.dc.html",
    "Request a System": "ErpRequestSystem.dc.html",
    "Articles": "ResourcesArticles.dc.html",
    "ERP Access Guides": "ResourcesAccessGuides.dc.html",
    "Training and Docs": "ResourcesTraining.dc.html",
    "News": "WhoWeAreNews.dc.html",
    "Trust Center": "TrustCenter.dc.html",
    # W-0122 batch, added to the menus by add_menu_items.py
    "IPO Readiness": "IpoReadiness.dc.html",
    "SOX Access Testing": "SoxAccessTesting.dc.html",
    "For Audit and Advisory Firms": "AuditFirms.dc.html",
    "Access Control Self-Check": "SelfCheck.dc.html",
    "How to Choose Access Control Software": "BuyersGuide.dc.html",
    "Partners": "Partners.dc.html",
}

PLANNED_ITEM = re.compile(
    r'<div style="display:flex;flex-direction:column;gap:4px;padding:10px 12px;border-radius:12px;'
    r'text-decoration:none;color:#fbf1ee;opacity:0.85">'
    r'(<span style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">'
    r'<span style="font-size:16px;font-weight:500">)([^<]+)(</span>)'
    r'(<span style="font-size:12px;[^"]*">([^<]+)</span>)'
    r'(</span><span style="font-size:14px;line-height:1.45;color:#c4abbb">[^<]*</span>)</div>'
)


def linkify(src: str) -> str:
    """Turn each Planned menu item that now has a page into a live menu link.

    The "After launch" tag stays on User Access Reviews (Connor, 2026-11-26); "Planned" tags go.
    """

    def swap(m: re.Match) -> str:
        title = html.unescape(m.group(2))
        href = LINKS.get(title)
        if not href:
            return m.group(0)
        tag = m.group(4) if m.group(5) == "After launch" else ""
        return (
            f'<a href="{href}" class="mitem" style="display:flex;flex-direction:column;gap:4px;'
            f'padding:10px 12px;border-radius:12px;text-decoration:none;color:#fbf1ee">'
            f"{m.group(1)}{m.group(2)}{m.group(3)}{tag}{m.group(6)}</a>"
        )

    return PLANNED_ITEM.sub(swap, src)


def esc(text: str) -> str:
    return html.escape(text, quote=False).replace("'", "&#39;")


EXTRA_CSS = """.row{border-top:1px solid #d9c2bf;padding:40px 0;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:48px}
.row h2{margin:0;font-size:28px;line-height:1.2;font-weight:500;letter-spacing:-0.015em;color:#541740}
.body{display:flex;flex-direction:column;gap:16px;font-size:17px;line-height:1.6}
.body p{margin:0}
.body ul{margin:0;padding-left:22px;display:flex;flex-direction:column;gap:8px}
.plink{font-weight:500;text-underline-offset:3px}
.tbl{width:100%;border-collapse:collapse;font-size:16px}
.tbl th{text-align:left;font-size:13px;font-weight:500;color:#8a5a2b;padding:10px 12px;border-bottom:1px solid #d9c2bf}
.tbl td{padding:14px 12px;border-bottom:1px solid #eadad6;vertical-align:top}
@media (max-width:760px){.row{grid-template-columns:minmax(0,1fr);gap:16px}}
label{display:block;font-size:15px;font-weight:500;margin:0 0 6px}
.req{color:#6b4a5c;font-weight:400}
input[type=text],input[type=email],select{box-sizing:border-box;width:100%;min-height:48px;padding:12px 14px;font:400 16px "Host Grotesk",system-ui,sans-serif;color:#1a0820;background:#fff;border:1px solid #6b4a5c;border-radius:8px}
input:focus-visible,select:focus-visible{outline:2px solid #1a0820;outline-offset:2px}
.hint{margin:6px 0 0;font-size:14px;color:#6b4a5c;line-height:1.45}
.sbtn{font:500 16px/20px "Host Grotesk",system-ui,sans-serif;background:#a63b5b;color:#fff;border:0;border-radius:12px;padding:14px 24px;min-height:48px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-align:center;box-sizing:border-box;text-decoration:none}
.sbtn:hover{background:#8e2f4d;color:#fff}.sbtn:focus-visible{outline:2px solid #1a0820;outline-offset:3px}
.obtn{font:500 16px/20px "Host Grotesk",system-ui,sans-serif;align-self:flex-start;background:transparent;color:#541740;border:1px solid #541740;border-radius:12px;padding:13px 23px;min-height:48px;display:inline-flex;align-items:center;text-decoration:none;box-sizing:border-box}
.obtn:hover{background:#541740;color:#fbf1ee}.obtn:focus-visible{outline:2px solid #1a0820;outline-offset:3px}"""

FOOTER = """<footer style="background:#1a0820;color:#c4abbb;border-top:1px solid #4a2550">
<div style="max-width:1200px;margin:0 auto;padding:48px 32px;display:flex;flex-direction:column;gap:24px;font-size:14px">
<nav aria-label="Footer" style="display:flex;gap:24px;flex-wrap:wrap"><a class="flink" href="Product.dc.html">Product</a><a class="flink" href="HowWeMap.dc.html">How We Build Rulesets</a><a class="flink" href="Solutions.dc.html">Solutions</a><a class="flink" href="ErpSystems.dc.html">ERP Systems</a><a class="flink" href="Resources.dc.html">Resources</a><a class="flink" href="Pricing.dc.html">Pricing</a><a class="flink" href="WhoWeAre.dc.html">Who We Are</a><a class="flink" href="Security.dc.html">Security</a><a class="flink" href="Contact.dc.html">Contact</a></nav>
<div style="display:flex;gap:24px;flex-wrap:wrap;border-top:1px solid #4a2550;padding-top:20px"><span>© 2026 [Legal entity]</span><span>[Mailing address]</span><a class="flink" href="Privacy.dc.html">Privacy</a><a class="flink" href="Terms.dc.html">Terms</a><a class="flink" href="Accessibility.dc.html">Accessibility</a><a class="flink" href="Subprocessors.dc.html">Subprocessors</a></div>
<p style="margin:0;font-size:13px;line-height:1.6;color:#c4abbb;max-width:960px">NetSuite and Oracle Fusion Cloud are trademarks of Oracle and/or its affiliates. SAP Concur is a trademark of SAP SE. Microsoft Dynamics 365 Business Central is a trademark of Microsoft Corporation. Workday, Salesforce, Sage Intacct, Coupa, and other product names are trademarks of their owners. Countersign is not affiliated with, endorsed by, or sponsored by any of them. Countersign is not a CPA firm and does not perform audits, reviews, compilations, or other attest services.</p>
</div>
</footer>"""

SCRIPT = """<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":{h}}}}}'>
// {comment}
// Nav dropdowns as on Home (W-0109): one menu open at a time. Click, Enter, or Space toggles a tab (a real button);
// hover opens on desktop; Escape, moving the pointer off the header, or tabbing out of it closes.
class Component extends DCLogic {{
  state = {{ menu: null }};

  menuKeys = ['product', 'solutions', 'erp', 'resources', 'pricing', 'who'];

  toggleMenu(key) {{
    this.setState({{ menu: this.state.menu === key ? null : key }});
  }}

  closeMenu = () => {{
    if (this.state.menu) this.setState({{ menu: null }});
  }};

  menuKey = (e) => {{
    if (e.key === 'Escape') this.closeMenu();
  }};

  menuBlur = (e) => {{
    if (!e.currentTarget.contains(e.relatedTarget)) this.closeMenu();
  }};

  renderVals() {{
    const vals = {{ closeMenu: this.closeMenu, menuKey: this.menuKey, menuBlur: this.menuBlur }};
    this.menuKeys.forEach((key) => {{
      const on = this.state.menu === key;
      vals[`${{key}}Open`] = on;
      vals[`${{key}}Exp`] = on ? 'true' : 'false';
      vals[`open_${{key}}`] = () => this.toggleMenu(key);
      vals[`hover_${{key}}`] = () => this.setState({{ menu: key }});
    }});
    return vals;
  }}
}}
</script>"""


def hero(eyebrow, h1, sub, starter=True):
    second = '<a class="lnk" href="StarterPack.dc.html">Get a Starter Pack</a>' if starter else ""
    return f"""<section style="background:linear-gradient(180deg,#1a0820 0%,#2b1033 60%,#541740 100%);color:#fbf1ee">
<div style="max-width:1200px;margin:0 auto;padding:112px 32px 96px;display:flex;flex-direction:column;gap:22px;align-items:flex-start">
<p style="margin:0;font-family:&quot;JetBrains Mono&quot;,ui-monospace,monospace;font-size:13px;color:#b98047">{esc(eyebrow)}</p>
<h1 style="margin:0;font-size:64px;line-height:1.04;font-weight:500;letter-spacing:-0.04em;max-width:900px">{esc(h1)}</h1>
<p style="margin:0;font-size:19px;line-height:1.5;color:#c4abbb;max-width:660px">{esc(sub)}</p>
<div style="display:flex;gap:28px;align-items:center;flex-wrap:wrap;margin-top:8px"><a class="btn" href="Demo.dc.html">Book a Demo</a>{second}</div>
</div>
</section>"""


def row(h2, *parts):
    """One paper row: heading left, content right."""
    return f'<li class="row"><h2>{esc(h2)}</h2><div class="body">{parts_html(parts)}</div></li>'


def parts_html(parts):
    """Parts are ('p', text), ('ul', [items]), ('dl', [(term, text)]), ('link', label, href), ('button', label, href),
    ('form', ...), ('guides', ...), or ('table', [headers], [[cells]])."""
    body = []
    for part in parts:
        kind = part[0]
        if kind == "p":
            body.append(f"<p>{esc(part[1])}</p>")
        elif kind == "ul":
            body.append("<ul>" + "".join(f"<li>{esc(i)}</li>" for i in part[1]) + "</ul>")
        elif kind == "link":
            body.append(f'<a class="plink" href="{part[2]}">{esc(part[1])}</a>')
        elif kind == "guides":
            # ('guides', [(label, href or None, desc, erp, route)]): a list of articles; a title links only
            # where its page has an artboard (W-0118).
            items = []
            for label, href, desc, _erp, _route in part[1]:
                title = f'<a class="plink" href="{href}">{esc(label)}</a>' if href else f'<span style="font-weight:500">{esc(label)}</span>'
                items.append(f'<li style="display:flex;flex-direction:column;gap:4px">{title}'
                             f'<span style="font-size:16px;line-height:1.5;color:#6b4a5c">{esc(desc)}</span></li>')
            body.append('<ul style="list-style:none;padding:0;gap:18px">' + "".join(items) + "</ul>")
        elif kind == "form":
            # ('form', aria_label, [(id, label, type, hint)], button, submit_href, privacy_line)
            _, aria, fields, button, href, privacy = part
            rows = []
            for fid, label, ftype, hint in fields:
                desc = f' aria-describedby="{fid}-hint"' if hint else ""
                hint_html = f'<p class="hint" id="{fid}-hint">{esc(hint)}</p>' if hint else ""
                rows.append(f'<div><label for="{fid}">{esc(label)} <span class="req">(required)</span></label>'
                            f'<input id="{fid}" type="{ftype}" required{desc}>{hint_html}</div>')
            body.append(f'<form aria-label="{esc(aria)}" style="display:flex;flex-direction:column;gap:20px;background:#fff;border:1px solid #d9c2bf;border-radius:20px;padding:32px;max-width:560px">'
                        + "".join(rows)
                        + f'<div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start"><a class="sbtn" href="{href}">{esc(button)}</a>'
                        + f'<p style="margin:0;font-size:14px;line-height:1.5;color:#6b4a5c">{esc(privacy)} <a href="Privacy.dc.html">Privacy Policy</a>.</p></div></form>')
        elif kind == "dl":
            # ('dl', [(term, text)]): a list whose items open with a bold term (W-0122).
            body.append("<ul>" + "".join(f"<li><strong style=\"font-weight:600\">{esc(t)}</strong> {esc(d)}</li>" for t, d in part[1]) + "</ul>")
        elif kind == "button":
            # ('button', label, href): an outlined button inside a row, for a second action (W-0121).
            body.append(f'<a class="obtn" href="{part[2]}">{esc(part[1])}</a>')
        elif kind == "table":
            head = "".join(f'<th scope="col">{esc(h)}</th>' for h in part[1])
            rows = "".join(
                "<tr>" + "".join(f"<td>{esc(c)}</td>" for c in r) + "</tr>" for r in part[2]
            )
            body.append(f'<table class="tbl"><thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table>')
    return "".join(body)


def close(h2, text):
    return f"""<section style="background:linear-gradient(180deg,#1a0820 0%,#2b1033 60%,#541740 100%);color:#fbf1ee">
<div style="max-width:1200px;margin:0 auto;padding:104px 32px;display:flex;flex-direction:column;align-items:flex-start;gap:22px">
<h2 style="margin:0;font-size:52px;line-height:1.08;font-weight:500;letter-spacing:-0.035em;max-width:800px">{esc(h2)}</h2>
<p style="margin:0;font-size:19px;line-height:1.5;color:#c4abbb;max-width:640px">{esc(text)}</p>
<a class="btn" href="Demo.dc.html">Book a Demo</a>
</div>
</section>"""


def page(title, comment, hero_html, rows_html, close_html, height):
    css = (GEN / "css_src.css").read_text()
    header = linkify((GEN / "header_src.html").read_text())
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{esc(title)} | Countersign</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>
{css}{EXTRA_CSS}
</style>
</helmet>
<div style="width:100%">

{header}

{hero_html}

<section style="max-width:1200px;margin:0 auto;padding:96px 32px">
<ul style="margin:0;padding:0;list-style:none;border-bottom:1px solid #d9c2bf">{"".join(rows_html)}</ul>
</section>

{close_html}

{FOOTER}
</div>
</x-dc>
{SCRIPT.format(h=height, comment=comment)}
</body>
</html>
"""


def estimate_height(rows):
    """Rough page height at 1440 px wide, erring tall (over-tall beats clipped)."""
    total = 70 + 470 + 192 + 400 + 170  # header, hero, row padding, close, footer
    for r in rows:
        h2_lines = 1 + len(re.sub("<[^>]+>", "", r.split("</h2>")[0])) // 26
        text = re.sub("<[^>]+>", " ", r.split("</h2>")[1])
        body = 27 * (1 + len(text) // 80) + 16 * r.count("<li>") + 52 * r.count("<tr>")
        body += 30 * r.count('class="plink"')
        total += 81 + max(34 * h2_lines, body)
    return int(round(total / 50.0) * 50)
