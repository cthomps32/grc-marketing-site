import { describe, expect, it } from "vitest";

import { PERIOD, STILL, progressAt, stage } from "./timeline";

describe("progressAt", () => {
  it("starts empty and fully shown", () => {
    expect(progressAt(0)).toEqual({ progress: 0, fade: 1 });
  });

  it("plays forward, then holds finished at the still", () => {
    const early = progressAt(1).progress;
    const later = progressAt(3).progress;
    expect(early).toBeGreaterThan(0);
    expect(later).toBeGreaterThan(early);
    expect(progressAt(STILL)).toEqual({ progress: 1, fade: 1 });
  });

  it("fades out before the loop starts again, and wraps by the period", () => {
    expect(progressAt(PERIOD - 0.01).fade).toBeLessThan(0.05);
    expect(progressAt(PERIOD + 2)).toEqual(progressAt(2));
  });

  it("holds the finished panels for 10 seconds before fading (Connor's call)", () => {
    expect(progressAt(4.5)).toEqual({ progress: 1, fade: 1 });
    expect(progressAt(14.5)).toEqual({ progress: 1, fade: 1 });
    expect(PERIOD).toBe(15);
  });
});

describe("stage", () => {
  it("maps a slice of the progress to 0 to 1, clamped", () => {
    expect(stage(0.1, 0.2, 0.6)).toBe(0);
    expect(stage(0.4, 0.2, 0.6)).toBeCloseTo(0.5);
    expect(stage(0.9, 0.2, 0.6)).toBe(1);
  });
});
