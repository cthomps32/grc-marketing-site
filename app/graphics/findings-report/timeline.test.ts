import { describe, expect, it } from "vitest";

import { PERIOD, ROWS, STILL, revealAt } from "./timeline";

describe("revealAt", () => {
  it("starts with an empty report: no rows, no seal", () => {
    const start = revealAt(0);
    expect(start.rows.every((row) => row.bars === 0 && row.chip === 0)).toBe(true);
    expect(start.seal).toBe(0);
    expect(start.fade).toBe(1);
  });

  it("fills rows in order, top first", () => {
    const middle = revealAt(1.6);
    const filled = middle.rows.map((row) => row.bars);
    expect(filled[0]).toBe(1);
    expect(filled.at(-1)).toBe(0);
    for (let k = 1; k < filled.length; k += 1) {
      expect(filled[k]).toBeLessThanOrEqual(filled[k - 1] ?? 1);
    }
  });

  it("shows the finished, sealed report at the still", () => {
    const still = revealAt(STILL);
    expect(still.rows).toHaveLength(ROWS);
    expect(still.rows.every((row) => row.bars === 1 && row.chip === 1)).toBe(true);
    expect(still.seal).toBe(1);
    expect(still.fade).toBe(1);
  });

  it("fades out before the loop starts again, and wraps by the period", () => {
    expect(revealAt(PERIOD - 0.1).fade).toBe(0);
    expect(revealAt(PERIOD + STILL)).toEqual(revealAt(STILL));
  });
});
