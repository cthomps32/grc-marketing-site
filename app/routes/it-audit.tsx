import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import type { PageLinks } from "../components/base/pageLinks";
import { TopicTabs } from "../components/base/TopicTabs";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { linkLabelFor, menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/it-audit";

const PATH = "/solutions/it-audit";
/** The topics' intro (layout D); every section after it, up to the close, is one topic. */
const TOPICS_INTRO = "What IT Audit Gets, Topic by Topic";
const CLOSE = "See How We'd Support Your Testing";

/** Where the page's buttons and links go, as on the canvas TeamItAudit artboard. */
const LINKS: PageLinks = {
  // The hero's second button and the close's link (W-0121).
  "Talk to an Auditor": "/talk-to-an-auditor",
  "See the Audit Trail": "/product/audit-trail",
  "See the Access Control Problems We Solve": "/solutions/problems",
  "See the Product": "/product",
  "See the Release Notes": "/erp-systems/release-notes",
  "See User Access Reviews": "/product/access-reviews",
};

/** Runs only in the pre-render: reads docs/messaging/pages/team-it-audit.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("team-it-audit") };
}

/** Title, description, canonical, and share tags from team-it-audit.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * IT Audit (sitemap 3d), in layout D, the topic explorer (W-0116), from the canvas TeamItAudit
 * artboard: the base hero, the five topics as tabs beside their panel, then the close with Talk to
 * an Auditor beside Book a Demo. Every word comes from team-it-audit.md.
 */
export default function ItAudit({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={`${menuLabelFor(PATH)} for ${linkLabelFor(PATH)}`}
        links={LINKS}
      />
      <TopicTabs
        intro={getSection(copy, TOPICS_INTRO)}
        topics={sectionsBetween(copy, TOPICS_INTRO, "Close")}
        links={LINKS}
      />
      <CloseSection section={getSection(copy, CLOSE)} links={LINKS} />
    </>
  );
}
