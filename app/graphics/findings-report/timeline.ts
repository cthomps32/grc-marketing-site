/**
 * The Findings Report's timing (W-0290), kept apart from the drawing so it can be tested: rows fill
 * in one after another, the seal stamps, the finished report holds, then it fades and loops.
 */

/** Findings rows on the report. */
export const ROWS = 7;
/** Seconds for one loop. */
export const PERIOD = 9;
/** When the report is finished and sealed: the still under reduced motion. */
export const STILL = 6;

const FIRST_ROW = 0.4;
const ROW_GAP = 0.55;
/** Seconds for a row's bars to grow, then for its chip to appear. */
const BARS = 0.35;
const CHIP = 0.15;
const SEAL_AT = FIRST_ROW + (ROWS - 1) * ROW_GAP + BARS + CHIP + 0.3;
const SEAL = 0.4;
const FADE_AT = 7.4;
const FADE = 1;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export interface Reveal {
  /** Per row, 0 to 1: how far its bars have grown and how far its chip has appeared. */
  rows: { bars: number; chip: number }[];
  /** 0 to 1: the seal's stamp. */
  seal: number;
  /** 1 while shown, falling to 0 as the report clears before the next loop. */
  fade: number;
}

/** What is showing `seconds` into the loop. Precondition: seconds is 0 or more. */
export function revealAt(seconds: number): Reveal {
  const t = seconds % PERIOD;
  const rows = Array.from({ length: ROWS }, (_, row) => {
    const start = FIRST_ROW + row * ROW_GAP;
    return { bars: clamp((t - start) / BARS), chip: clamp((t - start - BARS) / CHIP) };
  });
  return { rows, seal: clamp((t - SEAL_AT) / SEAL), fade: 1 - clamp((t - FADE_AT) / FADE) };
}
