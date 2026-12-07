/**
 * The Starter Pack check's timing, kept apart from the drawing so it can be tested. The four steps
 * play one after another, top to bottom, for about 5 seconds in all, hold finished for 10
 * seconds, fade, and repeat (Connor's calls; the same 15 second loop as the Solutions panels).
 */

/** Seconds for one loop. */
export const PERIOD = 15;
/** A moment when every step is finished: the still under reduced motion. */
export const STILL = 5;
export const STEP_COUNT = 4;

const PLAY_FROM = 0.3;
/** Each step's play time; the last ends at 4.7 seconds, then all four hold for about 10. */
const STEP_SECONDS = 1.1;
const FADE_FROM = 14.5;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * How far each step has played (0 to 1, top step first) and how visible the graphic is (1 shown,
 * 0 faded) `seconds` into the loop. Precondition: seconds is 0 or more.
 */
export function stepsAt(seconds: number): { steps: number[]; fade: number } {
  const t = seconds % PERIOD;
  return {
    steps: Array.from({ length: STEP_COUNT }, (_, index) =>
      clamp((t - PLAY_FROM - index * STEP_SECONDS) / STEP_SECONDS),
    ),
    fade: 1 - clamp((t - FADE_FROM) / (PERIOD - FADE_FROM)),
  };
}

/** The share (0 to 1) of the part that runs from `from` to `to` of a step's progress. */
export const stage = (progress: number, from: number, to: number): number =>
  clamp((progress - from) / (to - from));
