// Every-change checks on staged files (site-stack 9): lint, format, related unit tests, types.
export default {
  "*.{ts,tsx,js}": [
    "eslint --max-warnings 0 --no-warn-ignored --fix",
    "prettier --write --ignore-unknown",
    "vitest related --run --passWithNoTests",
  ],
  "*.{css,json}": "prettier --write --ignore-unknown",
  "*.{ts,tsx}": () => "npm run typecheck",
};
