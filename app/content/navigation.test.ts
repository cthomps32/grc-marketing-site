import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import {
  DEMO_PATH,
  FOOTER_LEGAL_LINKS,
  FOOTER_LINKS,
  isWithin,
  menuHolds,
  linkLabelFor,
  menuLabelFor,
  NAV_MENUS,
  teamLabelFor,
} from "./navigation";

const menuLinks = NAV_MENUS.flatMap((menu) => menu.columns.flatMap((column) => column.links));

/** Every route the sitemap plans, read from its backticked paths. */
const sitemapRoutes = new Set(
  readFileSync("docs/messaging/sitemap.md", "utf-8").match(/(?<=`)\/[a-z0-9/-]*(?=`)/g) ?? [],
);

describe("navigation links", () => {
  it("point only at routes the sitemap plans", () => {
    const paths = [...menuLinks, ...FOOTER_LINKS, ...FOOTER_LEGAL_LINKS].map((link) => link.to);
    const unplanned = [...paths, DEMO_PATH].filter((path) => !sitemapRoutes.has(path));
    expect(unplanned).toEqual([]);
  });

  it("link each page once across the dropdowns (W-0120)", () => {
    const paths = menuLinks.map((link) => link.to);
    expect(paths.length).toBe(new Set(paths).size);
  });

  it("give every dropdown link a description", () => {
    expect(menuLinks.filter((link) => !link.description)).toEqual([]);
  });
});

describe("isWithin", () => {
  it("matches the same path and pages under it", () => {
    expect(isWithin("/product", "/product")).toBe(true);
    expect(isWithin("/product/integrations", "/product")).toBe(true);
  });

  it("does not match a path that only shares a prefix", () => {
    expect(isWithin("/products", "/product")).toBe(false);
  });

  it("matches Home only on Home", () => {
    expect(isWithin("/", "/")).toBe(true);
    expect(isWithin("/product", "/")).toBe(false);
  });
});

describe("menuHolds", () => {
  const productMenu = NAV_MENUS.find((menu) => menu.id === "product");

  it("finds the menu that links to the current page", () => {
    expect(productMenu && menuHolds(productMenu, "/product/audit-trail")).toBe(true);
  });

  it("does not claim pages outside its links", () => {
    expect(productMenu && menuHolds(productMenu, "/pricing")).toBe(false);
  });
});

describe("menuLabelFor", () => {
  it("names the menu a page sits in", () => {
    expect(menuLabelFor("/product/integrations")).toBe("Product");
  });

  it("throws for a page no menu holds", () => {
    expect(() => menuLabelFor("/not-a-page")).toThrow("No nav menu holds /not-a-page");
  });
});

describe("linkLabelFor", () => {
  it("names the menu link that goes to a page", () => {
    expect(linkLabelFor("/solutions/internal-audit")).toBe("Internal Audit");
  });

  it("throws for a page no link goes to", () => {
    expect(() => linkLabelFor("/not-a-page")).toThrow("No nav link goes to /not-a-page");
  });
});

describe("teamLabelFor", () => {
  it("joins the menu and the page's own link label", () => {
    expect(teamLabelFor("/solutions/finance-systems")).toBe(
      "Solutions for ERP and Finance Systems Teams",
    );
  });
});
