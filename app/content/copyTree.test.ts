import { describe, expect, it } from "vitest";

import type { CopyPage } from "./copyTree";
import type { CopyElement, CopySection } from "./copyTree";
import {
  findSection,
  getParagraphs,
  isLinkedList,
  nodesOf,
  readDatedItem,
  readLinkedItem,
  getSection,
  sectionsBetween,
  splitAtSubheadings,
  splitTitledItem,
} from "./copyTree";

describe("splitTitledItem", () => {
  it("splits the bold title from its text, capitalizing the text", () => {
    const item = {
      tag: "li" as const,
      children: [
        { tag: "strong" as const, children: ["Risk Description:"] },
        " what could go wrong",
      ],
    };
    expect(splitTitledItem(item)).toEqual({
      title: "Risk Description",
      text: ["What could go wrong"],
    });
  });

  it("keeps marks and links after the text", () => {
    const mark = { tag: "mark" as const, children: ["LAUNCH CHECK C-0001"] };
    const item = {
      tag: "li" as const,
      children: [{ tag: "strong" as const, children: ["A:"] }, " b. ", mark],
    };
    expect(splitTitledItem(item).text).toEqual(["B. ", mark]);
  });

  it("splits a paragraph that starts with a bold label, as Problems' rows do", () => {
    const paragraph = {
      tag: "p" as const,
      children: [{ tag: "strong" as const, children: ["The problem:"] }, " reviewers approve"],
    };
    expect(splitTitledItem(paragraph)).toEqual({
      title: "The problem",
      text: ["Reviewers approve"],
    });
  });

  it("throws on an item without a bold title", () => {
    expect(() => splitTitledItem({ tag: "li", children: ["plain"] })).toThrow(/bold title/);
  });
});

describe("findSection", () => {
  const page: CopyPage = {
    meta: { title: "T", description: "D" },
    sections: [{ heading: "Kept", fields: [], blocks: [] }],
  };

  it("returns undefined for a section a cut removed, where getSection throws", () => {
    expect(findSection(page, "Kept")?.heading).toBe("Kept");
    expect(findSection(page, "Cut")).toBeUndefined();
    expect(() => getSection(page, "Cut")).toThrow(/no "## Cut" section/);
  });
});

describe("sectionsBetween", () => {
  const page: CopyPage = {
    meta: { title: "T", description: "D" },
    sections: ["Hero", "One", "Two", "Close", "End"].map((heading) => ({
      heading,
      fields: [],
      blocks: [],
    })),
  };

  it("returns the sections between two headings, in file order", () => {
    expect(sectionsBetween(page, "Hero", "Close").map((section) => section.heading)).toEqual([
      "One",
      "Two",
    ]);
  });

  it("throws when a heading is missing or out of order", () => {
    expect(() => sectionsBetween(page, "Hero", "Missing")).toThrow('"## Hero" before "## Missing"');
    expect(() => sectionsBetween(page, "Close", "Hero")).toThrow('"## Close" before "## Hero"');
  });
});

describe("splitAtSubheadings", () => {
  const section: CopySection = {
    heading: "Learn",
    blocks: [
      { tag: "p", children: ["Intro."] },
      { tag: "h3", children: ["Articles"] },
      { tag: "p", children: ["About articles."] },
      { tag: "h3", children: ["Guides"] },
      { tag: "p", children: ["About guides."] },
    ],
    fields: [
      { key: "Link", value: ["Read the Articles"], at: 3 },
      { key: "Link", value: ["See the Guides"], at: 5 },
    ],
  };

  it("keeps the intro, then one part per h3 with its blocks and links, places counted from its start", () => {
    const { intro, parts } = splitAtSubheadings(section);
    expect(intro).toEqual({ heading: "Learn", blocks: [section.blocks[0]], fields: [] });
    expect(parts).toEqual([
      {
        heading: "Articles",
        blocks: [section.blocks[2]],
        fields: [{ key: "Link", value: ["Read the Articles"], at: 1 }],
      },
      {
        heading: "Guides",
        blocks: [section.blocks[4]],
        fields: [{ key: "Link", value: ["See the Guides"], at: 1 }],
      },
    ]);
  });

  it("gives a section with no h3 no parts", () => {
    const plain = { ...section, blocks: section.blocks.slice(0, 1), fields: [] };
    expect(splitAtSubheadings(plain)).toEqual({ intro: plain, parts: [] });
  });
});

describe("readLinkedItem", () => {
  const item: CopyElement = {
    tag: "li",
    children: [
      { tag: "strong", children: ["How Access Works"] },
      " (NetSuite, ",
      { tag: "code", children: ["/resources/articles/netsuite-access-model"] },
      "): Access belongs to the user.",
    ],
  };

  it("reads the title, label, route, and summary", () => {
    expect(readLinkedItem(item)).toEqual({
      title: "How Access Works",
      label: "NetSuite",
      href: "/resources/articles/netsuite-access-model",
      summary: ["Access belongs to the user."],
    });
  });

  it("refuses an item written any other way", () => {
    expect(() => readLinkedItem({ tag: "li", children: ["How Access Works"] })).toThrow(
      /How Access Works/,
    );
    const noSlash = structuredClone(item);
    noSlash.children[2] = { tag: "code", children: ["resources/articles"] };
    expect(() => readLinkedItem(noSlash)).toThrow(/Expected/);
  });
});

describe("readDatedItem", () => {
  const item: CopyElement = {
    tag: "li",
    children: [
      { tag: "strong", children: ["NetSuite Standard Ruleset v1.0 Released"] },
      " (17 November 2026): Our first release covers NetSuite 2026.2.",
    ],
  };

  it("reads the title, label, and summary", () => {
    expect(readDatedItem(item)).toEqual({
      title: "NetSuite Standard Ruleset v1.0 Released",
      label: "17 November 2026",
      summary: ["Our first release covers NetSuite 2026.2."],
    });
  });

  it("refuses an item written any other way", () => {
    expect(() => readDatedItem({ tag: "li", children: ["Released"] })).toThrow(/Released/);
    const noLabel = structuredClone(item);
    noLabel.children[1] = ": Our first release.";
    expect(() => readDatedItem(noLabel)).toThrow(/Expected/);
  });
});

describe("isLinkedList", () => {
  const linked: CopyElement = {
    tag: "li",
    children: [
      { tag: "strong", children: ["How Access Works"] },
      " (NetSuite, ",
      { tag: "code", children: ["/resources/articles/netsuite-access-model"] },
      "): Access belongs to the user.",
    ],
  };
  const plain: CopyElement = { tag: "li", children: ["A plain point."] };

  it("is true only when every item of a list is a linked item", () => {
    expect(isLinkedList({ tag: "ul", children: [linked, linked] })).toBe(true);
    expect(isLinkedList({ tag: "ul", children: [linked, plain] })).toBe(false);
  });

  it("is false for an empty list and for anything that isn't a list", () => {
    expect(isLinkedList({ tag: "ul", children: [] })).toBe(false);
    expect(isLinkedList({ tag: "p", children: ["Text."] })).toBe(false);
    expect(isLinkedList("Text.")).toBe(false);
  });
});

describe("getParagraphs", () => {
  it("returns each paragraph's children in file order, skipping lists, headings, and loose text", () => {
    const label = { tag: "strong" as const, children: ["Label"] };
    const section: CopySection = {
      heading: "Report",
      fields: [],
      blocks: [
        { tag: "p", children: ["Intro."] },
        { tag: "ul", children: [{ tag: "li", children: ["A field."] }] },
        "loose text",
        { tag: "h3", children: ["Rules"] },
        { tag: "p", children: [label, " text."] },
      ],
    };
    expect(getParagraphs(section)).toEqual([["Intro."], [label, " text."]]);
  });

  it("gives a section with no paragraphs an empty list", () => {
    expect(getParagraphs({ heading: "Empty", fields: [], blocks: [] })).toEqual([]);
  });
});

describe("nodesOf", () => {
  it("gives an element's children, bold and links included", () => {
    const bold = { tag: "strong" as const, children: ["Upload"] };
    expect(nodesOf({ tag: "li", children: [bold, " the reports."] })).toEqual([
      bold,
      " the reports.",
    ]);
  });

  it("wraps plain text in a list, so both kinds read the same way", () => {
    expect(nodesOf("Plain words.")).toEqual(["Plain words."]);
  });
});
