/**
 * The one way a form sends (docs/forms.md section 2): pages call submitForm and get one result
 * shape back, so no page knows where the data goes (standards 1.3). This file holds the mock;
 * the http version, posting to /api/forms/<formId>, is postForm.ts, used once FORMS_ADAPTER is
 * "http" and the server functions run (forms.md step 5). A production build refuses the mock
 * (assertFormsReady in app/config/site.ts).
 */
import { findReadySystem, READY_SYSTEMS } from "../content/systems";
import type { FieldValues } from "./validate";

/** Each form's id, which is also its server function's name. */
export type FormId =
  "demo" | "starter-pack" | "auditor-call" | "system-request" | "partner" | "security-documents";

/** Where each form sends a visitor once it's sent: always our own path, never visitor text (WEB-011). */
export const THANK_YOU_PATHS: Readonly<Record<FormId, string>> = {
  demo: "/thank-you/demo",
  "starter-pack": "/thank-you/starter-pack",
  "auditor-call": "/thank-you/auditor-call",
  "system-request": "/thank-you/system-request",
  partner: "/thank-you/partner",
  "security-documents": "/thank-you/security-documents",
};

/**
 * Where a sent form goes. Starter Pack adds the system's code, so its thank you page can name the
 * system (docs/forms.md section 8): always a code from our own list, never visitor text (WEB-011).
 * Postcondition: undefined for a Starter Pack request whose system isn't on the Ready list, which
 * submitForm answers as a field error on the system.
 */
export function thankYouPath(formId: FormId, values: FieldValues): string | undefined {
  if (formId !== "starter-pack") return THANK_YOU_PATHS[formId];
  const system = findReadySystem(values.system ?? "");
  return system && `${THANK_YOU_PATHS[formId]}/${system.code}`;
}

/** Starter Pack's thank you pages, one per Ready system: the pre-render list (forms.md section 8). */
export const THANK_YOU_STARTER_PACK_PATHS: readonly string[] = READY_SYSTEMS.map(
  ({ code }) => `${THANK_YOU_PATHS["starter-pack"]}/${code}`,
);

/** Where the browser posts each form when the page's script hasn't run (forms.md section 2). */
export const formAction = (formId: FormId) => `/api/forms/${formId}`;

export type SubmitResult =
  | { kind: "ok"; redirectTo: string }
  | { kind: "invalid"; fieldErrors: readonly string[] }
  | { kind: "rateLimited"; retryAfterSeconds: number }
  /** Cloudflare refused the bot check token: the page asks for the check again (W-0266). */
  | { kind: "botCheck" }
  | { kind: "serverError" };

/** The answers the mock can give, picked by a dev setting, so every form state can be built and tested. */
export const MOCK_OUTCOMES = ["ok", "invalid", "rate", "bot", "error", "slow"] as const;
export type MockOutcome = (typeof MOCK_OUTCOMES)[number];

const isMockOutcome = (value: string | null | undefined): value is MockOutcome =>
  MOCK_OUTCOMES.some((outcome) => outcome === value);

/**
 * Which answer the mock gives: the page URL's `forms-mock` parameter, then the VITE_FORMS_MOCK
 * setting, then "ok". Anything else is ignored.
 */
export function mockOutcome(search: string, setting: string | undefined): MockOutcome {
  const fromUrl = new URLSearchParams(search).get("forms-mock");
  if (isMockOutcome(fromUrl)) return fromUrl;
  return isMockOutcome(setting) ? setting : "ok";
}

/** How long the "slow" answer waits, so the sending state shows. */
export const SLOW_MS = 2500;

const pause = (milliseconds: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, milliseconds);
  });

/**
 * Sends a form's values and answers with what the visitor should see. The mock sends nothing
 * anywhere; its "invalid" answer flags the email, as a server would.
 * Postcondition: never throws; a failure is the serverError result.
 */
export async function submitForm(
  formId: FormId,
  // The mock reads only the system, for Starter Pack's path; the http version will post these.
  values: FieldValues,
  outcome: MockOutcome,
  wait: (milliseconds: number) => Promise<void> = pause,
): Promise<SubmitResult> {
  // A system off the Ready list is a field error on the system, as the server will answer
  // (standards 3.17), so the mock's other outcomes still show first.
  const redirectTo = thankYouPath(formId, values);
  const sent: SubmitResult =
    redirectTo === undefined
      ? { kind: "invalid", fieldErrors: ["system"] }
      : { kind: "ok", redirectTo };
  switch (outcome) {
    case "invalid":
      return { kind: "invalid", fieldErrors: ["email"] };
    case "rate":
      return { kind: "rateLimited", retryAfterSeconds: 300 };
    case "bot":
      return { kind: "botCheck" };
    case "error":
      return { kind: "serverError" };
    case "slow":
      await wait(SLOW_MS);
      return sent;
    case "ok":
      return sent;
  }
}
