import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { findBrokenLinks, internalLinks, isNoindex, readBuiltPages } from "./pages";

let client: string;

/** Writes a file into the stand-in build, making its folders. */
function put(path: string, text: string) {
  const full = join(client, path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, text);
}

beforeEach(() => {
  client = mkdtempSync(join(tmpdir(), "pages-"));
});

afterEach(() => {
  rmSync(client, { recursive: true, force: true });
});

describe("readBuiltPages", () => {
  it("lists each page folder as a site path, sorted, skipping the copied 404.html", () => {
    put("index.html", "home");
    put("pricing/questions/index.html", "questions");
    put("pricing/index.html", "pricing");
    put("404.html", "copy");
    expect(readBuiltPages(client).map((page) => page.path)).toEqual([
      "/",
      "/pricing",
      "/pricing/questions",
    ]);
  });
});

describe("internalLinks", () => {
  it("takes site links without their query or anchor, and skips other sites and mail", () => {
    const html = [
      '<a href="/pricing#plans">',
      '<a class="x" href="/demo?from=home">',
      '<a href="https://example.com/">',
      '<a href="//example.com/x">',
      '<a href="mailto:hello@example.com">',
      '<link href="/assets/site.css">',
    ].join("");
    expect(internalLinks(html)).toEqual(["/pricing", "/demo"]);
  });
});

describe("isNoindex", () => {
  it("spots the robots meta tag pageMeta writes for hidden pages", () => {
    expect(isNoindex('<meta name="robots" content="noindex"/>')).toBe(true);
    expect(isNoindex("<title>Pricing</title>")).toBe(false);
  });
});

describe("findBrokenLinks", () => {
  it("names each link whose page or file the build didn't make", () => {
    put("index.html", '<a href="/pricing">x</a><a href="/guide.pdf">y</a><a href="/trust">z</a>');
    put(
      "pricing/index.html",
      '<a href="/">home</a><a href="/pricing/">slash</a><a href="/%E0">bad</a>',
    );
    put("guide.pdf", "%PDF");
    expect(findBrokenLinks(client, readBuiltPages(client))).toEqual([
      "/ -> /trust",
      "/pricing -> /%E0",
      "/pricing -> /pricing/",
    ]);
  });
});
