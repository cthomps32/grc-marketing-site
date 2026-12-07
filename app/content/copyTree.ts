/**
 * The shape a copy file takes after the build reads it (copy.server.ts): plain JSON, so it travels
 * from the pre-render to the browser as loader data, and only the small renderer (Copy.tsx) ships.
 * This file has no markdown tools in it; it's safe to import from page code.
 */

/** The only elements copy can produce. Anything else in a copy file fails the build. */
export const COPY_TAGS = [
  "p",
  "h1",
  "h2",
  "h3",
  "h4",
  "strong",
  "em",
  "a",
  "ul",
  "ol",
  "li",
  "code",
  "blockquote",
  "hr",
  "br",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "mark",
] as const;

export type CopyTag = (typeof COPY_TAGS)[number];

/** Text, or an element. Elements carry no attributes except a link's checked href. */
export type CopyNode = string | CopyElement;

export interface CopyElement {
  tag: CopyTag;
  href?: string;
  children: CopyNode[];
}

/** A `Key: value` line, such as `Button: Book a Demo`. Pages place these; they never render alone. */
export interface CopyField {
  key: string;
  value: CopyNode[];
  /** How many of the section's blocks come before the line, so a page can keep it in place. */
  at?: number;
}

/** Everything under one `##` heading of a copy file. */
export interface CopySection {
  heading: string;
  fields: CopyField[];
  blocks: CopyNode[];
}

export interface CopyPage {
  /** From the copy file's Meta section (standards 3.15, 3.16). */
  meta: { title: string; description: string };
  sections: CopySection[];
}

/** The plain text of some copy, for titles, labels, and comparisons. */
export function textOf(nodes: readonly CopyNode[]): string {
  return nodes.map((node) => (typeof node === "string" ? node : textOf(node.children))).join("");
}

/**
 * Finds a section by its `##` heading. Throws when it's missing, so a renamed heading fails the
 * build instead of rendering a blank page (standards 3.10).
 */
export function getSection(page: CopyPage, heading: string): CopySection {
  const section = page.sections.find((candidate) => candidate.heading === heading);
  if (!section) throw new Error(`Copy has no "## ${heading}" section`);
  return section;
}

/**
 * Finds a section a cut claim can remove whole (copyTags.server.ts), such as one for a feature
 * that may not ship at launch. Returns undefined when it's gone, so the page leaves it out. Use
 * getSection for every other section, so a renamed heading still fails the build.
 */
export function findSection(page: CopyPage, heading: string): CopySection | undefined {
  return page.sections.find((candidate) => candidate.heading === heading);
}

/**
 * The sections between two headings, in file order, such as a base layout page's rows between
 * "Hero" and the "Close" marker. A cut claim can remove a row whole, so rows are taken by place,
 * not by name. Throws when either heading is missing or they're out of order.
 */
export function sectionsBetween(page: CopyPage, after: string, before: string): CopySection[] {
  const start = page.sections.findIndex((section) => section.heading === after);
  const end = page.sections.findIndex((section) => section.heading === before);
  if (start < 0 || end < 0 || end < start) {
    throw new Error(`Copy needs "## ${after}" before "## ${before}"`);
  }
  return page.sections.slice(start + 1, end);
}

/** Every value of a field, in file order (a section can have several `Button:` lines). */
export function getFields(section: CopySection, key: string): CopyNode[][] {
  return section.fields.filter((field) => field.key === key).map((field) => field.value);
}

/** The first value of a field. Throws when the section has none. */
export function getField(section: CopySection, key: string): CopyNode[] {
  const [value] = getFields(section, key);
  if (!value) throw new Error(`"## ${section.heading}" has no "${key}:" line`);
  return value;
}

/** The children of the first block with a tag, such as a section's h1. Throws when there is none. */
export function getBlock(section: CopySection, tag: CopyTag): CopyNode[] {
  const block = section.blocks.find((node) => typeof node !== "string" && node.tag === tag);
  if (block === undefined || typeof block === "string") {
    throw new Error(`"## ${section.heading}" has no ${tag}`);
  }
  return block.children;
}

/** A list item or paragraph written `**Title:** text`, split for pages that place the two parts apart. */
export interface TitledItem {
  title: string;
  text: CopyNode[];
}

/**
 * Splits a `**Title:** text` list item or paragraph, dropping the title's colon and capitalizing the text's
 * first letter, as the canvas shows these rows. Throws when the item doesn't start in bold.
 */
export function splitTitledItem(item: CopyNode): TitledItem {
  if (typeof item === "string" || (item.tag !== "li" && item.tag !== "p")) {
    throw new Error("Expected a list item or paragraph");
  }
  const [title, first, ...rest] = item.children;
  if (title === undefined || typeof title === "string" || title.tag !== "strong") {
    throw new Error(`Item "${textOf(item.children)}" doesn't start with a bold title`);
  }
  const lead = typeof first === "string" ? first.trimStart() : "";
  const after =
    typeof first === "string" ? rest : [first, ...rest].filter((node) => node !== undefined);
  return {
    title: textOf(title.children).replace(/:$/, ""),
    text: lead === "" ? after : [lead.charAt(0).toUpperCase() + lead.slice(1), ...after],
  };
}

/** A section split at its `###` headings: the copy before the first one, then one part per heading. */
export interface SubheadedSection {
  intro: CopySection;
  parts: CopySection[];
}

/**
 * Splits a section at its h3 blocks. Each part is a section named by its h3, holding the blocks up
 * to the next h3 and the Link and Button lines placed among them, with their places counted from
 * the part's start. A line placed at an h3 goes with the part before it, where the copy file reads
 * it. Postcondition: every block but the h3s, and every field, lands in exactly one piece.
 */
export function splitAtSubheadings(section: CopySection): SubheadedSection {
  const starts = section.blocks.flatMap((block, index) =>
    typeof block !== "string" && block.tag === "h3" ? [index] : [],
  );
  const end = section.blocks.length;
  const piece = (heading: string, from: number, to: number): CopySection => ({
    heading,
    blocks: section.blocks.slice(from, to),
    // A piece's lines sit from its first block's place to just before the next h3, both included.
    fields: section.fields
      .filter(({ at = end }) => at >= from && at <= to)
      .map((field) => ({ ...field, at: (field.at ?? end) - from })),
  });
  const bounds = [...starts, end];
  const intro = piece(section.heading, 0, bounds[0] ?? end);
  const parts = starts.map((start, index) => {
    const h3 = section.blocks[start];
    const heading = h3 === undefined || typeof h3 === "string" ? "" : textOf(h3.children);
    return piece(heading, start + 1, bounds[index + 1] ?? end);
  });
  return { intro, parts };
}

/** A list item written `**Title** (Label, `/route`): summary`, such as an article in a list. */
export interface LinkedItem {
  title: string;
  /** The small label before the title, such as the ERP the article covers. */
  label: string;
  href: string;
  summary: CopyNode[];
}

/**
 * Reads a `**Title** (Label, `/route`): summary` list item (the Articles and ERP Access Guides
 * pages). Throws naming the item when it is written any other way, so a typo fails the build.
 */
export function readLinkedItem(item: CopyNode): LinkedItem {
  const fail = (): never => {
    throw new Error(
      `Expected "**Title** (Label, \`/route\`): summary", got "${typeof item === "string" ? item : textOf(item.children)}"`,
    );
  };
  if (typeof item === "string" || item.tag !== "li") return fail();
  const [title, open, code, close, ...rest] = item.children;
  const label = typeof open === "string" ? /^ \((.+), $/.exec(open)?.[1] : undefined;
  const after = typeof close === "string" && close.startsWith("): ") ? close.slice(3) : undefined;
  if (
    title === undefined ||
    typeof title === "string" ||
    title.tag !== "strong" ||
    label === undefined ||
    code === undefined ||
    typeof code === "string" ||
    code.tag !== "code" ||
    after === undefined
  ) {
    return fail();
  }
  const href = textOf(code.children);
  if (!href.startsWith("/")) return fail();
  return { title: textOf(title.children), label, href, summary: [after, ...rest] };
}

/** A list item written `**Title** (Label): summary`, such as a dated News item, with no page of its own. */
export interface DatedItem {
  title: string;
  /** The small label before the title, such as the item's date. */
  label: string;
  summary: CopyNode[];
}

/**
 * Reads a `**Title** (Label): summary` list item (the News page). Throws naming the item when it
 * is written any other way, so a typo fails the build.
 */
export function readDatedItem(item: CopyNode): DatedItem {
  const fail = (): never => {
    throw new Error(
      `Expected "**Title** (Label): summary", got "${typeof item === "string" ? item : textOf(item.children)}"`,
    );
  };
  if (typeof item === "string" || item.tag !== "li") return fail();
  const [title, after, ...rest] = item.children;
  const parts = typeof after === "string" ? /^ \(([^()]+)\): (.*)$/s.exec(after) : null;
  if (title === undefined || typeof title === "string" || title.tag !== "strong" || !parts) {
    return fail();
  }
  const [, label = "", lead = ""] = parts;
  return { title: textOf(title.children), label, summary: [lead, ...rest] };
}

/**
 * True for a list whose every item is a `**Title** (Label, `/route`): summary` linked item.
 * SectionCopy shows any such list as linked titles with summaries, on every page that uses it.
 */
export function isLinkedList(block: CopyNode): block is CopyElement {
  if (typeof block === "string" || block.tag !== "ul" || block.children.length === 0) return false;
  return block.children.every((item) => {
    try {
      readLinkedItem(item);
      return true;
    } catch {
      return false;
    }
  });
}

const isElement = (node: CopyNode, tag: string): node is CopyElement =>
  typeof node !== "string" && node.tag === tag;

/** The cells of each row under a table part (thead or tbody), as copy; none when it has no such part. */
export function tableRows(table: CopyElement, part: "thead" | "tbody"): CopyNode[][][] {
  const rows = table.children.find((node) => isElement(node, part));
  if (rows === undefined || typeof rows === "string") return [];
  return rows.children
    .filter((row) => isElement(row, "tr"))
    .map((row) => (typeof row === "string" ? [] : row.children))
    .map((cells) => cells.flatMap((cell) => (typeof cell === "string" ? [] : [cell.children])));
}

/** The list items of every list in a section, in order (a section can hold several lists). */
export function getLists(section: CopySection): CopyNode[][] {
  return section.blocks
    .filter((block) => typeof block !== "string" && (block.tag === "ul" || block.tag === "ol"))
    .map((block) => (typeof block === "string" ? [] : block.children));
}

/** An item's own words, such as a list item's: an element's children, or plain text in a list. */
export function nodesOf(item: CopyNode): CopyNode[] {
  return typeof item === "string" ? [item] : item.children;
}

/** The words of every paragraph in a section, in file order; none when it has no paragraphs. */
export function getParagraphs(section: CopySection): CopyNode[][] {
  return section.blocks.flatMap((block) => (isElement(block, "p") ? [block.children] : []));
}
