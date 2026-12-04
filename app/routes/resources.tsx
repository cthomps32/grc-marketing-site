import type { ReactElement } from "react";

import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { PRODUCT_FRAME } from "../components/product/productStyles";
import { Glossary, SplitRow, SubheadedRows } from "../components/resources/ResourcesSections";
import { SplitHero } from "../components/SplitHero";
import { loadCopy } from "../content/copy.server";
import { getSection } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/resources";

const loadBook = () => import("../graphics/book/scene");

/** The canvas's hidden line for the book (the copy files have no Graphic field, as W-0189). */
const BOOK_DESCRIPTION =
  "Graphic: an open book drawn in fine lines, its pages turning one at a time.";

const STARTER_PACK = "The Starter Pack: A Free Access Risk Check";
const EXTRAS = "Free Resources You Keep, Whether You Buy or Not";
const LEARN = "Learn";
const HOW_WE_MAP = "How We Build Sensitive Access and SoD Rulesets";
const GLOSSARY = "Glossary";
const CLOSE = "See the Software at Work";

/** Where the page's buttons and links go, as on the canvas Resources artboard. */
const LINKS: PageLinks = {
  "Get a Starter Pack": "/starter-pack",
  "Read the Articles": "/resources/articles",
  "See the ERP Access Guides": "/resources/erp-access-guides",
  "See Training and Docs": "/resources/training",
  "Read the Buyer's Guide": "/resources/buyers-guide",
  "Read How We Build Rulesets": "/product/how-we-build-rulesets",
};

/** Runs only in the pre-render: reads docs/messaging/pages/resources.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("resources") };
}

/** Title, description, canonical, and share tags from resources.md's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Resources (sitemap 5a), from the canvas Resources artboard: the book hero leading to the Starter
 * Pack, the Starter Pack row, the three extras, the Learn rows with How We Build Rulesets under
 * them, the glossary, then the close. Section ids are the copy file's: #starter-packs, #extras,
 * #learn, #how-we-build-rulesets, #glossary. Every word comes from resources.md.
 */
export default function Resources({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  return (
    <>
      <SplitHero
        hero={getSection(copy, "Hero")}
        links={LINKS}
        load={loadBook}
        description={BOOK_DESCRIPTION}
        graphicHeight="hero-h-460"
        action="outline"
      />
      <section className="bg-paper">
        <div className={PRODUCT_FRAME}>
          <SplitRow section={getSection(copy, STARTER_PACK)} links={LINKS} id="starter-packs" />
        </div>
      </section>
      <section className="bg-surface">
        <div className={PRODUCT_FRAME}>
          <SubheadedRows section={getSection(copy, EXTRAS)} links={LINKS} id="extras" />
        </div>
      </section>
      <section className="bg-paper">
        <div className={PRODUCT_FRAME}>
          <SubheadedRows section={getSection(copy, LEARN)} links={LINKS} id="learn" />
          <SplitRow
            section={getSection(copy, HOW_WE_MAP)}
            links={LINKS}
            id="how-we-build-rulesets"
          />
        </div>
      </section>
      <section className="bg-surface">
        <div className={PRODUCT_FRAME}>
          <Glossary section={getSection(copy, GLOSSARY)} id="glossary" />
        </div>
      </section>
      <CloseSection section={getSection(copy, CLOSE)} />
    </>
  );
}
