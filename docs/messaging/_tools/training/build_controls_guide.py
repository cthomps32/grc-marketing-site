"""Build the free PDF "A Guide to Common Mitigating Controls" (W-0283, claims C-0121 and C-0122).

Usage: python build_controls_guide.py [OUT_PDF]

Reads common-mitigating-controls.md next to this script and prints it to a letter PDF with headless
Chrome, by default at assets/training/common-mitigating-controls.pdf, which the site serves at
/training/common-mitigating-controls.pdf (the Training and Docs link). The HTML it prints is kept
beside this script for review. Styles, fonts, and the inline and list helpers come from the access
guide builder (../access-guides/build_guides.py), so the two PDFs read as one family; fonts load from
its ./fonts, so nothing is fetched from the network. Fails on an em or en dash in the source, an
unknown control row, or a page count outside 4 to 10. The PDF is tagged with an outline
(site-stack.md section 14), so control rows use <th scope="row"> headers.
"""

import datetime
import html
import importlib.util
import re
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[3]
SOURCE = HERE / "common-mitigating-controls.md"
DEFAULT_OUT = REPO / "assets" / "training" / "common-mitigating-controls.pdf"
PAGE_RANGE = range(4, 11)
BANNED_DASHES = (chr(0x2014), chr(0x2013))

# The access guide builder holds the shared CSS and helpers; load it by path, since _tools isn't a package.
_spec = importlib.util.spec_from_file_location("build_guides", HERE.parent / "access-guides" / "build_guides.py")
guides = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(guides)

ROW_KEYS = ("Checks", "Run by", "Frequency", "Evidence")

# L-028: the trademark and copyright footer every PDF carries. The notice matches the site footer's
# FOOTER_TRADEMARK_NOTICE (app/content/navigation.ts); the legal entity waits on Connor (launch-sweep 4).
LEGAL = (
    f"© {datetime.date.today().year} [TBD legal entity]. NetSuite and Oracle Fusion Cloud are trademarks of Oracle "
    "and/or its affiliates. SAP Concur is a trademark of SAP SE. Microsoft Dynamics 365 Business Central is a trademark "
    "of Microsoft Corporation. Workday, Salesforce, Sage Intacct, Coupa, and other product names are trademarks of "
    "their owners. Countersign is not affiliated with, endorsed by, or sponsored by any of them. Countersign is not a "
    "CPA firm and does not perform audits, reviews, compilations, or other attest services."
)
NOTE_PREFIX = "In "

CSS = guides.CSS.replace('url("fonts/', 'url("../access-guides/fonts/') + """
.hero { padding-bottom: 0.45in; }
.cycle { margin-top: 18pt; }
.cycle h3 { font-weight: 500; font-size: 13pt; letter-spacing: -0.015em; color: #1A0820; border-top: 2px solid #541740;
            padding-top: 8pt; break-after: avoid; }
.conflicts { margin: 4pt 0 8pt; font-size: 9.5pt; color: #3a2536; break-after: avoid; }
.conflicts strong { color: #8A5A2B; font-weight: 500; }
.control { border: 1px solid #E6D3D2; border-radius: 10px; padding: 10pt 14pt; margin-top: 8pt; break-inside: avoid; background: #FFF8F6; }
.control h4 { font-weight: 500; font-size: 11pt; color: #541740; margin-bottom: 4pt; }
.control td { padding: 4pt 0; font-size: 9.5pt; }
.control th.k { width: 1.1in; text-align: left; font-weight: 500; color: #8A5A2B; padding: 4pt 12pt 4pt 0; font-size: 9.5pt;
                 border-top: 1px solid #E6D3D2; vertical-align: top; }
.control tr:last-child th { border-bottom: 1px solid #E6D3D2; }
.legal { margin-top: 6pt; font-size: 7.5pt; color: #6b4a5c; }
.note { margin-top: 6pt; font-size: 9pt; color: #3a2536; border-left: 2px solid #B98047; padding-left: 8pt; }
.note strong { font-weight: 500; color: #8A5A2B; }
"""


def parse(text):
    """Split the source into its title, sub line, and ## sections of stripped, non-empty lines."""
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)
    if any(dash in text for dash in BANNED_DASHES):
        raise SystemExit("The source has an em or en dash; the site bans them (CLAUDE.md, ban 14).")
    lines = text.splitlines()
    title = next(line[2:] for line in lines if line.startswith("# "))
    sub = next(line[5:] for line in lines if line.startswith("Sub: "))
    body = lines[lines.index("---") + 1:]
    sections, current = [], None
    for line in body:
        stripped = line.strip()
        if stripped.startswith("## "):
            current = [stripped[3:], []]
            sections.append(current)
        elif stripped and current:
            current[1].append(stripped)
    return title, sub, sections


def control_html(name, rows):
    """One control card: its Checks, Run by, Frequency, and Evidence rows, then any ERP notes."""
    table, notes = [], []
    for row in rows:
        key, _, value = row.partition(": ")
        if key in ROW_KEYS:
            table.append(f'<tr><th class="k" scope="row">{html.escape(key)}</th><td>{guides.inline(value)}</td></tr>')
        elif key.startswith(NOTE_PREFIX):
            notes.append(f'<p class="note"><strong>{html.escape(key)}:</strong> {guides.inline(value)}</p>')
        else:
            raise SystemExit(f'Control "{name}" has an unknown row: {row}')
    return f'<div class="control"><h4>{html.escape(name)}</h4><table>{"".join(table)}</table>{"".join(notes)}</div>'


def cycles_html(lines):
    """The business cycle section: its intro, then each ### cycle with its conflicts and #### controls."""
    intro, out = [], []
    control = None
    for line in lines:
        if line.startswith(("### ", "#### ")) and control:
            out.append(control_html(*control))
            control = None
        if line.startswith("### "):
            if out:
                out.append("</div>")
            out.append(f'<div class="cycle"><h3>{html.escape(line[4:])}</h3>')
        elif line.startswith("Conflicts: "):
            out.append(f'<p class="conflicts"><strong>Common conflicts:</strong> {guides.inline(line[11:])}</p>')
        elif line.startswith("#### "):
            control = [line[5:], []]
        elif control:
            control[1].append(line)
        else:
            intro.append(line)
    if control:
        out.append(control_html(*control))
    out.append("</div>")
    return guides.blocks(intro) + "".join(out)


def guide_html(title, sub, sections):
    """The whole guide as one HTML page: hero, sections, the dark close, and the foot line."""
    parts = []
    for heading, lines in sections:
        if heading.startswith("What Holds Up"):
            parts.append(f'<div class="check"><h2>{html.escape(heading)}</h2>{guides.blocks(lines)}</div>')
        elif heading.startswith("Common Controls"):
            parts.append(f"<section><h2>{html.escape(heading)}</h2>{cycles_html(lines)}</section>")
        else:
            parts.append(f"<section><h2>{html.escape(heading)}</h2>{guides.blocks(lines)}</section>")
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{html.escape(title)} | Countersign</title>
<style>{CSS}</style></head><body>
<div class="hero"><div class="topline"><span class="wordmark">Countersign</span><span class="label">Free Guide</span></div>
<h1>{html.escape(title)}</h1>
<p class="sub">{guides.inline(sub)}</p>
<p class="byline">By Connor Thompson, CIA, CISA, CISSP</p></div>
<main>{"".join(parts)}
<div class="close"><h2>See a Suggested Control for Each Conflict</h2><p>Our software shows each SoD conflict with its ranking, the reasoning behind it, and a suggested mitigating control to start from. We walk you through it in a 30-minute demo, in a demo environment built on made-up data.</p><a class="btn" href="#">Book a Demo</a></div>
<p class="foot">Countersign [TBD domain]. General guidance, not audit advice: whether a control is relied on is always your auditor's call. ERP notes are based on each vendor's documentation at the time of writing. Check your own release before relying on any setting.</p>
<p class="legal">{html.escape(LEGAL)}</p>
</main></body></html>"""


def build(out_pdf: Path) -> int:
    """Write the HTML beside this script, print it to out_pdf, and return the page count."""
    title, sub, sections = parse(SOURCE.read_text(encoding="utf-8"))
    html_path = HERE / "common-mitigating-controls.html"
    html_path.write_text(guide_html(title, sub, sections), encoding="utf-8")
    out_pdf.parent.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page()
        page.goto(html_path.as_uri())
        page.evaluate("document.fonts.ready")
        page.pdf(path=str(out_pdf), format="Letter", print_background=True, prefer_css_page_size=True,
                 tagged=True, outline=True)
        browser.close()
    pages = len(PdfReader(str(out_pdf)).pages)
    if pages not in PAGE_RANGE:
        raise SystemExit(f"{out_pdf.name} has {pages} pages; expected {PAGE_RANGE.start} to {PAGE_RANGE.stop - 1}.")
    return pages


if __name__ == "__main__":
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_OUT
    print(target.name, build(target), "pages")
