import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

import type { Config } from "@react-router/dev/config";

import {
  assertBookingReady,
  assertBusinessInfoReady,
  assertFormsReady,
  assertSiteUrlReady,
  assertUploadReady,
  BOOKING_URL,
  BUSINESS_INFO,
  FORMS_ADAPTER,
  NOT_FOUND_PATH,
  SITE_URL,
  UPLOAD_ADAPTER,
} from "./app/config/site";
import { ARTICLE_SLUGS, articlePath } from "./app/content/articles";
import { THANK_YOU_STARTER_PACK_PATHS } from "./app/forms/submit";
import { findBrokenLinks, readBuiltPages } from "./scripts/pages";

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
    assertBookingReady(BOOKING_URL, isProductionBuild);
    assertUploadReady(UPLOAD_ADAPTER, isProductionBuild);
    // Static hosts serve 404.html, with a 404 status, for any unknown path (site-stack 13).
    const client = join(reactRouterConfig.buildDirectory, "client");
    const page = join(client, NOT_FOUND_PATH, "index.html");
    if (!existsSync(page)) throw new Error(`Expected the pre-rendered 404 page at ${page}`);
    copyFileSync(page, join(client, "404.html"));
    // The launch link check: every internal link lands on a built page or file. A production
    // build fails on any miss; a preview build lists what's still unbuilt.
    const broken = findBrokenLinks(client, readBuiltPages(client));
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
