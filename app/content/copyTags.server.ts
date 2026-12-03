import type { Emphasis, Nodes, Paragraph, Parents, PhrasingContent, Root, Text } from "mdast";

import type { ClaimStatus } from "./claims.server";

/** Any square-bracket text left after links are parsed: a claim tag or a placeholder (Connor, W-0186). */
const BRACKET = /\[([^\]\n]+)\]/;
const CLAIM_TAG = /^LAUNCH CHECK (C-[0-9]{4})$/;
/** Stand-ins used while searching a paragraph's text: a marked tag, and any other inline element. */
const MARK_CHAR = "\u0001";
const ELEMENT_CHAR = "\u0000";
const TRAILING_TAGS = new RegExp(`(?:\\s*(?:\\[[^\\]\\n]+\\]|${MARK_CHAR}))*\\s*$`);

export interface TagOptions {
  claims: ReadonlyMap<string, ClaimStatus>;
  /** True for the production build: anything still open fails it (L-008, ban 27). */
  blockOpen: boolean;
  file: string;
}

interface FoundTag {
  /** Root first, the text's own parent last. */
  ancestors: Parents[];
  text: Text;
  start: number;
  end: number;
  label: string;
}

const isMark = (node: Nodes): boolean => node.type === "emphasis" && node.data?.hName === "mark";

function findTag(node: Nodes, ancestors: Parents[]): FoundTag | undefined {
  if (isMark(node)) return undefined;
  if (node.type === "text") {
    const match = BRACKET.exec(node.value);
    const label = match?.[1];
    if (!match || label === undefined) return undefined;
    const parents = ancestors;
    return {
      ancestors: parents,
      text: node,
      start: match.index,
      end: match.index + match[0].length,
      label,
    };
  }
  if (!("children" in node)) return undefined;
  for (const child of node.children) {
    const found = findTag(child, [...ancestors, node]);
    if (found) return found;
  }
  return undefined;
}

function plainText(node: Nodes): string {
  if (node.type === "text") return node.value;
  return "children" in node ? node.children.map(plainText).join("") : "";
}

function removeFrom(parent: Parents, child: Nodes): void {
  // reason: every mdast parent's children array accepts removal of its own child
  const children = parent.children as Nodes[];
  children.splice(children.indexOf(child), 1);
}

/** Proven: the tag goes, the claim ships. */
function dropTag({ text, start, end }: FoundTag): void {
  const before = text.value.slice(0, start).trimEnd();
  const after = text.value.slice(end);
  text.value = before === "" ? after.trimStart() : before + after;
}

/** Open: the tag shows highlighted in place, and isn't found again. */
function markTag({ ancestors, text, start, end, label }: FoundTag): void {
  const parent = ancestors.at(-1);
  if (!parent) return;
  const mark: Emphasis = {
    type: "emphasis",
    data: { hName: "mark" },
    children: [{ type: "text", value: label }],
  };
  const before: Text = { type: "text", value: text.value.slice(0, start) };
  const after: Text = { type: "text", value: text.value.slice(end) };
  const pieces = [before, mark, after].filter(
    (piece) => piece.type !== "text" || piece.value !== "",
  );
  // reason: a text node's parent always holds phrasing content
  (parent.children as PhrasingContent[]).splice(
    parent.children.indexOf(text as never),
    1,
    ...pieces,
  );
}

/** Removes a heading and everything under it, up to the next heading at its level or above. */
function dropSection(root: Root, headingIndex: number): void {
  const heading = root.children[headingIndex];
  const depth = Math.max(heading?.type === "heading" ? heading.depth : 2, 2);
  let end = headingIndex + 1;
  while (end < root.children.length) {
    const node = root.children[end];
    if (node?.type === "heading" && node.depth <= depth) break;
    end += 1;
  }
  root.children.splice(headingIndex, end - headingIndex);
}

interface Spot {
  child: number;
  offset: number;
  /** A character inside bold text or a link, after its first: a cut can't start there. */
  inside?: boolean;
}

const TAGS = new RegExp(BRACKET.source, "g");
const lastSentenceEnd = (text: string): number =>
  Math.max(...[...text.matchAll(/[.!?]\s/g)].map((match) => match.index), -1);

/**
 * Removes the sentence a tag belongs to from its paragraph: back to the previous sentence end, and
 * forward to the sentence's own end when the tag sits mid-sentence. Inline elements (bold, links)
 * are kept or removed whole.
 */
function dropSentence(paragraph: Paragraph, found: FoundTag): void {
  const kids = paragraph.children;
  const holderIndex = found.ancestors.indexOf(paragraph) + 1;
  const holder = (found.ancestors[holderIndex] ?? found.text) as PhrasingContent;
  const k = kids.indexOf(holder);
  const holderIsText = holder === found.text;

  // The paragraph's text before the tag, with where each character sits; a mark is one character.
  let prefix = "";
  const spots: Spot[] = [];
  kids.slice(0, k).forEach((kid, child) => {
    if (kid.type === "text") {
      for (let offset = 0; offset < kid.value.length; offset += 1) spots.push({ child, offset });
      prefix += kid.value;
    } else {
      const text = isMark(kid) ? MARK_CHAR : plainText(kid) || ELEMENT_CHAR;
      for (let offset = 0; offset < text.length; offset += 1)
        spots.push({ child, offset: 0, inside: offset > 0 });
      prefix += text;
    }
  });
  if (holderIsText) {
    for (let offset = 0; offset < found.start; offset += 1) spots.push({ child: k, offset });
    prefix += found.text.value.slice(0, found.start);
  }
  spots.push({ child: k, offset: holderIsText ? found.start : 0 });

  const body = prefix.replace(TRAILING_TAGS, "");
  let endsSentence: boolean;
  let boundary: number;
  if (holderIsText) {
    // "Claim. [TAG]": the punctuation before the tag ends the claim itself, not the sentence before.
    endsSentence = body === "" || /[.!?]$/.test(body);
    boundary = lastSentenceEnd(endsSentence ? body.slice(0, -1) : body);
  } else {
    // "**Claim [TAG].**": the claim starts after the last sentence end before the element.
    endsSentence = /[.!?]$/.test(plainText(holder).replace(TAGS, "").trim());
    boundary = /[.!?]$/.test(body) ? body.length - 1 : lastSentenceEnd(body);
  }
  const start = spots[boundary + 1] ?? { child: k, offset: 0 };
  const from: Spot = start.inside ? { child: start.child + 1, offset: 0 } : start;

  // A tag inside bold text or a link takes that element whole; the next child is kept.
  let to: Spot = { child: k, offset: holderIsText ? found.end : 0 };
  if (!endsSentence) {
    // Mid-sentence: the sentence runs on to its own end, which may sit in a later text node.
    to = { child: kids.length, offset: 0 };
    for (let child = k; child < kids.length; child += 1) {
      const kid = kids[child];
      if (kid?.type !== "text") continue;
      const startAt = child === k ? found.end : 0;
      const sentenceEnd = /[.!?]/.exec(kid.value.slice(startAt));
      if (sentenceEnd) {
        to = { child, offset: startAt + sentenceEnd.index + 1 };
        break;
      }
    }
  }

  const kept: PhrasingContent[] = [];
  kids.forEach((kid, child) => {
    if (child < from.child || child > to.child) kept.push(kid);
    else if (kid.type === "text") {
      const head = child === from.child ? kid.value.slice(0, from.offset) : "";
      const tail = child === to.child ? kid.value.slice(to.offset) : "";
      if (head + tail !== "") kept.push({ ...kid, value: head + tail });
    }
  });
  // Text left on both sides of the cut joins into one piece.
  for (let index = kept.length - 1; index > 0; index -= 1) {
    const left = kept[index - 1];
    const right = kept[index];
    if (left?.type === "text" && right?.type === "text") {
      left.value += right.value;
      kept.splice(index, 1);
    }
  }
  const first = kept[0];
  if (first?.type === "text") first.value = first.value.trimStart();
  const last = kept.at(-1);
  if (last?.type === "text") last.value = last.value.trimEnd();
  paragraph.children = kept;
}

/** Cut: the smallest piece holding the claim goes (Connor, W-0186). */
function cutClaim(root: Root, found: FoundTag): void {
  const { ancestors } = found;
  const rowIndex = ancestors.findLastIndex((node) => node.type === "tableRow");
  const itemIndex = ancestors.findLastIndex((node) => node.type === "listItem");
  const blockIndex = ancestors.findLastIndex(
    (node) => node.type === "paragraph" || node.type === "heading",
  );
  const pick = (index: number): Parents => {
    const node = ancestors[index];
    if (!node) throw new Error(`${String(index)} is outside the tag's ancestors`);
    return node;
  };

  if (rowIndex > 0) {
    removeFrom(pick(rowIndex - 1), pick(rowIndex));
  } else if (itemIndex > 0) {
    const list = pick(itemIndex - 1);
    removeFrom(list, pick(itemIndex));
    if (list.children.length === 0 && itemIndex > 1) removeFrom(pick(itemIndex - 2), list);
  } else if (blockIndex > 0) {
    const block = pick(blockIndex);
    const topIndex = root.children.indexOf(pick(1) as never);
    const standalone = plainText(block).replace(TAGS, "").trim() === "";
    if (block.type === "heading") dropSection(root, topIndex);
    else if (block.type === "paragraph" && standalone) {
      // A tag on its own claims the whole section it sits in.
      const headingIndex = root.children.findLastIndex(
        (node, index) => index <= topIndex && node.type === "heading",
      );
      if (headingIndex >= 0) dropSection(root, headingIndex);
      else removeFrom(pick(blockIndex - 1), block);
    } else if (block.type === "paragraph") {
      dropSentence(block, found);
      if (plainText(block).trim() === "") removeFrom(pick(blockIndex - 1), block);
    }
  } else {
    dropTag(found);
  }
}

/**
 * Applies the claims register and the placeholder rule to a parsed copy file (content-pipeline
 * section 3, W-0159, W-0186): a proven claim loses its tag, a cut claim loses its smallest piece,
 * and an open claim or any other bracket text is highlighted. In the production build anything
 * open throws, listing every one, so the build fails (L-008).
 * Precondition: fenced notes are already stripped and slots filled.
 */
export function applyClaimTags(root: Root, { claims, blockOpen, file }: TagOptions): void {
  for (let found = findTag(root, []); found; found = findTag(root, [])) {
    const id = CLAIM_TAG.exec(found.label)?.[1];
    const status = id === undefined ? "open" : claims.get(id);
    if (status === undefined) throw new Error(`${file}: ${found.label} isn't in claims.md`);
    if (status === "proven") dropTag(found);
    else if (status === "cut") cutClaim(root, found);
    else markTag(found);
  }
  // Counted after every cut, so an open tag in a sentence that was cut doesn't block the build.
  const open: string[] = [];
  const collectMarks = (node: Nodes): void => {
    if (isMark(node)) open.push(`[${plainText(node)}]`);
    else if ("children" in node) node.children.forEach(collectMarks);
  };
  collectMarks(root);
  if (blockOpen && open.length > 0) {
    throw new Error(`${file}: still open, so it can't ship: ${open.join(", ")}`);
  }
}
