"""Five page template options for Connor's pick (2026-11-26), all filled with the IT Audit page's copy
(pages/team-it-audit.md) so the layouts compare like for like. Same header, footer, palette, and page
rhythm (dark hero, light middle, dark close, W-0031). No graphics (3D paused); product fragments are flat
HTML with made-up people and numbers (SEC-007). Writes the artboards to argv[1].
"""

import sys
from pathlib import Path

from cs_site import EXTRA_CSS, FOOTER, GEN, esc, linkify

OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else None

H1 = "Test User Access and SoD Down to the Entitlement"
SUB = ("Every finding traces to the user, role, entitlement, and access level behind it, with its ranking and reason "
       "written down, so your testing starts from evidence instead of role names.")

TOPICS = [
    ("Findings That Show Their Work",
     "Each finding names the user, the role, the entitlement, and the access level behind it, with its risk ranking and "
     "ranking rationale. An SoD finding shows both sides, and every report carries an audit trail you can tie back to the ERP.",
     "See the Audit Trail", "ProductRunRecord.dc.html"),
    ("Conflicts You Can Act On",
     "SoD conflicts never fire on view-only access, and every ruleset is written for how that ERP grants access, set out "
     "in its own access model. Each conflict carries suggested mitigating controls and a place for your own control IDs.",
     "See the Access Control Problems We Solve", "Problems.dc.html"),
    ("Sensitive Access Beyond SoD",
     "Sensitive access rules cover system administration, development, configuration that affects controls, high-risk "
     "transactions, sensitive data, and master data, one entitlement at a time.",
     "See the Product", "Product.dc.html"),
    ("Rules That Keep Up with Each Release",
     "Each ruleset release names the ERP release it covers and ships with release notes. A new ruleset release follows "
     "every vendor release, with a note on each rule that changed.",
     "Read How We Build Rulesets", "HowWeMap.dc.html"),
    ("Access Reviews Reviewers Can Judge",
     "Reviewers see each entitlement and access level, with sensitive access and conflicts marked, and every decision is "
     "kept as evidence.",
     "See User Access Reviews", "ProductAccessReviews.dc.html"),
]

QUESTIONS = [
    "Can I trace a finding back to the exact entitlement?",
    "Will it flag view-only access as a conflict?",
    "Does it cover more than SoD?",
    "What happens when the ERP ships a new release?",
    "Can reviewers actually judge the access they approve?",
]

MARGIN = [
    "Every rule carries an Access Description, Risk Description, Risk Rank, and Risk Ranking Rationale.",
    "From every ruleset's access model: SoD conflicts never fire on View alone.",
    "Six sensitive access areas, from system administration to master data.",
    "NetSuite v1.0 names the release it covers: NetSuite 2026.2.",
    "Access reviews ship after sensitive access and SoD reporting.",
]

CSS = """.eyebrow{margin:0;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:13px;color:#b98047}
.h1{margin:0;font-size:64px;line-height:1.04;font-weight:500;letter-spacing:-0.04em}
.sub{margin:0;font-size:19px;line-height:1.5;color:#c4abbb}
.dark{background:linear-gradient(180deg,#1a0820 0%,#2b1033 60%,#541740 100%);color:#fbf1ee}
.wrap{max-width:1200px;margin:0 auto;padding:0 32px}
.h2{margin:0;font-size:30px;line-height:1.2;font-weight:500;letter-spacing:-0.02em;color:#541740}
.txt{margin:0;font-size:17px;line-height:1.6;color:#1a0820}
.plink{font-weight:500;text-underline-offset:3px}
.mono{font-family:"JetBrains Mono",ui-monospace,monospace}
.frag{background:#fff;border:1px solid #e3cdca;border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:14px;font-size:15px;box-shadow:0 1px 2px rgba(26,8,32,.06)}
.frag-dark{background:#2b1033;border:1px solid #4a2550;border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:16px;color:#fbf1ee;font-size:15px}
.kv{display:grid;grid-template-columns:150px minmax(0,1fr);gap:8px 16px}
.kv dt{color:#8a5a2b;font-size:13px;font-weight:500}
.kv dd{margin:0}
.frag-dark .kv dt{color:#b98047}
.badge{display:inline-block;font-size:12px;font-weight:600;border-radius:6px;padding:3px 8px;line-height:16px}
.b-crit{background:#c64042;color:#fff}.b-high{background:#da5431;color:#1a0820}.b-med{background:#b98047;color:#1a0820}.b-low{background:#541740;color:#fff}
.cap{margin:0;font-size:13px;color:#6b4a5c}
.frag-dark .cap{color:#c4abbb}
.chip{display:inline-block;border:1px solid #d9c2bf;border-radius:999px;padding:6px 12px;font-size:14px;color:#541740;background:#fbf1ee}
.ttab{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:12px;min-height:56px;padding:12px 16px;border-radius:12px;font-size:16px;font-weight:500;color:#541740;text-align:left}
.ttab:hover{background:#f7e8e4}
.ttab[aria-selected="true"]{background:#541740;color:#fbf1ee}
.ttab:focus-visible{outline:2px solid #541740;outline-offset:2px}
.num{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:13px;color:#8a5a2b}
.ttab[aria-selected="true"] .num{color:#e8c9a6}
@media (max-width:760px){.h1{font-size:44px}.split{grid-template-columns:minmax(0,1fr)!important}}"""


def buttons(dark=True):
    return ('<div style="display:flex;gap:28px;align-items:center;flex-wrap:wrap;margin-top:8px">'
            '<a class="btn" href="Demo.dc.html">Book a Demo</a>'
            '<a class="lnk" href="StarterPack.dc.html">Get a Starter Pack</a></div>')


def close_block(h2="See How We'd Support Your Testing",
                p="In a 30-minute demo, we walk you through the product, learn how you test access today, and show how we'd help."):
    return f"""<section class="dark"><div class="wrap" style="padding-top:104px;padding-bottom:104px;display:flex;flex-direction:column;gap:22px;align-items:flex-start">
<h2 style="margin:0;font-size:52px;line-height:1.08;font-weight:500;letter-spacing:-0.035em;max-width:800px">{esc(h2)}</h2>
<p class="sub" style="max-width:640px">{esc(p)}</p><a class="btn" href="Demo.dc.html">Book a Demo</a></div></section>"""


def finding_card(dark=True):
    cls = "frag-dark" if dark else "frag"
    return f"""<div class="{cls}" role="img" aria-label="Sample SoD finding for a made-up user: R. Okafor holds Create Journals through GL Clerk and Post Journals through Period Close, ranked Critical">
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span class="mono" style="font-size:13px">SOD-R2R-0001</span><span class="badge b-crit">Critical</span></div>
<p style="margin:0;font-size:19px;font-weight:500;line-height:1.3">Record and Maintain Manual Journal Entries vs Approve Journal Entries</p>
<dl class="kv" style="margin:0">
<dt>User</dt><dd>R. Okafor, Staff Accountant</dd>
<dt>Side one</dt><dd>GL Clerk role: Make Journal Entry at Create</dd>
<dt>Side two</dt><dd>Period Close role: Journal Approval at Create</dd>
<dt>Status</dt><dd>Both sides held: SoD conflict</dd>
</dl>
<p class="cap">Made-up user and company. Real rule from the NetSuite Standard Ruleset v1.0.</p></div>"""


def run_record_frag():
    return """<div class="frag" role="img" aria-label="Sample audit trail with made-up counts">
<p style="margin:0;font-size:13px;font-weight:500;color:#8a5a2b">Audit trail</p>
<dl class="kv" style="margin:0">
<dt>Ruleset</dt><dd>NetSuite Standard Ruleset v1.0, covering NetSuite 2026.2</dd>
<dt>Data</dt><dd class="mono" style="font-size:13px">northgate-users-roles.csv, uploaded 2 Nov 2026</dd>
<dt>Read</dt><dd>1,248 users, 86 roles, 9,412 entitlements</dd>
<dt>Findings</dt><dd><span class="badge b-crit">Critical 6</span> <span class="badge b-high">High 19</span> <span class="badge b-med">Medium 41</span></dd>
</dl>
<p class="cap">Made-up company and counts (SEC-007).</p></div>"""


def mitigation_frag():
    return """<div class="frag" role="img" aria-label="Sample covered conflict with a made-up control ID">
<p style="margin:0;font-size:13px;font-weight:500;color:#8a5a2b">Covered conflict</p>
<p style="margin:0;font-weight:500">Create Vendors + Pay Vendors</p>
<dl class="kv" style="margin:0"><dt>Your control</dt><dd><span class="mono" style="font-size:13px">AP-07</span> Weekly review of new vendors by the controller</dd>
<dt>Status</dt><dd>Covered by a mitigating control, reason on record</dd></dl>
<p class="cap">Made-up control ID and user.</p></div>"""


def areas_frag():
    areas = ["System administration", "Development", "Configuration that affects controls", "High-risk transactions",
             "Sensitive data", "Master data"]
    chips = "".join(f'<span class="chip">{a}</span>' for a in areas)
    return f'<div class="frag"><p style="margin:0;font-size:13px;font-weight:500;color:#8a5a2b">Sensitive access areas</p><div style="display:flex;flex-wrap:wrap;gap:8px">{chips}</div></div>'


def release_frag():
    return """<div class="frag" role="img" aria-label="Ruleset releases: v1.0 covers NetSuite 2026.2; the next release follows NetSuite 2027.1">
<p style="margin:0;font-size:13px;font-weight:500;color:#8a5a2b">Ruleset releases</p>
<div style="display:grid;grid-template-columns:16px minmax(0,1fr);gap:6px 14px;align-items:start">
<span style="width:12px;height:12px;border-radius:50%;background:#541740;margin-top:5px"></span><div><b style="font-weight:600">v1.0</b>, covering NetSuite 2026.2, with release notes</div>
<span style="width:12px;height:12px;border-radius:50%;border:2px solid #541740;box-sizing:border-box;margin-top:5px"></span><div>Next release follows NetSuite 2027.1</div></div></div>"""


def review_frag():
    return """<div class="frag" role="img" aria-label="Sample access review line for a made-up user">
<p style="margin:0;font-size:13px;font-weight:500;color:#8a5a2b">Access review line</p>
<dl class="kv" style="margin:0"><dt>User</dt><dd>D. Lindqvist, AP Specialist</dd><dt>Entitlement</dt><dd>Vendors at Full</dd><dt>Marked</dt><dd>Sensitive access: vendor master data</dd></dl>
<div style="display:flex;gap:10px"><span class="chip">Keep</span><span class="chip">Remove</span><span class="cap" style="align-self:center">Reason required</span></div></div>"""


FRAGS = [run_record_frag, mitigation_frag, areas_frag, release_frag, review_frag]

SCRIPT_BASE = """// {comment}
// Nav dropdowns as on Home (W-0109).
class Component extends DCLogic {{
  state = {{ menu: null, tab: 0 }};
  menuKeys = ['product', 'solutions', 'erp', 'resources', 'pricing', 'who'];
  toggleMenu(key) {{ this.setState({{ menu: this.state.menu === key ? null : key }}); }}
  closeMenu = () => {{ if (this.state.menu) this.setState({{ menu: null }}); }};
  menuKey = (e) => {{ if (e.key === 'Escape') this.closeMenu(); }};
  menuBlur = (e) => {{ if (!e.currentTarget.contains(e.relatedTarget)) this.closeMenu(); }};
  // Template D only: arrow keys move between topic tabs (WAI-ARIA tabs pattern).
  tabKey = (e) => {{
    const n = {n};
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {{ e.preventDefault(); this.setState({{ tab: (this.state.tab + 1) % n }}); }}
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {{ e.preventDefault(); this.setState({{ tab: (this.state.tab + n - 1) % n }}); }}
  }};
  renderVals() {{
    const vals = {{ closeMenu: this.closeMenu, menuKey: this.menuKey, menuBlur: this.menuBlur, tabKey: this.tabKey }};
    this.menuKeys.forEach((key) => {{
      const on = this.state.menu === key;
      vals[`${{key}}Open`] = on;
      vals[`${{key}}Exp`] = on ? 'true' : 'false';
      vals[`open_${{key}}`] = () => this.toggleMenu(key);
      vals[`hover_${{key}}`] = () => this.setState({{ menu: key }});
    }});
    for (let i = 0; i < {n}; i += 1) {{
      vals[`tab${{i}}On`] = this.state.tab === i;
      vals[`tab${{i}}Sel`] = this.state.tab === i ? 'true' : 'false';
      vals[`tab${{i}}Idx`] = this.state.tab === i ? '0' : '-1';
      vals[`pick${{i}}`] = () => this.setState({{ tab: i }});
    }}
    return vals;
  }}
}}"""


def page(title, comment, body, height, n=5):
    css = (GEN / "css_src.css").read_text()
    header = linkify((GEN / "header_src.html").read_text())
    script = SCRIPT_BASE.format(comment=comment, n=n)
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
{CSS}
</style>
</helmet>
<div style="width:100%">
{header}
{body}
{FOOTER}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":{height}}}}}'>
{script}
</script>
</body>
</html>
"""


# A. Split hero and alternating rows: copy on one side, a flat product fragment on the other, sides swapping.
def template_a():
    hero = f"""<section class="dark"><div class="wrap split" style="padding-top:104px;padding-bottom:96px;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:56px;align-items:center">
<div style="display:flex;flex-direction:column;gap:22px;align-items:flex-start"><p class="eyebrow">Solutions for IT Audit</p><h1 class="h1">{esc(H1)}</h1><p class="sub">{esc(SUB)}</p>{buttons()}</div>
{finding_card(dark=True)}</div></section>"""
    rows = []
    for i, (h, t, lbl, href) in enumerate(TOPICS):
        text = f'<div style="display:flex;flex-direction:column;gap:16px"><h2 class="h2">{esc(h)}</h2><p class="txt">{esc(t)}</p><a class="plink" href="{href}">{esc(lbl)}</a></div>'
        frag = FRAGS[i]()
        pair = (text, frag) if i % 2 == 0 else (frag, text)
        rows.append(f'<div class="split" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px;align-items:center;padding:56px 0;border-top:1px solid #e3cdca">{pair[0]}{pair[1]}</div>')
    middle = f'<section class="wrap" style="padding-top:64px;padding-bottom:64px">{"".join(rows)}</section>'
    return hero + middle + close_block()


# B. Sticky heading and a numbered path, then a band of real NetSuite counts.
def template_b():
    hero = f"""<section class="dark"><div class="wrap" style="padding-top:120px;padding-bottom:104px;display:flex;flex-direction:column;gap:22px;align-items:center;text-align:center">
<p class="eyebrow">Solutions for IT Audit</p><h1 class="h1" style="max-width:920px">{esc(H1)}</h1><p class="sub" style="max-width:680px">{esc(SUB)}</p>
<div style="display:flex;gap:28px;align-items:center;flex-wrap:wrap;justify-content:center;margin-top:8px"><a class="btn" href="Demo.dc.html">Book a Demo</a><a class="lnk" href="StarterPack.dc.html">Get a Starter Pack</a></div></div></section>"""
    steps = []
    for i, (h, t, lbl, href) in enumerate(TOPICS):
        last = i == len(TOPICS) - 1
        line = "" if last else '<span aria-hidden="true" style="position:absolute;left:23px;top:52px;bottom:-8px;width:2px;background:#e3cdca"></span>'
        steps.append(f"""<li style="position:relative;display:grid;grid-template-columns:48px minmax(0,1fr);gap:28px;padding-bottom:{0 if last else 48}px">{line}
<span class="mono" style="width:48px;height:48px;border-radius:50%;background:#541740;color:#fbf1ee;display:flex;align-items:center;justify-content:center;font-size:14px">{i + 1:02d}</span>
<div style="display:flex;flex-direction:column;gap:12px;padding-top:8px"><h3 class="h2" style="font-size:26px">{esc(h)}</h3><p class="txt">{esc(t)}</p><a class="plink" href="{href}">{esc(lbl)}</a></div></li>""")
    middle = f"""<section class="wrap split" style="padding-top:104px;padding-bottom:104px;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:64px;align-items:start">
<div style="position:sticky;top:110px;display:flex;flex-direction:column;gap:18px;align-items:flex-start"><h2 class="h2" style="font-size:40px;line-height:1.1">Five Things IT Audit Gets from Countersign</h2><p class="txt" style="color:#6b4a5c">Each one is built into every ready system's ruleset and report.</p><a class="plink" href="Solutions.dc.html">See SOX ITGC Access Testing</a></div>
<ol style="list-style:none;margin:0;padding:0">{"".join(steps)}</ol></section>"""
    stats = [("400", "sensitive access rules"), ("328", "SoD conflicts"), ("823", "entitlements and access levels mapped"), ("v1.0", "approved by a Certified Internal Auditor")]
    cells = "".join(f'<div style="display:flex;flex-direction:column;gap:6px;padding:0 28px;border-left:1px solid #d9c2bf"><span style="font-size:48px;font-weight:500;letter-spacing:-0.03em;color:#541740">{n}</span><span style="font-size:15px;color:#6b4a5c">{l}</span></div>' for n, l in stats)
    band = f"""<section style="background:#f7e8e4;border-top:1px solid #e3cdca;border-bottom:1px solid #e3cdca"><div class="wrap" style="padding-top:64px;padding-bottom:64px;display:flex;flex-direction:column;gap:28px">
<p style="margin:0;font-size:13px;font-weight:500;color:#8a5a2b">The NetSuite Standard Ruleset v1.0, covering NetSuite 2026.2</p>
<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-left:-28px">{cells}</div></div></section>"""
    return hero + middle + band + close_block()


# C. Questions first: each section opens with the buyer's own question in large type, answered beside it.
def template_c():
    hero = f"""<section class="dark"><div class="wrap" style="padding-top:112px;padding-bottom:96px;display:flex;flex-direction:column;gap:22px;align-items:flex-start">
<p class="eyebrow">Solutions for IT Audit</p><h1 class="h1" style="max-width:900px">{esc(H1)}</h1><p class="sub" style="max-width:660px">{esc(SUB)}</p>{buttons()}</div></section>"""
    items = []
    for i, ((h, t, lbl, href), q) in enumerate(zip(TOPICS, QUESTIONS)):
        bg = "#f7e8e4" if i % 2 else "transparent"
        items.append(f"""<div style="background:{bg}"><div class="wrap split" style="padding-top:64px;padding-bottom:64px;display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:64px;align-items:start">
<p style="margin:0;font-size:36px;line-height:1.18;font-weight:500;letter-spacing:-0.025em;color:#541740">{esc(q)}</p>
<div style="display:flex;flex-direction:column;gap:14px;padding-top:6px"><h2 style="margin:0;font-size:14px;font-weight:600;color:#8a5a2b">{esc(h)}</h2><p class="txt">{esc(t)}</p><a class="plink" href="{href}">{esc(lbl)}</a></div></div></div>""")
    intro = '<div class="wrap" style="padding-top:96px;padding-bottom:24px"><h2 class="h2" style="font-size:40px">Questions IT Audit Teams Ask Us</h2></div>'
    return hero + intro + "".join(items) + '<div style="height:64px"></div>' + close_block()


# D. Topic explorer: five topics as tabs on the left, one detail panel with its fragment on the right.
def template_d():
    hero = f"""<section class="dark"><div class="wrap" style="padding-top:112px;padding-bottom:96px;display:flex;flex-direction:column;gap:22px;align-items:flex-start">
<p class="eyebrow">Solutions for IT Audit</p><h1 class="h1" style="max-width:900px">{esc(H1)}</h1><p class="sub" style="max-width:660px">{esc(SUB)}</p>{buttons()}</div></section>"""
    tabs = "".join(
        f'<button type="button" class="ttab" role="tab" id="t{i}" aria-controls="p{i}" aria-selected="{{{{ tab{i}Sel }}}}" tabindex="{{{{ tab{i}Idx }}}}" onClick="{{{{ pick{i} }}}}"><span class="num">{i + 1:02d}</span>{esc(h)}</button>'
        for i, (h, *_rest) in enumerate(TOPICS))
    panels = "".join(
        f'<sc-if value="{{{{ tab{i}On }}}}" hint-placeholder-val="{{{{ {str(i == 0).lower()} }}}}"><div role="tabpanel" id="p{i}" aria-labelledby="t{i}" class="split" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:start">'
        f'<div style="display:flex;flex-direction:column;gap:16px"><h3 class="h2">{esc(h)}</h3><p class="txt">{esc(t)}</p><a class="plink" href="{href}">{esc(lbl)}</a></div>{FRAGS[i]()}</div></sc-if>'
        for i, (h, t, lbl, href) in enumerate(TOPICS))
    middle = f"""<section class="wrap" style="padding-top:96px;padding-bottom:104px;display:flex;flex-direction:column;gap:36px">
<h2 class="h2" style="font-size:40px">What IT Audit Gets, Topic by Topic</h2>
<div class="split" style="display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:48px;align-items:start">
<div role="tablist" aria-label="IT audit topics" aria-orientation="vertical" onKeyDown="{{{{ tabKey }}}}" style="display:flex;flex-direction:column;gap:4px;border-right:1px solid #e3cdca;padding-right:24px">{tabs}</div>
<div>{panels}</div></div></section>"""
    return hero + middle + close_block()


# E. Editorial: a reading column with short facts in the margin and one pulled line, like a feature article.
def template_e():
    hero = f"""<section class="dark"><div class="wrap" style="padding-top:128px;padding-bottom:88px;display:flex;flex-direction:column;gap:26px;align-items:flex-start">
<p class="eyebrow">Solutions for IT Audit</p><h1 class="h1" style="font-size:76px;max-width:1000px">{esc(H1)}</h1>
<span aria-hidden="true" style="width:96px;height:2px;background:#b98047"></span>
<p class="sub" style="max-width:720px;font-size:21px">{esc(SUB)}</p>{buttons()}</div></section>"""
    blocks = []
    for i, ((h, t, lbl, href), note) in enumerate(zip(TOPICS, MARGIN)):
        blocks.append(f"""<div class="split" style="display:grid;grid-template-columns:minmax(0,8fr) minmax(0,4fr);gap:56px;align-items:start">
<div style="display:flex;flex-direction:column;gap:14px"><h2 class="h2" style="font-size:32px">{esc(h)}</h2><p class="txt" style="font-size:19px;line-height:1.65">{esc(t)}</p><a class="plink" href="{href}">{esc(lbl)}</a></div>
<aside style="border-left:2px solid #b98047;padding:4px 0 4px 18px;margin-top:8px"><p style="margin:0;font-size:14px;line-height:1.55;color:#6b4a5c">{esc(note)}</p></aside></div>""")
        if i == 1:
            blocks.append('<p style="margin:8px 0;font-size:44px;line-height:1.15;font-weight:500;letter-spacing:-0.03em;color:#541740;max-width:900px">Your testing starts from evidence instead of role names.</p>')
    middle = f'<section class="wrap" style="padding-top:104px;padding-bottom:112px;display:flex;flex-direction:column;gap:64px">{"".join(blocks)}</section>'
    return hero + middle + close_block()


BOARDS = [
    ("TemplateA.dc.html", "Template A: split hero and alternating rows", template_a, 3500),
    ("TemplateB.dc.html", "Template B: sticky heading and numbered path", template_b, 3100),
    ("TemplateC.dc.html", "Template C: questions first", template_c, 2900),
    ("TemplateD.dc.html", "Template D: topic explorer (tabs)", template_d, 2000),
    ("TemplateE.dc.html", "Template E: editorial with margin facts", template_e, 2950),
]

if __name__ == "__main__":
  for name, title, build, h in BOARDS:

    (OUT / name).write_text(page("IT Audit", f"{title}, filled with the IT Audit copy for comparison.", build(), h))
    print(name, h)
