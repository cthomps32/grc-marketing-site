import type { ReactElement } from "react";

import type { PageLinks } from "../components/base/pageLinks";
import { SECTION_COPY, SectionCopy } from "../components/base/SectionCopy";
import { CloseSection } from "../components/CloseSection";
import { Copy } from "../components/Copy";
import { SystemTiles } from "../components/erp/SystemTiles";
import { PRODUCT_FRAME, PRODUCT_H2 } from "../components/product/productStyles";
import { SplitHero } from "../components/SplitHero";
import { loadCopy } from "../content/copy.server";
import type { CopyElement } from "../content/copyTree";
import { getBlock, getField, getSection, textOf } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import { READY_SYSTEMS } from "../content/systems";
import type { Route } from "./+types/erp-systems";

const loadFunnel = () => import("../graphics/funnel/scene");

/**
 * The hidden line for the graphic, after the canvas's, naming the systems on the tiles (W-0213).
 * Kept here, not in erp-systems.md, as W-0189 did for the findings landscape: the copy files have
 * no Graphic field.
 */
const FUNNEL_DESCRIPTION =
  "Graphic: the nine systems we map, NetSuite, SAP Concur, Fusion Cloud, Business Central, " +
  "SAP S/4HANA, Dynamics 365 Finance and Operations, PeopleSoft, Acumatica, and Sage Intacct, " +
  "split across both sides, each line curving into one point in the middle marked with a small " +
  "seal.";

/** The line the copy note says this page adds; the canvas puts it under the tiles. */
const TRADEMARK_LINE = "Product names are trademarks of their owners.";

const SYSTEMS = "Systems";
const DESIGN_PARTNERS = "Systems Not on This List";
const CLOSE = "Start with the System You Run Today";

/** Where the page's buttons and links go (erp-systems.md notes, W-0100). */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "Become a Design Partner": "/demo",
  "See the Design Partner Offer": "#design-partners",
};

/**
 * Each system's page link under its tile (W-0281), keyed by the tile's name: the copy's Tile link
 * line with {system} filled from READY_SYSTEMS, for each system that has a page. Throws when the
 * line has no {system}, so every link names its system.
 */
function tileLinks(pattern: string): Record<string, { to: string; label: string }> {
  if (!pattern.includes("{system}")) throw new Error('The Tile link line needs "{system}"');
  return Object.fromEntries(
    READY_SYSTEMS.flatMap(({ name, shortName, to }) =>
      to === undefined ? [] : [[name, { to, label: pattern.replace("{system}", shortName) }]],
    ),
  );
}

/** Runs only in the pre-render: reads docs/messaging/pages/erp-systems.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("erp-systems") };
}

/** Title, description, canonical, and share tags from erp-systems.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * ERP Systems (sitemap 4), from the canvas ErpSystems artboard: the split hero with the funnel,
 * the Ready systems as flip tiles on the pink band (W-0090), each with a page linked under its
 * tile (W-0281), the design partner offer (the ERP
 * Systems menu links to its #design-partners), then the close. Every word comes from
 * erp-systems.md but the graphic's hidden line and the trademark line, from its notes.
 */
export default function ErpSystems({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  const systems = getSection(copy, SYSTEMS);
  const table = systems.blocks.find(
    (block): block is CopyElement => typeof block !== "string" && block.tag === "table",
  );
  if (!table) throw new Error(`"## ${SYSTEMS}" has no table`);
  // Lines written after the table sit under the tiles, such as the note on the Ready systems no
  // signed client runs yet (W-0296), which overflowed the fixed-height tile backs.
  const underTiles = systems.blocks
    .slice(systems.blocks.indexOf(table) + 1)
    .filter((block): block is CopyElement => typeof block !== "string" && block.tag === "p");
  const partners = getSection(copy, DESIGN_PARTNERS);
  return (
    <>
      <SplitHero
        hero={getSection(copy, "Hero")}
        links={LINKS}
        load={loadFunnel}
        description={FUNNEL_DESCRIPTION}
        graphicHeight="hero-h-460"
      />
      <section aria-labelledby="systems" className="bg-surface">
        <div className={`${PRODUCT_FRAME} gap-32`}>
          <div className="flex max-w-sub-wide flex-col gap-12">
            <h2 id="systems" className={PRODUCT_H2}>
              {SYSTEMS}
            </h2>
            <p className="text-17 leading-155 text-muted">
              <Copy nodes={getBlock(systems, "p")} />
            </p>
          </div>
          <SystemTiles
            table={table}
            labelledBy="systems"
            links={tileLinks(textOf(getField(systems, "Tile link")))}
          />
          {underTiles.map((paragraph) => (
            <p
              key={textOf(paragraph.children)}
              className="max-w-sub-wide text-17 leading-155 text-muted"
            >
              <Copy nodes={paragraph.children} />
            </p>
          ))}
          <p className="text-small text-muted">{TRADEMARK_LINE}</p>
        </div>
      </section>
      <section aria-labelledby="design-partners-heading">
        <div className={PRODUCT_FRAME}>
          <div
            id="design-partners"
            className="grid grid-cols-split items-start gap-64 max-layout:grid-cols-1 max-layout:gap-24"
          >
            <h2 id="design-partners-heading" className={PRODUCT_H2}>
              {DESIGN_PARTNERS}
            </h2>
            <div className={`${SECTION_COPY} flex flex-col items-start gap-20 text-17 leading-155`}>
              <SectionCopy section={partners} links={LINKS} headingId="design-partners-heading" />
            </div>
          </div>
        </div>
      </section>
      <CloseSection section={getSection(copy, CLOSE)} links={LINKS} />
    </>
  );
}
