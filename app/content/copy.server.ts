import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import type { ElementContent, RootContent as HastContent } from "hast";
import type { Nodes as MdastNodes, Root as MdastRoot, Text } from "mdast";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

import type { ClaimStatus } from "./claims.server";
import { loadClaimsRegister } from "./claims.server";
import { applyClaimTags } from "./copyTags.server";
import type { CopyElement, CopyField, CopyNode, CopyPage, CopySection, CopyTag } from "./copyTree";
import { COPY_TAGS, textOf } from "./copyTree";
import { DEMO_PATH } from "./navigation";

/** The `Key:` lines pages place by hand, from a sweep of every copy file (2026-12-02). */
const FIELD_KEYS = [
  "Button",
  "Second button",
  "Link",
  "Title",
  "Meta description",
  "Label",
  "Eyebrow",
  "Question",
  "How we answer",
  "Hint",
  "Options",
  "Placeholder",
  "Group",
  "Checkbox",
  "Layout",
  "Published",
  "Effective date",
  "Version",
  "Margin fact",
  "Pulled line",
  "Main line",
  "Graphic line",
  "Caption",
  "Tile link",
];
const FIELD_LINE = new RegExp(`^(${FIELD_KEYS.join("|")}): `);
/** Links stay on the site (never `//host`), jump within a page, go to an https page, or open an email. */
const SAFE_HREF = /^(\/(?!\/)|#|https:\/\/|mailto:)/;
/** Our own paths never end in a slash, except the home page (site-stack 13). */
const TRAILING_SLASH = /^\/.*\/(?:[?#].*)?$/;
const PAGE_NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/** Containers whose whitespace-only text is markup layout, not copy (React rejects it in tables). */
const BLOCK_CONTAINERS = new Set([
  "root",
  "ul",
  "ol",
  "blockquote",
  "table",
  "thead",
  "tbody",
  "tr",
]);

const processor = unified().use(remarkParse).use(remarkGfm).use(remarkRehype);

export interface CopyOptions {
  /** Text for a copy file's slots, such as `{ "system name": "NetSuite" }` for `[system name]`. */
  fill?: Readonly<Record<string, string>>;
  /** Claim statuses by ID; loadCopy reads docs/messaging/claims.md. */
  claims?: ReadonlyMap<string, ClaimStatus>;
  /** Fail on anything still open: true only for the production build (L-008, ban 27). */
  blockOpen?: boolean;
}

function isCopyTag(tag: string): tag is CopyTag {
  return (COPY_TAGS as readonly string[]).includes(tag);
}

/** Drops fenced note blocks (they never ship, site-stack 5) and refuses raw HTML in copy. */
function stripNotes(node: MdastNodes, file: string): void {
  if (!("children" in node)) return;
  node.children = node.children.filter((child) => child.type !== "code");
  for (const child of node.children) {
    if (child.type === "html") throw new Error(`${file}: raw HTML isn't allowed in copy`);
    stripNotes(child, file);
  }
}

function eachText(node: MdastNodes, visit: (text: Text) => void): void {
  if (node.type === "text") visit(node);
  else if ("children" in node) for (const child of node.children) eachText(child, visit);
}

/** Puts each fill into its `[slot]`. A fill with no slot is a typo, so it fails the build. */
function fillSlots(tree: MdastRoot, fill: Readonly<Record<string, string>>, file: string): void {
  for (const [slot, value] of Object.entries(fill)) {
    let filled = 0;
    eachText(tree, (text) => {
      if (!text.value.includes(`[${slot}]`)) return;
      filled += 1;
      text.value = text.value.replaceAll(`[${slot}]`, value);
    });
    if (filled === 0) throw new Error(`${file}: no [${slot}] slot to fill`);
  }
}

/** Turns the markdown tools' tree into copy nodes, keeping only allowed elements and safe links. */
function toCopyNodes(
  nodes: readonly (HastContent | ElementContent)[],
  parent: string,
  file: string,
) {
  const copy: CopyNode[] = [];
  for (const node of nodes) {
    if (node.type === "text") {
      if (!(BLOCK_CONTAINERS.has(parent) && node.value.trim() === "")) copy.push(node.value);
    } else if (node.type === "element") {
      if (!isCopyTag(node.tagName)) throw new Error(`${file}: <${node.tagName}> isn't allowed`);
      const element: CopyElement = {
        tag: node.tagName,
        children: toCopyNodes(node.children, node.tagName, file),
      };
      if (node.tagName === "a") {
        const href = node.properties.href ?? "";
        if (!SAFE_HREF.test(href)) throw new Error(`${file}: unsafe link "${href}"`);
        if (TRAILING_SLASH.test(href)) throw new Error(`${file}: "${href}" ends in a slash`);
        element.href = href;
      }
      copy.push(element);
    }
  }
  return copy;
}

/** Pulls a `Key: value` paragraph out as a field, or returns undefined for ordinary copy. */
function asField(block: CopyNode, file: string): CopyField | undefined {
  if (typeof block === "string" || block.tag !== "p") return undefined;
  const [first, ...rest] = block.children;
  const key = typeof first === "string" ? FIELD_LINE.exec(first)?.[1] : undefined;
  if (key === undefined || typeof first !== "string") return undefined;
  if (textOf(block.children).includes("\n")) {
    throw new Error(
      `${file}: "${key}:" runs onto a second line; give each field its own paragraph`,
    );
  }
  const value = first.slice(key.length + 2);
  return { key, value: value === "" ? rest : [value, ...rest] };
}

/** Splits the page at its `##` headings. Anything above the first one (the file notes) is dropped. */
function toSections(blocks: readonly CopyNode[], file: string): CopySection[] {
  const sections: CopySection[] = [];
  for (const block of blocks) {
    if (typeof block !== "string" && block.tag === "h2") {
      // A highlighted tag in a heading isn't part of its name.
      const name = block.children.filter((node) => typeof node === "string" || node.tag !== "mark");
      sections.push({ heading: textOf(name).trim(), fields: [], blocks: [] });
      continue;
    }
    const section = sections.at(-1);
    if (!section) continue;
    const field = asField(block, file);
    if (field) section.fields.push({ ...field, at: section.blocks.length });
    else section.blocks.push(block);
  }
  return sections;
}

/**
 * Reads one copy file into page data (site-stack 5, content-pipeline section 2).
 * Precondition: the file follows the copy file layout: notes in fenced blocks, a `## Meta` section
 * with `Title:` and `Meta description:`, then one `##` heading per section.
 * Postcondition: notes stripped, slots filled, claims applied (copyTags.server.ts), and only
 * allowed elements and safe links left;
 * throws with the file name on anything else, which fails the pre-render.
 */
export function parseCopy(markdown: string, file: string, options: CopyOptions = {}): CopyPage {
  const tree = processor.parse(markdown.replaceAll("\r\n", "\n"));
  stripNotes(tree, file);
  fillSlots(tree, options.fill ?? {}, file);
  applyClaimTags(tree, {
    claims: options.claims ?? new Map(),
    blockOpen: options.blockOpen ?? false,
    file,
  });
  const hast = processor.runSync(tree);
  const sections = toSections(toCopyNodes(hast.children, "root", file), file);
  const metaSection = sections.find((section) => section.heading === "Meta");
  if (!metaSection) throw new Error(`${file}: no "## Meta" section`);
  const metaText = (key: string) => {
    const value = metaSection.fields.find((field) => field.key === key)?.value;
    if (!value) throw new Error(`${file}: "## Meta" has no "${key}:" line`);
    return textOf(value);
  };
  return {
    meta: { title: metaText("Title"), description: metaText("Meta description") },
    sections: sections.filter((section) => section !== metaSection),
  };
}

/**
 * Reads `docs/messaging/pages/<name>.md` for a route loader. Loaders run only in the pre-render,
 * so this file and the markdown tools never reach the browser (site-stack 5).
 */
export function loadCopy(name: string, options: CopyOptions = {}): CopyPage {
  if (!PAGE_NAME.test(name)) throw new Error(`"${name}" isn't a copy file name`);
  const file = `pages/${name}.md`;
  return parseCopy(readFileSync(resolve("docs/messaging", file), "utf-8"), file, {
    claims: loadClaimsRegister(),
    blockOpen: import.meta.env.MODE === "production",
    ...options,
  });
}

const ARTICLE_FILE = /^articles\/[a-z0-9]+(-[a-z0-9]+)*\/[a-z0-9]+(-[a-z0-9]+)*\.md$/;

/**
 * The drafts end with `[Book a demo](#)`: a bare "#" is the demo call, so point it at the demo page
 * with its site-wide label (W-0091). A bare "#" on any other words is a broken link and fails.
 */
function pointDemoLinks(nodes: readonly CopyNode[], file: string): CopyNode[] {
  return nodes.map((node) => {
    if (typeof node === "string") return node;
    if (node.tag === "a" && node.href === "#") {
      if (textOf(node.children).toLowerCase() !== "book a demo") {
        throw new Error(`${file}: "${textOf(node.children)}" links to "#"`);
      }
      return { ...node, href: DEMO_PATH, children: ["Book a Demo"] };
    }
    return { ...node, children: pointDemoLinks(node.children, file) };
  });
}

/**
 * Reads an article draft for its page (sitemap 5e, W-0112): everything under the `---` line, split
 * at its `##` headings. The opening, above the first heading, comes first with heading "".
 * Postcondition: notes stripped, claims applied as in a copy file (copyTags.server.ts, so an open
 * tag fails the production build), only allowed elements and safe links left; throws naming the file.
 */
export function parseArticle(
  markdown: string,
  file: string,
  options: Pick<CopyOptions, "claims" | "blockOpen"> = {},
): CopySection[] {
  const text = markdown.replaceAll("\r\n", "\n");
  const rule = text.indexOf("\n---\n");
  if (rule < 0) throw new Error(`${file}: no "---" line under the draft's notes`);
  const tree = processor.parse(text.slice(rule + 5));
  stripNotes(tree, file);
  applyClaimTags(tree, {
    claims: options.claims ?? new Map(),
    blockOpen: options.blockOpen ?? false,
    file,
  });
  const blocks = pointDemoLinks(toCopyNodes(processor.runSync(tree).children, "root", file), file);
  const sections: CopySection[] = [{ heading: "", fields: [], blocks: [] }];
  for (const block of blocks) {
    if (typeof block !== "string" && block.tag === "h2") {
      sections.push({ heading: textOf(block.children).trim(), fields: [], blocks: [] });
    } else {
      sections.at(-1)?.blocks.push(block);
    }
  }
  if (sections[0]?.blocks.length === 0) throw new Error(`${file}: no opening above the first ##`);
  return sections;
}

/** Reads an article draft, such as `articles/netsuite/article-1-access-model-v3.md`, in the pre-render. */
export function loadArticle(path: string): CopySection[] {
  if (!ARTICLE_FILE.test(path)) throw new Error(`"${path}" isn't an article file`);
  return parseArticle(readFileSync(resolve(path), "utf-8"), path, {
    claims: loadClaimsRegister(),
    blockOpen: import.meta.env.MODE === "production",
  });
}
