import type { Config } from "@react-router/dev/config";

import { assertSiteUrlReady, SITE_URL } from "./app/config/site";

/**
 * No runtime server yet: every route in app/routes.ts is pre-rendered to
 * static HTML at build time (docs/site-stack.md section 3).
 */
export default {
  ssr: false,
  prerender: true,
  // npm run build is the production build; npm run build:preview uses mode "preview"
  buildEnd({ viteConfig }) {
    assertSiteUrlReady(SITE_URL, viteConfig.mode === "production");
  },
} satisfies Config;
