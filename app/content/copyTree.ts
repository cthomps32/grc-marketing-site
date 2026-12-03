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
