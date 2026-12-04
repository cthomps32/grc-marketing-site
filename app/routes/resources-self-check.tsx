import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { BaseRows } from "../components/base/BaseRows";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { FIRST_QUESTION_ID, SelfCheck } from "../components/resources/SelfCheck";
import { GROUP_SLOT } from "../components/resources/selfCheckScore";
import { loadCopy } from "../content/copy.server";
import { getField, getSection, sectionsBetween, textOf } from "../content/copyTree";
import { DEMO_PATH, menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/resources-self-check";

const PATH = "/resources/self-check";
const START = "Start the Self-Check";
const STARTER_PACK = "Get a Starter Pack";
const HOW = "How It Works";
const SCORE = "Your Score";
const CLOSE = "See It on Your Own Data";

/** Where the page's buttons go, as on the canvas SelfCheck artboard. */
const LINKS: PageLinks = {
  [START]: `${PATH}#${FIRST_QUESTION_ID}`,
  [STARTER_PACK]: "/starter-pack",
  "Book a Demo": DEMO_PATH,
};

/**
 * Runs only in the pre-render: reads docs/messaging/pages/self-check.md (site-stack 5). Its
 * `[group]` slot keeps a stand-in the page fills with the lowest group as answers change.
 */
export function loader() {
  return { copy: loadCopy("self-check", { fill: { group: GROUP_SLOT } }) };
}

/** Title, description, canonical, and share tags from self-check.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Access Control Self-Check (sitemap 5g), in the quiz layout (W-0122) from the canvas SelfCheck
 * artboard: the hero's Start the Self-Check jumps to question 1, How It Works as a ruled row, the
 * four groups of questions scored in the browser with nothing sent or stored, the score, then the
 * close leading to the Starter Pack, the step after this page. Every word comes from the copy file.
 */
export default function ResourcesSelfCheck({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  const how = getSection(copy, HOW);
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={menuLabelFor(PATH)}
        links={LINKS}
        action={START}
      />
      <BaseRows sections={[how]} links={LINKS} leads />
      <SelfCheck
        groups={sectionsBetween(copy, HOW, SCORE)}
        options={textOf(getField(how, "Options")).split(", ")}
        score={getSection(copy, SCORE)}
      />
      <CloseSection section={getSection(copy, CLOSE)} links={LINKS} action={STARTER_PACK} />
    </>
  );
}
