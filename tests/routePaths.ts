import type { RouteConfigEntry } from "@react-router/dev/routes";

/**
 * Turns the route list into the URL paths to check, so every page in
 * app/routes.ts gets tested without a second list to keep in step.
 * Dynamic segments are skipped until a page needs them.
 */
export function routePaths(entries: RouteConfigEntry[], parent = ""): string[] {
  return entries.flatMap((entry) => {
    const base = entry.path ? `${parent}/${entry.path}` : parent;
    const own = entry.index || (entry.path && !entry.children) ? [base || "/"] : [];
    const nested = entry.children ? routePaths(entry.children, base) : [];
    return [...own, ...nested].filter((path) => !path.includes(":"));
  });
}
