import { readdirSync } from "node:fs";

import { describe, expect, it } from "vitest";

import type { ClaimStatus } from "./claims.server";
import { loadCopy, parseCopy } from "./copy.server";
import type { CopyNode } from "./copyTree";
import { getSection } from "./copyTree";

const meta = "## Meta\n\nTitle: A Page | Countersign\n\nMeta description: What the page says.\n";
const claims = new Map<string, ClaimStatus>([
  ["C-0001", "open"],
  ["C-0002", "cut"],
  ["C-0003", "proven"],
]);

function body(markdown: string, blockOpen = false): CopyNode[] {
  return getSection(
    parseCopy(`${meta}\n## Body\n\n${markdown}`, "test.md", { claims, blockOpen }),
    "Body",
  ).blocks;
}

const p = (...children: CopyNode[]): CopyNode => ({ tag: "p", children });
const mark = (label: string): CopyNode => ({ tag: "mark", children: [label] });

describe("proven claims", () => {
  it("ship without their tag", () => {
    expect(body("Reports are fast. [LAUNCH CHECK C-0003]")).toEqual([p("Reports are fast.")]);
  });
});

describe("open claims and placeholders", () => {
  it("show highlighted while developing", () => {
    expect(body("Reports are fast. [LAUNCH CHECK C-0001]")).toEqual([
      p("Reports are fast. ", mark("LAUNCH CHECK C-0001")),
    ]);
    expect(body("Email us at sales@[TBD domain].")).toEqual([
      p("Email us at sales@", mark("TBD domain"), "."),
    ]);
  });

  it("fail the production build, listing every one", () => {
    expect(() =>
      body("Fast. [LAUNCH CHECK C-0001] Our site is [TBD domain]. [stage]", true),
    ).toThrow(
      "test.md: still open, so it can't ship: [LAUNCH CHECK C-0001], [TBD domain], [stage]",
    );
  });

  it("don't fail the production build once proven, cut, or filled", () => {
    const page = parseCopy(
      `${meta}\n## Body\n\nFor [system name]. [LAUNCH CHECK C-0003]`,
      "test.md",
      {
        claims,
        blockOpen: true,
        fill: { "system name": "NetSuite" },
      },
    );
    expect(getSection(page, "Body").blocks).toEqual([p("For NetSuite.")]);
  });

  it("fail on an ID the register doesn't have, even while developing", () => {
    expect(() => body("Fast. [LAUNCH CHECK C-0999]")).toThrow(
      /LAUNCH CHECK C-0999 isn't in claims.md/,
    );
  });
});

describe("cut claims drop the smallest piece holding them", () => {
  it("drop the claim's sentence from a paragraph", () => {
    expect(body("We are small. We ship daily. [LAUNCH CHECK C-0002] Call us.")).toEqual([
      p("We are small. Call us."),
    ]);
  });

  it("drop the whole sentence when the tag sits mid-sentence", () => {
    expect(body("First line. Every report [LAUNCH CHECK C-0002] has a trail. Last line.")).toEqual([
      p("First line. Last line."),
    ]);
  });

  it("find a mid-sentence claim's end past bold text", () => {
    expect(body("First. Every report [LAUNCH CHECK C-0002] has a **trail**. Last line.")).toEqual([
      p("First. Last line."),
    ]);
  });

  it("keep the link after a claim tagged inside bold text", () => {
    expect(body("Kept. **Fast [LAUNCH CHECK C-0002].**[See plans](/pricing)")).toEqual([
      p("Kept.", { tag: "a", href: "/pricing", children: ["See plans"] }),
    ]);
  });

  it("don't count an open tag in a sentence that was cut", () => {
    expect(body("Kept. Claim. [LAUNCH CHECK C-0001] [LAUNCH CHECK C-0002]", true)).toEqual([
      p("Kept."),
    ]);
  });

  it("keep or drop bold text and links whole", () => {
    expect(body("First. We map **every** role. [LAUNCH CHECK C-0002]")).toEqual([p("First.")]);
  });

  it("drop the paragraph when the claim was all of it", () => {
    expect(body("Only claim. [LAUNCH CHECK C-0002]\n\nNext paragraph.")).toEqual([
      p("Next paragraph."),
    ]);
  });

  it("drop a sentence when any of its claims is cut", () => {
    expect(body("Kept. Claim. [LAUNCH CHECK C-0001] [LAUNCH CHECK C-0002]")).toEqual([p("Kept.")]);
  });

  it("drop a list item, and the list when it empties", () => {
    expect(body("- One\n- Two [LAUNCH CHECK C-0002]")).toEqual([
      { tag: "ul", children: [{ tag: "li", children: ["One"] }] },
    ]);
    expect(body("Before.\n\n- Only [LAUNCH CHECK C-0002]")).toEqual([p("Before.")]);
  });

  it("drop a table row", () => {
    const json = JSON.stringify(
      body("| Plan | Users |\n|---|---|\n| Basic | 5 |\n| Pro | 50 [LAUNCH CHECK C-0002] |"),
    );
    expect(json).toContain("Basic");
    expect(json).not.toContain("Pro");
  });

  it("drop the whole section for a tag on its own or in a heading", () => {
    const standalone = parseCopy(
      `${meta}\n## Gone\n\n[LAUNCH CHECK C-0002]\n\nText.\n\n## Kept\n\nHi.`,
      "t.md",
      {
        claims,
      },
    );
    expect(standalone.sections.map((section) => section.heading)).toEqual(["Kept"]);
    const heading = parseCopy(
      `${meta}\n## Kept\n\nHi.\n\n### Plan [LAUNCH CHECK C-0002]\n\nGone.`,
      "t.md",
      {
        claims,
      },
    );
    expect(getSection(heading, "Kept").blocks).toEqual([p("Hi.")]);
  });
});

describe("section names", () => {
  it("leave out a highlighted tag", () => {
    const page = parseCopy(`${meta}\n## Results [LAUNCH CHECK C-0001]\n\nHi.`, "t.md", { claims });
    expect(page.sections[0]?.heading).toBe("Results");
  });
});

describe("every copy file", () => {
  it("reads without an error while developing, apart from the known gap", () => {
    const names = readdirSync("docs/messaging/pages")
      .filter((file) => file.endsWith(".md"))
      .map((file) => file.slice(0, -3));
    const failures = names.flatMap((name) => {
      try {
        loadCopy(name);
        return [];
      } catch (error) {
        return [String(error)];
      }
    });
    // Known gap (PROJECT_LOG next steps): the article pages have no meta description yet. Each one
    // gets its line before it's ported; any other failure is a real problem in a copy file.
    const missingArticleMeta =
      /^Error: pages\/article-[a-z0-9-]+\.md: "## Meta" has no "Meta description:" line$/;
    expect(failures.filter((failure) => !missingArticleMeta.test(failure))).toEqual([]);
    // Parsing every copy file takes about 5 seconds when the pre-commit runs many test files at
    // once, so the default 5 second limit failed commits that changed nothing here.
  }, 30_000);
});
