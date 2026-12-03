import { describe, expect, it } from "vitest";

import type { CopyPage } from "./copyTree";
import { findSection, getSection, sectionsBetween, splitTitledItem } from "./copyTree";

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
