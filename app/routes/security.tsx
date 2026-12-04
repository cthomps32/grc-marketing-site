import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { SplitSections } from "../components/security/SplitSections";
import { mailtoFor } from "../config/site";
import { loadCopy } from "../content/copy.server";
import { getSection, sectionsBetween } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/security";

const PATH = "/security";
const EMAIL = "Email the Security Team";
const CLOSE = "Questions from Your Security Review";
/** Sections other pages link to, by heading: the Trust Center links to Reporting a Vulnerability. */
const ANCHORS = { "Reporting a Vulnerability": "reporting-a-vulnerability" };

/** Where the page's buttons and links go, as on the canvas Security artboard. */
const LINKS: PageLinks = {
  [EMAIL]: mailtoFor("security"),
  "See the Trust Center": "/trust",
};

/** Runs only in the pre-render: reads docs/messaging/pages/security.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("security") };
}

/** Title, description, canonical, and share tags from security.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Security (sitemap 7), from the canvas Security artboard: the hero, whose Email the Security Team
 * opens an email to security@, each section as a 5:7 row on alternating bands, then the close,
 * whose main action is the same email. Every word comes from security.md; each protection claim
 * carries its launch check, so it ships only with its evidence.
 */
export default function Security({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={menuLabelFor(PATH)}
        links={LINKS}
        action={EMAIL}
      />
      <SplitSections
        sections={sectionsBetween(copy, "Hero", "Close")}
        links={LINKS}
        anchors={ANCHORS}
      />
      <CloseSection section={getSection(copy, CLOSE)} links={LINKS} action={EMAIL} />
    </>
  );
}
