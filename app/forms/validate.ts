import { z } from "zod";

import { findReadySystem } from "../content/systems";

// No eval: zod's speed-up builds parsers with new Function, which the site's CSP (no
// 'unsafe-eval', W-0300) blocks; even its caught probe is reported as a policy violation.
z.config({ jitless: true });

/**
 * Field checks shared by the site's forms (docs/forms.md section 4), as zod schemas (W-0215). The
 * form runs them for instant errors; the server function will run the same schemas again, and its
 * answer is the one that counts (standards 5.1). zod's own length and email checks are not used:
 * its lengths count UTF-16 units and its email pattern is not ours, so the Unicode rules
 * (standards 5.12) and the email pattern (standards 5.8) stay written here as refinements.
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
 * Line breaks and control characters: C0 controls (tab, line feed, and carriage return included),
 * delete, C1 controls, and the Unicode line and paragraph separators. Text with them could add an
 * email header or forge a line in a CRM note or export (assessment Finding 4). Built from code
 * points, like HIDDEN_CHARACTERS.
 */
const CONTROL_RANGES: readonly (readonly [number, number])[] = [
  [0x0000, 0x001f],
  [0x007f, 0x009f],
  [0x2028, 0x2029],
];
const CONTROL_CHARACTERS = new RegExp(
  `[${CONTROL_RANGES.map(([from, to]) => `${String.fromCharCode(from)}-${String.fromCharCode(to)}`).join("")}]`,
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

/** Text trimmed and normalized to NFC before any refinement runs (standards 5.12). */
const cleanText = () => z.string().normalize("NFC").trim();

/** Plain text of 1 to `max` characters with no hidden characters, line breaks, or controls. */
export function plainText(max: number) {
  return cleanText()
    .refine((text) => length(text) >= 1 && length(text) <= max)
    .refine((text) => !HIDDEN_CHARACTERS.test(text))
    .refine((text) => !CONTROL_CHARACTERS.test(text));
}

/** A work email: any domain, at most 254 characters, the domain lowercased (docs/forms.md section 4). */
export function workEmail() {
  return cleanText()
    .refine((email) => length(email) <= 254)
    .regex(EMAIL)
    .transform((email) => {
      const at = email.lastIndexOf("@");
      return `${email.slice(0, at)}@${email.slice(at + 1).toLowerCase()}`;
    });
}

/** True for plain text that passes plainText. */
export function isPlainText(value: string, max: number): boolean {
  return plainText(max).safeParse(value).success;
}

/** True for a work email (see workEmail). */
export function isEmail(value: string): boolean {
  return workEmail().safeParse(value).success;
}

/**
 * A form's fields and their schemas, by the field's name in the form. A field is a string, or for
 * an optional box missing when it's left unticked.
 */
export type FormSchema = z.ZodObject<
  Record<string, z.ZodType<string, string> | z.ZodType<string | undefined, string | undefined>>
>;

/** An optional, unticked box: absent when left unticked, "yes" when ticked; nothing else passes. */
export function optionalBox() {
  return z.literal("yes").optional();
}

/** A Ready system's code from app/content/systems.ts, the only value a system dropdown sends (W-0159). */
export function readySystemCode() {
  return z.string().refine((code) => findReadySystem(code) !== undefined);
}

/** The Demo form's fields and their rules (docs/forms.md sections 1 and 4). */
export const DEMO_REQUEST_RULES = z.object({
  name: plainText(100),
  email: workEmail(),
  company: plainText(120),
  system: readySystemCode(),
}) satisfies FormSchema;

/** The Starter Pack form's fields and their rules: the four, then the optional boxes (forms.md sections 1 and 4). */
export const STARTER_PACK_RULES = z.object({
  name: plainText(100),
  email: workEmail(),
  company: plainText(120),
  system: readySystemCode(),
  checklist: optionalBox(),
  sampleReview: optionalBox(),
  sampleReport: optionalBox(),
  updates: optionalBox(),
}) satisfies FormSchema;

/** The Talk to an Auditor form's fields and their rules; the system is typed in (docs/forms.md sections 1 and 4). */
export const AUDITOR_CALL_RULES = z.object({
  name: plainText(100),
  email: workEmail(),
  company: plainText(120),
  system: plainText(200),
}) satisfies FormSchema;

/** The Request a System form's fields and their rules (docs/forms.md sections 1 and 4). */
export const SYSTEM_REQUEST_RULES = z.object({
  name: plainText(100),
  email: workEmail(),
  company: plainText(120),
  system: plainText(200),
}) satisfies FormSchema;

/** The Partners form's fields and their rules (docs/forms.md sections 1 and 4). */
export const PARTNER_REQUEST_RULES = z.object({
  name: plainText(100),
  email: workEmail(),
  firm: plainText(120),
  systems: plainText(200),
}) satisfies FormSchema;

/** The Trust Center's document request fields and their rules (docs/forms.md sections 1 and 4). */
export const SECURITY_DOCUMENTS_RULES = z.object({
  name: plainText(100),
  email: workEmail(),
  company: plainText(120),
  documents: plainText(200),
}) satisfies FormSchema;

/** The honeypot's name: a field people never see, which a bot fills in (docs/forms.md section 7). */
export const HONEYPOT = "website";

/** The field the Turnstile widget adds to its form, holding the bot check token (W-0266). */
export const BOT_CHECK_FIELD = "cf-turnstile-response";

/**
 * The names of the fields that fail their rule, in the rules' order. A missing value fails. The honeypot is not checked here: a filled one is answered as a success and saved as
 * spam by the server (docs/forms.md section 5).
 * Postcondition: an empty list means every field passed.
 */
export function invalidFields(rules: FormSchema, values: FieldValues): string[] {
  return checkFields(rules, values).failing;
}

/**
 * The rules' answer in full: the failing field names, as invalidFields gives them, and when none
 * fail, the cleaned values the server saves (trimmed, NFC, the email domain lowercased; an unticked
 * box left out), never the raw ones (standards 5.12).
 * Postcondition: data is empty unless failing is.
 */
export function checkFields(
  rules: FormSchema,
  values: FieldValues,
): { failing: string[]; data: FieldValues } {
  const result = rules.safeParse(values);
  if (result.success) {
    const data = Object.entries(result.data).flatMap(([name, value]) =>
      typeof value === "string" ? [[name, value] as const] : [],
    );
    return { failing: [], data: Object.fromEntries(data) };
  }
  const failing = new Set(result.error.issues.map((issue) => issue.path[0]));
  return { failing: Object.keys(rules.shape).filter((name) => failing.has(name)), data: {} };
}
