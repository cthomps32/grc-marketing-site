import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { BaseRows } from "../components/base/BaseRows";
import type { PageLinks } from "../components/base/pageLinks";
import { CloseSection } from "../components/CloseSection";
import { loadCopy } from "../content/copy.server";
import type { CopyPage, CopySection } from "../content/copyTree";
import { getField, getSection, sectionsBetween, textOf } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import { findReadySystem } from "../content/systems";
import { THANK_YOU_PATHS } from "../forms/submit";
import type { Route } from "./+types/thank-you";

/**
 * The calendar booking link: "#" until the calendar tool is picked (docs/forms.md, legal call 10).
 * A plain link when it lands, never an embed (PRV-019).
 */
const BOOKING_LINK = "#";

/** How each thank you page is drawn, from its canvas ThankYou* artboard. */
interface ThankYouPage {
  /** The copy file, such as thank-you-demo.md. */
  copy: string;
  /** The compact hero (ThankYouDemo, ThankYouPack) or the base one with the Eyebrow label. */
  layout: "compact" | "base";
  /** The hero's button: Book a Demo, Book a Time (ochre tool style), or none. */
  action: string | null;
  /** True when the page ends on the close band (ThankYouSystem, ThankYouSecurity). */
  close: boolean;
  links: PageLinks;
}

const PAGES: Readonly<Record<string, ThankYouPage>> = {
  [THANK_YOU_PATHS.demo]: {
    copy: "thank-you-demo",
    layout: "compact",
    action: "Book a Time",
    close: false,
    links: { "Book a Time": BOOKING_LINK, "See the Report Audit Trail": "/product/audit-trail" },
  },
  [THANK_YOU_PATHS["starter-pack"]]: {
    copy: "thank-you-starter-pack",
    layout: "compact",
    action: "Book a Demo",
    close: false,
    links: {},
  },
  [THANK_YOU_PATHS["system-request"]]: {
    copy: "thank-you-system-request",
    layout: "base",
    action: "Book a Demo",
    close: true,
    links: {
      "Read How We Build Rulesets": "/product/how-we-build-rulesets",
      "See the Design Partner Terms": "/pricing#design-partners",
    },
  },
  [THANK_YOU_PATHS["auditor-call"]]: {
    copy: "thank-you-auditor-call",
    layout: "base",
    action: "Book a Time",
    close: false,
    links: {
      "Book a Time": BOOKING_LINK,
      "See How We Build Rulesets": "/product/how-we-build-rulesets",
    },
  },
  [THANK_YOU_PATHS.partner]: {
    copy: "thank-you-partner",
    layout: "base",
    action: null,
    close: false,
    links: { "Book a Demo": "/demo" },
  },
  [THANK_YOU_PATHS["security-documents"]]: {
    copy: "thank-you-security-documents",
    layout: "base",
    action: "Book a Demo",
    close: true,
    links: { "See How We Protect Your Data": "/security" },
  },
};

/** The close band's heading: the section right after the `## Close` marker. */
function closeOf(copy: CopyPage): CopySection {
  const marker = copy.sections.findIndex(({ heading }) => heading === "Close");
  const close = copy.sections[marker + 1];
  if (marker < 0 || close === undefined) throw new Error('Expected "## Close" and its heading');
  return close;
}

/**
 * Runs only in the pre-render. Starter Pack's page is one per Ready system: the code in the URL is
 * our own label (WEB-011), filled into the copy's [system name]. Only Ready codes are pre-rendered
 * (react-router.config.ts), so the host answers any other code with its 404 (docs/forms.md
 * section 8); the guard here only catches a wrong pre-render list. Only the sections the page draws are returned.
 */
export function loader({ request, params }: Route.LoaderArgs) {
  if (params.system !== undefined) {
    const system = findReadySystem(params.system);
    if (system === undefined) throw new Error(`"${params.system}" is not a Ready system`);
    const copy = loadCopy("thank-you-starter-pack", { fill: { "system name": system.shortName } });
    const shown = new Set(["Hero", "Next Step"]);
    return {
      path: THANK_YOU_PATHS["starter-pack"],
      copy: { ...copy, sections: copy.sections.filter(({ heading }) => shown.has(heading)) },
    };
  }
  // The pre-render also asks for each page's data as /thank-you/demo.data, and may add a slash.
  const path = new URL(request.url).pathname.replace(/\.data$/, "").replace(/(.)\/$/, "$1");
  const page = PAGES[path];
  if (page === undefined) throw new Error(`No thank you page has the path ${path}`);
  return { path, copy: loadCopy(page.copy) };
}

/** The copy's title and description, plus noindex: thank you pages stay out of search (3.16). */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname, { indexed: false });
}

/**
 * A thank you page (sitemap 10 to 11d), shown after a form is sent: the hero confirms the request
 * and says what happens next, then the rows, then the close where the canvas has one. One module
 * serves all six (app/routes.ts gives each its own id); every word comes from the copy file.
 */
export default function ThankYou({ loaderData }: Route.ComponentProps): ReactElement {
  const { path, copy } = loaderData;
  const page = PAGES[path];
  if (page === undefined) throw new Error(`No thank you page has the path ${path}`);
  const hero = getSection(copy, "Hero");
  const rows = page.close
    ? sectionsBetween(copy, "Hero", "Close")
    : copy.sections.filter(({ heading }) => heading !== "Hero");
  return (
    <>
      <BaseHero
        hero={hero}
        eyebrow={page.layout === "base" ? textOf(getField(hero, "Eyebrow")) : null}
        action={page.action}
        links={page.links}
        layout={page.layout}
      />
      <BaseRows sections={rows} links={page.links} />
      {page.close && <CloseSection section={closeOf(copy)} links={page.links} />}
    </>
  );
}
