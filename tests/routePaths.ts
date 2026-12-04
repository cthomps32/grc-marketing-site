import type { RouteConfigEntry } from "@react-router/dev/routes";

import { ARTICLE_SLUGS, articlePath } from "../app/content/articles";

/**
 * Turns the route list into the URL paths to check, so every page in
 * app/routes.ts gets tested without a second list to keep in step.
 * Dynamic segments are skipped here; sitePaths adds the pages pre-rendered from them.
 */
export function routePaths(entries: RouteConfigEntry[], parent = ""): string[] {
  return entries.flatMap((entry) => {
    const base = entry.path ? `${parent}/${entry.path}` : parent;
    const own = entry.index || (entry.path && !entry.children) ? [base || "/"] : [];
    const nested = entry.children ? routePaths(entry.children, base) : [];
    return [...own, ...nested].filter((path) => !path.includes(":"));
  });
}

/** Every pre-rendered page: the static routes plus each article (the prerender list, sitemap 5e). */
export function sitePaths(entries: RouteConfigEntry[]): string[] {
  return [...routePaths(entries), ...ARTICLE_SLUGS.map(articlePath)];
}
