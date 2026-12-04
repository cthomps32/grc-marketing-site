import type { ReactElement } from "react";

import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { PlanLadder } from "../components/pricing/PlanLadder";
import { TableBand } from "../components/pricing/TableBand";
import { SplitSections } from "../components/security/SplitSections";
import { SplitHero } from "../components/SplitHero";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/pricing";

const loadGem = () => import("../graphics/gem/scene");
/** The canvas's hidden line for the gem, read by screen readers. */
const GEM_DESCRIPTION = "Graphic: a faceted gem turning slowly.";

const COMPARE = "Compare Plans";
const ADD_ONS = "Add-Ons";
/** The split rows run from How We Count to the close. */
const HOW_WE_COUNT = "How We Count Users and Systems";
const CLOSE = "Get a Quote for Your Systems";
/** In-page ids the copy file keeps (pricing.md's note), by section heading. */
const ANCHORS = {
  [HOW_WE_COUNT]: "how-we-count",
  "Design Partners": "design-partners",
  "Pricing Questions": "questions",
};

/** Where the page's links go, as on the canvas Pricing artboard. */
const LINKS: PageLinks = {
  "Read the Pricing Questions": "/pricing/questions",
};

/** Runs only in the pre-render: reads docs/messaging/pages/pricing.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("pricing") };
}

/** Title, description, canonical, and share tags from pricing.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Pricing (sitemap 5), from the canvas Pricing artboard: the hero with the gem, the four plans as a
 * ladder of full-width rows (never cards, bans 2 and 6), the comparison and add-on tables, then
 * How We Count, Design Partners and Pricing Questions as split rows, and the close. List prices
 * only (W-0094). Every word comes from pricing.md.
 */
export default function Pricing({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <SplitHero
        hero={getSection(copy, "Hero")}
        load={loadGem}
        description={GEM_DESCRIPTION}
        graphicHeight="hero-h-440"
        columns="grid-cols-report"
      />
      <PlanLadder section={getSection(copy, "Plans")} />
      <TableBand section={getSection(copy, COMPARE)} id="compare" />
      <TableBand section={getSection(copy, ADD_ONS)} id="add-ons" surface />
      <SplitSections
        sections={[getSection(copy, HOW_WE_COUNT), ...sectionsBetween(copy, HOW_WE_COUNT, "Close")]}
        links={LINKS}
        anchors={ANCHORS}
      />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
