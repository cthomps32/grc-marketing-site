/**
 * What a visitor's confirmation email may carry (docs/messaging/confirmation-emails.md, W-0256).
 * A stranger can type anyone's address into a form, so a confirmation reaches whoever that is from
 * our real domain. It must carry no text the sender chose: only the checked address, a first name
 * that is plainly a name, and a system name from our own list (security assessment Finding 1).
 */
import { findReadySystem } from "../content/systems";
import type { FormId } from "./submit";
import type { FieldValues } from "./validate";

/** The longest first name a greeting uses; a longer one gets the generic greeting. */
const MAX_FIRST_NAME = 50;

/**
 * A first name: letters in any script (with their accent marks), joined by single hyphens or
 * apostrophes, such as Mary-Jo or O'Brien. No digits, dots, slashes, or at signs, so it can't
 * hold a link or an address. Anchored, with no nested open-ended repeats (standards 5.8).
 */
const FIRST_NAME = /^[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*$/u;

/**
 * The confirming forms whose system field is a Ready system code (the dropdown), never typed text.
 * Starter Pack has the dropdown too but sends no confirmation (docs/forms.md section 6).
 */
const READY_SYSTEM_FORMS: ReadonlySet<FormId> = new Set(["demo"]);

/** The confirmation's details, the only values the mailer's confirm receives. */
export interface ConfirmationDetails {
  /** The checked work email (validate.ts workEmail): the one visitor value allowed in a header. */
  to: string;
  /** Absent when the name isn't plainly a name; the email then says "Hi there,". */
  firstName?: string;
  /** A Ready system's full name from app/content/systems.ts; absent when the form has none. */
  systemName?: string;
}

/**
 * The first word of a name, when it is plainly a first name (FIRST_NAME, at most MAX_FIRST_NAME
 * characters); otherwise undefined. Precondition: name has passed the form's rules.
 */
export function firstNameOf(name: string): string | undefined {
  const first = name.trim().split(/\s+/u)[0] ?? "";
  if (Array.from(first).length > MAX_FIRST_NAME) return undefined;
  return FIRST_NAME.test(first) ? first : undefined;
}

/**
 * The confirmation's details from a request's cleaned values.
 * Precondition: values passed the form's rules (handleForm's checkFields).
 * Postcondition: holds no visitor text but the address and a plain first name. Throws when the
 * email is missing, which the rules never let through (standards 3.10).
 */
export function confirmationFor(formId: FormId, values: FieldValues): ConfirmationDetails {
  const to = values.email;
  if (to === undefined || to === "") throw new Error("A confirmation needs the checked email.");
  const details: ConfirmationDetails = { to };
  const firstName = firstNameOf(values.name ?? "");
  if (firstName !== undefined) details.firstName = firstName;
  if (READY_SYSTEM_FORMS.has(formId)) {
    const system = findReadySystem(values.system ?? "");
    if (system !== undefined) details.systemName = system.name;
  }
  return details;
}
