import type { Config } from "@react-router/dev/config";

import {
  assertBookingReady,
  assertBusinessInfoReady,
  assertFormsReady,
  assertSiteUrlReady,
  BOOKING_URL,
  BUSINESS_INFO,
  FORMS_ADAPTER,
  SITE_URL,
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
  // Starter Pack thank you page (its route has a :system, docs/forms.md section 8).
  prerender: ({ getStaticPaths }) => [
    ...getStaticPaths(),
    ...ARTICLE_SLUGS.map(articlePath),
    ...THANK_YOU_STARTER_PACK_PATHS,
  ],
  // npm run build is the production build; npm run build:preview uses mode "preview"
  buildEnd({ viteConfig }) {
    const isProductionBuild = viteConfig.mode === "production";
    assertSiteUrlReady(SITE_URL, isProductionBuild);
    assertBusinessInfoReady(BUSINESS_INFO, isProductionBuild);
    assertFormsReady(FORMS_ADAPTER, isProductionBuild);
    assertBookingReady(BOOKING_URL, isProductionBuild);
  },
} satisfies Config;
