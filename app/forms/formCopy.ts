import type { CopyNode, CopySection } from "../content/copyTree";
import { getFields, textOf } from "../content/copyTree";

/** One field's words, as the copy file gives them. */
export interface FieldCopy {
  label: string;
  /** The line under the field, which may hold a link (Demo's design partner note). */
  hint?: CopyNode[];
  /** A dropdown's choices, from its `Options:` line split at each "; ". */
  options?: string[];
  /** A dropdown's empty first choice, such as "Pick one". */
  placeholder?: string;
}

/** A group of optional, unticked boxes under its legend, such as Starter Pack's extras. */
export interface CheckboxCopy {
  legend: string;
  /** Each box's label, which may hold open tags such as [Company]. */
  boxes: CopyNode[][];
}

/** Every word a form shows, read from its section of a copy file. */
export interface FormCopy {
  fields: FieldCopy[];
  /** The optional boxes after the fields, or null for a form with none. */
  checkboxes: CheckboxCopy | null;
  /** The submit button's label. */
  submit: string;
  /** The privacy line under the button, with its link. */
  privacy: CopyNode[];
  /** A paragraph before the fields, such as the Trust Center's, or null when there is none. */
  intro: CopyNode[] | null;
  /**
   * Each message by its key: a field's label, or Summary, Sending, Too many requests, Server
   * error, Bot check failed, Bot check running.
   */
  messages: Readonly<Record<string, CopyNode[]>>;
}

/** The heading over a form's message list in its copy file. */
export const MESSAGES_HEADING = "Form Messages";

/** Splits a `Key: message` list item into its key and the message's copy. */
function splitMessage(item: CopyNode): [string, CopyNode[]] {
  if (typeof item === "string" || item.tag !== "li") throw new Error("Expected a list item");
  const [first, ...rest] = item.children;
  const colon = typeof first === "string" ? first.indexOf(": ") : -1;
  if (typeof first !== "string" || colon < 1) {
    throw new Error(`Form message "${textOf(item.children)}" needs a "Key: message" shape`);
  }
  return [first.slice(0, colon), [first.slice(colon + 2), ...rest]];
}

/** The latest field, for a line that belongs to the `Label:` before it. */
function lastField(fields: FieldCopy[], section: CopySection, key: string): FieldCopy {
  const last = fields.at(-1);
  if (!last) throw new Error(`"## ${section.heading}": a ${key} comes before any Label`);
  return last;
}

/**
 * Reads a form's copy: each `Label:` line with the `Hint:`, `Placeholder:`, and `Options:` lines
 * after it, any `Group:` line with its `Checkbox:` lines, the one `Button:` line, the first paragraph after that line as the privacy line (so a
 * section can open with its own intro, as the Trust Center's Request Documents does), and the list
 * under `### Form Messages`.
 * Precondition: the section holds those parts; throws naming the section when one is missing.
 */
export function readFormCopy(section: CopySection): FormCopy {
  const fields: FieldCopy[] = [];
  for (const { key, value } of section.fields) {
    if (key === "Label") fields.push({ label: textOf(value) });
    if (key === "Hint") lastField(fields, section, key).hint = value;
    if (key === "Placeholder") lastField(fields, section, key).placeholder = textOf(value);
    if (key === "Options") lastField(fields, section, key).options = textOf(value).split("; ");
  }
  const boxes = getFields(section, "Checkbox");
  const [legend, ...extraLegends] = getFields(section, "Group").map(textOf);
  if (extraLegends.length > 0 || boxes.length > 0 !== (legend !== undefined)) {
    throw new Error(
      `"## ${section.heading}" needs one Group line exactly when it has Checkbox lines`,
    );
  }
  const buttons = getFields(section, "Button").map(textOf);
  const [submit] = buttons;
  if (buttons.length !== 1 || submit === undefined) {
    throw new Error(`"## ${section.heading}" needs exactly one Button line`);
  }
  const headingAt = section.blocks.findIndex(
    (block) =>
      typeof block !== "string" &&
      block.tag === "h3" &&
      textOf(block.children) === MESSAGES_HEADING,
  );
  const list = section.blocks[headingAt + 1];
  if (headingAt < 0 || list === undefined || typeof list === "string" || list.tag !== "ul") {
    throw new Error(`"## ${section.heading}" needs a ### ${MESSAGES_HEADING} list`);
  }
  // The button line's place; a line with no place counts from the top.
  const buttonAt = section.fields.find((field) => field.key === "Button")?.at ?? 0;
  const privacy = section.blocks.find(
    (block, index) => index >= buttonAt && typeof block !== "string" && block.tag === "p",
  );
  if (privacy === undefined || typeof privacy === "string") {
    throw new Error(`"## ${section.heading}" needs a privacy line after its Button line`);
  }
  const intro = section.blocks.find(
    (block, index) => index < buttonAt && typeof block !== "string" && block.tag === "p",
  );
  return {
    fields,
    checkboxes: legend === undefined ? null : { legend, boxes },
    submit,
    privacy: privacy.children,
    intro: intro === undefined || typeof intro === "string" ? null : intro.children,
    messages: Object.fromEntries(list.children.map(splitMessage)),
  };
}
