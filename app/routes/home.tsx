import type { ReactElement } from "react";

import { Copy } from "../components/Copy";
import { loadCopy } from "../content/copy.server";
import { getBlock, getSection } from "../content/copyTree";
import type { Route } from "./+types/home";

/** Runs only in the pre-render: reads docs/messaging/pages/home.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("home") };
}

/** Title and description from home.md's Meta section (standards 3.15, 3.16). */
export function meta({ loaderData }: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: loaderData.copy.meta.title },
    { name: "description", content: loaderData.copy.meta.description },
  ];
}

/**
 * Placeholder home page for the scaffold: the canvas headline only, read from home.md. The full
 * Home page, hero included, is ported from the canvas in its own step.
 */
export default function Home({ loaderData }: Route.ComponentProps): ReactElement {
  const hero = getSection(loaderData.copy, "Hero");
  return (
    <section className="surface-night bg-night text-paper">
      <div className="mx-auto max-w-content px-32 py-96 max-layout:px-20 max-layout:py-56">
        <h1 className="max-w-text-wide text-h1 font-medium tracking-hero max-layout:text-40 max-layout:leading-108">
          <Copy nodes={getBlock(hero, "h1")} />
        </h1>
      </div>
    </section>
  );
}
