// Conventional Commits with the standards' type list and 72 character subjects (standards 10.1)
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      ["feat", "fix", "refactor", "test", "docs", "chore", "perf", "security"],
    ],
    "header-max-length": [2, "always", 72],
  },
};
