import "./ProductHero.css";

import type { ReactElement } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getFields, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { DemoButton } from "../DemoButton";
import { Graphic } from "../Graphic";
import { TextLink } from "../TextLink";

const STARTER_PACK_PATH = "/starter-pack";

const loadConstellation = () => import("../../graphics/constellation/scene");

/**
 * Product's hero on the night gradient: headline, sub-line, Book a Demo, and the Starter Pack link
 * in the left half, with the constellation (W-0051) across the hero behind them. Its code loads
 * after first paint, above 900px only; with reduced motion it draws one still.
 * Precondition: product.md's Hero has an h1, one paragraph, and the Book a Demo then Starter Pack
 * Button lines.
 */
export function ProductHero({ hero }: { hero: CopySection }): ReactElement {
  const [demoLabel, packLabel] = getFields(hero, "Button").map(textOf);
  // The demo button's label is fixed site-wide (WCAG 3.2.6); copy that says otherwise fails the build.
  if (demoLabel !== "Book a Demo" || packLabel === undefined) {
    throw new Error('product.md Hero: expected "Button: Book a Demo" then the Starter Pack button');
  }
  return (
    <section className="product-hero surface-night bg-night-gradient text-paper">
      <Graphic className="product-hero-canvas" load={loadConstellation} />
      <div className="product-hero-grid mx-auto max-w-content px-32 hero-pt-112 hero-pb-96 max-layout:gap-24 max-layout:px-20 max-layout:py-56">
        <div className="flex flex-col items-start hero-gap-22">
          <h1 className="text-64 leading-104 font-medium tracking-hero max-layout:text-40 max-layout:leading-108">
            <Copy nodes={getBlock(hero, "h1")} />
          </h1>
          <p className="text-19 leading-150 text-night-muted">
            <Copy nodes={getBlock(hero, "p")} />
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-28">
            <DemoButton />
            <TextLink to={STARTER_PACK_PATH} tone="night">
              {packLabel}
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
