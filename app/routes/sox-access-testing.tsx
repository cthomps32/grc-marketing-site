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
import type { Route } from "./+types/sox-access-testing";

const PATH = "/solutions/sox-access-testing";
/** The questions' intro, and the plain row after the questions (layout C). */
const QUESTIONS_INTRO = "What Testers Ask";
const AFTER_QUESTIONS = "What We Don't Claim";
const CLOSE = "Have the Evidence Ready Before the Tester Asks";

/** Where the page's buttons and links go, as on the canvas SoxAccessTesting artboard. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "Read the Full SOX Access Testing Article": "/resources/articles/sox-access-testing",
  // The source the KPMG figures come from (sox-access-testing.md notes).
  "Read the KPMG Report":
    "https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/mastering-it-scoping-for-sox-compliance.pdf",
  "See How We Build Rulesets": "/product/how-we-build-rulesets",
  "See the Release Notes": "/erp-systems/release-notes",
};

/** Runs only in the pre-render: reads docs/messaging/pages/sox-access-testing.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("sox-access-testing") };
}

/** Title, description, canonical, and share tags from sox-access-testing.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * SOX Access Testing (sitemap 3i), in layout C, questions first (W-0116), from the canvas
 * SoxAccessTesting artboard: the base hero, one plain row, the six questions a tester asks, the
 * plain row after them, then the close. Every word comes from sox-access-testing.md.
 */
export default function SoxAccessTesting({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero hero={getSection(copy, "Hero")} eyebrow={menuLabelFor(PATH)} links={LINKS} />
      <BaseRows sections={sectionsBetween(copy, "Hero", QUESTIONS_INTRO)} links={LINKS} leads />
      <QuestionRows
        intro={getSection(copy, QUESTIONS_INTRO)}
        rows={sectionsBetween(copy, QUESTIONS_INTRO, AFTER_QUESTIONS)}
        links={LINKS}
      />
      <BaseRows
        sections={[
          getSection(copy, AFTER_QUESTIONS),
          ...sectionsBetween(copy, AFTER_QUESTIONS, "Close"),
        ]}
        links={LINKS}
      />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
