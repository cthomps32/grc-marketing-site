import "./RulesetsHero.css";

import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getFields, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { DemoButton } from "../DemoButton";
import { Graphic } from "../Graphic";

const loadClock = () => import("../../graphics/cycle-clock/scene");

/**
 * The canvas's hidden line for the clock, which shows cycles the copy doesn't name. Kept here, not
 * in how-we-map.md, as W-0189 did for the findings landscape: the copy files have no Graphic field.
 */
const CLOCK_DESCRIPTION =
  "Graphic: a clock face of ten business cycles, such as Order to Cash, Procure to Pay, and Record to Report, with a hand sweeping past each one.";

/**
 * How We Build Rulesets' hero on the night gradient: headline, sub-line, and Book a Demo on the
 * left, the business cycle clock (W-0057) on the right. The clock's code loads after first paint,
 * above 900px only; with reduced motion it draws one still. No pause button (W-0166).
 * Precondition: the Hero section has an h1, a paragraph, and "Button: Book a Demo" as its only
 * button.
 */
export function RulesetsHero({ hero }: { hero: CopySection }): ReactElement {
  const buttons = getFields(hero, "Button").map(textOf);
  // The demo button's label is fixed site-wide (WCAG 3.2.6); copy that says otherwise fails the build.
  if (buttons.length !== 1 || buttons[0] !== "Book a Demo") {
    throw new Error(`"## ${hero.heading}": expected only "Button: Book a Demo"`);
  }
  return (
    <section className="surface-night bg-night-gradient text-paper">
      <div className="rulesets-hero-grid mx-auto grid max-w-content grid-cols-split items-center gap-32 px-32 hero-py-88 max-layout:px-20 max-layout:py-56">
        <div className="flex flex-col items-start hero-gap-22">
          <h1 className="text-56 leading-104 font-medium tracking-hero max-layout:text-40 max-layout:leading-108">
            <Copy nodes={getBlock(hero, "h1")} />
          </h1>
          <p className="text-19 leading-150 text-night-muted">
            <Copy nodes={getBlock(hero, "p")} />
          </p>
          <div className="mt-8">
            <DemoButton />
          </div>
        </div>
        <div className="rulesets-clock hero-h-520">
          <Graphic className="rulesets-clock-canvas" load={loadClock} />
          <p className="sr-only">{CLOCK_DESCRIPTION}</p>
        </div>
      </div>
    </section>
  );
}
