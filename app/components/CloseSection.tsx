import type { ReactElement } from "react";

import type { CopySection } from "../content/copyTree";
import { getBlock, getField, getFields, textOf } from "../content/copyTree";
import { linkTo, type PageLinks } from "./base/pageLinks";
import { Copy } from "./Copy";
import { DemoButton } from "./DemoButton";
import { TextLink } from "./TextLink";

/**
 * The closing section on the night gradient, shared by every page: heading, the 30-minute demo
 * line, and Book a Demo, with any Link lines beside it as text links (canvas TeamInternalAudit:
 * Talk to an Auditor next to the button).
 * Precondition: the section's Button line says Book a Demo, the label fixed site-wide (WCAG 3.2.6);
 * every Link label in the section is in links.
 */
export function CloseSection({
  section,
  links = {},
}: {
  section: CopySection;
  links?: PageLinks;
}): ReactElement {
  if (textOf(getField(section, "Button")) !== "Book a Demo") {
    throw new Error(`close section "${section.heading}": expected "Button: Book a Demo"`);
  }
  const labels = getFields(section, "Link").map(textOf);
  return (
    <section className="surface-night bg-night-gradient text-paper">
      <div className="mx-auto flex max-w-content flex-col items-start gap-24 px-32 py-112 max-layout:px-20 max-layout:py-56">
        <h2 className="max-w-intro text-52 leading-108 font-medium tracking-display max-layout:text-h2-phone">
          {section.heading}
        </h2>
        <p className="max-w-text text-19 leading-150 text-night-muted">
          <Copy nodes={getBlock(section, "p")} />
        </p>
        {labels.length === 0 ? (
          <DemoButton />
        ) : (
          <div className="flex flex-wrap items-center gap-28">
            <DemoButton />
            {labels.map((label) => (
              <TextLink key={label} to={linkTo(links, label)} tone="night">
                {label}
              </TextLink>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
