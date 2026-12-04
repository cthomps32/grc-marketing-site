import type { ReactElement } from "react";

import type { CopySection } from "../content/copyTree";
import { getBlock, getField, getFields, textOf } from "../content/copyTree";
import { linkTo, type PageLinks } from "./base/pageLinks";
import { Copy } from "./Copy";
import { DemoButton } from "./DemoButton";
import { PrimaryButton } from "./PrimaryButton";
import { TextLink } from "./TextLink";

/**
 * The closing section on the night gradient, shared by every page: heading, the 30-minute demo
 * line, and Book a Demo, with any Link lines beside it as text links (canvas TeamInternalAudit:
 * Talk to an Auditor next to the button).
 * A free tool's page leads with its own action instead (action, such as the Self-Check's Get a
 * Starter Pack), with Book a Demo as a Link line.
 * Precondition: the section's Button line says action (Book a Demo by default, the label fixed
 * site-wide, WCAG 3.2.6); every Link label, and action when it isn't Book a Demo, is in links.
 */
export function CloseSection({
  section,
  links = {},
  action = "Book a Demo",
}: {
  section: CopySection;
  links?: PageLinks;
  /** The main button's label, which the section's Button line must match. */
  action?: string;
}): ReactElement {
  if (textOf(getField(section, "Button")) !== action) {
    throw new Error(`close section "${section.heading}": expected "Button: ${action}"`);
  }
  const primary =
    action === "Book a Demo" ? (
      <DemoButton />
    ) : (
      <PrimaryButton to={linkTo(links, action)}>{action}</PrimaryButton>
    );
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
          primary
        ) : (
          <div className="flex flex-wrap items-center gap-28">
            {primary}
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
