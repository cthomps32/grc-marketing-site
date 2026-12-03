/**
 * The contract between the shared graphics wrapper (app/components/Graphic.tsx) and each canvas
 * graphic in app/graphics/<name>/ (docs/graphics.md section 4).
 */

export interface SceneOptions {
  /** True on phones (760px and under), where a graphic draws for a smaller box. */
  phone: boolean;
  /** Tells the page about a moment in the scene, such as how many hero lines to show. */
  onEvent?: (name: string, value: number) => void;
}

/** Where the pointer is over the canvas, in CSS pixels, or null once it leaves. */
export interface ScenePointer {
  x: number;
  y: number;
}

export interface Scene {
  /** The canvas's CSS size changed; the wrapper has already scaled the context for the screen. */
  resize: (width: number, height: number) => void;
  /** Moves the scene on by `seconds` and draws, skipping the draw when nothing changed. */
  frame: (seconds: number) => void;
  /** Draws the last frame once, as a still (reduced motion, phones). */
  drawFinalFrame: () => void;
  pointer: (point: ScenePointer | null) => void;
}

export type SceneFactory = (context: CanvasRenderingContext2D, options: SceneOptions) => Scene;

/** What a graphic's module exports, loaded on demand so its code stays out of the main bundle. */
export interface SceneModule {
  createScene: SceneFactory;
}
