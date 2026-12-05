import type { MetaDescriptor } from "react-router";

import { SITE_NAME, SITE_URL } from "../config/site";

/**
 * The absolute canonical URL for one of our paths, built from SITE_URL (site-stack 13).
 * Precondition: path starts with "/" and, except the home page, doesn't end with one.
 * Postcondition: returns SITE_URL plus the path; throws on a path that breaks the rule.
 */
export function canonicalUrl(path: string): string {
  if (!path.startsWith("/") || (path !== "/" && path.endsWith("/"))) {
    throw new Error(`Not a canonical path (site-stack 13): "${path}"`);
  }
  return `${SITE_URL}${path}`;
}

/**
 * Every public page's head tags, from its copy file's Meta section and its own path: the title and
 * description (standards 3.15, 3.16), the canonical link, and the Open Graph and card tags that
 * shape a shared link (site-stack 13). A trailing slash on the path is dropped. The default share image is added once the logo lands
 * (WEB-004). A page reached only after a form, such as a thank you page, passes indexed: false,
 * which adds a robots noindex tag (standards 3.16, sitemap 10 to 11d).
 */
export function pageMeta(
  meta: { title: string; description: string },
  path: string,
  { indexed = true }: { indexed?: boolean } = {},
): MetaDescriptor[] {
  // The pre-render asks for /product/; the canonical names the one address we use, /product.
  const url = canonicalUrl(path.length > 1 ? path.replace(/\/+$/, "") : path);
  return [
    { title: meta.title },
    { name: "description", content: meta.description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "en_US" },
    { property: "og:title", content: meta.title },
    { property: "og:description", content: meta.description },
    { property: "og:url", content: url },
    { name: "twitter:card", content: "summary" },
    ...(indexed ? [] : [{ name: "robots", content: "noindex" }]),
  ];
}
