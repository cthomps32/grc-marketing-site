/**
 * Shared pieces for the Solutions panels (W-0291): the palette, the fonts, the rectangle type, and
 * the shape each panel module exports. Red is kept for the Critical ranking only (brand rules), so
 * no panel uses it; "remove" is marked in orange.
 */

export type Color = readonly [number, number, number];

export const COLORS = {
  night: [26, 8, 32],
  paper: [251, 241, 238],
  pink: [196, 171, 187],
  ochre: [185, 128, 71],
  orange: [218, 84, 49],
} as const satisfies Record<string, Color>;

export const rgba = (color: Color, alpha: number): string =>
  `rgba(${color.join(",")},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;

const FAMILY = '"Host Grotesk Variable", system-ui, sans-serif';
/** Panel titles, body text, and small labels such as table headers and tags. */
export const FONTS = {
  title: `600 13px ${FAMILY}`,
  body: `400 12px ${FAMILY}`,
  small: `500 10.5px ${FAMILY}`,
} as const;

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** One panel: its Title Case title, and how it draws its content area at a point in the loop. */
export interface Panel {
  title: string;
  /**
   * Draws inside `area`. `progress` runs 0 to 1 over the loop's play time; `fade` is 1 while shown.
   * Postcondition: leaves the context's settings as it found them.
   */
  draw: (context: CanvasRenderingContext2D, area: Rect, progress: number, fade: number) => void;
}

/** Eases a 0 to 1 step out, so movements settle instead of stopping hard. */
export const easeOut = (step: number): number => 1 - (1 - step) ** 3;
