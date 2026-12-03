import type { RefObject } from "react";
import { useEffect } from "react";

/**
 * Turns on a reveal's starting look only once the page's script runs, so without JavaScript the
 * content stays in view (standards 3.18). Sets `data-reveal="set"` first, which CSS uses to jump
 * to the starting look with no transition, then `data-reveal="on"` a frame later, which allows
 * transitions; so nothing animates backwards when the page loads.
 * Precondition: ref is attached to the reveal's container. Postcondition: the attribute is "on"
 * from the second frame after mount.
 */
export function useRevealReady(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.setAttribute("data-reveal", "set");
    const frame = requestAnimationFrame(() => {
      element.setAttribute("data-reveal", "on");
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}
