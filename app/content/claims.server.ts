import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/** Where a claim stands (content-pipeline section 3, W-0159). */
export type ClaimStatus = "open" | "proven" | "cut";

const CLAIM_STATUSES: readonly ClaimStatus[] = ["open", "proven", "cut"];
const CLAIM_ROW = /^\| (C-[0-9]{4}) \|/;
/** A table cell border: a pipe not escaped with a backslash. */
const CELL_BORDER = /(?<!\\)\|/;

function isClaimStatus(value: string): value is ClaimStatus {
  return (CLAIM_STATUSES as readonly string[]).includes(value);
}

/**
 * Reads the status of every claim from the claims register's table.
 * Precondition: rows have the register's columns (ID, Pages, Claim, Proof needed, Status, Closes it).
 * Postcondition: one entry per ID; throws on a duplicate ID or a status other than open, proven,
 * or cut, so a typo in the register can never quietly ship or drop a claim.
 */
export function parseClaimsRegister(markdown: string): ReadonlyMap<string, ClaimStatus> {
  const statuses = new Map<string, ClaimStatus>();
  for (const line of markdown.split("\n")) {
    const id = CLAIM_ROW.exec(line)?.[1];
    if (id === undefined) continue;
    const cells = line.split(CELL_BORDER);
    const status = cells.at(-3)?.trim() ?? "";
    if (!isClaimStatus(status)) {
      throw new Error(`claims.md: ${id} has status "${status}"; use open, proven, or cut`);
    }
    if (statuses.has(id)) throw new Error(`claims.md: ${id} is listed twice`);
    statuses.set(id, status);
  }
  return statuses;
}

let register: ReadonlyMap<string, ClaimStatus> | undefined;

/** The claims register, read once per build from docs/messaging/claims.md. */
export function loadClaimsRegister(): ReadonlyMap<string, ClaimStatus> {
  register ??= parseClaimsRegister(
    readFileSync(resolve("docs/messaging/claims.md"), "utf-8").replaceAll("\r\n", "\n"),
  );
  return register;
}
