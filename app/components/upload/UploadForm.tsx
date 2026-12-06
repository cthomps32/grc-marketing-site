import { CircleAlert } from "lucide-react";
import type { ReactElement, SyntheticEvent } from "react";
import { useId, useRef, useState } from "react";

import type { FileProblem, FileProblemKind, UploadResult } from "../../forms/upload";
import { pickMock, UPLOAD_MOCKS, uploadReports } from "../../forms/upload";
import type { UploadCopy } from "../../forms/uploadCopy";
import { fillSlots, keyed } from "../../forms/uploadCopy";
import { checkPickedFiles, pickedFrom } from "../../forms/uploadFiles";
import { CONTROL, describedBy, errorId, hintId } from "../../forms/fieldWiring";
import { clean, isPlainText } from "../../forms/validate";
import { textOf } from "../../content/copyTree";
import { useErrorSummary } from "../../hooks/useErrorSummary";
import { Copy } from "../Copy";
import { ErrorSummary } from "../forms/ErrorSummary";
import { FieldError } from "../forms/FieldError";

/** The three things the form asks for, by their name in the form. */
type Field = "name" | "reports" | "terms";

/** Each field's key in the copy's Form Errors list. */
const ERROR_KEYS: Readonly<Record<Field, string>> = {
  name: "Your name",
  reports: "Reports",
  terms: "Terms box",
};

/** Each file problem's key in the copy's File Problems list. */
const PROBLEM_KEYS: Readonly<Record<FileProblemKind, string>> = {
  type: "Wrong file type",
  size: "Too large",
  columns: "Missing columns",
  malware: "Malware found",
  failed: "Upload failed",
};

type Status = "idle" | "uploading" | "checking" | "rateLimited" | "serverError";

/**
 * The upload form (docs/forms.md section 9, standards 3.17): the typed name for the terms record,
 * the CSV files, and the unticked terms box, each marked required before anyone types. On a
 * failed check, an error beside each field (text and an icon) and a summary at the top that links
 * to each field and takes focus. Files that fail the cheap checks or the server's are listed under
 * the Reports field, one line each; nothing typed is cleared, and the link still works. While
 * uploading, a progress bar per file with a text label, then the checking line, in one polite
 * status region; the button is marked disabled but keeps focus (standards 3.7).
 * Postcondition: calls onDone once the upload succeeds.
 */
export function UploadForm({
  copy,
  token,
  termsVersion,
  labelledBy,
  onDone,
}: {
  copy: UploadCopy;
  /** The link's token, for the terms record and the upload (forms.md section 9). */
  token: string;
  /** The version of the Free Access Risk Check Terms the box agrees to. */
  termsVersion: string;
  /** The id of the headline that names the form. */
  labelledBy: string;
  onDone: () => void;
}): ReactElement {
  const words = copy.form;
  const baseId = useId();
  const reportsInput = useRef<HTMLInputElement>(null);
  const { errors, summaryRef, showErrors, clearErrors, failed } = useErrorSummary<Field>();
  const [tooMany, setTooMany] = useState(false);
  const [problems, setProblems] = useState<readonly FileProblem[]>([]);
  const [progress, setProgress] = useState<readonly [string, number][]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const idOf = (field: Field) => `${baseId}-${field}`;
  const busy = status === "uploading" || status === "checking";

  const onSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const files = [...(reportsInput.current?.files ?? [])];
    const failing: Field[] = [];
    if (typeof name !== "string" || !isPlainText(name, 100)) failing.push("name");
    if (files.length === 0) failing.push("reports");
    if (data.get("terms") !== "yes") failing.push("terms");
    if (failing.length > 0) {
      showErrors(failing);
      return;
    }
    clearErrors();
    const check = checkPickedFiles(await Promise.all(files.map(pickedFrom)));
    setTooMany(check.tooMany);
    setProblems(check.problems);
    if (check.tooMany || check.problems.length > 0) {
      reportsInput.current?.focus();
      return;
    }
    setStatus("uploading");
    const last = files.at(-1)?.name;
    const outcome = pickMock(window.location.search, "upload-mock", UPLOAD_MOCKS);
    const acceptance = {
      token,
      acceptedName: typeof name === "string" ? clean(name) : "",
      termsVersion,
    };
    const result: UploadResult = await uploadReports(
      acceptance,
      files,
      (file, percent) => {
        setProgress((now) => [...now.filter(([seen]) => seen !== file), [file, percent]]);
        if (file === last && percent === 100) setStatus("checking");
      },
      outcome,
    );
    setProgress([]);
    if (result.kind === "ok") {
      onDone();
      return;
    }
    if (result.kind === "fileProblems") {
      setStatus("idle");
      setProblems(result.problems);
      reportsInput.current?.focus();
      return;
    }
    setStatus(result.kind);
  };

  const errorText = (field: Field) => textOf(keyed(words.errors, ERROR_KEYS[field]));
  const required = <Copy nodes={keyed(words.errors, "Required")} />;
  const fileLines = [
    ...(tooMany ? [keyed(copy.problems, "Too many files")] : []),
    ...problems.map(({ file, kind, columns }) =>
      fillSlots(keyed(copy.problems, PROBLEM_KEYS[kind]), {
        "file name": file,
        "column list": (columns ?? []).join(", "),
      }),
    ),
  ];
  const fieldDescribedBy = (field: Field, ...extra: readonly (string | false)[]) =>
    describedBy(...extra, failed(field) && errorId(idOf(field)));
  const fieldError = (field: Field) =>
    failed(field) && <FieldError fieldId={idOf(field)}>{errorText(field)}</FieldError>;

  return (
    <form
      noValidate
      aria-labelledby={labelledBy}
      onSubmit={(event) => void onSubmit(event)}
      className="flex w-full max-w-form flex-col gap-20 rounded-lg border border-border bg-white p-32 max-layout:p-20"
    >
      {errors.length > 0 && (
        // The link's token lives in the address's #t= part, so jumping by hash would erase it;
        // keepAddress moves focus to the field without touching the address.
        <ErrorSummary
          summaryRef={summaryRef}
          headingId={`${baseId}-summary`}
          heading={keyed(words.errors, "Summary")}
          links={errors.map((field) => ({ fieldId: idOf(field), text: errorText(field) }))}
          keepAddress
        />
      )}
      <div className="flex flex-col">
        <label htmlFor={idOf("name")} className="mb-6 text-15 font-medium">
          {words.nameLabel} <span className="font-normal text-muted">{required}</span>
        </label>
        <input
          id={idOf("name")}
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={failed("name") || undefined}
          aria-describedby={fieldDescribedBy("name", hintId(idOf("name")))}
          className={`${CONTROL} ${failed("name") ? "border-error" : "border-field-border"}`}
        />
        <p id={hintId(idOf("name"))} className="mt-6 text-small leading-145 text-muted">
          <Copy nodes={words.nameHint} />
        </p>
        {fieldError("name")}
      </div>
      <div className="flex flex-col">
        <label htmlFor={idOf("reports")} className="mb-6 text-15 font-medium">
          {words.reportsLabel} <span className="font-normal text-muted">{required}</span>
        </label>
        <input
          ref={reportsInput}
          id={idOf("reports")}
          name="reports"
          type="file"
          accept=".csv,text/csv"
          multiple
          required
          aria-invalid={failed("reports") || fileLines.length > 0 || undefined}
          aria-describedby={fieldDescribedBy(
            "reports",
            hintId(idOf("reports")),
            fileLines.length > 0 && `${idOf("reports")}-files`,
          )}
          className={`${CONTROL} file:mr-12 file:rounded-btn file:border-0 file:bg-surface file:px-12 file:py-6 file:text-15 file:font-medium file:text-plum ${failed("reports") || fileLines.length > 0 ? "border-error" : "border-field-border"}`}
        />
        <p id={hintId(idOf("reports"))} className="mt-6 text-small leading-145 text-muted">
          <Copy nodes={words.reportsHint} />
        </p>
        {fieldError("reports")}
        {fileLines.length > 0 && (
          <ul id={`${idOf("reports")}-files`} className="mt-6 flex flex-col gap-4">
            {fileLines.map((line, index) => (
              <li key={index} className="flex items-start gap-6 text-small text-error">
                <CircleAlert aria-hidden="true" size={16} className="mt-2 flex-none" />
                <span>
                  <Copy nodes={line} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex flex-col">
        <label className="flex items-start gap-12 text-15 leading-145">
          <input
            id={idOf("terms")}
            type="checkbox"
            name="terms"
            value="yes"
            required
            aria-invalid={failed("terms") || undefined}
            aria-describedby={fieldDescribedBy("terms")}
            className="mt-2 size-20 flex-none accent-plum focus-visible:outline-offset-2"
          />
          <span>
            <Copy nodes={words.terms} /> <span className="text-muted">{required}</span>
          </span>
        </label>
        {fieldError("terms")}
      </div>
      <div className="flex flex-col items-start gap-12">
        {(status === "rateLimited" || status === "serverError") && (
          <p role="alert" className="flex items-center gap-6 text-small text-error">
            <CircleAlert aria-hidden="true" size={16} />
            <Copy nodes={status === "rateLimited" ? copy.tooManyTries : copy.serverError} />
          </p>
        )}
        {progress.map(([file, percent], index) => (
          <div key={file} className="flex w-full flex-col gap-6">
            <label
              htmlFor={`${baseId}-progress-${String(index)}`}
              className="text-small text-muted"
            >
              <Copy
                nodes={fillSlots(copy.uploading.progress, {
                  "file name": file,
                  percent: String(percent),
                })}
              />
            </label>
            <progress
              id={`${baseId}-progress-${String(index)}`}
              value={percent}
              max={100}
              className="h-8 w-full accent-plum"
            />
          </div>
        ))}
        <button
          type="submit"
          aria-disabled={busy || undefined}
          className="inline-flex min-h-tap-48 items-center justify-center rounded-btn-lg bg-raspberry px-24 py-14 text-body leading-125 font-medium text-white hover:bg-raspberry-hover aria-disabled:cursor-progress"
        >
          {words.submit}
        </button>
        <p role="status" className="text-small text-muted">
          {status === "checking" && <Copy nodes={copy.uploading.checkingFiles} />}
        </p>
        <p className="text-small leading-150 text-muted">
          <Copy nodes={words.privacy} />
        </p>
      </div>
    </form>
  );
}
