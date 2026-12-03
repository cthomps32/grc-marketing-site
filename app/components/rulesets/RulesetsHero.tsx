import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { SplitHero } from "../SplitHero";

const loadClock = () => import("../../graphics/cycle-clock/scene");

/**
 * The canvas's hidden line for the clock, which shows cycles the copy doesn't name. Kept here, not
 * in how-we-map.md, as W-0189 did for the findings landscape: the copy files have no Graphic field.
 */
const CLOCK_DESCRIPTION =
  "Graphic: a clock face of ten business cycles, such as Order to Cash, Procure to Pay, and Record to Report, with a hand sweeping past each one.";

/**
 * How We Build Rulesets' hero: the shared split hero with the business cycle clock (W-0057) in a
 * 520px box.
 * Precondition: the Hero section has an h1, a paragraph, and "Button: Book a Demo" as its only
 * button.
 */
export function RulesetsHero({ hero }: { hero: CopySection }): ReactElement {
  return (
    <SplitHero
      hero={hero}
      load={loadClock}
      description={CLOCK_DESCRIPTION}
      graphicHeight="hero-h-520"
    />
  );
}
