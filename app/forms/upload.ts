/**
 * The one way the Starter Pack upload page talks to us (docs/forms.md section 9), like submit.ts
 * for the forms: the page calls checkUploadLink and uploadReports and gets one result shape back.
 * Only the mock exists today; the http version (POST /api/upload/status, start, and complete)
 * comes with the host and the upload storage vendor (forms.md step 5), and a production build
 * refuses the mock (UPLOAD_ADAPTER, assertUploadReady).
 */
import { READY_SYSTEMS } from "../content/systems";

/** Upload limits the page checks for quick help; the server checks them again (forms.md 9). */
export const UPLOAD_LIMITS = { files: 5, bytesPerFile: 20 * 1024 * 1024 } as const;

/** What the link check answers. The system name and company come from our records, never the URL. */
export type LinkStatus =
  | { kind: "valid"; systemName: string; company: string }
  | { kind: "expired" }
  | { kind: "used" }
  | { kind: "invalid" }
  | { kind: "rateLimited" }
  | { kind: "serverError" };

/** Why one file failed, matching the copy file's File Problems list. */
export type FileProblemKind = "type" | "size" | "columns" | "malware" | "failed";

export interface FileProblem {
  file: string;
  kind: FileProblemKind;
  /** The missing columns, for a "columns" problem. */
  columns?: readonly string[];
}

/** What an upload answers. */
export type UploadResult =
  | { kind: "ok" }
  | { kind: "fileProblems"; problems: readonly FileProblem[] }
  | { kind: "rateLimited" }
  | { kind: "serverError" };

/** The token is 32 random bytes, sent as 43 base64url characters (forms.md section 9). */
const TOKEN = /^[A-Za-z0-9_-]{43}$/;

/**
 * The token from the link's `#t=` part, which browsers never send to a server. Undefined when it's
 * missing or not token shaped, which the page shows as Link Not Recognized without asking anyone.
 */
export function readToken(hash: string): string | undefined {
  const value = new URLSearchParams(hash.replace(/^#/, "")).get("t");
  return value !== null && TOKEN.test(value) ? value : undefined;
}

/**
 * The page's own address with the `t` part of the hash removed (security assessment Finding 8), so
 * the token leaves the address bar, history, and synced profiles once read. Any `t` goes, even a
 * malformed one; the path, the query, and any other hash part stay, and a hash with no `t` is
 * returned untouched.
 */
export function urlWithoutToken(location: {
  pathname: string;
  search: string;
  hash: string;
}): string {
  const rest = new URLSearchParams(location.hash.replace(/^#/, ""));
  // A hash with no t (an anchor like #main) stays exactly as it is.
  if (!rest.has("t")) return `${location.pathname}${location.search}${location.hash}`;
  rest.delete("t");
  const hash = rest.toString();
  return `${location.pathname}${location.search}${hash === "" ? "" : `#${hash}`}`;
}

/** The link answers the mock can give, picked by the page URL's `link-mock` parameter. */
export const LINK_MOCKS = ["valid", "expired", "used", "invalid", "rate", "error"] as const;
/** The upload answers the mock can give, picked by the page URL's `upload-mock` parameter. */
export const UPLOAD_MOCKS = [
  "ok",
  "columns",
  "malware",
  "failed",
  "rate",
  "error",
  "slow",
] as const;

export type LinkMock = (typeof LINK_MOCKS)[number];
export type UploadMock = (typeof UPLOAD_MOCKS)[number];

/** The URL parameter's answer when it names one, else the first (the happy path). */
export function pickMock<T extends string>(
  search: string,
  name: string,
  choices: readonly [T, ...T[]],
): T {
  const asked = new URLSearchParams(search).get(name);
  return choices.find((choice) => choice === asked) ?? choices[0];
}

/** Synthetic records for the mock (SEC-007): a Ready system and a made-up company. */
const MOCK_RECORD = {
  systemName: READY_SYSTEMS[0]?.shortName ?? "NetSuite",
  company: "Example Co",
};

/**
 * Asks which state the link is in. The mock sends nothing anywhere.
 * Postcondition: never throws; a failure is the serverError result.
 */
export function checkUploadLink(token: string | undefined, outcome: LinkMock): Promise<LinkStatus> {
  if (token === undefined) return Promise.resolve({ kind: "invalid" });
  const answers: Readonly<Record<LinkMock, LinkStatus>> = {
    valid: { kind: "valid", ...MOCK_RECORD },
    expired: { kind: "expired" },
    used: { kind: "used" },
    invalid: { kind: "invalid" },
    rate: { kind: "rateLimited" },
    error: { kind: "serverError" },
  };
  return Promise.resolve(answers[outcome]);
}

const pause = (milliseconds: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, milliseconds);
  });

/**
 * What the upload start records as the terms acceptance (L-007, forms.md section 9 step 3), with
 * the time in UTC set by the server: the link's token (whose ID the record keeps), the name the
 * visitor typed, and the version of the terms they agreed to. The company comes from our records.
 */
export interface TermsAcceptance {
  token: string;
  acceptedName: string;
  termsVersion: string;
}

/** How long each progress step waits in the mock; the "slow" answer waits longer. */
export const MOCK_STEP_MS = { normal: 60, slow: 700 } as const;

/**
 * Records the terms acceptance, then uploads the files, reporting each file's progress.
 * The mock sends nothing anywhere: it steps each file to 100%, then gives its answer; a file
 * problem names the first file. Precondition: files is not empty and acceptance.acceptedName is
 * checked (the page checks first).
 * Postcondition: never throws; a failure is the serverError result.
 */
export async function uploadReports(
  // The mock doesn't send it; the http version posts it to /api/upload/start.
  _acceptance: TermsAcceptance,
  files: readonly { name: string }[],
  onProgress: (file: string, percent: number) => void,
  outcome: UploadMock,
  wait: (milliseconds: number) => Promise<void> = pause,
): Promise<UploadResult> {
  if (outcome === "rate") return { kind: "rateLimited" };
  if (outcome === "error") return { kind: "serverError" };
  const step = outcome === "slow" ? MOCK_STEP_MS.slow : MOCK_STEP_MS.normal;
  for (const { name } of files) {
    for (const percent of [0, 25, 50, 75, 100]) {
      onProgress(name, percent);
      await wait(step);
    }
  }
  const file = files[0]?.name ?? "";
  if (outcome === "columns") {
    return { kind: "fileProblems", problems: [{ file, kind: "columns", columns: ["role"] }] };
  }
  if (outcome === "malware" || outcome === "failed") {
    return { kind: "fileProblems", problems: [{ file, kind: outcome }] };
  }
  return { kind: "ok" };
}
