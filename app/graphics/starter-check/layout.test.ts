import { describe, expect, it } from "vitest";

import { GAP, RAIL_X, stepLayout } from "./layout";

describe("stepLayout", () => {
  const { steps, dots } = stepLayout(552, 480);

  it("stacks four steps top to bottom with an even gap, right of the rail", () => {
    expect(steps).toHaveLength(4);
    steps.forEach((step, index) => {
      expect(step.x).toBeGreaterThan(RAIL_X);
      const below = steps[index + 1];
      if (below) expect(below.y - (step.y + step.height)).toBeCloseTo(GAP);
    });
  });

  it("keeps every step inside the box", () => {
    const last = steps[3];
    expect(last && last.y + last.height).toBeLessThanOrEqual(480);
    steps.forEach((step) => {
      expect(step.x + step.width).toBeLessThanOrEqual(552);
    });
  });

  it("puts one rail dot on each step's title line, on the rail", () => {
    expect(dots).toHaveLength(4);
    dots.forEach((dot, index) => {
      expect(dot.x).toBe(RAIL_X);
      const step = steps[index];
      expect(step && dot.y > step.y && dot.y < step.y + step.height).toBe(true);
    });
  });
});
