import { describe, expect, it } from "vitest";

import { splitPlanHeading } from "./PlanLadder";

describe("splitPlanHeading", () => {
  it("splits the name from a sentence-case price line", () => {
    expect(splitPlanHeading("Essentials, from $24,000 a Year")).toEqual({
      name: "Essentials",
      price: "From $24,000 a year",
    });
  });

  it("keeps capitals that sentence case keeps, such as ERP", () => {
    expect(splitPlanHeading("Starter, from $9,000 a Year per ERP").price).toBe(
      "From $9,000 a year per ERP",
    );
  });

  it("throws on a heading with no price", () => {
    expect(() => splitPlanHeading("Essentials")).toThrow(/Name, from/);
  });
});
