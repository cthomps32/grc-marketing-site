"""Compare the words on canvas artboards with the copy files (W-0157: the canvas wins).

Run it before porting a page, so its copy file matches the canvas first.

Usage:
    python canvas_copy_check.py --canvas DIR --pages DIR [--only Name.dc.html] [--json OUT]

--canvas is a folder of downloaded artboard files (`*.dc.html`), --pages is
docs/messaging/pages. For each artboard it finds the copy file that matches it best
and lists the text blocks on the artboard that the copy file doesn't contain. Most hits
are real word drift; some are formatting (a bracketed tag inside a sentence, or a label
split across two lines), so read each one before changing anything.

Skipped: shared header and footer, nav menus, scripts, and reference boards
(templates, icons, nav, hero options). Article bodies live in articles/, so article
pages show many hits by design, and the starter pack form's words live in
docs/messaging/lead-magnet.md, so Starter Pack shows its form fields.
"""

from __future__ import annotations

import argparse
import html
import json
import re
from pathlib import Path

SKIP_PREFIXES = ("Template", "Icons", "Nav", "SolutionsHero", "HomeHero")
BLOCK_TAGS = "p|h1|h2|h3|h4|li|td|th|label|button|a|div|span|summary|figcaption|legend|option|dt|dd"
MIN_WORDS = 5


def normalize(text: str) -> str:
    """Lower-case, unescape, straighten quotes, drop markdown marks, collapse spaces."""
    text = html.unescape(text)
    text = text.translate(str.maketrans({"‘": "'", "’": "'", "“": '"', "”": '"'}))
    text = re.sub(r"[*_`#>|]", " ", text)
    return re.sub(r"\s+", " ", text).strip().lower()


def canvas_blocks(path: Path) -> list[str]:
    """Return the visible text blocks of one artboard, header, footer, and menus left out."""
    source = path.read_text(encoding="utf-8")
    source = re.sub(
        r"(?s)<script.*?</script>|<style.*?</style>|<helmet>.*?</helmet>", "", source
    )
    source = re.sub(r"(?s)<header.*?</header>|<footer.*?</footer>", "", source)
    source = re.sub(r"(?s)<sc-if[^>]*menu[^>]*>.*?</sc-if>", "", source)
    blocks = []
    for part in re.split(rf"<(?:/?(?:{BLOCK_TAGS})\b)[^>]*>", source):
        part = re.sub(r"<[^>]+>|\{\{[^}]*\}\}", " ", part)
        text = normalize(part)
        if len(text.split()) >= MIN_WORDS:
            blocks.append(text)
    return blocks


def copy_text(path: Path) -> str:
    """Return a copy file's words without fenced notes, field labels, or link targets."""
    source = path.read_text(encoding="utf-8")
    source = re.sub(r"(?s)```.*?```", "", source)
    source = re.sub(r"\*\*[^*]{1,60}:\*\*", " ", source)
    source = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", source)
    return normalize(source)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--canvas", type=Path, required=True)
    parser.add_argument("--pages", type=Path, required=True)
    parser.add_argument("--only", help="check one artboard file name")
    parser.add_argument("--json", type=Path, help="write the full report here")
    args = parser.parse_args()

    copies = {path.name: copy_text(path) for path in sorted(args.pages.glob("*.md"))}
    report: dict[str, dict[str, object]] = {}
    for artboard in sorted(args.canvas.glob("*.dc.html")):
        if artboard.name.startswith(SKIP_PREFIXES) or (
            args.only and artboard.name != args.only
        ):
            continue
        blocks = canvas_blocks(artboard)
        if not blocks:
            continue
        best = max(
            copies, key=lambda name: sum(block in copies[name] for block in blocks)
        )
        missing = [block for block in blocks if block not in copies[best]]
        report[artboard.name] = {
            "copy_file": best,
            "blocks": len(blocks),
            "missing": missing,
        }
        print(
            f"{artboard.name:48} {best:44} {len(blocks):3} blocks, {len(missing):3} not in copy"
        )
        for block in missing if args.only else []:
            print(f"    - {block[:200]}")
    if args.json:
        args.json.write_text(json.dumps(report, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
