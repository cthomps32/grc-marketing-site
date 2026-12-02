import { defineConfig } from "vitest/config";

// Separate from vite.config.ts: the React Router plugin doesn't run under Vitest.
// Component tests opt in to jsdom with a // @vitest-environment jsdom comment.
export default defineConfig({
  test: {
    include: ["app/**/*.test.{ts,tsx}", "scripts/**/*.test.ts"],
    environment: "node",
  },
});
