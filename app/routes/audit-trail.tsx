import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { EditorialRows } from "../components/base/EditorialRows";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/audit-trail";

const PATH = "/product/audit-trail";

/** Where the page's buttons and links go. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "Read How We Build Rulesets": "/product/how-we-build-rulesets",
};

/** Runs only in the pre-render: reads docs/messaging/pages/run-record.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("run-record") };
}

/** Title, description, canonical, and share tags from run-record.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Report Audit Trail (sitemap 2b), in the editorial layout E (W-0116) from the canvas
 * ProductRunRecord artboard: the hero, every section up to the Close marker with its margin fact
 * and pulled line, then the close. Every word comes from run-record.md.
 */
export default function AuditTrail({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={menuLabelFor(PATH)}
        links={LINKS}
        layout="editorial"
      />
      <EditorialRows sections={sectionsBetween(copy, "Hero", "Close")} links={LINKS} />
      <CloseSection section={getSection(copy, "See a Report's Audit Trail in a 30-Minute Demo")} />
    </>
  );
}
