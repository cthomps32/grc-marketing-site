"""Spec-driven page layouts (Connor's picks, 2026-11-26, W-0116): base, B (numbered path), C (questions first),
D (topic explorer), E (editorial). Template A is set aside for now.

Every layout keeps Home's header and footer, the palette, and the dark hero, light middle, dark close rhythm
(W-0031). A spec is the dict used by cs_spec.to_markdown, plus these optional keys:
  layout: "base" | "B" | "C" | "D" | "E"
  B: path_h2, path_p, path_link (label, href), band (caption, [(number, label)]); rows with outro=True sit below the path
  C: q_h2; each row has q (the buyer's question)
  D: tabs_h2
  E: pull (one pulled line of our own copy), pull_after (row index); rows may have margin (a short fact)
  Any layout (W-0122): hero_buttons, close_buttons [(kind, label, href)]; intro and outro rows (B, C, E); layout "rows"
  for base rows built here; layout "quiz" (quiz.py)
"""

import re

from cs_site import estimate_height, esc, parts_html
from cs_spec import to_artboard as base_artboard
from templates import page as tpage

DARK = "background:linear-gradient(180deg,#1a0820 0%,#2b1033 60%,#541740 100%);color:#fbf1ee"


def _button_list(buttons):
    """[(kind, label, href)]: kind "btn" is the raspberry main action, "lnk" a text link beside it (W-0122)."""
    return "".join(f'<a class="{k}" href="{h}">{esc(l)}</a>' for k, l, h in buttons)


def _buttons(spec, center=False):
    just = "justify-content:center;" if center else ""
    if "hero_buttons" in spec:
        if not spec["hero_buttons"]:
            return ""
        inner = _button_list(spec["hero_buttons"])
    else:
        starter = '<a class="lnk" href="StarterPack.dc.html">Get a Starter Pack</a>' if spec.get("starter", True) else ""
        inner = f'<a class="btn" href="Demo.dc.html">Book a Demo</a>{starter}'
    return f'<div style="display:flex;gap:28px;align-items:center;flex-wrap:wrap;{just}margin-top:8px">{inner}</div>'


def _anchor(r):
    """id attribute for a row with an "id" key, so in-page links like #apply land on it (W-0150)."""
    return f' id="{r["id"]}"' if r.get("id") else ""


def _rows_block(rows, top=96, bottom=96):
    """Base rows (heading left, copy right) as one section, for intro and outro rows in any layout (W-0122)."""
    if not rows:
        return "", 0
    items = []
    for r in rows:
        items.append(f'<li class="row"{_anchor(r)}><h2>{esc(r["h2"])}</h2><div class="body">{parts_html(r["parts"])}</div></li>')
    html = (f'<section class="wrap" style="padding-top:{top}px;padding-bottom:{bottom}px"><ul style="margin:0;padding:0;list-style:none;'
            f'border-bottom:1px solid #d9c2bf">{"".join(items)}</ul></section>')
    h = top + bottom + sum(150 + 27 * (_text_len(r["parts"]) // 80) + (480 if any(p[0] == "form" for p in r["parts"]) else 0) for r in rows)
    return html, h


def _hero_left(spec, big=False):
    size = ' style="font-size:76px;max-width:1000px"' if big else ' style="max-width:900px"'
    rule = '<span aria-hidden="true" style="width:96px;height:2px;background:#b98047"></span>' if big else ""
    return (f'<section style="{DARK}"><div class="wrap" style="padding-top:{128 if big else 112}px;padding-bottom:{88 if big else 96}px;'
            f'display:flex;flex-direction:column;gap:{26 if big else 22}px;align-items:flex-start">'
            f'<p class="eyebrow">{esc(spec["eyebrow"])}</p><h1 class="h1"{size}>{esc(spec["h1"])}</h1>{rule}'
            f'<p class="sub" style="max-width:{720 if big else 660}px{";font-size:21px" if big else ""}">{esc(spec["sub"])}</p>{_buttons(spec)}</div></section>')


def _hero_center(spec):
    return (f'<section style="{DARK}"><div class="wrap" style="padding-top:120px;padding-bottom:104px;display:flex;flex-direction:column;'
            f'gap:22px;align-items:center;text-align:center"><p class="eyebrow">{esc(spec["eyebrow"])}</p>'
            f'<h1 class="h1" style="max-width:920px">{esc(spec["h1"])}</h1><p class="sub" style="max-width:680px">{esc(spec["sub"])}</p>'
            f'{_buttons(spec, center=True)}</div></section>')


def _close(spec):
    if not spec.get("close_h2"):
        return ""  # thank you pages end on their last row
    return (f'<section style="{DARK}"><div class="wrap" style="padding-top:104px;padding-bottom:104px;display:flex;flex-direction:column;'
            f'gap:22px;align-items:flex-start"><h2 style="margin:0;font-size:52px;line-height:1.08;font-weight:500;letter-spacing:-0.035em;'
            f'max-width:800px">{esc(spec["close_h2"])}</h2><p class="sub" style="max-width:640px">{esc(spec["close_p"])}</p>'
            f'{_close_buttons(spec)}</div></section>')


def _close_buttons(spec):
    if "close_buttons" in spec:
        return f'<div style="display:flex;gap:28px;align-items:center;flex-wrap:wrap">{_button_list(spec["close_buttons"])}</div>'
    return '<a class="btn" href="Demo.dc.html">Book a Demo</a>'


def _text_len(parts):
    return len(re.sub("<[^>]+>", " ", parts_html(parts)))


def layout_b(spec):
    steps, outro = [r for r in spec["rows"] if not r.get("outro")], [r for r in spec["rows"] if r.get("outro")]
    items = []
    for i, r in enumerate(steps):
        last = i == len(steps) - 1
        line = "" if last else '<span aria-hidden="true" style="position:absolute;left:23px;top:52px;bottom:-8px;width:2px;background:#e3cdca"></span>'
        items.append(f'<li style="position:relative;display:grid;grid-template-columns:48px minmax(0,1fr);gap:28px;padding-bottom:{0 if last else 48}px">{line}'
                     f'<span class="mono" style="width:48px;height:48px;border-radius:50%;background:#541740;color:#fbf1ee;display:flex;align-items:center;justify-content:center;font-size:14px">{i + 1:02d}</span>'
                     f'<div class="body" style="display:flex;flex-direction:column;gap:12px;padding-top:8px;font-size:17px;line-height:1.6"><h3 class="h2" style="font-size:26px">{esc(r["h2"])}</h3>{parts_html(r["parts"])}</div></li>')
    link = ""
    if spec.get("path_link"):
        link = f'<a class="plink" href="{spec["path_link"][1]}">{esc(spec["path_link"][0])}</a>'
    middle = (f'<section class="wrap split" style="padding-top:104px;padding-bottom:104px;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:64px;align-items:start">'
              f'<div style="position:sticky;top:110px;display:flex;flex-direction:column;gap:18px;align-items:flex-start"><h2 class="h2" style="font-size:40px;line-height:1.1">{esc(spec["path_h2"])}</h2>'
              f'<p class="txt" style="color:#6b4a5c">{esc(spec["path_p"])}</p>{link}</div><ol style="list-style:none;margin:0;padding:0">{"".join(items)}</ol></section>')
    band = ""
    if spec.get("band"):
        cap, stats = spec["band"]
        cells = "".join(f'<div style="display:flex;flex-direction:column;gap:6px;padding:0 28px;border-left:1px solid #d9c2bf"><span style="font-size:48px;font-weight:500;letter-spacing:-0.03em;color:#541740">{esc(n)}</span><span style="font-size:15px;color:#6b4a5c">{esc(l)}</span></div>' for n, l in stats)
        band = (f'<section style="background:#f7e8e4;border-top:1px solid #e3cdca;border-bottom:1px solid #e3cdca"><div class="wrap" style="padding-top:64px;padding-bottom:64px;display:flex;flex-direction:column;gap:28px">'
                f'<p style="margin:0;font-size:13px;font-weight:500;color:#8a5a2b">{esc(cap)}</p><div style="display:grid;grid-template-columns:repeat({len(stats)},minmax(0,1fr));margin-left:-28px">{cells}</div></div></section>')
    after = ""
    if outro:
        rows = "".join(f'<li class="row"{_anchor(r)}><h2>{esc(r["h2"])}</h2><div class="body">{parts_html(r["parts"])}</div></li>' for r in outro)
        after = f'<section class="wrap" style="padding-bottom:96px"><ul style="margin:0;padding:0;list-style:none;border-bottom:1px solid #d9c2bf">{rows}</ul></section>'
    h = 70 + 520 + 208 + sum(110 + 27 * (1 + _text_len(r["parts"]) // 75) for r in steps) + (260 if band else 0)
    h += sum(150 + 27 * (_text_len(r["parts"]) // 80) + (480 if any(p[0] == "form" for p in r["parts"]) else 0) for r in outro) + 400 + 170
    intro, ih = _rows_block(spec.get("intro"), bottom=0)
    extra, eh = _rows_block(spec.get("outro"), top=0)
    return _hero_center(spec) + intro + middle + band + after + extra + _close(spec), h + ih + eh


def layout_c(spec):
    items = []
    for i, r in enumerate(spec["rows"]):
        bg = "#f7e8e4" if i % 2 else "transparent"
        items.append(f'<div style="background:{bg}"{_anchor(r)}><div class="wrap split" style="padding-top:64px;padding-bottom:64px;display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:64px;align-items:start">'
                     f'<p style="margin:0;font-size:36px;line-height:1.18;font-weight:500;letter-spacing:-0.025em;color:#541740">{esc(r["q"])}</p>'
                     f'<div class="body" style="display:flex;flex-direction:column;gap:14px;padding-top:6px;font-size:17px;line-height:1.6"><h2 style="margin:0;font-size:14px;font-weight:600;color:#8a5a2b">{esc(r["h2"])}</h2>{parts_html(r["parts"])}</div></div></div>')
    intro = f'<div class="wrap" style="padding-top:96px;padding-bottom:24px"><h2 class="h2" style="font-size:40px">{esc(spec["q_h2"])}</h2></div>'
    h = 70 + 500 + 200 + sum(128 + max(43 * (1 + len(r["q"]) // 30), 40 + 27 * (1 + _text_len(r["parts"]) // 55)) for r in spec["rows"]) + 64 + 400 + 170
    lead, lh = _rows_block(spec.get("intro"), bottom=0)
    extra, eh = _rows_block(spec.get("outro"))
    return _hero_left(spec) + lead + intro + "".join(items) + '<div style="height:64px"></div>' + extra + _close(spec), h + lh + eh


def layout_d(spec):
    rows = spec["rows"]
    tabs = "".join(
        f'<button type="button" class="ttab" role="tab" id="t{i}" aria-controls="p{i}" aria-selected="{{{{ tab{i}Sel }}}}" tabindex="{{{{ tab{i}Idx }}}}" onClick="{{{{ pick{i} }}}}"><span class="num">{i + 1:02d}</span>{esc(r["h2"])}</button>'
        for i, r in enumerate(rows))
    panels = "".join(
        f'<sc-if value="{{{{ tab{i}On }}}}" hint-placeholder-val="{{{{ {str(i == 0).lower()} }}}}"><div role="tabpanel" id="p{i}" aria-labelledby="t{i}" class="body" style="display:flex;flex-direction:column;gap:16px;font-size:19px;line-height:1.6;max-width:640px">'
        f'<h3 class="h2" style="font-size:32px">{esc(r["h2"])}</h3>{parts_html(r["parts"])}</div></sc-if>'
        for i, r in enumerate(rows))
    middle = (f'<section class="wrap" style="padding-top:96px;padding-bottom:104px;display:flex;flex-direction:column;gap:36px"><h2 class="h2" style="font-size:40px">{esc(spec["tabs_h2"])}</h2>'
              f'<div class="split" style="display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:56px;align-items:start">'
              f'<div role="tablist" aria-label="{esc(spec["tabs_h2"])}" aria-orientation="vertical" onKeyDown="{{{{ tabKey }}}}" style="display:flex;flex-direction:column;gap:4px;border-right:1px solid #e3cdca;padding-right:24px">{tabs}</div>'
              f'<div style="min-height:{60 * len(rows)}px">{panels}</div></div></section>')
    longest = max(_text_len(r["parts"]) for r in rows)
    h = 70 + 500 + 300 + max(60 * len(rows), 80 + 30 * (1 + longest // 60)) + 400 + 170
    return _hero_left(spec) + middle + _close(spec), h


def _band(spec):
    cap, stats = spec["band"]
    cells = "".join(f'<div style="display:flex;flex-direction:column;gap:6px;padding:0 28px;border-left:1px solid #d9c2bf"><span style="font-size:48px;font-weight:500;letter-spacing:-0.03em;color:#541740">{esc(n)}</span><span style="font-size:15px;color:#6b4a5c">{esc(l)}</span></div>' for n, l in stats)
    return (f'<section style="background:#f7e8e4;border-top:1px solid #e3cdca;border-bottom:1px solid #e3cdca"><div class="wrap" style="padding-top:64px;padding-bottom:64px;display:flex;flex-direction:column;gap:28px">'
            f'<p style="margin:0;font-size:13px;font-weight:500;color:#8a5a2b">{esc(cap)}</p><div style="display:grid;grid-template-columns:repeat({len(stats)},minmax(0,1fr));margin-left:-28px">{cells}</div></div></section>')


def layout_base_band(spec):
    """Base rows with the count band from layout B under the hero (ERP pages, W-0116)."""
    rows_html = [f'<li class="row"><h2>{esc(r["h2"])}</h2><div class="body">{parts_html(r["parts"])}</div></li>' for r in spec["rows"]]
    middle = f'<section class="wrap" style="padding-top:96px;padding-bottom:96px"><ul style="margin:0;padding:0;list-style:none;border-bottom:1px solid #d9c2bf">{"".join(rows_html)}</ul></section>'
    return _hero_left(spec) + _band(spec) + middle + _close(spec), estimate_height(rows_html) + 260


def layout_e(spec):
    blocks = []
    for i, r in enumerate(spec["rows"]):
        aside = (f'<aside style="border-left:2px solid #b98047;padding:4px 0 4px 18px;margin-top:8px"><p style="margin:0;font-size:14px;line-height:1.55;color:#6b4a5c">{esc(r["margin"])}</p></aside>'
                 if r.get("margin") else "<div></div>")
        blocks.append(f'<div class="split" style="display:grid;grid-template-columns:minmax(0,8fr) minmax(0,4fr);gap:56px;align-items:start">'
                      f'<div class="body" style="display:flex;flex-direction:column;gap:14px;font-size:19px;line-height:1.65"><h2 class="h2" style="font-size:32px">{esc(r["h2"])}</h2>{parts_html(r["parts"])}</div>{aside}</div>')
        if spec.get("pull") and i == spec.get("pull_after", 1):
            blocks.append(f'<p style="margin:8px 0;font-size:44px;line-height:1.15;font-weight:500;letter-spacing:-0.03em;color:#541740;max-width:900px">{esc(spec["pull"])}</p>')
    middle = f'<section class="wrap" style="padding-top:104px;padding-bottom:112px;display:flex;flex-direction:column;gap:64px">{"".join(blocks)}</section>'
    h = 70 + 620 + 216 + sum(64 + 44 + 31 * (1 + _text_len(r["parts"]) // 70) for r in spec["rows"]) + (180 if spec.get("pull") else 0) + 400 + 170
    extra, eh = _rows_block(spec.get("outro"), top=0)
    return _hero_left(spec, big=True) + middle + extra + _close(spec), h + eh


def layout_rows(spec):
    """Base rows under a left hero, built through this module so hero and close buttons can change (W-0122)."""
    middle, mh = _rows_block(spec["rows"])
    return _hero_left(spec) + middle + _close(spec), 70 + 500 + mh + 400 + 170


TAG = re.compile(r" ?\[LAUNCH CHECK\]")


def to_artboard(spec):
    """Build the artboard; [LAUNCH CHECK] tags written inline in a spec's text stay in the copy file only."""
    html, h = _to_artboard(spec)
    return TAG.sub("", html), h


def _to_artboard(spec):
    layout = spec.get("layout", "base")
    if layout == "base" and not spec.get("band"):
        return base_artboard(spec)
    if layout == "base":
        body, h = layout_base_band(spec)
        h = int(round(h / 50.0) * 50)
        comment = f"{spec['title']} (W-0111, pages/{spec['file']}). Base layout with a count band (W-0116). No graphics."
        return tpage(spec["title"], comment, body, h, n=len(spec["rows"])), h
    from layouts_res import layout_article, layout_list  # imported here: layouts_res imports from this module

    from quiz import layout_quiz  # quiz imports from this module too

    if layout == "quiz":
        return layout_quiz(spec)
    body, h = {"B": layout_b, "C": layout_c, "D": layout_d, "E": layout_e, "rows": layout_rows,
               "list": layout_list, "article": layout_article}[layout](spec)
    h = int(round(h / 50.0) * 50)
    comment = f"{spec['title']} (W-0111, pages/{spec['file']}). Layout {layout} (W-0116). No graphics (3D paused)."
    return tpage(spec["title"], comment, body, h, n=len(spec["rows"])), h
