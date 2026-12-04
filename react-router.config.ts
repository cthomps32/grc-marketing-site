import type { Config } from "@react-router/dev/config";

import {
  assertBusinessInfoReady,
  assertFormsReady,
  assertSiteUrlReady,
  BUSINESS_INFO,
  FORMS_ADAPTER,
  SITE_URL,
} from "./app/config/site";
import { ARTICLE_SLUGS, articlePath } from "./app/content/articles";

/**
 * No runtime server yet: every route in app/routes.ts is pre-rendered to
 * static HTML at build time (docs/site-stack.md section 3).
 */
export default {
  ssr: false,
  // Every static route, plus each article page (its route has a :slug, sitemap 5e).
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), ...ARTICLE_SLUGS.map(articlePath)],
  // npm run build is the production build; npm run build:preview uses mode "preview"
  buildEnd({ viteConfig }) {
    const isProductionBuild = viteConfig.mode === "production";
    assertSiteUrlReady(SITE_URL, isProductionBuild);
    assertBusinessInfoReady(BUSINESS_INFO, isProductionBuild);
    assertFormsReady(FORMS_ADAPTER, isProductionBuild);
  },
} satisfies Config;
