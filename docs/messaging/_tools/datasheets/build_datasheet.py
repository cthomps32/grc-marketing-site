"""Print a datasheet's HTML source to a one-page letter PDF with headless Chrome (W-0122, item 6).

Usage: python build_datasheet.py <source.html> <output.pdf> [chrome path]

The source loads its fonts from ./fonts next to it, so nothing is fetched from the network.
The script fails if the PDF is not exactly one page, since a datasheet must fit on one.
"""

import sys
from pathlib import Path

from playwright.sync_api import sync_playwright
from pypdf import PdfReader


def build(source: Path, output: Path, chrome: str | None = None) -> int:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=chrome) if chrome else pw.chromium.launch()
        page = browser.new_page()
        page.goto(source.resolve().as_uri())
        page.evaluate("document.fonts.ready")
        page.pdf(path=str(output), format="Letter", print_background=True, prefer_css_page_size=True)
        browser.close()
    pages = len(PdfReader(str(output)).pages)
    if pages != 1:
        raise SystemExit(f"{output.name} has {pages} pages; a datasheet must fit on one.")
    return pages


if __name__ == "__main__":
    if len(sys.argv) < 3:
        raise SystemExit(__doc__)
    build(Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3] if len(sys.argv) > 3 else None)
    print(f"Wrote {sys.argv[2]}")
