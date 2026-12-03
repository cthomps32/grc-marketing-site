import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { BaseRows } from "../components/base/BaseRows";
import { NumberedPath } from "../components/base/NumberedPath";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/ipo-readiness";

const PATH = "/solutions/ipo-readiness";
/** The pinned intro, and the first plain row after the numbered steps (layout B). */
const PATH_INTRO = "Build It in This Order";
const AFTER_STEPS = "When Each Piece Is Due";
const CLOSE = "Start Your First SOX Year With Access Evidence in Order";

/** Where the page's buttons and links go, as on the canvas IpoReadiness artboard. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "Take the Access Control Self-Check": "/resources/self-check",
  "See the Product": "/product",
};

/** Runs only in the pre-render: reads docs/messaging/pages/ipo-readiness.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("ipo-readiness") };
}

/** Title, description, canonical, and share tags from ipo-readiness.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * IPO Readiness (sitemap 3h), in the numbered path layout B (W-0116) from the canvas IpoReadiness
 * artboard: the centered hero, one plain row, the five steps beside their pinned intro, the
 * timeline, the blank worksheet, and How We Help as plain rows, then the close. Every word comes
 * from ipo-readiness.md.
 */
export default function IpoReadiness({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={menuLabelFor(PATH)}
        links={LINKS}
        layout="centered"
      />
      <BaseRows sections={sectionsBetween(copy, "Hero", PATH_INTRO)} links={LINKS} leads />
      <NumberedPath
        intro={getSection(copy, PATH_INTRO)}
        steps={sectionsBetween(copy, PATH_INTRO, AFTER_STEPS)}
        links={LINKS}
      />
      <BaseRows
        sections={[getSection(copy, AFTER_STEPS), ...sectionsBetween(copy, AFTER_STEPS, "Close")]}
        links={LINKS}
        follows
      />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
