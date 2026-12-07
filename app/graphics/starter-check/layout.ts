/** Where the Starter Pack check's numbered rail and its four stacked steps sit in the box. */
import type { Rect } from "../kit";
import { STEP_COUNT } from "./timeline";

/** Space between steps. */
export const GAP = 12;
/** The rail's center line, and where the step cards start to its right. */
export const RAIL_X = 14;
const STEPS_X = 40;
/** How far below a step's top edge its title line, and so its rail dot, sits. */
export const TITLE_Y = 20;
/** Space kept at the box's edges, so the card outlines are never clipped. */
const EDGE = 1;

/**
 * Four steps stacked top to bottom, sharing the box's height evenly, with a rail dot on each
 * step's title line, for a box `width` by `height`.
 * Precondition: the box is taller than the gaps and wider than the rail.
 */
export function stepLayout(
  width: number,
  height: number,
): { steps: Rect[]; dots: { x: number; y: number }[] } {
  const stepHeight = (height - EDGE * 2 - GAP * (STEP_COUNT - 1)) / STEP_COUNT;
  const steps = Array.from({ length: STEP_COUNT }, (_, index) => ({
    x: STEPS_X,
    y: EDGE + index * (stepHeight + GAP),
    width: width - STEPS_X - EDGE,
    height: stepHeight,
  }));
  return { steps, dots: steps.map((step) => ({ x: RAIL_X, y: step.y + TITLE_Y })) };
}
