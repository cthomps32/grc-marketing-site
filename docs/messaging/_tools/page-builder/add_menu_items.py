"""Add the W-0122 pages to the dropdown menus (2026-11-26).

Usage: python add_menu_items.py FILE [FILE ...]
Run it over header_src.html, then over the canvas's Main.dc.html and NavDesktop.dc.html. Each new item goes in right
after the item named in NEW_ITEMS, written as a Planned item; linkify() then turns it into a live link from LINKS.
Running it twice changes nothing: an item already in the file is skipped.
"""

import html
import re
import sys
from pathlib import Path

from cs_site import linkify

# (existing item it follows, new item title, one-line description), in sitemap.md's menu order.
NEW_ITEMS = [
    ("Access Control Problems We Solve", "IPO Readiness", "Access controls ready before the first SOX year"),
    ("IPO Readiness", "SOX Access Testing", "What testers ask, and how a finding answers"),
    ("ERP and Finance Systems Teams", "For Audit and Advisory Firms", "Check the rules before you rely on a report"),
    ("Starter Pack", "Access Control Self-Check", "Twenty questions, scored in your browser"),
    ("Training and Docs", "How to Choose Access Control Software", "Ten questions to ask any SoD vendor"),
    ("News", "Partners", "Become a partner"),
]


def planned_item(title: str, desc: str) -> str:
    """A menu item in the Planned form that linkify() recognizes."""
    return (
        '<li><div style="display:flex;flex-direction:column;gap:4px;padding:10px 12px;border-radius:12px;'
        'text-decoration:none;color:#fbf1ee;opacity:0.85"><span style="display:flex;align-items:center;gap:8px;'
        f'flex-wrap:wrap"><span style="font-size:16px;font-weight:500">{html.escape(title)}</span>'
        '<span style="font-size:12px;font-weight:500;color:#c4abbb;border:1px solid #6b4a5c;border-radius:999px;'
        'padding:2px 8px">Planned</span></span><span style="font-size:14px;line-height:1.45;color:#c4abbb">'
        f"{html.escape(desc)}</span></div></li>"
    )


def title_marker(title: str) -> str:
    return f'font-size:16px;font-weight:500">{html.escape(title)}</span>'


def add_items(src: str) -> str:
    for after, title, desc in NEW_ITEMS:
        if title_marker(title) in src:
            continue
        # Every copy of the header in the file gets the item (a file may hold more than one).
        pattern = re.compile(re.escape(title_marker(after)) + r".*?</li>", re.S)
        src, count = pattern.subn(lambda m: m.group(0) + planned_item(title, desc), src)
        if count == 0:
            raise SystemExit(f"Menu item not found: {after}")
    return linkify(src)


if __name__ == "__main__":
    for name in sys.argv[1:]:
        path = Path(name)
        path.write_text(add_items(path.read_text()))
        print(f"updated {name}")
