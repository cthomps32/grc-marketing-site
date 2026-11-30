"""Turn one page spec into both outputs: the copy file (pages/*.md) and the canvas artboard.

A spec is a dict:
  file, route, page_no, artboard, title, meta, top_note, eyebrow, h1, sub, sub_lc,
  rows: list of dicts {h2, parts, lc, note}, close_h2, close_p
parts: ('p', text), ('ul', [items]), ('link', label, href_artboard), ('table', headers, rows)
lc=True appends [LAUNCH CHECK] to the row's last paragraph (or after its list) in the copy file only;
the artboard never shows tags, matching the other artboards.
"""

from cs_site import close, estimate_height, hero, page, row

LC = " [LAUNCH CHECK]"

LAYOUT_NAMES = {"base": "base (heading left, copy right)", "B": "B, numbered path", "C": "C, questions first", "D": "D, topic explorer", "E": "E, editorial",
                "list": "simple list", "article": "E, editorial, read from the article file"}


VOICE = "Voice: technical-dry with proof (positioning.md section 6)"
LAYOUT_NAMES["rows"] = "base (heading left, copy right)"
LAYOUT_NAMES["quiz"] = "quiz (questions answered on the page, W-0122)"


def _row_md(r, spec=None, idx=None):
    """One row as copy-file lines: heading, question, parts, margin fact, note."""
    out = [f"## {r['h2']}", ""]
    if r.get("q"):
        out += [f"Question: {r['q']}", ""]
    parts = list(r["parts"])
    # find where the LAUNCH CHECK tag goes: the last text block (p, ul, dl, table, guides)
    last_text = max((i for i, p in enumerate(parts) if p[0] in ("p", "ul", "dl", "table", "guides")), default=None)
    for i, p in enumerate(parts):
        tag = LC if (r.get("lc") and i == last_text) else ""
        if p[0] == "p":
            out += [p[1] + tag, ""]
        elif p[0] in ("ul", "dl"):
            out += [f"- {item}" for item in p[1]] if p[0] == "ul" else [f"- **{t}** {d}" for t, d in p[1]]
            out += ([""] + [tag.strip()] if tag else []) + [""]
        elif p[0] == "table":
            out += ["| " + " | ".join(p[1]) + " |", "|" + "---|" * len(p[1])]
            out += ["| " + " | ".join(c) + " |" for c in p[2]]
            out += ([""] + [tag.strip()] if tag else []) + [""]
        elif p[0] == "form":
            _, aria, fields, button, _href, privacy = p
            for _fid, label, _t, hint in fields:
                out += [f"Label: {label}", ""] + ([f"Hint: {hint}", ""] if hint else [])
            out += [f"Button: {button}", "", privacy + " Privacy Policy.", ""]
        elif p[0] == "link":
            out += [f"Link: {p[1]}", ""]
        elif p[0] == "button":
            out += [f"Button: {p[1]}", ""]
        elif p[0] == "guides":
            out += [f"- **{label}** ({erp}" + (f", `{route}`" if route else "") + f"): {desc}" for label, _h, desc, erp, route in p[1]]
            out += ([""] + [tag.strip()] if tag else []) + [""]
    if r.get("margin"):
        out += [f"Margin fact: {r['margin']}", ""]
    if r.get("note"):
        out += ["```", r["note"].strip(), "```", ""]
    if spec and spec.get("pull") and idx == spec.get("pull_after", 1):
        out += [f"Pulled line: {spec['pull']}", ""]
    return out


def _buttons_md(buttons, first="Button", later="Second button"):
    return sum(([f"{first if i == 0 else later}: {label}", ""] for i, (_k, label, _h) in enumerate(buttons)), [])


def _quiz_md(spec):
    """The Self-Check's question groups, score, and bands (W-0122)."""
    out, n = [], 0
    for g in spec["groups"]:
        out += [f"## {g['h2']}", ""]
        for q in g["questions"]:
            n += 1
            out.append(f"{n}. {q}")
        out += [""]
    if spec.get("groups_note"):
        out += ["```", spec["groups_note"].strip(), "```", ""]
    sc = spec["score"]
    out += [f"## {sc['h2']}", "", "```", sc["note"].strip(), "```", ""]
    for lo, hi, h3, text in sc["bands"]:
        out += [f"### {lo} to {hi}: {h3}", "", text, ""]
    out += ["```", sc["after_note"].strip(), "```", ""]
    return out


def to_markdown(spec):
    if spec.get("copy_md"):
        # A page whose words live elsewhere (the article page, W-0112) writes a short pointer file instead.
        return spec["copy_md"]
    out = ["```", spec["top_note"].strip(), "```", "", spec.get("voice", VOICE), "",
           "## Meta", "", f"Title: {spec['title']} | Countersign", "", f"Meta description: {spec['meta']}", "",
           *( [f"Layout: {LAYOUT_NAMES[spec['layout']]} (W-0116)", ""] if spec.get("layout") else [] ),
           "## Hero", "", f"# {spec['h1']}", "", spec["sub"] + (LC if spec.get("sub_lc") else ""), "",
           *( [spec["byline"], ""] if spec.get("byline") else [] )]
    if "hero_buttons" in spec:
        out += _buttons_md(spec["hero_buttons"])
    else:
        out += ["Button: Book a Demo", ""]
        if spec.get("starter", True):
            out += ["Button: Get a Starter Pack", ""]
    if spec.get("hero_note"):
        out += ["```", spec["hero_note"].strip(), "```", ""]
    for r in spec.get("intro", []):
        out += _row_md(r)
    if spec.get("band") and spec.get("layout", "base") == "base":
        cap, stats = spec["band"]
        out += ["## " + cap, ""] + [f"- {n}: {l}" for n, l in stats] + [""]
        out += (["[LAUNCH CHECK]", ""] if spec.get("band_lc") else [])
        out += ["```", "Count band under the hero (layout B's band, W-0116).", "```", ""]
    if spec.get("path_h2"):
        out += [f"## {spec['path_h2']}", "", spec["path_p"], ""]
        if spec.get("path_link"):
            out += [f"Link: {spec['path_link'][0]}", ""]
        out += ["```", "Pinned beside the numbered path; the rows below are its numbered steps (layout B).", "```", ""]
    if spec.get("q_h2"):
        out += [f"## {spec['q_h2']}", "", "```", "Each row opens with the buyer's question in large type; its heading is the small label above the answer (layout C).", "```", ""]
    if spec.get("tabs_h2"):
        out += [f"## {spec['tabs_h2']}", "", "```", "Each row is one tab and its panel (layout D). The built site keeps every panel's text in the page.", "```", ""]
    if spec.get("groups"):
        out += _quiz_md(spec)
    for idx, r in enumerate(spec["rows"]):
        out += _row_md(r, spec, idx)
    for r in spec.get("outro", []):
        out += _row_md(r)
    if spec.get("band") and spec.get("layout", "base") != "base":
        cap, stats = spec["band"]
        out += ["## " + cap, ""] + [f"- {n}: {l}" for n, l in stats] + [""]
    if spec.get("close_h2"):
        out += ["## Close", "", f"## {spec['close_h2']}", "", spec["close_p"], ""]
        if "close_buttons" in spec:
            out += sum(([f"{'Button' if k == 'btn' else 'Link'}: {label}", ""] for k, label, _h in spec["close_buttons"]), [])
        else:
            out += ["Button: Book a Demo", ""]
        if spec.get("close_note"):
            out += ["```", spec["close_note"].strip(), "```", ""]
    return "\n".join(out)


def to_artboard(spec):
    rows_html = [row(r["h2"], *r["parts"]) for r in spec["rows"]]
    h = estimate_height(rows_html)
    comment = f"{spec['title']} (W-0111, pages/{spec['file']}). No graphics (3D paused)."
    html = page(spec["title"], comment, hero(spec["eyebrow"], spec["h1"], spec["sub"], spec.get("starter", True)),
                rows_html, close(spec["close_h2"], spec["close_p"]), h)
    return html, h
