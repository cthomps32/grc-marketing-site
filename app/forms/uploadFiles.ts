import type { FileProblem } from "./upload";
import { UPLOAD_LIMITS } from "./upload";

/** What the page knows about a picked file before sending it: its name, size, and first bytes. */
export interface PickedFile {
  name: string;
  size: number;
  /** The first few kilobytes, to spot a binary file saved with a .csv name. */
  head: Uint8Array;
}

/** How many bytes of each file the type check reads. */
export const HEAD_BYTES = 4096;

/** The cheap checks' answer: too many files, and any per-file problems, in file order. */
export interface FileCheck {
  tooMany: boolean;
  problems: FileProblem[];
}

/** A text file has no zero bytes; spreadsheets and other binary files almost always do. */
const looksLikeText = (head: Uint8Array) => !head.includes(0);

/**
 * The checks the page repeats for quick help before uploading (docs/forms.md section 9): at most
 * five files, each named .csv with text content and at most 20 MB. The server checks them again,
 * with the column, row, and malware checks, and its answer is the one that counts.
 * Postcondition: problems lists at most one problem per file, type before size.
 */
export function checkPickedFiles(files: readonly PickedFile[]): FileCheck {
  const problems: FileProblem[] = [];
  for (const { name, size, head } of files) {
    if (!name.toLowerCase().endsWith(".csv") || !looksLikeText(head)) {
      problems.push({ file: name, kind: "type" });
    } else if (size > UPLOAD_LIMITS.bytesPerFile) {
      problems.push({ file: name, kind: "size" });
    }
  }
  return { tooMany: files.length > UPLOAD_LIMITS.files, problems };
}

/** Reads a browser File into a PickedFile, taking only its first HEAD_BYTES. */
export async function pickedFrom(file: File): Promise<PickedFile> {
  const head = new Uint8Array(await file.slice(0, HEAD_BYTES).arrayBuffer());
  return { name: file.name, size: file.size, head };
}
