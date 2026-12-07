import { describe, expect, it } from "vitest";

import { drawSeal, sealOuterRadius } from "./seal";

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

  it("centers both rings on the point, the outer one at sealOuterRadius", () => {
    const arcs: number[][] = [];
    const context = new Proxy(
      {},
      {
        get: (_, name: string) =>
          name === "arc" ? (...args: number[]) => arcs.push(args.slice(0, 3)) : () => undefined,
        set: () => true,
      },
    ) as CanvasRenderingContext2D;
    drawSeal(context, 40, 60, 10, 1);
    expect(arcs).toEqual([
      [40, 60, 10],
      [40, 60, sealOuterRadius(10)],
    ]);
  });

  it("puts the context back as it found it", () => {
    const { context, calls } = recorder();
    drawSeal(context, 0, 0, 11, 1);
    expect(calls[0]).toBe("save");
    expect(calls.at(-1)).toBe("restore");
  });

  it("draws nothing when fully faded", () => {
    const { context, calls } = recorder();
    drawSeal(context, 0, 0, 11, 0);
    expect(calls).toHaveLength(0);
  });
});
