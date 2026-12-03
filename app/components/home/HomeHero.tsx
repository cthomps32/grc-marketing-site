import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getField, getFields, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { DemoButton } from "../DemoButton";
import { TextLink } from "../TextLink";

const STARTER_PACK_PATH = "/starter-pack";

/**
 * Home's hero from the canvas (Main artboard): label, headline, sub-line, Book a Demo, and the
 * Starter Pack link, centered on the night gradient. The key and lock graphic (docs/home-hero.md)
 * is added in its own step; until then the section ends below the buttons.
 * Precondition: home.md's Hero has a Label, an h1, one paragraph, and two Button lines.
 */
export function HomeHero({ hero }: { hero: CopySection }): ReactElement {
  const [demoLabel, packLabel] = getFields(hero, "Button").map(textOf);
  // The demo button's label is fixed site-wide (WCAG 3.2.6); copy that says otherwise fails the build.
  if (demoLabel !== "Book a Demo" || packLabel === undefined) {
    throw new Error('home.md Hero: expected "Button: Book a Demo" then the Starter Pack button');
  }
  const subLine = getBlock(hero, "p");
  return (
    <section className="surface-night bg-night-gradient text-paper">
      <div className="mx-auto flex max-w-content flex-col items-center gap-24 px-32 pt-104 pb-96 text-center max-layout:px-20 max-layout:pt-56 max-layout:pb-56">
        <p className="text-label text-night-muted">
          <Copy nodes={getField(hero, "Label")} />
        </p>
        <h1 className="max-w-hero text-h1 font-medium tracking-hero max-layout:text-40 max-layout:leading-108">
          <Copy nodes={getBlock(hero, "h1")} />
        </h1>
        <p className="max-w-lead text-19 leading-150 text-night-muted">
          <Copy nodes={subLine} />
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-28">
          <DemoButton />
          <TextLink to={STARTER_PACK_PATH} tone="night">
            {packLabel}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
