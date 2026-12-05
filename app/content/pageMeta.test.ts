import { describe, expect, it } from "vitest";

import { SITE_URL } from "../config/site";
import { canonicalUrl, pageMeta } from "./pageMeta";

describe("canonicalUrl", () => {
  it("joins SITE_URL and the path, keeping the home page's slash", () => {
    expect(canonicalUrl("/")).toBe(`${SITE_URL}/`);
    expect(canonicalUrl("/product")).toBe(`${SITE_URL}/product`);
  });

  it("refuses a trailing slash or a relative path", () => {
    expect(() => canonicalUrl("/product/")).toThrow(/canonical path/);
    expect(() => canonicalUrl("product")).toThrow(/canonical path/);
  });
});

describe("pageMeta", () => {
  const tags = pageMeta({ title: "Product | Countersign", description: "D" }, "/product");

  it("gives the canonical link and og:url the same absolute URL", () => {
    expect(tags).toContainEqual({
      tagName: "link",
      rel: "canonical",
      href: `${SITE_URL}/product`,
    });
    expect(tags).toContainEqual({ property: "og:url", content: `${SITE_URL}/product` });
  });

  it("repeats the title and description for shared links", () => {
    expect(tags).toContainEqual({ title: "Product | Countersign" });
    expect(tags).toContainEqual({ property: "og:title", content: "Product | Countersign" });
    expect(tags).toContainEqual({ property: "og:description", content: "D" });
  });
});

describe("pageMeta with the pre-render's trailing slash", () => {
  it("drops the slash, so the canonical is the address we use", () => {
    expect(pageMeta({ title: "T", description: "D" }, "/product/")).toContainEqual({
      property: "og:url",
      content: `${SITE_URL}/product`,
    });
  });
});

describe("pageMeta for a page reached only after a form", () => {
  const meta = { title: "T", description: "D" };

  it("adds robots noindex when the page isn't indexed (standards 3.16)", () => {
    expect(pageMeta(meta, "/thank-you/demo", { indexed: false })).toContainEqual({
      name: "robots",
      content: "noindex",
    });
  });

  it("adds no robots tag to an indexed page", () => {
    expect(pageMeta(meta, "/product").some((tag) => "name" in tag && tag.name === "robots")).toBe(
      false,
    );
  });
});
