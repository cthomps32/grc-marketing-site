"""Layouts for batches 4 and 5 (W-0111: Resources, and News): the article list and the article page (W-0116, W-0118).

list: a simple list (W-0116). Each row is one topic: its heading and intro across the top, then one line per
  article with the ERP on the left and the title (a link where the page exists) and summary on the right.
article: layout E's look for a full article read straight from articles/ at build time, so the article file stays
  the one source (W-0112). Headings become Title Case; [text](url) links stay inline.
"""

import os
import re
from pathlib import Path

from cs_site import esc
from layouts import DARK, _buttons, _close

# Small words Chicago style keeps lower case unless first, last, or after a colon (sitemap.md, Headings).
SMALL = {"a", "an", "the", "and", "but", "or", "nor", "for", "so", "yet", "of", "to", "in", "on", "at", "by",
         "with", "as", "from", "into", "via", "vs"}


def title_case(text):
    """Chicago-style Title Case that keeps names like NetSuite and SoD as written."""
    words = text.split(" ")
    out = []
    for i, w in enumerate(words):
        core = w.strip(",.:;")
        after_colon = i > 0 and words[i - 1].endswith(":")
        edge = i == 0 or i == len(words) - 1 or after_colon
        if core.lower() in SMALL and not edge:
            out.append(w.lower())
        elif core[:1].islower():
            out.append(w[:1].upper() + w[1:])
        else:
            out.append(w)
    return " ".join(out)


LINK = re.compile(r"\[([^\]]+)\]\(([^)]+)\)")


def inline(text):
    """Escape text and keep its markdown links. A '#' Book a demo link goes to the demo page, in Title Case."""
    out, last = [], 0
    for m in LINK.finditer(text):
        out.append(esc(text[last:m.start()]))
        label, url = m.group(1), m.group(2)
        if url == "#" and label.lower() == "book a demo":
            label, url = "Book a Demo", "Demo.dc.html"
        out.append(f'<a href="{esc(url)}">{esc(label)}</a>')
        last = m.end()
    out.append(esc(text[last:]))
    return "".join(out)


def read_article(path):
    """Split an article draft into (h1, sections). Each section is (heading or None, [blocks]).

    Blocks are ('p', text), ('ul', [items]), or ('ol', [items]). Everything above the first '---' line is the
    draft's status header and is skipped.
    """
    lines = Path(path).read_text(encoding="utf-8").splitlines()
    h1 = next(line[2:].strip() for line in lines if line.startswith("# "))
    body = lines[lines.index("---") + 1:]
    sections, blocks, heading = [], [], None
    for line in body + [""]:
        s = line.strip()
        kind = "ul" if s.startswith("- ") else "ol" if re.match(r"\d+\. ", s) else None
        if s.startswith("## "):
            if blocks or heading:
                sections.append((heading, blocks))
            heading, blocks = s[3:], []
        elif kind:
            item = s[2:] if kind == "ul" else s.split(". ", 1)[1]
            if blocks and blocks[-1][0] == kind:
                blocks[-1][1].append(item)
            else:
                blocks.append((kind, [item]))
        elif s:
            blocks.append(("p", s))
    sections.append((heading, blocks))
    return h1, sections


def article_path(rel):
    """articles/ sits at the project root, five folders up; ARTICLES_DIR overrides it for a copy elsewhere."""
    root = os.environ.get("ARTICLES_DIR") or Path(__file__).resolve().parents[5] / "articles"
    return Path(root) / rel


def _blocks_html(blocks):
    html = []
    for kind, val in blocks:
        if kind == "p":
            html.append(f"<p>{inline(val)}</p>")
        else:
            html.append(f"<{kind}>" + "".join(f"<li>{inline(i)}</li>" for i in val) + f"</{kind}>")
    return "".join(html)


def _hero(spec, byline=None):
    by = f'<p style="margin:0;font-size:15px;color:#c4abbb">{esc(byline)}</p>' if byline else ""
    return (f'<section style="{DARK}"><div class="wrap" style="padding-top:120px;padding-bottom:88px;display:flex;flex-direction:column;gap:24px;align-items:flex-start">'
            f'<p class="eyebrow">{esc(spec["eyebrow"])}</p><h1 class="h1" style="max-width:1000px">{esc(spec["h1"])}</h1>'
            f'<span aria-hidden="true" style="width:96px;height:2px;background:#b98047"></span>'
            f'<p class="sub" style="max-width:700px">{esc(spec["sub"])}</p>{by}{_buttons(spec)}</div></section>')


def layout_list(spec):
    groups, h = [], 0
    for r in spec["rows"]:
        intro = next((p[1] for p in r["parts"] if p[0] == "p"), "")
        items = next((p[1] for p in r["parts"] if p[0] == "guides"), [])
        lines = []
        for label, href, desc, erp, _route in items:
            title = f'<a class="plink" href="{href}">{esc(label)}</a>' if href else f'<span style="font-weight:500;color:#541740">{esc(label)}</span>'
            lines.append(f'<li style="display:grid;grid-template-columns:200px minmax(0,1fr);gap:32px;padding:20px 0;border-top:1px solid #eadad6">'
                         f'<span class="mono" style="font-size:13px;color:#8a5a2b;padding-top:4px">{esc(erp)}</span>'
                         f'<div style="display:flex;flex-direction:column;gap:6px"><span style="font-size:20px;line-height:1.3">{title}</span>'
                         f'<span style="font-size:16px;line-height:1.5;color:#6b4a5c">{esc(desc)}</span></div></li>')
        intro_html = f'<p class="txt" style="margin:0 0 8px;color:#6b4a5c;max-width:720px">{esc(intro)}</p>' if intro else ""
        list_html = f'<ul style="margin:0;padding:0;list-style:none;border-bottom:1px solid #eadad6">{"".join(lines)}</ul>' if lines else ""
        links = "".join(f'<a class="plink" href="{p[2]}">{esc(p[1])}</a>' for p in r["parts"] if p[0] == "link")
        groups.append(f'<div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start"><h2 class="h2" style="font-size:32px">{esc(r["h2"])}</h2>'
                      f'{intro_html}<div style="width:100%">{list_html}</div>{links}</div>')
        h += 150 + 112 * len(items)
    middle = f'<section class="wrap" style="padding-top:96px;padding-bottom:104px;display:flex;flex-direction:column;gap:72px">{"".join(groups)}</section>'
    hero = _hero(spec, spec.get("byline"))
    return hero + middle + _close(spec), 70 + 560 + 200 + h + 72 * len(groups) + 400 + 170


def layout_article(spec):
    _h1, sections = read_article(article_path(spec["article"]))
    margins, blocks, h = spec.get("margins", {}), [], 0
    for i, (heading, body) in enumerate(sections):
        head = f'<h2 class="h2" style="font-size:32px">{esc(title_case(heading))}</h2>' if heading else ""
        note = margins.get(i)
        aside = (f'<aside style="border-left:2px solid #b98047;padding:4px 0 4px 18px;margin-top:8px"><p style="margin:0;font-size:14px;line-height:1.55;color:#6b4a5c">{esc(note)}</p></aside>'
                 if note else "<div></div>")
        blocks.append(f'<div class="split" style="display:grid;grid-template-columns:minmax(0,8fr) minmax(0,4fr);gap:56px;align-items:start">'
                      f'<div class="body" style="display:flex;flex-direction:column;gap:14px;font-size:19px;line-height:1.65">{head}{_blocks_html(body)}</div>{aside}</div>')
        text = sum(len(v) if k == "p" else sum(len(x) + 40 for x in v) for k, v in body)
        h += 64 + (44 if heading else 0) + 31 * (1 + text // 70) + 14 * len(body)
        if spec.get("pull") and i == spec.get("pull_after", 0):
            blocks.append(f'<p style="margin:8px 0;font-size:44px;line-height:1.15;font-weight:500;letter-spacing:-0.03em;color:#541740;max-width:900px">{esc(spec["pull"])}</p>')
            h += 180
    if spec.get("after_link"):
        label, href = spec["after_link"]
        blocks.append(f'<a class="plink" href="{href}" style="font-size:19px">{esc(label)}</a>')
        h += 60
    middle = f'<section class="wrap" style="padding-top:104px;padding-bottom:112px;display:flex;flex-direction:column;gap:56px">{"".join(blocks)}</section>'
    return _hero(spec, spec.get("byline")) + middle + _close(spec), 70 + 680 + 216 + h + 400 + 170
