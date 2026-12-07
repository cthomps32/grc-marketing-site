import { describe, expect, it } from "vitest";

import { drawSeal } from "./seal";

/** A canvas context stand-in that records each call by name. */
function recorder() {
  const calls: string[] = [];
  const styles: string[] = [];
  const context = new Proxy(
    {},
    {
      get: (_, name: string) => (name === "calls" ? calls : () => calls.push(name)),
      set: (_, name: string, value: unknown) => {
        if (name === "strokeStyle") styles.push(String(value));
        return true;
      },
    },
  ) as CanvasRenderingContext2D;
  return { context, calls, styles };
}

describe("drawSeal", () => {
  it("strokes two rings and a check, and fills nothing", () => {
    const { context, calls } = recorder();
    drawSeal(context, 50, 50, 11, 1);
    expect(calls.filter((name) => name === "arc")).toHaveLength(2);
    expect(calls.filter((name) => name === "stroke")).toHaveLength(3);
    expect(calls).not.toContain("fill");
    expect(calls).not.toContain("fillText");
  });

  it("draws in ochre at the alpha it is given", () => {
    const { context, styles } = recorder();
    drawSeal(context, 0, 0, 11, 0.5);
    expect(styles.every((style) => style.startsWith("rgba(185,128,71,"))).toBe(true);
    expect(styles).toContain("rgba(185,128,71,0.500)");
  });

  it("draws nothing when fully faded", () => {
    const { context, calls } = recorder();
    drawSeal(context, 0, 0, 11, 0);
    expect(calls).toHaveLength(0);
  });
});
