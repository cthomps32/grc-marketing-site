/**
 * Field checks shared by the site's forms (docs/forms.md section 4), written by hand for now:
 * zod waits on Connor's research (W-0212). The form runs them for instant errors; the server
 * function will run the same file again, and its answer is the one that counts (standards 5.1).
 */

/** A form's field values as the browser sends them: every value a string. */
export type FieldValues = Readonly<Record<string, string>>;

/**
 * Invisible and direction-changing characters, which can disguise a name (standards 5.12): zero
 * width and direction marks, bidirectional embeddings and overrides, word joiners and isolates, and
 * the byte order mark. Built from code points so the source holds no invisible characters.
 */
const HIDDEN_RANGES: readonly (readonly [number, number])[] = [
  [0x200b, 0x200f],
  [0x202a, 0x202e],
  [0x2060, 0x2069],
  [0xfeff, 0xfeff],
];
const HIDDEN_CHARACTERS = new RegExp(
  `[${HIDDEN_RANGES.map(([from, to]) => `${String.fromCharCode(from)}-${String.fromCharCode(to)}`).join("")}]`,
);

/**
 * An email address: a local part, an at sign, and two or more dot-separated domain labels, each
 * starting and ending with a letter or digit. Anchored, with bounded label lengths and no nested
 * open-ended repeats, so it can't backtrack badly (standards 5.8). Any domain is accepted (Q-15 A).
 */
const EMAIL =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

/** Text trimmed and normalized to NFC once, before any check (standards 5.12). */
export function clean(value: string): string {
  return value.normalize("NFC").trim();
}

/** Length in characters (code points), not UTF-16 units, so limits match the database (standards 5.12). */
const length = (value: string) => Array.from(value).length;

/** True for plain text of 1 to `max` characters with no hidden characters. */
export function isPlainText(value: string, max: number): boolean {
  const text = clean(value);
  return length(text) >= 1 && length(text) <= max && !HIDDEN_CHARACTERS.test(text);
}

/** True for a work email: any domain, at most 254 characters (docs/forms.md section 4). */
export function isEmail(value: string): boolean {
  const email = clean(value);
  return length(email) <= 254 && EMAIL.test(email);
}

/** One field's rule, by the field's name in the form. */
export type FieldRule = (value: string) => boolean;

/** The Request a System form's fields and their rules (docs/forms.md sections 1 and 4). */
export const SYSTEM_REQUEST_RULES = {
  name: (value) => isPlainText(value, 100),
  email: isEmail,
  company: (value) => isPlainText(value, 120),
  system: (value) => isPlainText(value, 200),
} as const satisfies Record<string, FieldRule>;

/** The honeypot's name: a field people never see, which a bot fills in (docs/forms.md section 7). */
export const HONEYPOT = "website";

/**
 * The names of the fields that fail their rule, in the rules' order. A missing value counts as
 * empty. The honeypot is not checked here: a filled one is answered as a success and saved as
 * spam by the server (docs/forms.md section 5).
 * Postcondition: an empty list means every field passed.
 */
export function invalidFields(
  rules: Readonly<Record<string, FieldRule>>,
  values: FieldValues,
): string[] {
  return Object.entries(rules)
    .filter(([name, rule]) => !rule(values[name] ?? ""))
    .map(([name]) => name);
}
