import type { ReactElement } from "react";

import type { CopySection } from "../content/copyTree";
import { getBlock, getField, textOf } from "../content/copyTree";
import { Copy } from "./Copy";
import { DemoButton } from "./DemoButton";

/**
 * The closing section on the night gradient, shared by Home and Product: heading, the 30-minute
 * demo line, and Book a Demo.
 * Precondition: the section's Button line says Book a Demo, the label fixed site-wide (WCAG 3.2.6).
 */
export function CloseSection({ section }: { section: CopySection }): ReactElement {
  if (textOf(getField(section, "Button")) !== "Book a Demo") {
    throw new Error(`close section "${section.heading}": expected "Button: Book a Demo"`);
  }
  return (
    <section className="surface-night bg-night-gradient text-paper">
      <div className="mx-auto flex max-w-content flex-col items-start gap-24 px-32 py-112 max-layout:px-20 max-layout:py-56">
        <h2 className="max-w-intro text-52 leading-108 font-medium tracking-display max-layout:text-h2-phone">
          {section.heading}
        </h2>
        <p className="max-w-text text-19 leading-150 text-night-muted">
          <Copy nodes={getBlock(section, "p")} />
        </p>
        <DemoButton />
      </div>
    </section>
  );
}
