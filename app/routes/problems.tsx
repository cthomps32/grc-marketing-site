import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { ProblemRows } from "../components/problems/ProblemRows";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/problems";

const PATH = "/solutions/problems";
const CLOSE = "See How We'd Solve Yours in a 30-Minute Demo";

/** Where the page's buttons and links go, as on the canvas Problems artboard. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "See a Finding": "/#finding",
  "See the Report Audit Trail": "/product/audit-trail",
  "See the Release Notes": "/erp-systems/release-notes",
  "See the Product": "/product",
  "See the Plans": "/pricing",
  "See the Design Partner Terms": "/pricing#design-partners",
  // The Solutions row on fixing roles fits this row's consulting answer (Connor, W-0212).
  "See Access Cleanup and Role Redesign": "/solutions#access-cleanup",
};

/** Runs only in the pre-render: reads docs/messaging/pages/problems.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("problems") };
}

/** Title, description, canonical, and share tags from problems.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Access Control Problems We Solve (sitemap 3b, W-0103), from the canvas Problems artboard: the
 * base layout's hero, the seven problems as listed rows, then the close. Every word comes from
 * problems.md.
 */
export default function Problems({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero hero={getSection(copy, "Hero")} eyebrow={menuLabelFor(PATH)} links={LINKS} />
      <ProblemRows sections={sectionsBetween(copy, "Hero", "Close")} links={LINKS} />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
