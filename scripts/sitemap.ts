/**
 * Builds sitemap.xml and robots.txt at the build end (site-stack 13, WEB-018, WEB-019). The
 * sitemap lists every pre-rendered page that isn't noindex, so thank you pages, the upload page,
 * and the 404 stay out without a hand-kept list. Each entry's lastmod is the date of the last
 * commit to that page's copy file, found by the "Route /path" line in the file's header.
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import type { BuiltPage } from "./pages";
import { isNoindex } from "./pages";

/**
 * Each route named in a copy file's header, mapped to that file's path. Precondition: folder
 * holds the page copy files (docs/messaging/pages). A file with no Route line is left out.
 */
export function copyFilesByRoute(folder: string): Map<string, string> {
  const files = new Map<string, string>();
  for (const name of readdirSync(folder).filter((file) => file.endsWith(".md"))) {
    const path = join(folder, name);
    const route = /\bRoute (\/\S*)/.exec(readFileSync(path, "utf8"))?.[1];
    // The header runs on after the route ("Route /pricing."), and Home's is "Route /.".
    if (route !== undefined) files.set(route.replace(/[.,;]+$/, "") || "/", path);
  }
  return files;
}

/**
 * The date (YYYY-MM-DD) of the last commit to a file, or undefined when git has none. Needs the
 * full history: in a shallow clone (the default on many hosts and CI), every file would get the
 * clone's date, so the host's build must fetch the whole history (site-stack 13).
 */
export function lastCommitDate(path: string): string | undefined {
  try {
    const date = execFileSync("git", ["log", "-1", "--format=%cs", "--", path], {
      encoding: "utf8",
    }).trim();
    return /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(date) ? date : undefined;
  } catch {
    return undefined;
  }
}

const escapeXml = (text: string) =>
  text.replace(/[&<>"']/g, (character) => `&#${String(character.charCodeAt(0))};`);

/**
 * The sitemap XML for the indexable pages, at SITE_URL plus each path. lastmodFor answers a
 * page's date, or undefined to leave lastmod out. Postcondition: no noindex page is listed.
 */
export function buildSitemap(
  pages: readonly BuiltPage[],
  siteUrl: string,
  lastmodFor: (path: string) => string | undefined,
): string {
  const entries = pages
    .filter((page) => !isNoindex(page.html))
    .map((page) => {
      const lastmod = lastmodFor(page.path);
      return [
        "  <url>",
        `    <loc>${escapeXml(siteUrl + page.path)}</loc>`,
        ...(lastmod === undefined ? [] : [`    <lastmod>${lastmod}</lastmod>`]),
        "  </url>",
      ].join("\n");
    });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}

/**
 * robots.txt: a production build allows everything and names the sitemap; any other build
 * disallows everything, so previews are never indexed (the host also sends X-Robots-Tag there).
 */
export function buildRobots(siteUrl: string, isProductionBuild: boolean): string {
  return isProductionBuild
    ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n";
}
