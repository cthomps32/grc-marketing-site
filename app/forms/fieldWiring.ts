/**
 * The wiring every site form shares between a field and its words (standards 3.17): the ids of
 * its hint and error lines, and the aria-describedby string that links them. Kept in one place
 * so CopyForm and UploadForm name and link them the same way.
 */

/** A text box's or dropdown's shared look, from the canvas form; the border color shows an error. */
export const CONTROL =
  "min-h-tap-48 w-full rounded-btn border bg-white px-14 py-12 text-body text-ink focus-visible:outline-offset-2";

/** The id of a field's hint line. */
export function hintId(fieldId: string): string {
  return `${fieldId}-hint`;
}

/** The id of a field's error line. */
export function errorId(fieldId: string): string {
  return `${fieldId}-error`;
}

/**
 * The ids that describe a field, joined in order; a skipped id is false, "" or undefined.
 * Postcondition: undefined when none apply, so React leaves the attribute off.
 */
export function describedBy(...ids: readonly (string | false | undefined)[]): string | undefined {
  return ids.filter(Boolean).join(" ") || undefined;
}
