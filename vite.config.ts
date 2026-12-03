import { existsSync } from "node:fs";
import { join } from "node:path";

import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import type { Plugin } from "vite";
import { defineConfig } from "vite";

/**
 * vite preview serves a page's pre-rendered `/product/index.html` only for `/product/`, and falls
 * back to the home page for `/product`, which then fails to start. Static hosts serve clean URLs,
 * and our paths never end in a slash (site-stack 13), so preview does the same: a path with a
 * pre-rendered folder gets that folder's index.html. Preview only; nothing ships.
 */
function cleanUrlsInPreview(): Plugin {
  return {
    name: "clean-urls-in-preview",
    configurePreviewServer(server) {
      const root = server.config.build.outDir;
      server.middlewares.use((request, _response, next) => {
        const path = request.url?.split("?")[0] ?? "/";
        if (/^\/[a-z0-9/-]+$/.test(path) && existsSync(join(root, path, "index.html"))) {
          request.url = `${path}/index.html`;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), cleanUrlsInPreview()],
  // The datasheets, access guides, and team photos, served as they are from the root, where the
  // canvas links them (assets/datasheets/netsuite-datasheet.pdf is /datasheets/netsuite-datasheet.pdf)
  publicDir: "assets",
  // The footer's copyright year, fixed at build time so pre-rendered HTML and the browser agree
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
});
