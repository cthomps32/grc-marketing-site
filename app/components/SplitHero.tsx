import "./SplitHero.css";

import type { ReactElement } from "react";

import type { SceneModule } from "../graphics/types";
import type { CopySection } from "../content/copyTree";
import { getBlock, getFields, textOf } from "../content/copyTree";
import { linkTo, type PageLinks } from "./base/pageLinks";
import { Copy } from "./Copy";
import { DemoButton } from "./DemoButton";
import { Graphic } from "./Graphic";
import { OutlineButton } from "./OutlineButton";
import { TextLink } from "./TextLink";

/**
 * A hero on the night gradient with the copy on the left and a looping canvas graphic on the right,
 * in the canvas's 5:7 split or an even one (How We Build Rulesets' clock, Solutions' Assemble): headline, sub-line,
 * Book a Demo, and any further buttons as text links; or, with `action="outline"`, every button as
 * the night outline button (Resources, whose hero leads to the Starter Pack); or, with
 * `action="none"`, no buttons at all (Starter Pack, whose form is further down the page). The graphic's code loads after first paint,
 * above 900px only; with reduced motion it draws one still. No pause button (W-0166, W-0192).
 * Precondition: the Hero section has an h1 and a paragraph; with the demo action, "Button: Book a
 * Demo" comes first; every other Button label is in links.
 */
export function SplitHero({
  hero,
  links = {},
  load,
  description,
  graphicHeight,
  columns = "grid-cols-split",
  action = "demo",
}: {
  hero: CopySection;
  links?: PageLinks;
  /** Loads the graphic's scene module on demand. */
  load: () => Promise<SceneModule>;
  /** The canvas's hidden line saying what the graphic shows, read by screen readers. */
  description: string;
  /** The graphic box's height as a hero-h-* class, such as "hero-h-520" (shrinks on short windows, W-0198). */
  graphicHeight: string;
  /**
   * The copy and graphic columns: the canvas's 5:7 by default, "grid-cols-2" where long copy
   * would push the hero past a short window (W-0198), or 7:5 where the graphic is small (Pricing).
   */
  columns?: "grid-cols-split" | "grid-cols-2" | "grid-cols-report";
  /**
   * "demo": Book a Demo first, then text links (the default). "outline": outline buttons only.
   * "none": no buttons or links.
   */
  action?: "demo" | "outline" | "none";
}): ReactElement {
  const labels = getFields(hero, "Button").map(textOf);
  const [demoLabel, ...others] = labels;
  // The demo button's label is fixed site-wide (WCAG 3.2.6); copy that says otherwise fails the build.
  if (action === "demo" && demoLabel !== "Book a Demo") {
    throw new Error(`"## ${hero.heading}": expected "Button: Book a Demo" first`);
  }
  return (
    <section className="surface-night bg-night-gradient text-paper">
      <div
        className={`split-hero-grid mx-auto grid max-w-content ${columns} items-center gap-32 px-32 hero-py-88 max-layout:px-20 max-layout:py-56`}
      >
        <div className="flex flex-col items-start hero-gap-22">
          <h1 className="text-56 leading-104 font-medium tracking-hero max-layout:text-40 max-layout:leading-108">
            <Copy nodes={getBlock(hero, "h1")} />
          </h1>
          <p className="text-19 leading-150 text-night-muted">
            <Copy nodes={getBlock(hero, "p")} />
          </p>
          {action !== "none" && (
            <div className="mt-8 flex flex-wrap items-center gap-28">
              {action === "outline" ? (
                labels.map((label) => (
                  <OutlineButton key={label} to={linkTo(links, label)} tone="night">
                    {label}
                  </OutlineButton>
                ))
              ) : (
                <>
                  <DemoButton />
                  {others.map((label) => (
                    <TextLink key={label} to={linkTo(links, label)} tone="night">
                      {label}
                    </TextLink>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
        <div className={`split-hero-graphic ${graphicHeight}`}>
          <Graphic className="split-hero-canvas" load={load} />
          <p className="sr-only">{description}</p>
        </div>
      </div>
    </section>
  );
}
