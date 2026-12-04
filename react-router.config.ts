import type { Config } from "@react-router/dev/config";

import {
  assertBusinessInfoReady,
  assertFormsReady,
  assertSiteUrlReady,
  BUSINESS_INFO,
  FORMS_ADAPTER,
  SITE_URL,
} from "./app/config/site";

/**
 * No runtime server yet: every route in app/routes.ts is pre-rendered to
 * static HTML at build time (docs/site-stack.md section 3).
 */
export default {
  ssr: false,
  prerender: true,
  // npm run build is the production build; npm run build:preview uses mode "preview"
  buildEnd({ viteConfig }) {
    const isProductionBuild = viteConfig.mode === "production";
    assertSiteUrlReady(SITE_URL, isProductionBuild);
    assertBusinessInfoReady(BUSINESS_INFO, isProductionBuild);
    assertFormsReady(FORMS_ADAPTER, isProductionBuild);
  },
} satisfies Config;
