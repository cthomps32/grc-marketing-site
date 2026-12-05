import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { buildRobots, buildSitemap, copyFilesByRoute } from "./sitemap";

const SITE = "https://site.example";

describe("copyFilesByRoute", () => {
  it("maps each header's route to its file, without the punctuation after it", () => {
    const folder = mkdtempSync(join(tmpdir(), "copy-"));
    try {
      writeFileSync(join(folder, "home.md"), "Page 1. Route /. Written as the launch site.");
      writeFileSync(join(folder, "pricing.md"), "Page 5. Route /pricing/questions, Pricing menu.");
      writeFileSync(join(folder, "trust.md"), "Page 9. Route /trust\nMore notes.");
      writeFileSync(join(folder, "404.md"), "No route here.");
      expect(Object.fromEntries(copyFilesByRoute(folder))).toEqual({
        "/": join(folder, "home.md"),
        "/pricing/questions": join(folder, "pricing.md"),
        "/trust": join(folder, "trust.md"),
      });
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
  });
});

describe("buildSitemap", () => {
  const pages = [
    { path: "/", html: "<title>Home</title>" },
    { path: "/pricing", html: "<title>Pricing</title>" },
    { path: "/thank-you/demo", html: '<meta name="robots" content="noindex"/>' },
  ];

  it("lists the indexable pages at the site's address, with lastmod when known", () => {
    const xml = buildSitemap(pages, SITE, (path) => (path === "/" ? "2026-12-04" : undefined));
    expect(xml).toContain(`<loc>${SITE}/</loc>\n    <lastmod>2026-12-04</lastmod>`);
    expect(xml).toContain(`<loc>${SITE}/pricing</loc>\n  </url>`);
    expect(xml).not.toContain("thank-you");
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
  });
});

describe("buildRobots", () => {
  it("opens a production build and names its sitemap", () => {
    expect(buildRobots(SITE, true)).toBe(
      `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
    );
  });

  it("closes every other build", () => {
    expect(buildRobots(SITE, false)).toBe("User-agent: *\nDisallow: /\n");
  });
});
