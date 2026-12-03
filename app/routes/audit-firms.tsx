import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { EditorialRows } from "../components/base/EditorialRows";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/audit-firms";

const PATH = "/solutions/audit-firms";
const CLOSE = "See the Software in Action or Discuss Partnership Opportunities";

/** Where the page's buttons and links go, as on the canvas AuditFirms artboard. */
const LINKS: PageLinks = {
  // The hero's second button and the consulting row's button (W-0121).
  "Talk to an Auditor": "/talk-to-an-auditor",
  "See the Product": "/product",
  "See the Release Notes": "/erp-systems/release-notes",
  "See the Partner Program": "/who-we-are/partners",
};

/** Runs only in the pre-render: reads docs/messaging/pages/audit-firms.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("audit-firms") };
}

/** Title, description, canonical, and share tags from audit-firms.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * For Audit and Advisory Firms (sitemap 3j), in the editorial layout E (W-0116) from the canvas
 * AuditFirms artboard: the hero with Talk to an Auditor second, the seven sections with their
 * margin facts, then the close. Every word comes from audit-firms.md.
 */
export default function AuditFirms({ loaderData }: Route.ComponentProps): ReactElement {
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
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
