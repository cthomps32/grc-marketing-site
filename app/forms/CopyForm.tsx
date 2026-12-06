import "./CopyForm.css";

import { CircleAlert, Clock } from "lucide-react";
import type { ReactElement, SyntheticEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router";

import { Copy } from "../components/Copy";
import { FORMS_ADAPTER, TURNSTILE_SITE_KEY } from "../config/site";
import type { CopyNode } from "../content/copyTree";
import { textOf } from "../content/copyTree";
import { useTurnstile } from "../hooks/useTurnstile";
import type { FieldCopy, FormCopy } from "./formCopy";
import { postForm } from "./postForm";
import type { FormId, SubmitResult } from "./submit";
import { formAction, mockOutcome, submitForm } from "./submit";
import type { FieldValues, FormSchema } from "./validate";
import { HONEYPOT, invalidFields } from "./validate";

/** One dropdown choice: the value the form sends (our own code) and the name it shows. */
export interface Choice {
  value: string;
  label: string;
}

/**
 * How one field is built; its label, hint, and error message come from the copy, in the same
 * order. A dropdown sends our own codes (docs/forms.md section 4), and its copy's Options line
 * must list the same names in the same order, so the copy file and the code can't drift.
 */
export type FieldSetup =
  | { name: string; type: "text" | "email"; autoComplete: string }
  | { name: string; type: "select"; choices: readonly Choice[] };

type Status = "idle" | "sending" | "rateLimited" | "botCheck" | "botCheckRunning" | "serverError";

/** How long a held send waits for the bot check before a re-send goes without it. */
const BOT_CHECK_WAIT_MS = 2000;

/** The copy's line for each status after a send that didn't go through. */
const STATUS_MESSAGES: Readonly<Record<Exclude<Status, "idle" | "sending">, string>> = {
  rateLimited: "Too many requests",
  botCheck: "Bot check failed",
  botCheckRunning: "Bot check running",
  serverError: "Server error",
};

/** A text box's or dropdown's shared look, from the canvas form; the border color shows an error. */
const CONTROL =
  "min-h-tap-48 w-full rounded-btn border bg-white px-14 py-12 text-body text-ink focus-visible:outline-offset-2";

/** A message from the copy, or a clear failure naming the missing key. */
function message(copy: FormCopy, key: string): CopyNode[] {
  const nodes = copy.messages[key];
  if (!nodes) throw new Error(`The form's ### Form Messages list has no "${key}:" line`);
  return nodes;
}

/**
 * A field's error message as plain text. The markdown autolinks the email example
 * (name@company.com), and a link inside the summary's link is invalid HTML, so field messages
 * drop their marks.
 */
function fieldMessage(copy: FormCopy, label: string): string {
  return textOf(message(copy, label));
}

/**
 * A dropdown's choices, checked against its copy: a Placeholder line and an Options line that
 * names every choice in order. Throws naming the field, so a drift fails the build.
 */
export function checkedChoices(field: FieldCopy, choices: readonly Choice[]): string {
  const names = choices.map(({ label }) => label).join("; ");
  if (field.options?.join("; ") !== names || field.placeholder === undefined) {
    throw new Error(`"${field.label}" needs a Placeholder line and "Options: ${names}"`);
  }
  return field.placeholder;
}

/** The field values in the form, as strings. */
function valuesOf(form: HTMLFormElement): FieldValues {
  return Object.fromEntries(
    [...new FormData(form).entries()].map(([name, value]) => [
      name,
      typeof value === "string" ? value : "",
    ]),
  );
}

/**
 * A form built from its copy file (docs/forms.md, standards 3.17): visible labels marked required
 * before anyone types, hints, and on a failed send an error beside each field (text and an icon,
 * not color alone) plus a summary at the top that links to each field and takes focus. What was
 * typed is never cleared. The button turns to the Sending label and is marked disabled (but keeps
 * focus) while sending, so a double click can't send twice (standards 3.7). Without script the
 * browser posts to the form's server function. Optional boxes sit in a fieldset under their legend,
 * unticked (PRV-019). The honeypot is off screen and hidden from screen readers (forms.md section 7).
 * Preconditions: setup and copy.fields have the same length; copy has every message this uses;
 * each dropdown's copy lists its choices (checkedChoices).
 */
export function CopyForm({
  formId,
  copy,
  setup,
  rules,
  labelledBy,
  checkboxes = [],
}: {
  formId: FormId;
  copy: FormCopy;
  setup: readonly FieldSetup[];
  rules: FormSchema;
  /** The id of the heading that names the form. */
  labelledBy: string;
  /** The names the copy's optional boxes send, in order; each sends "yes" when ticked. */
  checkboxes?: readonly string[];
}): ReactElement {
  const boxCopy = copy.checkboxes;
  if (checkboxes.length !== (boxCopy?.boxes.length ?? 0)) {
    throw new Error(
      `Form "${formId}": ${String(boxCopy?.boxes.length ?? 0)} box labels for ${String(checkboxes.length)} box names`,
    );
  }
  if (setup.length !== copy.fields.length) {
    throw new Error(
      `Form "${formId}": ${String(copy.fields.length)} labels for ${String(setup.length)} fields`,
    );
  }
  const baseId = useId();
  const navigate = useNavigate();
  const summary = useRef<HTMLDivElement>(null);
  const botCheckBox = useRef<HTMLDivElement>(null);
  const botCheck = useTurnstile(botCheckBox, TURNSTILE_SITE_KEY);
  const botCheckHeldAt = useRef<number | undefined>(undefined);
  const [errors, setErrors] = useState<readonly string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [summaryShown, setSummaryShown] = useState(0);
  // Counts held sends; keying the status line on it remounts it, so each held click is announced.
  const [holds, setHolds] = useState(0);
  const fieldId = (name: string) => `${baseId}-${name}`;

  // Focus the summary each time a send fails on field errors (standards 3.17).
  useEffect(() => {
    if (summaryShown > 0) summary.current?.focus();
  }, [summaryShown]);

  const showErrors = (names: readonly string[]) => {
    setErrors(names);
    setSummaryShown((count) => count + 1);
  };

  const onSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const values = valuesOf(event.currentTarget);
    const failing = invalidFields(rules, values);
    if (failing.length > 0) {
      showErrors(failing);
      return;
    }
    setErrors([]);
    // The check hasn't finished: sending now would arrive unverified, with no confirmation, so
    // the visitor is asked to wait. A send at least BOT_CHECK_WAIT_MS after the first hold goes
    // anyway, so a stuck widget can never stop a lead (the server keeps it, flagged), while a
    // double click can't skip the wait (W-0266).
    if (botCheck.pending()) {
      const heldAt = (botCheckHeldAt.current ??= Date.now());
      if (Date.now() - heldAt < BOT_CHECK_WAIT_MS) {
        setStatus("botCheckRunning");
        setHolds((count) => count + 1);
        return;
      }
    }
    botCheckHeldAt.current = undefined;
    setStatus("sending");
    // The mock until the server functions exist; a production build refuses it (assertFormsReady).
    const result: SubmitResult =
      FORMS_ADAPTER === "http"
        ? await postForm(formId, values)
        : await submitForm(
            formId,
            values,
            mockOutcome(window.location.search, import.meta.env.VITE_FORMS_MOCK),
          );
    if (result.kind === "ok") {
      void navigate(result.redirectTo);
      return;
    }
    if (result.kind === "invalid") {
      // The server checks fields before the token, so the token is unspent and kept.
      setStatus("idle");
      showErrors(result.fieldErrors);
      return;
    }
    // The token may be spent, and is single use, so the widget gets a fresh one (W-0266).
    botCheck.reset();
    setStatus(result.kind);
  };

  return (
    <form
      method="post"
      action={formAction(formId)}
      noValidate
      aria-labelledby={labelledBy}
      onSubmit={(event) => void onSubmit(event)}
      className="flex w-full max-w-form flex-col gap-20 rounded-lg border border-border bg-white p-32 max-layout:p-20"
    >
      {errors.length > 0 && (
        <div
          ref={summary}
          tabIndex={-1}
          className="rounded-md border border-error px-16 py-14 text-error"
          aria-labelledby={`${baseId}-summary`}
          role="group"
        >
          <p id={`${baseId}-summary`} className="flex items-center gap-8 text-body font-medium">
            <CircleAlert aria-hidden="true" size={18} />
            <Copy nodes={message(copy, "Summary")} />
          </p>
          <ul className="mt-8 flex flex-col gap-4 pl-26 text-small">
            {setup
              .filter(({ name }) => errors.includes(name))
              .map(({ name }) => {
                const label =
                  copy.fields[setup.findIndex((field) => field.name === name)]?.label ?? name;
                return (
                  <li key={name}>
                    <a
                      href={`#${fieldId(name)}`}
                      className="text-error underline underline-offset-3"
                    >
                      {fieldMessage(copy, label)}
                    </a>
                  </li>
                );
              })}
          </ul>
        </div>
      )}
      {setup.map((field, index) => {
        const { name } = field;
        const fieldCopy = copy.fields[index] ?? { label: name };
        const { label, hint } = fieldCopy;
        const id = fieldId(name);
        const failed = errors.includes(name);
        const describedBy = [hint ? `${id}-hint` : "", failed ? `${id}-error` : ""]
          .filter(Boolean)
          .join(" ");
        return (
          <div key={name} className="flex flex-col">
            <label htmlFor={id} className="mb-6 text-15 font-medium">
              {label}{" "}
              <span className="font-normal text-muted">
                <Copy nodes={message(copy, "Required")} />
              </span>
            </label>
            {field.type === "select" ? (
              <select
                id={id}
                name={name}
                required
                defaultValue=""
                aria-invalid={failed || undefined}
                aria-describedby={describedBy || undefined}
                className={`${CONTROL} ${failed ? "border-error" : "border-field-border"}`}
              >
                <option value="">{checkedChoices(fieldCopy, field.choices)}</option>
                {field.choices.map((choice) => (
                  <option key={choice.value} value={choice.value}>
                    {choice.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={id}
                name={name}
                type={field.type}
                autoComplete={field.autoComplete}
                required
                aria-invalid={failed || undefined}
                aria-describedby={describedBy || undefined}
                className={`${CONTROL} ${failed ? "border-error" : "border-field-border"}`}
              />
            )}
            {hint && (
              <p id={`${id}-hint`} className="mt-6 text-small leading-145 text-muted">
                <Copy nodes={hint} />
              </p>
            )}
            {failed && (
              <p id={`${id}-error`} className="mt-6 flex items-center gap-6 text-small text-error">
                <CircleAlert aria-hidden="true" size={16} />
                {fieldMessage(copy, label)}
              </p>
            )}
          </div>
        );
      })}
      {boxCopy && (
        <fieldset className="flex flex-col gap-12">
          <legend className="mb-10 text-15 font-medium">{boxCopy.legend}</legend>
          {boxCopy.boxes.map((nodes, index) => {
            // The length check above gives every box a name; "" only satisfies the type.
            const name = checkboxes[index] ?? "";
            return (
              <label key={name} className="flex items-start gap-12 text-15 leading-145">
                <input
                  type="checkbox"
                  name={name}
                  value="yes"
                  className="mt-2 size-20 flex-none accent-plum focus-visible:outline-offset-2"
                />
                <span>
                  <Copy nodes={nodes} />
                </span>
              </label>
            );
          })}
        </fieldset>
      )}
      <div className="copy-form-honeypot" aria-hidden="true">
        {/* forms.md section 7 gives this label; people and screen readers never meet it. */}
        <label htmlFor={fieldId(HONEYPOT)}>Leave this empty</label>
        <input
          id={fieldId(HONEYPOT)}
          name={HONEYPOT}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {/* Cloudflare's bot check widget (W-0266); absent until the site key exists. */}
      {TURNSTILE_SITE_KEY !== "" && (
        <div className="copy-form-bot-check-area">
          <div ref={botCheckBox} className="copy-form-bot-check" />
        </div>
      )}
      <div className="flex flex-col items-start gap-12">
        {status === "botCheckRunning" && (
          // Nothing has failed, so body text and a polite status, not red (red is errors only).
          <p key={holds} role="status" className="flex items-center gap-6 text-small text-muted">
            <Clock aria-hidden="true" size={16} />
            <Copy nodes={message(copy, STATUS_MESSAGES[status])} />
          </p>
        )}
        {status !== "idle" && status !== "sending" && status !== "botCheckRunning" && (
          <p role="alert" className="flex items-center gap-6 text-small text-error">
            <CircleAlert aria-hidden="true" size={16} />
            <Copy nodes={message(copy, STATUS_MESSAGES[status])} />
          </p>
        )}
        {/* aria-disabled, not disabled, so focus stays on the button while it sends; the onSubmit
            guard stops a second send, and the status line announces the change (WCAG 4.1.3). */}
        <button
          type="submit"
          aria-disabled={status === "sending" || undefined}
          className="inline-flex min-h-tap-48 items-center justify-center rounded-btn-lg bg-raspberry px-24 py-14 text-body leading-125 font-medium text-white hover:bg-raspberry-hover aria-disabled:cursor-progress"
        >
          {status === "sending" ? <Copy nodes={message(copy, "Sending")} /> : copy.submit}
        </button>
        <p role="status" className="sr-only">
          {status === "sending" && <Copy nodes={message(copy, "Sending")} />}
        </p>
        <p className="text-small leading-150 text-muted">
          <Copy nodes={copy.privacy} />
        </p>
      </div>
    </form>
  );
}
