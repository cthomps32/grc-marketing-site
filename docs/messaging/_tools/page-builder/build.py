"""Build W-0111 pages from specs.py.

Usage: python build.py ARTBOARD_DIR COPY_DIR [ArtboardName.dc.html ...]
With names, only those pages are built. Careful: a build overwrites each page's copy file in COPY_DIR, so any hand
edit to a copy file must go into specs (or its batch file) first, or it is lost.
"""

import sys
from pathlib import Path

from cs_spec import to_markdown
from layouts import to_artboard
from specs import SPECS

ART, MD = Path(sys.argv[1]), Path(sys.argv[2])
only = set(sys.argv[3:])
for s in SPECS:
    if only and s["artboard"] not in only:
        continue
    html, h = to_artboard(s)
    (ART / s["artboard"]).write_text(html)
    (MD / s["file"]).write_text(to_markdown(s))
    print(f"{s['artboard']:32} {s.get('layout', 'base'):5} {h}")
