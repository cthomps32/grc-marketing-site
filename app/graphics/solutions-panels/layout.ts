/** Where the four Solutions panels sit in the graphic's box (W-0291). */
import type { Rect } from "../kit";

/** Space between panels. */
export const GAP = 14;
/** Space kept at the box's edges, so the panel outlines are never clipped. */
const EDGE = 1;

/**
 * Four equal panels, two by two, for a box `width` by `height`: top left, top right, bottom left,
 * bottom right. Precondition: the box is larger than the gap.
 */
export function panelRects(width: number, height: number): Rect[] {
  const panelWidth = (width - EDGE * 2 - GAP) / 2;
  const panelHeight = (height - EDGE * 2 - GAP) / 2;
  return [0, 1, 2, 3].map((index) => ({
    x: EDGE + (index % 2) * (panelWidth + GAP),
    y: EDGE + Math.floor(index / 2) * (panelHeight + GAP),
    width: panelWidth,
    height: panelHeight,
  }));
}
