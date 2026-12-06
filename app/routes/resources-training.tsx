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
import type { Route } from "./+types/resources-training";

const PATH = "/resources/training";
const QUESTIONS_INTRO = "What Teams Ask Before and After They Start";
const AFTER_QUESTIONS = "More Answers in Our Articles";
const CLOSE = "See the Software Your Team Would Learn";

/**
 * Where the page's links go, as on the canvas ResourcesTraining artboard. The finding article isn't
 * written yet (C-0120; the canvas links it to #), so its link points at the planned file in
 * assets/training and 404s until it lands. The mitigating controls guide is built by
 * docs/messaging/_tools/training/build_controls_guide.py (W-0283).
 */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "See How Your Data Gets In": "/product/integrations",
  "Download the Article (PDF)": "/training/how-to-read-a-finding.pdf",
  "Download the Guide (PDF)": "/training/common-mitigating-controls.pdf",
  "See the Free Resources": "/resources#extras",
  "See Pricing": "/pricing",
  "Read the Articles": "/resources/articles",
};

/** Runs only in the pre-render: reads docs/messaging/pages/resources-training.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("resources-training") };
}

/** Title, description, canonical, and share tags from resources-training.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Training and Docs (sitemap 5d), in the questions first layout C (W-0116) from the canvas
 * ResourcesTraining artboard: the hero, each free guide and customer offer under the question it
 * answers, the articles row, then the close. Every word comes from resources-training.md.
 */
export default function ResourcesTraining({ loaderData }: Route.ComponentProps): ReactElement {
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
