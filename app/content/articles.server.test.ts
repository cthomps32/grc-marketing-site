import { readdirSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { ARTICLE_SLUGS } from "./articles";
import { loadCopy } from "./copy.server";

/** Each article copy file's slug, from its name: article-<slug>.md. */
const copySlugs = readdirSync("docs/messaging/pages")
  .filter((name) => name.startsWith("article-") && name.endsWith(".md"))
  .map((name) => name.slice("article-".length, -".md".length));

describe("ARTICLE_SLUGS", () => {
  it("lists every article copy file, so each one publishes (W-0276)", () => {
    expect([...ARTICLE_SLUGS].sort()).toEqual([...copySlugs].sort());
  });

  it("gives every article a meta description of at most 160 characters (standards 3.16)", () => {
    for (const slug of ARTICLE_SLUGS) {
      const { description } = loadCopy(`article-${slug}`).meta;
      expect(description.length, slug).toBeGreaterThan(0);
      expect(description.length, slug).toBeLessThanOrEqual(160);
    }
  });
});
