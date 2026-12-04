import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import type { PageLinks } from "../components/base/pageLinks";
import { QuestionRows } from "../components/base/QuestionRows";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/pricing-questions";

const PATH = "/pricing/questions";
/** The questions' intro; the rows run from it to the close (layout C). */
const QUESTIONS_INTRO = "What Buyers Ask Before a Quote";
const CLOSE = "Get a Quote for Your Systems";

/** Where the page's links go, as on the canvas PricingQuestions artboard. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "See the Add-Ons": "/pricing#add-ons",
  "See the Design Partner Terms": "/pricing#design-partners",
};

/** Runs only in the pre-render: reads docs/messaging/pages/pricing-questions.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("pricing-questions") };
}

/** Title, description, canonical, and share tags from pricing-questions.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Pricing Questions (sitemap 5f), in layout C, questions first (W-0116), from the canvas
 * PricingQuestions artboard: the base hero, the six questions buyers ask before a quote, moved
 * from Pricing word for word (W-0120), then the close. Every word comes from pricing-questions.md.
 */
export default function PricingQuestions({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero hero={getSection(copy, "Hero")} eyebrow={menuLabelFor(PATH)} links={LINKS} />
      <QuestionRows
        intro={getSection(copy, QUESTIONS_INTRO)}
        rows={sectionsBetween(copy, QUESTIONS_INTRO, "Close")}
        links={LINKS}
      />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
