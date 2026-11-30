"""Rebuild launch-sweep.md from the page files.

Usage: python launch_sweep.py PAGES_DIR OUT_MD STATUS_LINE
Counts every [TBD...], [CONFIRM...] and [LAUNCH CHECK] tag in PAGES_DIR/*.md (notes included).
Section 1 groups [TBD] tags by their full text, section 2 lists each [CONFIRM] line, section 3 counts
[LAUNCH CHECK] tags per file, including tagged forms such as [LAUNCH CHECK: UAR built]. Standard library only.
"""

import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

TBD = re.compile(r"\[TBD[^\]]*\]")
CONFIRM = re.compile(r"\[CONFIRM[^\]]*\]")
LC = re.compile(r"\[LAUNCH CHECK[^\]]*\]")


def files_cell(counter: Counter) -> str:
    return ", ".join(f"`{f}`" + (f" ({n})" if n > 1 else "") for f, n in sorted(counter.items()))


def main(pages: Path, out: Path, status: str) -> None:
    tbd: dict[str, Counter] = defaultdict(Counter)
    confirms: list[tuple[str, str]] = []
    lcs: Counter = Counter()
    for path in sorted(pages.glob("*.md")):
        for line in path.read_text(encoding="utf-8").splitlines():
            for tag in TBD.findall(line):
                tbd[tag][path.name] += 1
            if CONFIRM.search(line):
                confirms.append((path.name, line.strip()[:120]))
            lcs[path.name] += len(LC.findall(line))
    n_tbd = sum(sum(c.values()) for c in tbd.values())
    n_conf = sum(len(CONFIRM.findall(p.read_text(encoding="utf-8"))) for p in pages.glob("*.md"))
    n_files = len(list(pages.glob("*.md")))
    rows = sorted(tbd.items(), key=lambda kv: (-sum(kv[1].values()), kv[0]))
    md = [
        "# Launch Sweep: [TBD], [CONFIRM], and [LAUNCH CHECK]", "",
        "**Purpose:** every open tag in `pages/*.md` in one list, so Connor can clear them in one review. Made by "
        "`_tools/launch_sweep.py` over the page files; re-run before launch, since tags move as pages change. The launch "
        "gate in `proof-inventory.md` says what clears each [LAUNCH CHECK].", "",
        f"**Status:** {status} Totals: {n_tbd} [TBD], {n_conf} [CONFIRM], {sum(lcs.values())} [LAUNCH CHECK] across "
        f"{n_files} page files.", "", "---", "",
        "## 1. [TBD]: Facts Still to Supply", "", "| Tag | Count | Files |", "|---|---|---|",
        *[f"| `{tag}` | {sum(c.values())} | {files_cell(c)} |" for tag, c in rows], "",
        "Plain `[TBD]` tags sit next to their fact in the line (a calendar tool, an API column, a price, a count); "
        "open the file to see which.", "",
        "## 2. [CONFIRM]: Calls to Make", "", "| File | Line |", "|---|---|",
        *[f"| `{f}` | {text.replace('|', '/')} |" for f, text in confirms], "",
        "## 3. [LAUNCH CHECK]: Claims Waiting on the Build", "",
        "Each clears with its page's row in the `proof-inventory.md` launch gate, or comes off the page.", "",
        "| File | Tags |", "|---|---|",
        *[f"| `{f}` | {n} |" for f, n in sorted(lcs.items(), key=lambda kv: (-kv[1], kv[0])) if n], "",
    ]
    out.write_text("\n".join(md), encoding="utf-8")
    print(n_tbd, n_conf, sum(lcs.values()), n_files)


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3])
