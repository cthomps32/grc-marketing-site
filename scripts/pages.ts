/**
 * Reads the pre-rendered pages in build/client, for the build-end checks and files: the launch
 * link check and the sitemap (site-stack 13). Pure reads; nothing here writes.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

/** One built page: its path on the site, and its HTML. */
export interface BuiltPage {
  path: string;
  html: string;
}

/**
 * Every pre-rendered page under client, as site paths ("/", "/pricing/questions"), sorted. Skips
 * the copied 404.html and React Router's SPA fallback, which aren't pages of their own.
 * Precondition: client is a finished build's client folder.
 */
export function readBuiltPages(client: string): BuiltPage[] {
  const pages: BuiltPage[] = [];
  const walk = (folder: string) => {
    for (const name of readdirSync(folder)) {
      const full = join(folder, name);
      if (statSync(full).isDirectory()) {
        walk(full);
      } else if (name === "index.html") {
        const folderPath = relative(client, folder).split(sep).join("/");
        pages.push({ path: `/${folderPath}`, html: readFileSync(full, "utf8") });
      }
    }
  };
  walk(client);
  return pages.sort((first, second) => first.path.localeCompare(second.path));
}

/** Whether a page asks search engines to stay away (pageMeta's indexed: false). */
export function isNoindex(html: string): boolean {
  return html.includes('<meta name="robots" content="noindex"');
}

/** The site paths a page's links point at: href values starting with one slash, minus ? and #. */
export function internalLinks(html: string): string[] {
  const links = new Set<string>();
  for (const match of html.matchAll(/<a\b[^>]*?\shref="(\/(?!\/)[^"]*)"/g)) {
    const href = (match[1] ?? "").replace(/&amp;/g, "&");
    links.add(href.split(/[?#]/)[0] ?? href);
  }
  return [...links];
}

/**
 * Whether a site path is served by the build at that exact address: a page folder or a file such
 * as a PDF. A trailing slash (other than Home's) or a malformed escape counts as not served, since
 * the host would 301 the first (site-stack 13) and can't read the second.
 */
export function isBuilt(client: string, path: string): boolean {
  if (path.length > 1 && path.endsWith("/")) return false;
  let decoded: string;
  try {
    decoded = decodeURIComponent(path);
  } catch {
    return false;
  }
  const target = join(client, decoded);
  return (
    existsSync(join(target, "index.html")) || (existsSync(target) && statSync(target).isFile())
  );
}

/**
 * The launch link check (PROJECT_LOG next steps item 6): each internal link on a built page whose
 * target isn't built, as "page -> link", sorted. Postcondition: an empty list means every
 * internal link lands on a page or file the build made.
 */
export function findBrokenLinks(client: string, pages: readonly BuiltPage[]): string[] {
  const broken: string[] = [];
  for (const page of pages) {
    for (const link of internalLinks(page.html)) {
      if (!isBuilt(client, link)) broken.push(`${page.path} -> ${link}`);
    }
  }
  return broken.sort();
}
