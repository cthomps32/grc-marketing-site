// ESLint flat config: zero warnings (standards 3.2, 3.13)
import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

// Tailwind arbitrary values and variants ("p-[13px]", "[&>a]:...") bypass the
// tokens and ban 8. Built-in rule, no plugin (W-0174). The only way out is an
// eslint-disable comment with a reason.
const arbitraryValueMessage =
  "Tailwind arbitrary values ([...]) are blocked: use a token class (W-0174, site-stack 4).";

export default tseslint.config(
  {
    ignores: [
      "build/",
      ".react-router/",
      "node_modules/",
      "docs/",
      "articles/",
      "assets/",
      ".claude/",
      "playwright-report/",
      "test-results/",
    ],
  },
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
      globals: { ...globals.browser, ...globals.node },
    },
  },
  {
    files: ["**/*.js"],
    extends: [tseslint.configs.disableTypeChecked],
  },
  {
    files: ["**/*.tsx"],
    extends: [
      react.configs.flat.recommended,
      react.configs.flat["jsx-runtime"],
      reactHooks.configs.flat.recommended,
      jsxA11y.flatConfigs.strict,
    ],
    settings: { react: { version: "detect" } },
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: 'JSXAttribute[name.name="className"] Literal[value=/[[]/]',
          message: arbitraryValueMessage,
        },
        {
          selector: 'JSXAttribute[name.name="className"] TemplateElement[value.raw=/[[]/]',
          message: arbitraryValueMessage,
        },
      ],
    },
  },
  prettier,
);
