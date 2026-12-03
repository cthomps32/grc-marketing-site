import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { BaseRows } from "../components/base/BaseRows";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/integrations";

const PATH = "/product/integrations";

/**
 * Where the page's buttons and links go. Training and Docs replaces the canvas's link to
 * Resources, as integrations.md's note says it would once that page exists.
 */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "See Training and Docs": "/resources/training",
  "See the Audit Trail": "/product/audit-trail",
};

/** Runs only in the pre-render: reads docs/messaging/pages/integrations.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("integrations") };
}

/** Title, description, canonical, and share tags from integrations.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Integrations: API and Upload (sitemap 2a), in the base layout (W-0116) from the canvas
 * ProductIntegrations artboard: the hero, every section up to the Close marker as a ruled row,
 * then the close. Every word comes from integrations.md.
 */
export default function Integrations({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero hero={getSection(copy, "Hero")} eyebrow={menuLabelFor(PATH)} links={LINKS} />
      <BaseRows sections={sectionsBetween(copy, "Hero", "Close")} links={LINKS} />
      <CloseSection section={getSection(copy, "See How Your Data Would Get In")} />
    </>
  );
}
