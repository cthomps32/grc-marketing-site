/**
 * The http version of the form adapter (docs/forms.md sections 2 and 3): posts a form's values as
 * JSON to its server function and maps the answer to the one result shape pages know. submit.ts
 * uses it once FORMS_ADAPTER is "http".
 */
import type { FormId, SubmitResult } from "./submit";
import { formAction, THANK_YOU_PATHS, THANK_YOU_STARTER_PACK_PATHS } from "./submit";
import type { FieldValues } from "./validate";

/** How long a send may take before it counts as a server error (forms.md section 3, standards 4.5). */
export const SEND_TIMEOUT_MS = 10_000;

/** The wait a 429 asks for when it gives no usable Retry-After. */
const DEFAULT_RETRY_SECONDS = 300;

/** Every path a send may land on: our own thank you pages, never a server-chosen address (WEB-011). */
const THANK_YOU = new Set([...Object.values(THANK_YOU_PATHS), ...THANK_YOU_STARTER_PACK_PATHS]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Reads a JSON body, or undefined when it isn't one. */
async function jsonOf(response: Response): Promise<unknown> {
  try {
    return (await response.json()) as unknown;
  } catch {
    return undefined;
  }
}

/**
 * Posts one form and answers with what the visitor should see. A 200 must name one of our thank
 * you pages; anything else, a timeout, or no network is a server error, so a broken or tampered
 * answer never sends the visitor somewhere unexpected.
 * Postcondition: never throws.
 */
export async function postForm(
  formId: FormId,
  values: FieldValues,
  fetcher: typeof fetch = fetch,
): Promise<SubmitResult> {
  let response: Response;
  try {
    response = await fetcher(formAction(formId), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
  } catch {
    return { kind: "serverError" };
  }
  if (response.status === 429) {
    const seconds = Number(response.headers.get("Retry-After"));
    return {
      kind: "rateLimited",
      retryAfterSeconds: Number.isInteger(seconds) && seconds > 0 ? seconds : DEFAULT_RETRY_SECONDS,
    };
  }
  const body = await jsonOf(response);
  // The server's bot check refusal (W-0266); any other 403, such as the origin check, is an error.
  if (response.status === 403 && isRecord(body) && body.botCheck === "failed") {
    return { kind: "botCheck" };
  }
  if (response.status === 200 && isRecord(body) && typeof body.redirectTo === "string") {
    return THANK_YOU.has(body.redirectTo)
      ? { kind: "ok", redirectTo: body.redirectTo }
      : { kind: "serverError" };
  }
  if (response.status === 422 && isRecord(body) && isRecord(body.fieldErrors)) {
    const fieldErrors = Object.keys(body.fieldErrors);
    if (fieldErrors.length > 0) return { kind: "invalid", fieldErrors };
  }
  return { kind: "serverError" };
}
