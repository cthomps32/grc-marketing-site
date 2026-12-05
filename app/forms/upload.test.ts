import { describe, expect, it } from "vitest";

import {
  checkUploadLink,
  LINK_MOCKS,
  pickMock,
  readToken,
  UPLOAD_MOCKS,
  uploadReports,
  urlWithoutToken,
} from "./upload";

const token = "a".repeat(43);
const instant = () => Promise.resolve();
const acceptance = { token, acceptedName: "Sam Example", termsVersion: "1.0" };

describe("readToken", () => {
  it("reads a token-shaped value from the #t= part", () => {
    expect(readToken(`#t=${token}`)).toBe(token);
  });

  it("refuses a missing, short, long, or oddly shaped token", () => {
    expect(readToken("")).toBeUndefined();
    expect(readToken("#t=")).toBeUndefined();
    expect(readToken(`#t=${token.slice(1)}`)).toBeUndefined();
    expect(readToken(`#t=${token}a`)).toBeUndefined();
    expect(readToken(`#t=${token.slice(1)}!`)).toBeUndefined();
  });
});

describe("urlWithoutToken", () => {
  const at = (pathname: string, search: string, hash: string) => ({ pathname, search, hash });

  it("drops the #t= part and keeps the path and query", () => {
    expect(urlWithoutToken(at("/starter-pack/upload", "?link-mock=used", `#t=${token}`))).toBe(
      "/starter-pack/upload?link-mock=used",
    );
  });

  it("drops a malformed or empty t too, so nothing token-like stays in the bar", () => {
    expect(urlWithoutToken(at("/starter-pack/upload", "", "#t=short"))).toBe(
      "/starter-pack/upload",
    );
    expect(urlWithoutToken(at("/starter-pack/upload", "", "#t="))).toBe("/starter-pack/upload");
  });

  it("keeps any other part of the hash", () => {
    expect(urlWithoutToken(at("/starter-pack/upload", "", `#t=${token}&x=1`))).toBe(
      "/starter-pack/upload#x=1",
    );
  });

  it("leaves a hash with no t exactly as it is", () => {
    expect(urlWithoutToken(at("/starter-pack/upload", "", "#main"))).toBe(
      "/starter-pack/upload#main",
    );
    expect(urlWithoutToken(at("/starter-pack/upload", "", "#a+b%20c"))).toBe(
      "/starter-pack/upload#a+b%20c",
    );
  });

  it("leaves a URL with no hash as it is", () => {
    expect(urlWithoutToken(at("/starter-pack/upload", "?a=1", ""))).toBe(
      "/starter-pack/upload?a=1",
    );
  });
});

describe("pickMock", () => {
  it("takes the named answer, and the happy path for anything else", () => {
    expect(pickMock("?link-mock=expired", "link-mock", LINK_MOCKS)).toBe("expired");
    expect(pickMock("?link-mock=nope", "link-mock", LINK_MOCKS)).toBe("valid");
    expect(pickMock("", "upload-mock", UPLOAD_MOCKS)).toBe("ok");
  });
});

describe("checkUploadLink", () => {
  it("answers Link Not Recognized without a token, whatever the mock says", async () => {
    await expect(checkUploadLink(undefined, "valid")).resolves.toEqual({ kind: "invalid" });
  });

  it("gives a valid link synthetic records", async () => {
    const status = await checkUploadLink(token, "valid");
    expect(status).toMatchObject({ kind: "valid", company: "Example Co" });
  });
});

describe("uploadReports", () => {
  it("reports each file's progress to 100, then succeeds", async () => {
    const seen: string[] = [];
    const result = await uploadReports(
      acceptance,
      [{ name: "users.csv" }, { name: "roles.csv" }],
      (file, percent) => seen.push(`${file} ${String(percent)}`),
      "ok",
      instant,
    );
    expect(result).toEqual({ kind: "ok" });
    expect(seen.at(4)).toBe("users.csv 100");
    expect(seen.at(-1)).toBe("roles.csv 100");
  });

  it("names the first file in a file problem", async () => {
    const result = await uploadReports(
      acceptance,
      [{ name: "users.csv" }],
      () => undefined,
      "columns",
      instant,
    );
    expect(result).toEqual({
      kind: "fileProblems",
      problems: [{ file: "users.csv", kind: "columns", columns: ["role"] }],
    });
  });

  it("answers rate and error at once, before any progress", async () => {
    const seen: number[] = [];
    const onProgress = (_file: string, percent: number) => seen.push(percent);
    await expect(
      uploadReports(acceptance, [{ name: "a.csv" }], onProgress, "rate", instant),
    ).resolves.toEqual({
      kind: "rateLimited",
    });
    await expect(
      uploadReports(acceptance, [{ name: "a.csv" }], onProgress, "error", instant),
    ).resolves.toEqual({ kind: "serverError" });
    expect(seen).toEqual([]);
  });
});
