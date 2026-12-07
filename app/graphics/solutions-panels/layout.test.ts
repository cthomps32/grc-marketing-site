import { describe, expect, it } from "vitest";

import { GAP, panelRects } from "./layout";

describe("panelRects", () => {
  const rects = panelRects(600, 520);

  it("splits the box into four equal panels, two by two", () => {
    expect(rects).toHaveLength(4);
    const [first] = rects;
    expect(rects.every((r) => r.width === first?.width && r.height === first.height)).toBe(true);
  });

  it("orders them left to right, then top to bottom, with an even gap", () => {
    const [topLeft, topRight, bottomLeft] = rects;
    expect(topRight?.y).toBe(topLeft?.y);
    expect((topRight?.x ?? 0) - ((topLeft?.x ?? 0) + (topLeft?.width ?? 0))).toBeCloseTo(GAP);
    expect(bottomLeft?.x).toBe(topLeft?.x);
    expect((bottomLeft?.y ?? 0) - ((topLeft?.y ?? 0) + (topLeft?.height ?? 0))).toBeCloseTo(GAP);
  });

  it("stays inside the box, leaving room for the outlines", () => {
    for (const r of rects) {
      expect(r.x).toBeGreaterThan(0);
      expect(r.y).toBeGreaterThan(0);
      expect(r.x + r.width).toBeLessThan(600);
      expect(r.y + r.height).toBeLessThan(520);
    }
  });
});
