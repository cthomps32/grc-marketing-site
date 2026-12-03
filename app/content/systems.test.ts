import { describe, expect, it } from "vitest";

import { NAV_MENUS } from "./navigation";
import { findReadySystem, READY_SYSTEMS } from "./systems";

describe("READY_SYSTEMS", () => {
  it("lists the four Ready systems in the W-0100 order", () => {
    expect(READY_SYSTEMS.map((system) => system.code)).toEqual([
      "netsuite",
      "sap-concur",
      "fusion-cloud",
      "business-central",
    ]);
  });

  it("match the ERP menu's names and pages", () => {
    const erpLinks = NAV_MENUS.flatMap((menu) => menu.columns.flatMap((column) => column.links));
    for (const system of READY_SYSTEMS) {
      expect(erpLinks).toContainEqual(
        expect.objectContaining({ label: system.name, to: system.to }),
      );
    }
  });

  it("use codes that are safe in a URL", () => {
    for (const system of READY_SYSTEMS) expect(system.code).toMatch(/^[a-z]+(-[a-z]+)*$/);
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
