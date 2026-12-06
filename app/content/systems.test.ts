import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { findReadySystem, pageOf, READY_SYSTEMS } from "./systems";

describe("READY_SYSTEMS", () => {
  it("lists the W-0100 four, then the five from the ERP Systems table", () => {
    expect(READY_SYSTEMS.map((system) => system.code)).toEqual([
      "netsuite",
      "sap-concur",
      "fusion-cloud",
      "business-central",
      "sap-s4hana",
      "dynamics-finance-operations",
      "peoplesoft",
      "acumatica",
      "sage-intacct",
    ]);
  });

  it("link only to pages the sitemap plans, for each system with a page", () => {
    // ERPs We Currently Cover links each system's page from this list, not the menu (W-0276).
    const sitemap = readFileSync("docs/messaging/sitemap.md", "utf-8");
    for (const system of READY_SYSTEMS.filter(({ to }) => to !== undefined)) {
      expect(sitemap).toContain(`\`${String(system.to)}\``);
    }
  });

  it("use codes that are safe in a URL", () => {
    for (const system of READY_SYSTEMS) expect(system.code).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("refuses a page for a system that has none", () => {
    expect(pageOf(READY_SYSTEMS[0] ?? { code: "", name: "", shortName: "" })).toBe(
      "/erp-systems/netsuite",
    );
    expect(() => pageOf({ code: "acumatica", name: "Acumatica", shortName: "Acumatica" })).toThrow(
      /Acumatica has no ERP page/,
    );
  });
});

describe("findReadySystem", () => {
  it("finds a system by its code", () => {
    expect(findReadySystem("fusion-cloud")?.shortName).toBe("Fusion Cloud");
  });

  it("returns undefined for codes not on the list", () => {
    expect(findReadySystem("other")).toBeUndefined();
    expect(findReadySystem("NetSuite")).toBeUndefined();
    expect(findReadySystem("")).toBeUndefined();
  });
});
