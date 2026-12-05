import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import type { PageLinks } from "../components/base/pageLinks";
import { loadCopy } from "../content/copy.server";
import { getSection } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import { NOT_FOUND_PATH } from "../config/site";
import type { Route } from "./+types/not-found";

/** Where the text link goes; Book a Demo is the site's one demo button (answer 37). */
const LINKS: PageLinks = {
  "See How We Build Rulesets": "/product/how-we-build-rulesets",
};

/** Runs only in the pre-render: reads docs/messaging/pages/404.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("404") };
}

/**
 * A link inside the site to a path that was never built. With no server, the browser would ask for
 * that path's data, which doesn't exist, so it loads the address for real instead: the host then
 * answers with 404.html and a real 404 status. Never runs when the 404 page itself first loads,
 * since that page carries its own data. The address check stops a reload loop on a server that
 * answers every path with one page (vite preview); there the error page shows instead.
 */
export async function clientLoader({ request, serverLoader }: Route.ClientLoaderArgs) {
  if (request.url !== window.location.href) {
    window.location.assign(request.url);
    // The page is leaving; never resolving keeps the old page in place until it goes.
    return new Promise<never>(() => undefined);
  }
  return serverLoader();
}

/**
 * Title and description from 404.md, plus noindex, and the canonical of the 404 page itself: the
 * address a visitor typed is never echoed into the page (404.md: no path, version, or stack).
 */
export function meta({ loaderData }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, NOT_FOUND_PATH, { indexed: false });
}

/**
 * Page Not Found (sitemap 16), from the canvas NotFound artboard: the hero alone, with the 404
 * label, Book a Demo, and See How We Build Rulesets as a text link, the two places its text names. The
 * catch-all route in app/routes.ts matches any unknown path, and the build writes it once at
 * /404; the host serves that file with a real 404 status (site-stack section 10, WEB-009).
 */
export default function NotFound({ loaderData }: Route.ComponentProps): ReactElement {
  return <BaseHero hero={getSection(loaderData.copy, "Hero")} eyebrow="404" links={LINKS} />;
}
