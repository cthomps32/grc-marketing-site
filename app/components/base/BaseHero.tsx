import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getFields, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { DemoButton } from "../DemoButton";
import { TextLink } from "../TextLink";
import { linkTo, type PageLinks } from "./pageLinks";

/**
 * The base layout's hero on the night gradient (W-0116): the menu's label, the headline, one
 * sub-line, Book a Demo, and any further buttons as text links, as on the canvas. No graphic.
 * Precondition: the Hero section has an h1, a paragraph, and "Button: Book a Demo" first; every
 * other Button label is in links.
 */
export function BaseHero({
  hero,
  eyebrow,
  links,
}: {
  hero: CopySection;
  /** The menu the page sits in, from menuLabelFor. */
  eyebrow: string;
  links: PageLinks;
}): ReactElement {
  const [demoLabel, ...others] = getFields(hero, "Button").map(textOf);
  // The demo button's label is fixed site-wide (WCAG 3.2.6); copy that says otherwise fails the build.
  if (demoLabel !== "Book a Demo") {
    throw new Error(`"## ${hero.heading}": expected "Button: Book a Demo" first`);
  }
  return (
    <section className="surface-night bg-night-gradient text-paper">
      <div className="mx-auto flex max-w-content flex-col items-start gap-22 px-32 pt-112 pb-96 max-layout:px-20 max-layout:py-56">
        <p className="font-mono text-label font-normal text-ochre">{eyebrow}</p>
        <h1 className="max-w-hero text-64 leading-104 font-medium tracking-hero max-layout:text-40 max-layout:leading-108">
          <Copy nodes={getBlock(hero, "h1")} />
        </h1>
        <p className="max-w-lead text-19 leading-150 text-night-muted">
          <Copy nodes={getBlock(hero, "p")} />
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-28">
          <DemoButton />
          {others.map((label) => (
            <TextLink key={label} to={linkTo(links, label)} tone="night">
              {label}
            </TextLink>
          ))}
        </div>
      </div>
    </section>
  );
}
