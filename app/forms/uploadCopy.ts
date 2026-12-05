import type { CopyNode, CopyPage, CopySection } from "../content/copyTree";
import { getBlock, getField, getFields, getLists, getSection, textOf } from "../content/copyTree";

/**
 * The runtime slots in starter-pack-upload.md. The loader fills each [slot] with its {slot} form,
 * so the build doesn't read it as an open tag, and the page puts the real value in (fillSlots).
 */
export const UPLOAD_SLOTS = ["system name", "company", "file name", "percent", "column list"];

/** The loader's fill: each [slot] becomes {slot}. */
export const UPLOAD_SLOT_FILL: Readonly<Record<string, string>> = Object.fromEntries(
  UPLOAD_SLOTS.map((slot) => [slot, `{${slot}}`]),
);

/** Puts each value into its {slot} in every text node, leaving the input unchanged. */
export function fillSlots(
  nodes: readonly CopyNode[],
  values: Readonly<Record<string, string>>,
): CopyNode[] {
  return nodes.map((node) => {
    if (typeof node !== "string") return { ...node, children: fillSlots(node.children, values) };
    return Object.entries(values).reduce(
      (text, [slot, value]) => text.replaceAll(`{${slot}}`, value),
      node,
    );
  });
}

/** A page state with a headline: Success and the three link states. */
export interface UploadState {
  heading: CopyNode[];
  paragraphs: CopyNode[][];
}

/** Every word the upload page shows, by state (docs/messaging/pages/starter-pack-upload.md). */
export interface UploadCopy {
  checking: CopyNode[];
  form: {
    heading: CopyNode[];
    intro: CopyNode[];
    nameLabel: string;
    nameHint: CopyNode[];
    reportsLabel: string;
    reportsHint: CopyNode[];
    terms: CopyNode[];
    submit: string;
    privacy: CopyNode[];
    /** By key: Your name, Reports, Terms box, Summary, Required. */
    errors: Readonly<Record<string, CopyNode[]>>;
  };
  uploading: { progress: CopyNode[]; checkingFiles: CopyNode[] };
  /** By key: Wrong file type, Too large, Missing columns, Too many files, Malware found, Upload failed. */
  problems: Readonly<Record<string, CopyNode[]>>;
  success: UploadState;
  expired: UploadState;
  used: UploadState;
  invalid: UploadState;
  tooManyTries: CopyNode[];
  serverError: CopyNode[];
  noJavaScript: CopyNode[];
}

/** The section's paragraphs, in order. */
function paragraphs(section: CopySection): CopyNode[][] {
  return section.blocks.flatMap((block) =>
    typeof block !== "string" && block.tag === "p" ? [block.children] : [],
  );
}

function state(section: CopySection): UploadState {
  return { heading: getBlock(section, "h1"), paragraphs: paragraphs(section) };
}

/** A `Key: message` list item, split. */
function splitKeyed(item: CopyNode): [string, CopyNode[]] {
  if (typeof item === "string" || item.tag !== "li") throw new Error("Expected a list item");
  const [first, ...rest] = item.children;
  const colon = typeof first === "string" ? first.indexOf(": ") : -1;
  if (typeof first !== "string" || colon < 1) {
    throw new Error(`Upload error "${textOf(item.children)}" needs a "Key: message" shape`);
  }
  return [first.slice(0, colon), [first.slice(colon + 2), ...rest]];
}

/** A `**Key:** message` list item, split. */
function splitBoldKeyed(item: CopyNode): [string, CopyNode[]] {
  if (typeof item === "string" || item.tag !== "li") throw new Error("Expected a list item");
  const [title, first, ...rest] = item.children;
  if (title === undefined || typeof title === "string" || title.tag !== "strong") {
    throw new Error(`File problem "${textOf(item.children)}" needs a bold "Key:" first`);
  }
  const lead = typeof first === "string" ? [first.trimStart()] : [];
  const after = typeof first === "string" || first === undefined ? rest : [first, ...rest];
  return [textOf(title.children).replace(/:$/, ""), [...lead, ...after]];
}

/** The single paragraph of a message-only section, such as Too Many Tries. */
function only(section: CopySection): CopyNode[] {
  return getBlock(section, "p");
}

/**
 * Reads the upload page's copy into its states. Precondition: the file follows
 * starter-pack-upload.md's layout; throws naming the part that's missing, so a drift fails the build.
 */
export function readUploadCopy(copy: CopyPage): UploadCopy {
  const form = getSection(copy, "Upload Form");
  const [nameLabel, reportsLabel] = getFields(form, "Label").map(textOf);
  const [nameHint, reportsHint] = getFields(form, "Hint");
  const [intro, privacy] = paragraphs(form);
  const [errorList] = getLists(form);
  if (
    !nameLabel ||
    !reportsLabel ||
    !nameHint ||
    !reportsHint ||
    !intro ||
    !privacy ||
    !errorList
  ) {
    throw new Error(
      '"## Upload Form" needs two Label and Hint lines, two paragraphs, and its errors',
    );
  }
  const uploading = paragraphs(getSection(copy, "Uploading State"));
  const [progress, checkingFiles] = uploading;
  if (!progress || !checkingFiles) throw new Error('"## Uploading State" needs two paragraphs');
  const [problemList] = getLists(getSection(copy, "File Problems"));
  if (!problemList) throw new Error('"## File Problems" needs its list');
  return {
    checking: only(getSection(copy, "Checking State")),
    form: {
      heading: getBlock(form, "h1"),
      intro,
      nameLabel,
      nameHint,
      reportsLabel,
      reportsHint,
      terms: getField(form, "Checkbox"),
      submit: textOf(getField(form, "Button")),
      privacy,
      errors: Object.fromEntries(errorList.map(splitKeyed)),
    },
    uploading: { progress, checkingFiles },
    problems: Object.fromEntries(problemList.map(splitBoldKeyed)),
    success: state(getSection(copy, "Success")),
    expired: state(getSection(copy, "Link Expired")),
    used: state(getSection(copy, "Link Already Used")),
    invalid: state(getSection(copy, "Link Not Recognized")),
    tooManyTries: only(getSection(copy, "Too Many Tries")),
    serverError: only(getSection(copy, "Server Error")),
    noJavaScript: only(getSection(copy, "No JavaScript")),
  };
}

/** A keyed message, or a clear failure naming the missing key. */
export function keyed(messages: Readonly<Record<string, CopyNode[]>>, key: string): CopyNode[] {
  const nodes = messages[key];
  if (!nodes) throw new Error(`The upload copy has no "${key}:" message`);
  return nodes;
}
