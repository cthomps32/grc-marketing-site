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
  },
} satisfies Config;
