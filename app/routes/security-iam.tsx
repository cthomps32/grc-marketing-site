import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { EditorialRows } from "../components/base/EditorialRows";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { linkLabelFor, menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/security-iam";

const PATH = "/solutions/security-iam";
const CLOSE = "See Sensitive Access Reporting in a 30-Minute Demo";

/** Where the page's buttons and links go, as on the canvas TeamSecurityIam artboard. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "See the Product": "/product",
  "See Every System's Stage": "/erp-systems",
  "See Integrations": "/product/integrations",
  "See Security": "/security",
};

/** Runs only in the pre-render: reads docs/messaging/pages/team-security-iam.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("team-security-iam") };
}

/** Title, description, canonical, and share tags from team-security-iam.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Security and IAM (sitemap 3f), in the editorial layout E (W-0116) from the canvas
 * TeamSecurityIam artboard: the hero with the team label, the five sections with their margin
 * facts and one pulled line, then the close. Every word comes from team-security-iam.md.
 */
export default function SecurityIam({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={`${menuLabelFor(PATH)} for ${linkLabelFor(PATH)}`}
        links={LINKS}
        layout="editorial"
      />
      <EditorialRows sections={sectionsBetween(copy, "Hero", "Close")} links={LINKS} />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
