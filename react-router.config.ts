import { copyFileSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import type { Config } from "@react-router/dev/config";

import {
  assertBookingReady,
  assertBusinessInfoReady,
  assertBotCheckReady,
  assertFormsReady,
  assertSiteUrlReady,
  assertUploadReady,
  BOOKING_URL,
  BUSINESS_INFO,
  FORMS_ADAPTER,
  NOT_FOUND_PATH,
  SITE_URL,
  TURNSTILE_SITE_KEY,
  UPLOAD_ADAPTER,
} from "./app/config/site";
import { ARTICLE_SLUGS, articlePath } from "./app/content/articles";
import { THANK_YOU_STARTER_PACK_PATHS } from "./app/forms/submit";
import { applyPolicies } from "./scripts/csp";
import { findBrokenLinks, readBuiltPages } from "./scripts/pages";
import { cloudFrontResponseHeadersPolicy, SECURITY_HEADERS } from "./scripts/security-headers";
import { buildRobots, buildSitemap, copyFilesByRoute, lastCommitDate } from "./scripts/sitemap";

/**
 * No runtime server yet: every route in app/routes.ts is pre-rendered to
 * static HTML at build time (docs/site-stack.md section 3).
 */
export default {
  ssr: false,
  // Every static route, plus each article page (its route has a :slug, sitemap 5e) and each
  // Starter Pack thank you page (its route has a :system, docs/forms.md section 8), and the 404
  // page once, which the host serves with a 404 status for any unknown path (site-stack 10).
  prerender: ({ getStaticPaths }) => [
    ...getStaticPaths(),
    ...ARTICLE_SLUGS.map(articlePath),
    ...THANK_YOU_STARTER_PACK_PATHS,
    NOT_FOUND_PATH,
  ],
  // npm run build is the production build; npm run build:preview uses mode "preview"
  buildEnd({ viteConfig, reactRouterConfig }) {
    const isProductionBuild = viteConfig.mode === "production";
    assertSiteUrlReady(SITE_URL, isProductionBuild);
    assertBusinessInfoReady(BUSINESS_INFO, isProductionBuild);
    assertFormsReady(FORMS_ADAPTER, isProductionBuild);
    assertBotCheckReady(TURNSTILE_SITE_KEY, FORMS_ADAPTER, isProductionBuild);
    assertBookingReady(BOOKING_URL, isProductionBuild);
    assertUploadReady(UPLOAD_ADAPTER, isProductionBuild);
    // Static hosts serve 404.html, with a 404 status, for any unknown path (site-stack 13).
    const client = join(reactRouterConfig.buildDirectory, "client");
    const page = join(client, NOT_FOUND_PATH, "index.html");
    if (!existsSync(page)) throw new Error(`Expected the pre-rendered 404 page at ${page}`);
    copyFileSync(page, join(client, "404.html"));
    // Each page's own Content-Security-Policy, from its inline script hashes (W-0300), and the
    // header list for CloudFront and the local server, written beside client so it isn't deployed.
    applyPolicies(client);
    const headers = join(reactRouterConfig.buildDirectory, "security-headers.json");
    writeFileSync(headers, JSON.stringify(SECURITY_HEADERS, null, 2));
    writeFileSync(
      join(reactRouterConfig.buildDirectory, "cloudfront-response-headers-policy.json"),
      JSON.stringify(cloudFrontResponseHeadersPolicy("countersign-site-security-headers"), null, 2),
    );
    const pages = readBuiltPages(client);
    // sitemap.xml from the indexable pages, and robots.txt by build kind (site-stack 13).
    const copyFiles = copyFilesByRoute("docs/messaging/pages");
    const lastmodFor = (path: string) => {
      const file = copyFiles.get(path);
      return file === undefined ? undefined : lastCommitDate(file);
    };
    writeFileSync(join(client, "sitemap.xml"), buildSitemap(pages, SITE_URL, lastmodFor));
    writeFileSync(join(client, "robots.txt"), buildRobots(SITE_URL, isProductionBuild));
    // The launch link check: every internal link lands on a built page or file. A production
    // build fails on any miss; a preview build lists what's still unbuilt.
    const broken = findBrokenLinks(client, pages);
    if (broken.length > 0) {
      const list = [
        `${String(broken.length)} internal links point at pages or files the build didn't make:`,
        ...broken,
      ].join("\n");
      if (isProductionBuild) throw new Error(list);
      console.warn(`Link check (fails a production build): ${list}`);
    }
  },
} satisfies Config;
