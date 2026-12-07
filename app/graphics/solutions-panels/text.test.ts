import { describe, expect, it } from "vitest";

import { typedText, wrapLines } from "./text";

/** One unit of width per character, so widths are easy to reason about. */
const byLength = (line: string) => line.length;

describe("typedText", () => {
  it("shows nothing at the start and everything at the end", () => {
    expect(typedText("Monthly review", 0)).toBe("");
    expect(typedText("Monthly review", 1)).toBe("Monthly review");
  });

  it("shows the matching share of characters part way, clamped", () => {
    expect(typedText("abcdefghij", 0.5)).toBe("abcde");
    expect(typedText("abc", 2)).toBe("abc");
    expect(typedText("abc", -1)).toBe("");
  });
});

describe("wrapLines", () => {
  it("keeps short text on one line", () => {
    expect(wrapLines("Signs off monthly", 40, byLength)).toEqual(["Signs off monthly"]);
  });

  it("breaks at spaces so no line passes the width", () => {
    const lines = wrapLines("The Controller reviews every journal each month", 16, byLength);
    expect(lines).toEqual(["The Controller", "reviews every", "journal each", "month"]);
    expect(lines.every((line) => line.length <= 16)).toBe(true);
  });

  it("gives an overlong word its own line instead of cutting it", () => {
    expect(wrapLines("a reconciliation b", 5, byLength)).toEqual(["a", "reconciliation", "b"]);
  });

  it("returns no lines for empty text", () => {
    expect(wrapLines("", 10, byLength)).toEqual([]);
  });
});
