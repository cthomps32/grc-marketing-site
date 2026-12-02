// Conventional Commits with the standards' type list and 72 character subjects (standards 10.1)
// plus a no-em-dash rule (CLAUDE.md ban 14, W-0179)
export default {
  extends: ["@commitlint/config-conventional"],
  plugins: [
    {
      rules: {
        "no-em-dash": ({ raw }) => [
          !raw.includes("—"),
          "commit messages can't contain em dashes (CLAUDE.md ban 14)",
        ],
      },
    },
  ],
  rules: {
    "no-em-dash": [2, "always"],
    "type-enum": [
      2,
      "always",
      ["feat", "fix", "refactor", "test", "docs", "chore", "perf", "security"],
    ],
    "header-max-length": [2, "always", 72],
  },
};
