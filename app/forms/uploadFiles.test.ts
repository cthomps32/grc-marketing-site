import { describe, expect, it } from "vitest";

import { UPLOAD_LIMITS } from "./upload";
import { checkPickedFiles } from "./uploadFiles";

const text = new TextEncoder().encode("user_id,status,role\nU001,active,AP Clerk\n");
const csv = (name: string, size = 100) => ({ name, size, head: text });

describe("checkPickedFiles", () => {
  it("passes text CSV files within the limits, whatever the name's case", () => {
    expect(checkPickedFiles([csv("users.csv"), csv("ROLES.CSV")])).toEqual({
      tooMany: false,
      problems: [],
    });
  });

  it("flags a file without a .csv name, or with binary content under one", () => {
    const binary = { name: "roles.csv", size: 100, head: new Uint8Array([80, 75, 3, 4, 0, 0]) };
    expect(checkPickedFiles([csv("users.xlsx"), binary]).problems).toEqual([
      { file: "users.xlsx", kind: "type" },
      { file: "roles.csv", kind: "type" },
    ]);
  });

  it("flags a file over 20 MB, but not one exactly at it", () => {
    const limit = UPLOAD_LIMITS.bytesPerFile;
    expect(checkPickedFiles([csv("big.csv", limit + 1), csv("ok.csv", limit)]).problems).toEqual([
      { file: "big.csv", kind: "size" },
    ]);
  });

  it("flags more than five files", () => {
    const names = ["a", "b", "c", "d", "e", "f"].map((name) => csv(`${name}.csv`));
    expect(checkPickedFiles(names).tooMany).toBe(true);
    expect(checkPickedFiles(names.slice(0, 5)).tooMany).toBe(false);
  });
});
