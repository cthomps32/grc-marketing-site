import type { CopyNode, CopySection } from "../../content/copyTree";
import { splitAtSubheadings, textOf } from "../../content/copyTree";

/**
 * What the route fills the copy's `[group]` slot with, so the score line keeps a stand-in the page
 * swaps for the lowest group's heading as answers change (a bracket would fail the build).
 */
export const GROUP_SLOT = "{group}";

/** One score band: its range of points, both ends included, its name, and its message. */
export interface ScoreBand {
  from: number;
  to: number;
  title: string;
  message: CopyNode[];
}

const BAND_HEADING = /^([0-9]+) to ([0-9]+): (.+)$/;

/**
 * Each question's words, from the group's numbered list.
 * Precondition: the group has one ol, with one item per question.
 */
export function questionsOf(group: CopySection): CopyNode[][] {
  const list = group.blocks.find((block) => typeof block !== "string" && block.tag === "ol");
  if (!list || typeof list === "string") throw new Error(`"## ${group.heading}" has no questions`);
  return list.children.map((item) => (typeof item === "string" ? [item] : item.children));
}

/**
 * The score line and the bands, from "## Your Score": the line holding GROUP_SLOT, then one
 * "### <from> to <to>: <Name>" per band.
 * Precondition: the bands run from 0 to maxPoints in order, with no gap or overlap.
 */
export function readScore(
  score: CopySection,
  maxPoints: number,
): { line: CopyNode[]; bands: ScoreBand[] } {
  const { intro, parts } = splitAtSubheadings(score);
  const lineBlock = intro.blocks.find(
    (block) => typeof block !== "string" && textOf(block.children).includes(GROUP_SLOT),
  );
  if (!lineBlock || typeof lineBlock === "string") {
    throw new Error(`"## ${score.heading}" has no line with ${GROUP_SLOT}`);
  }
  let next = 0;
  const bands = parts.map((part) => {
    const match = BAND_HEADING.exec(part.heading);
    if (!match) throw new Error(`"### ${part.heading}" isn't "<from> to <to>: <Name>"`);
    const [, from = "", to = "", title = ""] = match;
    if (Number(from) !== next)
      throw new Error(`"### ${part.heading}" should start at ${String(next)}`);
    next = Number(to) + 1;
    const message = part.blocks.find((block) => typeof block !== "string" && block.tag === "p");
    if (!message || typeof message === "string")
      throw new Error(`"### ${part.heading}" has no line`);
    return { from: Number(from), to: Number(to), title, message: message.children };
  });
  if (next !== maxPoints + 1) {
    throw new Error(
      `"## ${score.heading}": the bands end at ${String(next - 1)}, not ${String(maxPoints)}`,
    );
  }
  return { line: lineBlock.children, bands };
}

/** The band a score falls in. Precondition: bands come from readScore and points is in range. */
export function bandFor(bands: readonly ScoreBand[], points: number): ScoreBand {
  const band = bands.find(({ from, to }) => points >= from && points <= to);
  if (!band) throw new Error(`No band holds ${String(points)}`);
  return band;
}

/**
 * The group with the lowest share of points among the questions answered in it, so a group no one
 * has touched isn't named; the first one wins a tie. Undefined when nothing is answered.
 */
export function lowestGroup(
  scores: readonly number[],
  answered: readonly number[],
): number | undefined {
  let lowest: number | undefined;
  scores.forEach((score, index) => {
    const count = answered[index] ?? 0;
    if (count === 0) return;
    const share = score / count;
    if (lowest === undefined || share < (scores[lowest] ?? 0) / (answered[lowest] ?? 1)) {
      lowest = index;
    }
  });
  return lowest;
}

/** The score line with GROUP_SLOT swapped for the group's heading, keeping the line's markup. */
export function fillGroup(line: readonly CopyNode[], group: string): CopyNode[] {
  return line.map((node) =>
    typeof node === "string"
      ? node.replaceAll(GROUP_SLOT, group)
      : { ...node, children: fillGroup(node.children, group) },
  );
}
