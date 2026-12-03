import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  // The footer's copyright year, fixed at build time so pre-rendered HTML and the browser agree
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
});
