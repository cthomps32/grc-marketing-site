"""One link per page in the dropdown menus (Connor, 2026-11-26, W-0120).

Where several menu links open the same page, the first one stays, under the name Connor picked, and the rest go.
Pricing Questions moves to its own page first, so Pricing keeps a two-link dropdown (Plans, Pricing Questions).
Run over header_src.html, Main.dc.html, and NavDesktop.dc.html: python nav_dedupe.py FILE [FILE ...]
"""

import re
import sys
from pathlib import Path

ITEM = re.compile(r'<li><a href="([^"]+)" class="mitem"(.*?)</a></li>', re.S)
TITLE = re.compile(r'(<span style="font-size:16px;font-weight:500">)([^<]+)(</span>)')
DESC = re.compile(r'(<span style="font-size:14px;line-height:1.45;color:#c4abbb">)([^<]*)(</span>)')

# The link that stays for a page: its new name and one-line description (None keeps the description).
RENAME = {
    "Solutions.dc.html": ("Solutions Overview", "Fewer access risks, cleaner audits, and faster compliance"),
    "Resources.dc.html": ("Resources Overview", "Free tools for access reviews, and the glossary"),
}
MOVE = {"Pricing Questions": "PricingQuestions.dc.html"}


def dedupe(src: str) -> tuple[str, int]:
    seen, dropped = set(), 0

    def swap(m: re.Match) -> str:
        nonlocal dropped
        href, body = m.group(1), m.group(2)
        title = TITLE.search(body).group(2)
        href = MOVE.get(title, href)
        if href in seen:
            dropped += 1
            return ""
        seen.add(href)
        if href in RENAME:
            name, desc = RENAME[href]
            body = TITLE.sub(lambda t: t.group(1) + name + t.group(3), body, count=1)
            if desc:
                body = DESC.sub(lambda d: d.group(1) + desc + d.group(3), body, count=1)
        return f'<li><a href="{href}" class="mitem"{body}</a></li>'

    return ITEM.sub(swap, src), dropped


if __name__ == "__main__":
    for name in sys.argv[1:]:
        path = Path(name)
        out, n = dedupe(path.read_text())
        path.write_text(out)
        print(f"{path.name}: {n} duplicate links removed")
