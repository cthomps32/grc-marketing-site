import type { RouteConfigEntry } from "@react-router/dev/routes";

import { ARTICLE_SLUGS, articlePath } from "../app/content/articles";
import { THANK_YOU_STARTER_PACK_PATHS } from "../app/forms/submit";
import { NOT_FOUND_PATH } from "../app/routes/not-found";

/**
 * Turns the route list into the URL paths to check, so every page in
 * app/routes.ts gets tested without a second list to keep in step.
 * Dynamic segments and the catch-all are skipped here; sitePaths adds the pages pre-rendered
 * from them.
 */
export function routePaths(entries: RouteConfigEntry[], parent = ""): string[] {
  return entries.flatMap((entry) => {
    const base = entry.path ? `${parent}/${entry.path}` : parent;
    const own = entry.index || (entry.path && !entry.children) ? [base || "/"] : [];
    const nested = entry.children ? routePaths(entry.children, base) : [];
    return [...own, ...nested].filter((path) => !path.includes(":") && !path.includes("*"));
  });
}

/**
 * Every pre-rendered page: the static routes, each article (sitemap 5e), and each Starter Pack
 * thank you page, and the 404 page (the prerender list in react-router.config.ts).
 */
export function sitePaths(entries: RouteConfigEntry[]): string[] {
  return [
    ...routePaths(entries),
    ...ARTICLE_SLUGS.map(articlePath),
    ...THANK_YOU_STARTER_PACK_PATHS,
    NOT_FOUND_PATH,
  ];
}
