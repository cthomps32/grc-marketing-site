# Marketing Site Stack: Languages and Dependencies

2026-12-01 · Connor Thompson. Shared copy for developer review: https://claude.ai/artifact/MCNrCmJYEa7Ubu42RoBau5 (the full rules stay in `docs/site-stack.md`).

## Summary

The marketing site is a pre-rendered React Router 8 site written in TypeScript, styled with Tailwind CSS v4, and built on Node 26 with npm. Every page renders to static HTML at build time (`ssr: false`), so there is no server yet. Forms go through one adapter with a local mock until the back end is picked.

Please review the stack below and flag anything you would change before the scaffold is built. Exact versions are pinned by `package-lock.json` at install, after an `npm view` check of each package's version and license. Source: `docs/site-stack.md` (W-0154 to W-0156, W-0171).

## Languages and Runtime

| What | Choice | Notes |
| --- | --- | --- |
| Language | TypeScript (strict mode) | All app code, config, scripts, and tests |
| Markup | TSX (React components) | No `dangerouslySetInnerHTML` |
| Styling | CSS through Tailwind v4 | Theme built from design token CSS variables; no inline `style` (keeps the CSP strict) |
| Copy | Markdown | Parsed to React elements at build time; never ships to the browser |
| Graphics | Plain 2D canvas, hand-written 3D projection | No graphics library |
| Runtime | Node 26 LTS | `.nvmrc` 26, `engines` >=26 <27; fallback 24 LTS if the host can't run 26 (your call) |
| Package manager | npm | Lockfile committed, `save-exact`, `engine-strict`, `npm ci` in CI |
| Framework | React Router 8, framework mode, on Vite 8 | `ssr: false` plus pre-render from one route list |
| Line endings | LF everywhere | `.gitattributes`: `* text=auto eol=lf` |

## Runtime Dependencies (Ship to the Browser)

| Package | Major | Why | License |
| --- | --- | --- | --- |
| `react`, `react-dom` | 19 | UI library React Router 8 requires | MIT |
| `react-router` | 8 | Routing, loaders, pre-rendering | MIT |
| `@react-router/node` | 8 | Only if the pre-render needs it (W-0175) | MIT |
| `isbot` | current | Only if the default server entry needs it (W-0175) | Unlicense |
| `lucide-react` | current | UI icons, imported by name, used sparingly | ISC |
| `@fontsource-variable/host-grotesk` | current | Self-hosted headline and body font | MIT package, OFL 1.1 font |
| `@fontsource-variable/jetbrains-mono` | current | Self-hosted mono font for rule IDs and figures | MIT package, OFL 1.1 font |

## Build Time Dependencies (Never Ship)

| Package | Major | Why | License |
| --- | --- | --- | --- |
| `@react-router/dev` | 8 | React Router build and dev tooling | MIT |
| `vite` | 8 | Bundler under React Router | MIT |
| `typescript` | current | Type checking, strict mode | Apache 2.0 |
| `@types/react`, `@types/react-dom`, `@types/node` | current | Types | MIT |
| `tailwindcss`, `@tailwindcss/vite` | 4 | Styling | MIT |
| `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `hast-util-to-jsx-runtime`, `unist-util-visit` | current | Markdown copy to React elements at build, no HTML strings | MIT |

## Code Quality and Test Dependencies (Dev Only)

| Package | Why | License |
| --- | --- | --- |
| `eslint`, `@eslint/js`, `typescript-eslint`, `globals` | Lint, zero warnings | MIT |
| `eslint-plugin-react`, `eslint-plugin-react-hooks` | React and hooks rules | MIT |
| `eslint-plugin-jsx-a11y` | Accessibility lint | MIT |
| `eslint-config-prettier` | Stops ESLint and Prettier from fighting | MIT |
| `prettier`, `prettier-plugin-tailwindcss` | Formatting and class order | MIT |
| `vitest`, `jsdom` | Unit tests | MIT |
| `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom` | Component tests | MIT |
| `@playwright/test` | Page checks in a real browser | Apache 2.0 |
| `@axe-core/playwright` | Automated accessibility scan | MPL 2.0 |
| `husky`, `lint-staged` | Lint, format, and type checks on staged files before each commit | MIT |
| `@commitlint/cli`, `@commitlint/config-conventional` | Conventional Commits check | MIT |

Tailwind arbitrary values (`p-[13px]`) are blocked by a built-in ESLint `no-restricted-syntax` rule, not a plugin (W-0174).

## Later Slots and Ruled Out

Approved but installed later: `zod` (MIT, with the forms step), `sharp` (Apache 2.0, with the first image step), and `@lhci/cli` (Apache 2.0, once CI exists).

| Slot still open | Likely options | Who decides |
| --- | --- | --- |
| Host and its React Router adapter | the host's adapter | Daniel, with Connor |
| Rate limit store | host key-value store or small Redis | Daniel, with Connor |
| Email sending | Resend or Postmark | Connor |
| Upload storage and malware scan | storage SDK plus scan, or a vendor upload page | Connor, with Daniel |
| CRM, calendar booking | to be chosen | Connor, with Jorgen |
| Analytics | self-hosted Plausible or Umami, or none | Connor |
| Uptime and form monitoring | a monitoring service | Daniel, with Connor |
| CI | GitHub Actions | Daniel, with Connor |

**Ruled out on purpose:** Three.js (graphics are plain canvas), Framer Motion and React Bits (CSS and canvas cover the motion), shadcn/ui, TanStack Query, Zustand, and Redux (no runtime data or global state), Google Fonts or any CDN script (self-hosted only), front matter parsers, and Astro (dropped for React Router).

## Questions for the Developer

- [ ] Any package above you would swap or drop?
- [ ] Is Node 26 fine for the host you have in mind, or should we pin 24 LTS now?
- [ ] Any concern with full hydration on pre-rendered pages, given a 150 KB gzipped main JS budget?
- [ ] Does the CSP plan (hashed inline scripts, no inline styles) work with your preferred host? Section 10 of `docs/site-stack.md` has the full header list.
