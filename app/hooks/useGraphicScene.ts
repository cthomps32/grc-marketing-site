import type { RefObject } from "react";
import { useEffect, useRef } from "react";

import type { Scene, SceneModule } from "../graphics/types";

export interface GraphicSceneOptions {
  /** Loads the graphic's module; called after first paint, so its code never blocks the page. */
  load: () => Promise<SceneModule>;
  /** The element that takes pointer moves (the section the canvas sits in). */
  pointerTarget?: RefObject<HTMLElement | null>;
  /**
   * Home's rule: at 760px and under, draw the finished frame as a still. Every other graphic is
   * hidden and never loaded at 900px and under (docs/graphics.md section 3).
   */
  stillOnPhones?: boolean;
  onEvent?: (name: string, value: number) => void;
}

const PHONE = "(width <= 760px)";
const NO_GRAPHICS = "(width <= 900px)";
const REDUCED = "(prefers-reduced-motion: reduce)";

/**
 * Runs a canvas graphic (docs/graphics.md section 4): loads it after first paint, sizes the canvas
 * for the screen's pixel ratio, draws a still for reduced motion (and for Home on phones), and
 * otherwise runs it only while it's on screen and the tab is visible.
 * Preconditions: canvasRef is attached to a canvas whose CSS gives it a size. Postconditions:
 * nothing keeps running after unmount; no frame is drawn while the canvas is off screen.
 */
export function useGraphicScene(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  { load, pointerTarget, stillOnPhones = false, onEvent }: GraphicSceneOptions,
): void {
  // The latest callbacks, so a parent re-render never restarts the scene.
  const loadRef = useRef(load);
  const eventRef = useRef(onEvent);
  useEffect(() => {
    loadRef.current = load;
    eventRef.current = onEvent;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const phone = window.matchMedia(PHONE).matches;
    if (!stillOnPhones && window.matchMedia(NO_GRAPHICS).matches) return;
    const still = window.matchMedia(REDUCED).matches || (stillOnPhones && phone);

    let scene: Scene | undefined;
    let frameId = 0;
    let last = 0;
    let onScreen = false;
    let stopped = false;
    const cleanups: (() => void)[] = [];

    const tick = (now: number) => {
      scene?.frame(Math.min(now - last, 50) / 1000);
      last = now;
      frameId = requestAnimationFrame(tick);
    };
    const sync = () => {
      const run = scene !== undefined && !still && onScreen && !document.hidden;
      if (run && frameId === 0) {
        last = performance.now();
        frameId = requestAnimationFrame(tick);
      } else if (!run && frameId !== 0) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    void loadRef
      .current()
      .catch(() => {
        // The page reads fine without its graphic; tell it, so anything waiting on the scene shows.
        eventRef.current?.("failed", 1);
        return undefined;
      })
      .then((module) => {
        if (module === undefined) return;
        const { createScene } = module;
        const context = canvas.getContext("2d");
        if (stopped || !context) return;
        const created = createScene(context, {
          phone,
          onEvent: (name, value) => eventRef.current?.(name, value),
        });
        scene = created;

        const resize = () => {
          const ratio = Math.min(window.devicePixelRatio || 1, 2);
          const { clientWidth: width, clientHeight: height } = canvas;
          canvas.width = Math.round(width * ratio);
          canvas.height = Math.round(height * ratio);
          context.setTransform(ratio, 0, 0, ratio, 0, 0);
          created.resize(width, height);
          if (still) created.drawFinalFrame();
        };
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
        cleanups.push(() => {
          resizeObserver.disconnect();
        });
        resize();
        if (still) return;

        const viewObserver = new IntersectionObserver(([entry]) => {
          onScreen = entry?.isIntersecting ?? false;
          sync();
        });
        viewObserver.observe(canvas);
        document.addEventListener("visibilitychange", sync);
        cleanups.push(() => {
          viewObserver.disconnect();
          document.removeEventListener("visibilitychange", sync);
        });

        const target = pointerTarget?.current;
        if (target) {
          const onMove = (event: PointerEvent) => {
            const box = canvas.getBoundingClientRect();
            created.pointer({ x: event.clientX - box.left, y: event.clientY - box.top });
          };
          const onLeave = () => {
            created.pointer(null);
          };
          target.addEventListener("pointermove", onMove);
          target.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            target.removeEventListener("pointermove", onMove);
            target.removeEventListener("pointerleave", onLeave);
          });
        }
      });

    return () => {
      stopped = true;
      cancelAnimationFrame(frameId);
      for (const cleanup of cleanups) cleanup();
    };
  }, [canvasRef, pointerTarget, stillOnPhones]);
}
