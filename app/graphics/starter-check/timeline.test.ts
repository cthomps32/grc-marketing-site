import { describe, expect, it } from "vitest";

import { PERIOD, STEP_COUNT, STILL, stepsAt } from "./timeline";

describe("stepsAt", () => {
  it("starts with no step played and everything shown", () => {
    expect(stepsAt(0)).toEqual({ steps: [0, 0, 0, 0], fade: 1 });
  });

  it("plays the steps in order: each starts only once the one above has finished", () => {
    for (let seconds = 0; seconds < STILL; seconds += 0.05) {
      const { steps } = stepsAt(seconds);
      for (let index = 1; index < STEP_COUNT; index += 1) {
        if ((steps[index] ?? 0) > 0) expect(steps[index - 1]).toBe(1);
      }
    }
  });

  it("finishes every step by about 5 seconds and holds them for 10 (Connor's call)", () => {
    expect(stepsAt(STILL)).toEqual({ steps: [1, 1, 1, 1], fade: 1 });
    expect(stepsAt(14.5)).toEqual({ steps: [1, 1, 1, 1], fade: 1 });
    expect(PERIOD).toBe(15);
  });

  it("fades out before the loop starts again, and wraps by the period", () => {
    expect(stepsAt(PERIOD - 0.01).fade).toBeLessThan(0.05);
    expect(stepsAt(PERIOD + 2)).toEqual(stepsAt(2));
  });
});
