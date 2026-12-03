import { describe, expect, it } from "vitest";

import { splitTitledItem } from "./copyTree";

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

  it("throws on an item without a bold title", () => {
    expect(() => splitTitledItem({ tag: "li", children: ["plain"] })).toThrow(/bold title/);
  });
});
