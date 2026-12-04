import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { BaseRows } from "../components/base/BaseRows";
import type { PageLinks } from "../components/base/pageLinks";
import { QuestionRows } from "../components/base/QuestionRows";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/resources-buyers-guide";

const PATH = "/resources/buyers-guide";
/** The questions' intro, and the plain row after the questions (layout C). */
const QUESTIONS_INTRO = "Ten Questions to Ask Any Vendor";
const AFTER_QUESTIONS = "Where We'll Say No";
const CLOSE = "Ask Us All Ten on a Call";

/** Where the page's buttons and links go, as on the canvas BuyersGuide artboard. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "See the NetSuite Ruleset": "/erp-systems/netsuite",
  "See the Release Notes": "/erp-systems/release-notes",
  "See How We Build Rulesets": "/product/how-we-build-rulesets",
  "See the Audit Trail": "/product/audit-trail",
  "See How Your Data Gets In": "/product/integrations",
  "See Pricing": "/pricing",
  "See the Trust Center": "/trust",
};

/** Runs only in the pre-render: reads docs/messaging/pages/buyers-guide.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("buyers-guide") };
}

/** Title, description, canonical, and share tags from buyers-guide.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * How to Choose Access Control Software (sitemap 5h), in layout C, questions first (W-0116), from
 * the canvas BuyersGuide artboard: the base hero, the ten questions a buyer should ask any vendor,
 * each with how we answer it, the plain row on where we'll say no, then the close. Names no
 * competitor (W-0015). Every word comes from buyers-guide.md.
 */
export default function ResourcesBuyersGuide({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero hero={getSection(copy, "Hero")} eyebrow={menuLabelFor(PATH)} links={LINKS} />
      <QuestionRows
        intro={getSection(copy, QUESTIONS_INTRO)}
        rows={sectionsBetween(copy, QUESTIONS_INTRO, AFTER_QUESTIONS)}
        links={LINKS}
      />
      <BaseRows sections={[getSection(copy, AFTER_QUESTIONS)]} links={LINKS} />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
