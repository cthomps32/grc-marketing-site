"""Quiz layout for the Access Control Self-Check (W-0122): questions answered on the page, scored live.

Each question has three toggle buttons (Yes, No, Not Sure) with aria-pressed, inside a labelled group, so it works by
keyboard and screen reader (WCAG 2.2 AA, ban 25). Answers live in component state only: nothing is sent or stored,
not even in browser storage. Spec keys beyond cs_spec's: groups [{h2, questions}], score {h2, note, bands
[(low, high, heading, text)], after_note, lowest_line}, intro rows, hero_buttons, close_buttons.
"""

from cs_site import esc
from layouts import DARK, _close, _hero_left, _rows_block
from templates import page as tpage

OPTIONS = [("y", "Yes"), ("n", "No"), ("u", "Not Sure")]

# Live styles for a toggle: filled plum when picked, outlined when not (lightness differs, not hue alone).
ON = "background:#541740;color:#fbf1ee;border:1px solid #541740"
OFF = "background:transparent;color:#541740;border:1px solid #9c8290"

QUIZ_CSS = (".qopt{font:500 15px/18px \"Host Grotesk\",system-ui,sans-serif;border-radius:999px;padding:12px 18px;"
            "min-height:44px;min-width:72px;cursor:pointer}.qopt:focus-visible{outline:2px solid #1a0820;outline-offset:3px}")


def _question(n, text):
    buttons = "".join(
        f'<button type="button" class="qopt" aria-pressed="{{{{ q{n}{k}P }}}}" style="{{{{ q{n}{k}S }}}}" '
        f'onClick="{{{{ q{n}{k} }}}}">{label}</button>' for k, label in OPTIONS)
    return (f'<li style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:32px;align-items:center;padding:24px 0;'
            f'border-top:1px solid #e3cdca"><p id="q{n}-l" style="margin:0;font-size:18px;line-height:1.55">'
            f'<span class="mono" style="color:#8a5a2b;margin-right:10px">{n:02d}</span>{esc(text)}</p>'
            f'<div role="group" aria-labelledby="q{n}-l" style="display:flex;gap:8px">{buttons}</div></li>')


def _groups(spec):
    blocks, n = [], 0
    for gi, g in enumerate(spec["groups"]):
        items = []
        for q in g["questions"]:
            n += 1
            items.append(_question(n, q))
        anchor = ' id="q1"' if gi == 0 else ""
        blocks.append(f'<div{anchor} style="display:flex;flex-direction:column;gap:8px">'
                      f'<div style="display:flex;justify-content:space-between;align-items:baseline;gap:24px">'
                      f'<h2 class="h2" style="font-size:32px">{esc(g["h2"])}</h2>'
                      f'<p style="margin:0;font-size:15px;color:#6b4a5c"><span class="mono">{{{{ g{gi} }}}}</span> of {len(g["questions"])}</p></div>'
                      f'<ol style="list-style:none;margin:0;padding:0;border-bottom:1px solid #e3cdca">{"".join(items)}</ol></div>')
    return (f'<section class="wrap" style="padding-top:72px;padding-bottom:96px;display:flex;flex-direction:column;gap:72px">'
            f'{"".join(blocks)}</section>'), n


def _score(spec):
    sc = spec["score"]
    per_group = "".join(
        f'<li style="display:flex;justify-content:space-between;gap:24px;padding:12px 0;border-top:1px solid #4a2550">'
        f'<span>{esc(g["h2"])}</span><span class="mono">{{{{ g{gi} }}}} of {len(g["questions"])}</span></li>'
        for gi, g in enumerate(spec["groups"]))
    bands = "".join(
        f'<sc-if value="{{{{ band{bi} }}}}" hint-placeholder-val="{{{{ {str(bi == 0).lower()} }}}}">'
        f'<div style="display:flex;flex-direction:column;gap:10px"><h3 style="margin:0;font-size:30px;font-weight:500;'
        f'letter-spacing:-0.02em">{esc(h3)}</h3><p class="sub" style="margin:0;max-width:560px">{esc(text)}</p></div></sc-if>'
        for bi, (_lo, _hi, h3, text) in enumerate(sc["bands"]))
    before, after = sc["lowest_line"].split("[group]")
    lowest = (f'<sc-if value="{{{{ anyAnswered }}}}" hint-placeholder-val="{{{{ false }}}}"><p style="margin:0;font-size:17px;'
              f'color:#e9c9a2">{esc(before)}{{{{ lowestName }}}}{esc(after)}</p></sc-if>')
    return (f'<section id="score" style="{DARK}"><div class="wrap split" style="padding-top:96px;padding-bottom:96px;display:grid;'
            f'grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:64px;align-items:start">'
            f'<div style="display:flex;flex-direction:column;gap:20px"><p class="eyebrow">{esc(sc["h2"])}</p>'
            f'<p aria-live="polite" style="margin:0;font-size:96px;line-height:1;font-weight:500;letter-spacing:-0.04em">'
            f'<span class="mono">{{{{ total }}}}</span><span style="font-size:32px;color:#c4abbb"> of {spec["count"]}</span></p>'
            f'{bands}{lowest}</div><ul style="list-style:none;margin:0;padding:0;font-size:17px;border-bottom:1px solid #4a2550">'
            f'{per_group}</ul></div></section>')


def _script(spec):
    """JS added to the page's Component: answers in state, scores and button states in renderVals (no storage)."""
    sizes = [len(g["questions"]) for g in spec["groups"]]
    names = [g["h2"] for g in spec["groups"]]
    bands = [[lo, hi] for lo, hi, _h, _t in spec["score"]["bands"]]
    return f"""    // Self-Check (W-0122): answers stay in this component's state; nothing is sent or stored.
    const answers = this.state.answers || {{}};
    const sizes = {sizes};
    const names = {names!r};
    const bands = {bands};
    let n = 0;
    let total = 0;
    const groupScores = sizes.map((size, gi) => {{
      let score = 0;
      for (let j = 0; j < size; j += 1) {{
        n += 1;
        const key = 'q' + n;
        const pick = answers[key];
        if (pick === 'y') score += 1;
        [['y', 'Yes'], ['n', 'No'], ['u', 'Not Sure']].forEach(([opt]) => {{
          vals[key + opt + 'P'] = pick === opt ? 'true' : 'false';
          vals[key + opt + 'S'] = pick === opt ? '{ON}' : '{OFF}';
          vals[key + opt] = () => this.setState({{ answers: {{ ...answers, [key]: opt }} }});
        }});
      }}
      vals['g' + gi] = score;
      total += score;
      return score;
    }});
    vals.total = total;
    bands.forEach(([lo, hi], bi) => {{ vals['band' + bi] = total >= lo && total <= hi; }});
    vals.anyAnswered = Object.keys(answers).length > 0;
    let low = 0;
    groupScores.forEach((score, gi) => {{ if (score / sizes[gi] < groupScores[low] / sizes[low]) low = gi; }});
    vals.lowestName = names[low];
"""


def layout_quiz(spec):
    intro, ih = _rows_block(spec.get("intro"), bottom=0)
    groups, count = _groups(spec)
    spec = {**spec, "count": count}
    body = _hero_left(spec) + intro + groups + _score(spec) + _close(spec)
    h = 70 + 500 + ih + 4 * 170 + count * 96 + 72 + 96 + 560 + 400 + 170
    h = int(round(h / 50.0) * 50)
    comment = f"{spec['title']} (W-0122, pages/{spec['file']}). Quiz layout, scored live; nothing sent or stored."
    html = tpage(spec["title"], comment, body, h, n=1)
    html = html.replace("state = { menu: null, tab: 0 };", "state = { menu: null, tab: 0, answers: {} };", 1)
    html = html.replace("    return vals;\n  }\n}", _script(spec) + "    return vals;\n  }\n}", 1)
    html = html.replace("</style>\n</helmet>", QUIZ_CSS + "\n</style>\n</helmet>", 1)
    assert "answers: {}" in html and "lowestName" in html, "quiz script not inserted"
    return html, h
