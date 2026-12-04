"""Rebuild launch-sweep.md from the page files.

Usage: python launch_sweep.py PAGES_DIR OUT_MD STATUS_LINE
       python launch_sweep.py number PAGES_DIR CLAIMS_MD   (one time: claim IDs, see claim_numbering.py)
Counts every [TBD...], [CONFIRM...] and [LAUNCH CHECK] tag in PAGES_DIR/*.md (notes included).
Section 1 groups [TBD] tags by their full text, section 2 lists each [CONFIRM] line, section 3 counts
[LAUNCH CHECK] claim IDs per file (see claims.md). Standard library only.
"""

import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

TBD = re.compile(r"\[TBD[^\]]*\]")
CONFIRM = re.compile(r"\[CONFIRM[^\]]*\]")
CLAIM = re.compile(r"\[LAUNCH CHECK (C-[0-9]{4})\]")
BARE = re.compile(r"\[LAUNCH CHECK[:,\]]")


def files_cell(counter: Counter) -> str:
    return ", ".join(f"`{f}`" + (f" ({n})" if n > 1 else "") for f, n in sorted(counter.items()))


def main(pages: Path, out: Path, status: str) -> None:
    tbd: dict[str, Counter] = defaultdict(Counter)
    confirms: list[tuple[str, str]] = []
    claim_files: dict[str, set[str]] = defaultdict(set)
    bare = 0
    for path in sorted(pages.glob("*.md")):
        for line in path.read_text(encoding="utf-8").splitlines():
            for tag in TBD.findall(line):
                tbd[tag][path.name] += 1
            if CONFIRM.search(line):
                confirms.append((path.name, line.strip()[:120]))
            claim_files[path.name].update(CLAIM.findall(line))
            bare += len(BARE.findall(line))
    n_claims = len(set().union(*claim_files.values()))
    n_tbd = sum(sum(c.values()) for c in tbd.values())
    n_conf = sum(len(CONFIRM.findall(p.read_text(encoding="utf-8"))) for p in pages.glob("*.md"))
    n_files = len(list(pages.glob("*.md")))
    rows = sorted(tbd.items(), key=lambda kv: (-sum(kv[1].values()), kv[0]))
    md = [
        "# Launch Sweep: [TBD], [CONFIRM], and [LAUNCH CHECK]", "",
        "**Purpose:** every open tag in `pages/*.md` in one list, so Connor can clear them in one review. Made by "
        "`_tools/launch_sweep.py` over the page files; re-run before launch, since tags move as pages change. The launch "
        "gate in `proof-inventory.md` says what clears each [LAUNCH CHECK].", "",
        f"**Status:** {status} Totals: {n_tbd} [TBD], {n_conf} [CONFIRM], {n_claims} [LAUNCH CHECK] claims across "
        f"{n_files} page files.", "", "---", "",
        "## 1. [TBD]: Facts Still to Supply", "", "| Tag | Count | Files |", "|---|---|---|",
        *[f"| `{tag}` | {sum(c.values())} | {files_cell(c)} |" for tag, c in rows], "",
        "Plain `[TBD]` tags sit next to their fact in the line (a calendar tool, an API column, a price, a count); "
        "open the file to see which.", "",
        "## 2. [CONFIRM]: Calls to Make", "", "| File | Line |", "|---|---|",
        *[f"| `{f}` | {text.replace('|', '/')} |" for f, text in confirms], "",
        "## 3. [LAUNCH CHECK]: Claims Waiting on the Build", "",
        "Counted by claim ID: `claims.md` holds each claim, its proof and its status, and a claim on several pages "
        "counts once in the total. Each clears with its proof in `proof-inventory.md`, or comes off every page.", "",
        f"Tags without an ID: {bare}. The 14 legend lines carry none; any more is a new claim to number in "
        "`claims.md` by hand.", "",
        "| File | Claims | IDs |", "|---|---|---|",
        *[f"| `{f}` | {len(ids)} | {', '.join(sorted(ids))} |"
          for f, ids in sorted(claim_files.items(), key=lambda kv: (-len(kv[1]), kv[0])) if ids], "",
        '## 4. Files Served from `assets/`: Checked by Hand',
        '',
        "The site serves `assets/` from its root (W-0210), so every file there ships in every build, and the copy build can't read them. Before launch, open each one: the datasheets (`assets/datasheets/`) and access guides (`assets/access-guides/`) carry no `[TBD domain]`, `[TBD legal entity]`, or other placeholder, and every count matches its system's signed-off release; then rebuild them (`_tools/datasheets/`). Only files meant to be public go in `assets/` (W-0212).",
        '',
    ]
    out.write_text("\n".join(md), encoding="utf-8", newline="")
    print(n_tbd, n_conf, n_claims, bare, n_files)


if __name__ == "__main__":
    if sys.argv[1] == "number":
        from claim_numbering import number

        number(Path(sys.argv[2]), Path(sys.argv[3]))
    else:
        main(Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3])
