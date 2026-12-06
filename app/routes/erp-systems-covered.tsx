import type { ReactElement } from "react";
import { useId } from "react";
import { Link } from "react-router";

import { BASE_ROW, BASE_ROW_H2 } from "../components/base/BaseRows";
import { BaseHero } from "../components/base/BaseHero";
import type { PageLinks } from "../components/base/pageLinks";
import { SECTION_COPY, SectionCopy } from "../components/base/SectionCopy";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import type { CopySection } from "../content/copyTree";
import { getSection } from "../content/copyTree";
import { menuLabelFor } from "../content/navigation";
import { pageMeta } from "../content/pageMeta";
import { READY_SYSTEMS } from "../content/systems";
import type { Route } from "./+types/erp-systems-covered";

const PATH = "/erp-systems/covered";
const CLOSE = "See Your ERP's Findings in a 30-Minute Demo";

/** Where the hero's second button goes. */
const LINKS: PageLinks = {
  "Request a System": "/erp-systems/request",
};

/** Runs only in the pre-render: reads docs/messaging/pages/erp-systems-covered.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("erp-systems-covered") };
}

/** Title, description, canonical, and share tags from erp-systems-covered.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * The Covered Systems row: its heading and line from the copy, then every Ready system in
 * READY_SYSTEMS order, so the list can't drift from the forms (content-pipeline section 2). A
 * system with its own page links to it; the rest are plain text until their pages exist.
 */
function CoveredList({ section }: { section: CopySection }): ReactElement {
  const headingId = useId();
  return (
    <section className="mx-auto max-w-content px-32 pt-96 pb-96 max-layout:px-20 max-layout:pt-56 max-layout:pb-56">
      <div className={`${BASE_ROW} border-b`}>
        <h2 id={headingId} className={BASE_ROW_H2}>
          {section.heading}
        </h2>
        <div className={`${SECTION_COPY} flex flex-col gap-16 text-17 leading-160`}>
          <SectionCopy section={section} links={{}} headingId={headingId} />
          <ul aria-labelledby={headingId} className="flex flex-col gap-10">
            {READY_SYSTEMS.map((system) => (
              <li key={system.code}>
                {system.to === undefined ? (
                  system.name
                ) : (
                  <Link to={system.to} prefetch="intent" className="copy-link">
                    {system.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/**
 * ERPs We Currently Cover (sitemap 4g, W-0267): the hero, the plain list of every covered ERP,
 * then the close. Every word but the system names comes from erp-systems-covered.md. No artboard
 * yet; the base layout's hero and ruled row stand in until the canvas sweep adds one.
 */
export default function ErpSystemsCovered({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <BaseHero hero={getSection(copy, "Hero")} eyebrow={menuLabelFor(PATH)} links={LINKS} />
      <CoveredList section={getSection(copy, "Covered Systems")} />
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
