import { describe, expect, it } from "vitest";

import type { CopySection } from "../../content/copyTree";
import { bandFor, fillGroup, lowestGroup, questionsOf, readScore } from "./selfCheckScore";

const h3 = (text: string) => ({ tag: "h3" as const, children: [text] });
const p = (text: string) => ({ tag: "p" as const, children: [text] });

function scoreSection(...bands: string[]): CopySection {
  return {
    heading: "Your Score",
    fields: [],
    blocks: [
      p("Your lowest score is in {group}. Start there."),
      ...bands.flatMap((band) => [h3(band), p(`${band} line.`)]),
    ],
  };
}

describe("readScore", () => {
  it("reads the line and each band's range, name, and message", () => {
    const { line, bands } = readScore(scoreSection("0 to 1: Low", "2 to 3: High"), 3);
    expect(line).toEqual(["Your lowest score is in {group}. Start there."]);
    expect(bands).toEqual([
      { from: 0, to: 1, title: "Low", message: ["0 to 1: Low line."] },
      { from: 2, to: 3, title: "High", message: ["2 to 3: High line."] },
    ]);
  });

  it("fails on a gap, an overlap, a short range, or a heading it can't read", () => {
    expect(() => readScore(scoreSection("0 to 1: A", "3 to 3: B"), 3)).toThrow(/start at 2/);
    expect(() => readScore(scoreSection("0 to 2: A", "2 to 3: B"), 3)).toThrow(/start at 3/);
    expect(() => readScore(scoreSection("0 to 2: A"), 3)).toThrow(/end at 2, not 3/);
    expect(() => readScore(scoreSection("Zero to one: A"), 1)).toThrow(/isn't/);
  });

  it("fails when no line holds the group slot", () => {
    const section: CopySection = {
      heading: "Your Score",
      fields: [],
      blocks: [h3("0 to 1: A"), p("A.")],
    };
    expect(() => readScore(section, 1)).toThrow(/no line with \{group\}/);
  });
});

describe("scoring", () => {
  const { bands } = readScore(scoreSection("0 to 7: A", "8 to 14: B", "15 to 20: C"), 20);

  it("puts each score in its band, edges included", () => {
    expect([0, 7, 8, 14, 15, 20].map((points) => bandFor(bands, points).title)).toEqual([
      "A",
      "A",
      "B",
      "B",
      "C",
      "C",
    ]);
  });

  it("names the group with the lowest share of its answered questions, the first on a tie", () => {
    expect(lowestGroup([3, 1, 4, 1], [5, 5, 5, 5])).toBe(1);
    expect(lowestGroup([0, 0, 0, 0], [5, 5, 5, 5])).toBe(0);
    expect(lowestGroup([2, 3], [4, 10])).toBe(1);
  });

  it("skips groups with nothing answered, and names none before any answer", () => {
    // One Yes in the first group only: the untouched groups aren't named.
    expect(lowestGroup([1, 0, 0, 0], [1, 0, 0, 0])).toBe(0);
    expect(lowestGroup([1, 0], [1, 2])).toBe(1);
    expect(lowestGroup([0, 0], [0, 0])).toBeUndefined();
  });

  it("swaps the slot for the group's name inside the line's markup", () => {
    expect(fillGroup(["In ", { tag: "strong", children: ["{group}"] }, "."], "SoD")).toEqual([
      "In ",
      { tag: "strong", children: ["SoD"] },
      ".",
    ]);
  });
});

describe("questionsOf", () => {
  it("reads each item of the group's numbered list, or fails without one", () => {
    const group: CopySection = {
      heading: "Who Has Access",
      fields: [],
      blocks: [
        {
          tag: "ol",
          children: [
            { tag: "li", children: ["Q1?"] },
            { tag: "li", children: ["Q2?"] },
          ],
        },
      ],
    };
    expect(questionsOf(group)).toEqual([["Q1?"], ["Q2?"]]);
    expect(() => questionsOf({ ...group, blocks: [] })).toThrow(/has no questions/);
  });
});
