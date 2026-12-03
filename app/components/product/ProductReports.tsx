import "./ProductReports.css";

import type { ReactElement } from "react";
import { useRef } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock } from "../../content/copyTree";
import { LANDSCAPE_DESCRIPTION } from "../../graphics/findings-landscape/owners";
import { Copy } from "../Copy";
import { Graphic } from "../Graphic";
import { PRODUCT_BODY, PRODUCT_FRAME, PRODUCT_H2, PRODUCT_H3 } from "./productStyles";

const loadLandscape = () => import("../../graphics/findings-landscape/scene");

/**
 * "Reports Management Can Act On" with "An Audit Trail on Every Report" under it as a sub-heading,
 * as on the canvas, beside the findings landscape (W-0053), still until hovered.
 * Precondition: each section has one paragraph.
 */
export function ProductReports({
  reports,
  auditTrail,
}: {
  reports: CopySection;
  auditTrail: CopySection;
}): ReactElement {
  const graphicRef = useRef<HTMLDivElement>(null);
  return (
    <section>
      <div className={PRODUCT_FRAME}>
        <div className="reports-grid max-layout:gap-24">
          <div className="flex flex-col gap-16">
            <h2 className={PRODUCT_H2}>{reports.heading}</h2>
            <p className={PRODUCT_BODY}>
              <Copy nodes={getBlock(reports, "p")} />
            </p>
            <h3 className={PRODUCT_H3}>{auditTrail.heading}</h3>
            <p className={PRODUCT_BODY}>
              <Copy nodes={getBlock(auditTrail, "p")} />
            </p>
          </div>
          <div ref={graphicRef} className="reports-graphic">
            <Graphic className="reports-canvas" load={loadLandscape} pointerTarget={graphicRef} />
            <p className="sr-only">{LANDSCAPE_DESCRIPTION}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
