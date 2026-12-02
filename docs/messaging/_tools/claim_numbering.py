"""Give every [LAUNCH CHECK] tag in the page files its own claim ID, once (W-0180).

Usage: python launch_sweep.py number PAGES_DIR CLAIMS_MD
Rewrites each tag in PAGES_DIR/*.md as [LAUNCH CHECK C-0001] and writes the claim register to CLAIMS_MD.
- A claim is the text before its tag on the same line (from line start or the previous tag). In a table row it is the
  row's first cell plus the tagged cell, so three "Ready" cells stay three claims.
- The same claim text on several pages shares one ID, so it is proven once.
- Legend lines, which only explain what the tag means, keep the bare tag and get no ID.
- A tag note ([LAUNCH CHECK: note] or [LAUNCH CHECK, ID]) moves to the register's Proof needed column.
Refuses to run if any tag already carries an ID, so IDs are never reshuffled. Standard library only.
"""

import re
from dataclasses import dataclass, field
from pathlib import Path

TAG = re.compile(r"\[LAUNCH CHECK(?:[:,]\s*(?P<note>[^\]]*))?\]")
NUMBERED = re.compile(r"\[LAUNCH CHECK C-[0-9]{4}\]")
LEGEND = re.compile(
    r"every claim about the software is a \[LAUNCH CHECK\]"
    r"|every \[LAUNCH CHECK\] is proven"
    r"|\[LAUNCH CHECK\] = written as true"
    r"|everything the software does is a \[LAUNCH CHECK\]"
    r"|its proof ID or a \[LAUNCH CHECK\]"
    r"|^The \[LAUNCH CHECK\] sits on",
    re.IGNORECASE,
)
LINK = re.compile(r"\[([^\]]+)\]\([^)]*\)")

# Keyword to launch gate proof (proof-inventory.md). First match wins; no match means "to fill in".
GATE_PROOF = [
    (r"sealed|tamper", "Report sealing built and tested (RPT-013, W-0124)"),
    (r"audit trail", "Audit trail on every report built (RPT-012, PRD-019)"),
    (r"access review|reviewer", "Access reviews built, or the claim cut (Q-09 C, W-0112)"),
    (r"control id|mitigat|covered conflict", "Clearing a covered conflict built (RPT-014)"),
    (r"read-only|upload|integration role|api", "API connection or upload built per ERP (DB-011, SEC-013)"),
    (r"training|onboarding|guide", "Training guides and onboarding built (OPS-006)"),
    (r"80%|design partner", "Design partner terms agreed (W-0025)"),
    (r"any erp", "Upload reads more than one ERP's export (W-0046)"),
    (r"ready|four erps|ruleset release|v1\.0", "Each ruleset signed off, with its release (W-0084)"),
    (r"every run|two runs|rerun|between quarters", "Runs kept and compared (RPT-010)"),
    (r"price|plan", "List prices and plans set (W-0094, PRD-027)"),
    (r"entitlement|access level|ranking|finding", "Finding detail built: user, role, entitlement, level, ranking"),
]


@dataclass
class Claim:
    claim_id: str
    text: str
    pages: list[str] = field(default_factory=list)
    notes: list[str] = field(default_factory=list)


def plain(text: str) -> str:
    """Strip markdown links, emphasis and list markers, and collapse whitespace."""
    text = LINK.sub(r"\1", text).replace("**", "").replace("`", "")
    return " ".join(text.lstrip("-> ").split())


SECOND = " (second claim)"


def claim_text(lines: list[str], index: int, start: int, end: int, previous: str) -> tuple[str, bool]:
    """The claim a tag closes, and whether the same text elsewhere may share its ID.

    Text since the last tag on the line is the claim, with the first cell added for table rows. A tag right after
    another tag is a second claim in the same text. A tag that opens its line covers the section above it (a list,
    table or paragraph), so it takes the nearest heading; in the opening notes it takes the line above.
    """
    line = lines[index]
    segment = line[start:end]
    if line.lstrip().startswith("|"):
        cells = line[:end].split("|")[1:]
        segment = f"{plain(cells[0])}: {plain(segment.split('|')[-1])}"
    if text := plain(segment):
        return text, not in_notes(lines, index)
    if previous:
        return previous + SECOND, False
    above = range(index - 1, -1, -1)
    if in_notes(lines, index):
        return plain(TAG.sub("", next((lines[i] for i in above if lines[i].strip()), ""))), False
    heading = next((lines[i] for i in above if lines[i].startswith("#")), "")
    return f"Section: {heading.lstrip('# ').strip()}", False


def in_notes(lines: list[str], index: int) -> bool:
    """True while the line sits in the file's opening notes, before the first heading or rule."""
    return not any(re.match(r"^(#|---)", lines[i]) for i in range(1, index + 1))


def is_legend(lines: list[str], index: int) -> bool:
    """A legend may wrap, so test it joined to the line before, but only where the match reaches this line."""
    before = lines[index - 1] + " " if index else ""
    return any(m.end() > len(before) for m in LEGEND.finditer(before + lines[index]))


def short(text: str) -> str:
    """The claim's last sentence, cut to about 90 characters for the register."""
    if text.endswith(SECOND):
        return short(text.removesuffix(SECOND)) + SECOND
    if text.startswith("Section: "):
        return text
    sentence = re.split(r"(?<=[.!?])\s+", text.rstrip(". "))[-1]
    return sentence if len(sentence) <= 90 else sentence[:87].rsplit(" ", 1)[0] + "..."


def proof(claim: Claim) -> str:
    if claim.notes:
        return "; ".join(dict.fromkeys(claim.notes))
    lowered = claim.text.lower()
    return next((p for pattern, p in GATE_PROOF if re.search(pattern, lowered)), "To fill in")


def number(pages: Path, out: Path) -> None:
    files = sorted(pages.glob("*.md"))
    already = [f.name for f in files if NUMBERED.search(f.read_text(encoding="utf-8"))]
    if already:
        raise SystemExit(f"Already numbered, refusing to renumber: {', '.join(already)}")
    claims: dict[str, Claim] = {}
    legend = 0
    for path in files:
        original = path.read_text(encoding="utf-8")
        lines = original.split("\n")
        for index, line in enumerate(lines):
            if is_legend(lines, index):
                legend += 1
                continue
            parts, cursor, previous = [], 0, ""
            for match in TAG.finditer(line):
                text, shared = claim_text(lines, index, cursor, match.start(), previous)
                if in_notes(lines, index) and re.search(r"\b(a|an|are|is|under)$", text):
                    # A note sentence runs through its tag ("every guide is a [tag]: it exists ..."), so keep it whole.
                    rest = re.split(r"(?<=[.;])\s", line[match.end() :], maxsplit=1)[0]
                    text = plain(f"{text} launch check{TAG.sub('', rest)}")
                key = text.lower() if shared else f"{path.name}:{index}:{match.start()}"
                claim = claims.setdefault(key, Claim(f"C-{len(claims) + 1:04d}", text))
                if path.stem not in claim.pages:
                    claim.pages.append(path.stem)
                if match.group("note"):
                    claim.notes.append(match.group("note").strip())
                if match.start() == 0 and not in_notes(lines, index):  # a note after a standalone tag
                    if note := plain(TAG.sub("", line[match.end() :])):
                        claim.notes.append(note)
                parts += [line[cursor : match.start()], f"[LAUNCH CHECK {claim.claim_id}]"]
                cursor, previous = match.end(), text
            lines[index] = "".join(parts) + line[cursor:]
        updated = "\n".join(lines)
        if updated != original:  # newline="" keeps LF on Windows (.gitattributes eol=lf)
            path.write_text(updated, encoding="utf-8", newline="")
    write_register(out, list(claims.values()), legend)
    print(len(claims), "claims,", legend, "legend lines skipped")


def write_register(out: Path, claims: list[Claim], legend: int) -> None:
    rows = [
        f"| {c.claim_id} | {', '.join(f'`{p}`' for p in c.pages)} | {short(c.text).replace('|', '/')} | "
        f"{proof(c).replace('|', '/')} | open | Connor |"
        for c in claims
    ]
    md = [
        "# Claims Register: Every [LAUNCH CHECK]",
        "",
        "**Purpose:** one row per claim the site makes before it's true (W-0180). Each tag in `pages/*.md` carries its "
        "ID, as `[LAUNCH CHECK C-0042]`; the same claim on several pages shares one ID. A row closes when its proof is "
        "in the \"Can claim\" tables of `proof-inventory.md`, or the claim comes off every page it's on. Nothing is "
        "published while a row is open (launch gate, ban 11).",
        "",
        f"**Made by:** `_tools/launch_sweep.py number`, run once. New claims get the next free ID by hand. "
        f"{len(claims)} claims; {legend} legend lines in the file notes explain the tag and carry no ID.",
        "",
        "| ID | Pages | Claim | Proof needed | Status | Closes it |",
        "|---|---|---|---|---|---|",
        *rows,
        "",
    ]
    out.write_text("\n".join(md), encoding="utf-8", newline="")
