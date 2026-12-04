import type { ReactElement } from "react";

import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { PRODUCT_FRAME } from "../components/product/productStyles";
import { RuledListSection } from "../components/product/ProductTextSections";
import { SplitRow } from "../components/resources/ResourcesSections";
import { SplitHero } from "../components/SplitHero";
import { TeamRows } from "../components/who-we-are/TeamRows";
import { loadCopy } from "../content/copy.server";
import { getSection } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/who-we-are";

const loadSignature = () => import("../graphics/signature/scene");

/**
 * The canvas's hidden line for the graphic. Kept here, not in who-we-are.md, as W-0189 did for the
 * findings landscape: the copy files have no Graphic field.
 */
const SIGNATURE_DESCRIPTION =
  "Graphic: three signature strokes, labeled Connor Thompson, Daniel Holthus, and Jorgen Mandl, drawing themselves in and meeting on one line labeled Countersign.";

const STORY = "Why We Started Countersign";
const CLOSE = "See the Software with the People Who Built It";

/** Where each person's LinkedIn link goes (who-we-are.md notes, Connor 2026-11-25). */
const LINKS: PageLinks = {
  "Connor on LinkedIn": "https://www.linkedin.com/in/connor-thompson32",
  "Daniel on LinkedIn": "https://www.linkedin.com/in/daniel-holthus",
  "Jorgen on LinkedIn": "https://www.linkedin.com/in/jorgen-mandl",
};

/** Runs only in the pre-render: reads docs/messaging/pages/who-we-are.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("who-we-are") };
}

/** Title, description, canonical, and share tags from who-we-are.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Who We Are (sitemap 6), from the canvas WhoWeAre artboard: the split hero with the Signature
 * graphic (W-0160), the story beside its heading, the team as photo rows on the surface band, How
 * We Work as ruled rows, then the close. Every word comes from who-we-are.md.
 */
export default function WhoWeAre({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <SplitHero
        hero={getSection(copy, "Hero")}
        load={loadSignature}
        description={SIGNATURE_DESCRIPTION}
        graphicHeight="hero-h-420"
      />
      <section>
        <div className={PRODUCT_FRAME}>
          <SplitRow section={getSection(copy, STORY)} links={LINKS} id="why-we-started" />
        </div>
      </section>
      <TeamRows section={getSection(copy, "The Team")} links={LINKS} />
      <RuledListSection section={getSection(copy, "How We Work")} />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
