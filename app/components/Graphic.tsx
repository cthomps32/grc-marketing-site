import type { ReactElement } from "react";
import { useRef } from "react";

import type { GraphicSceneOptions } from "../hooks/useGraphicScene";
import { useGraphicScene } from "../hooks/useGraphicScene";

/**
 * The shared wrapper for every canvas graphic (docs/graphics.md section 4). The canvas is
 * decorative (aria-hidden): the copy beside it carries the meaning. Its size comes from the
 * className, set before the code loads, so nothing shifts. No pause or play buttons (W-0146).
 */
export function Graphic({
  className,
  ...options
}: GraphicSceneOptions & { className: string }): ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useGraphicScene(canvasRef, options);
  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
