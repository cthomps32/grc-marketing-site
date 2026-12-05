import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { BaseRows } from "../components/base/BaseRows";
import { loadCopy } from "../content/copy.server";
import { getSection } from "../content/copyTree";
import { linkMailboxes } from "../content/mailboxLinks";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/legal-page";

/**
 * Each legal page's path and its copy file (sitemap 12 to 15a). Subprocessors (15) joins at the
 * end of the port, with the form API.
 */
const LEGAL_PAGES: Readonly<Record<string, string>> = {
  "/privacy": "privacy",
  "/terms": "terms",
  "/accessibility": "accessibility",
  "/starter-pack/terms": "starter-pack-terms",
};

/** Runs only in the pre-render: reads the page's copy file, such as privacy.md (site-stack 5). */
export function loader({ request }: Route.LoaderArgs) {
  // The pre-render also asks for each page's data as /privacy.data, and may add a trailing slash.
  const path = new URL(request.url).pathname.replace(/\.data$/, "").replace(/(.)\/$/, "$1");
  const name = LEGAL_PAGES[path];
  if (name === undefined) throw new Error(`No legal page has the path ${path}`);
  const copy = loadCopy(name);
  // Every privacy@, legal@, accessibility@, and sales@ address is an email link (question 29).
  const sections = copy.sections.map((section) => ({
    ...section,
    blocks: linkMailboxes(section.blocks),
  }));
  return { copy: { ...copy, sections } };
}

/** Title, description, canonical, and share tags from the copy file's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * A legal page (Privacy, Terms, Accessibility, Free Access Risk Check Terms), from the canvas
 * artboards of the same names: the hero with its date or version line, no label and no button,
 * then every section as a ruled row. These are drafts for counsel, so every word comes from the
 * copy file as written. One module serves all four (app/routes.ts gives each its own id).
 */
export default function LegalPage({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero
        hero={getSection(copy, "Hero")}
        eyebrow={null}
        action={null}
        links={{}}
        layout="compact"
      />
      <BaseRows sections={copy.sections.filter(({ heading }) => heading !== "Hero")} links={{}} />
    </>
  );
}
