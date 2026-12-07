/**
 * The Solutions panels' timing (W-0291), kept apart from the drawing so it can be tested. All four
 * panels play together for about 4.5 seconds, hold finished for 10 seconds, fade, and repeat
 * (Connor's calls).
 */

/** Seconds for one loop. */
export const PERIOD = 15;
/** A moment when every panel is finished: the still under reduced motion. */
export const STILL = 5;

const PLAY_FROM = 0.3;
const PLAY_SECONDS = 4.2;
/** Play ends at 4.5 seconds; the finished panels then hold for 10 seconds. */
const FADE_FROM = 14.5;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * How far the panels have played (0 to 1) and how visible they are (1 shown, 0 faded) `seconds`
 * into the loop. Precondition: seconds is 0 or more.
 */
export function progressAt(seconds: number): { progress: number; fade: number } {
  const t = seconds % PERIOD;
  return {
    progress: clamp((t - PLAY_FROM) / PLAY_SECONDS),
    fade: 1 - clamp((t - FADE_FROM) / (PERIOD - FADE_FROM)),
  };
}

/** The share (0 to 1) of the step that runs from `from` to `to` of a panel's progress. */
export const stage = (progress: number, from: number, to: number): number =>
  clamp((progress - from) / (to - from));
