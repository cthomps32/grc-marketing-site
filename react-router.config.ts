import type { Config } from "@react-router/dev/config";

/**
 * No runtime server yet: every route in app/routes.ts is pre-rendered to
 * static HTML at build time (docs/site-stack.md section 3).
 */
export default {
  ssr: false,
  prerender: true,
} satisfies Config;
