import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import type { PageLinks } from "../components/base/pageLinks";
import { QuestionRows } from "../components/base/QuestionRows";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { linkLabelFor, menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/internal-audit";

const PATH = "/solutions/internal-audit";
/** The questions' intro (layout C); every section after it, up to the close, is a question row. */
const QUESTIONS_INTRO = "Questions Audit Leaders Ask Us";
const CLOSE = "Bring Your Audit Plan to a 30-Minute Demo";

/** Where the page's buttons and links go, as on the canvas TeamInternalAudit artboard. */
const LINKS: PageLinks = {
  // The hero's second button and the close's link (W-0121).
  "Talk to an Auditor": "/talk-to-an-auditor",
  "Read How We Build Rulesets": "/product/how-we-build-rulesets",
  "See the Audit Trail": "/product/audit-trail",
  "See Every System's Stage": "/erp-systems",
  "See the Plans": "/pricing",
};

/** Runs only in the pre-render: reads docs/messaging/pages/team-internal-audit.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("team-internal-audit") };
}

/** Title, description, canonical, and share tags from team-internal-audit.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Internal Audit (sitemap 3c), in layout C, questions first (W-0116), from the canvas
 * TeamInternalAudit artboard: the base hero, the five questions audit leaders ask, then the close
 * with Talk to an Auditor beside Book a Demo. Every word comes from team-internal-audit.md.
 */
export default function InternalAudit({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={`${menuLabelFor(PATH)} for ${linkLabelFor(PATH)}`}
        links={LINKS}
      />
      <QuestionRows
        intro={getSection(copy, QUESTIONS_INTRO)}
        rows={sectionsBetween(copy, QUESTIONS_INTRO, "Close")}
        links={LINKS}
      />
      <CloseSection section={getSection(copy, CLOSE)} links={LINKS} />
    </>
  );
}
