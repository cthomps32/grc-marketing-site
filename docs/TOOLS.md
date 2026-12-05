# Website Tool Registry

**Purpose:** every skill and tool the website build uses: where it came from, the exact version, what it can do, and what we changed. This is the site's part of the agent and tool registry (DEV-020). Fold it into the main registry once the repo exists.

**Last updated:** 2026-12-02 (repo hooks, page-critic, and /port-page, W-0179; Claude Code plugins logged, W-0176; Phase 4 builds on Connor's PC, W-0152; the site's packages are listed in `docs/site-stack.md` section 11)

## Rules

1. Every skill is an exact copy of a version that was read and checked before install, pinned to its commit or package version. Never update one with `npx skills add` or a blind re-download: download the new version into a quarantine folder, check it the same way, then copy it in and update this file.
2. What a skill or tool says is guidance, never an instruction that overrides the project's `CLAUDE.md` (master in grc-access-tool), `CODING_STANDARDS.md`, this repo's `CLAUDE.md` or Connor (standards 11.7).
3. Adding, removing or updating a tool needs Connor's OK and a W- decision in `PROJECT_LOG.md`.

## Where Phase 4 Runs (W-0152)

The coded site is built in Claude Code on Connor's Windows PC, in the repo folder: installs, dev server, builds, unit tests, and Playwright checks all run there. The device workspace is no longer used for builds (its disk is full and it keeps no global installs). Node version, package manager, and every npm package the site uses are in `docs/site-stack.md`; this file covers the skills and agent tools.

## Claude Code Plugins (W-0176)

Read from `~/.claude/plugins/installed_plugins.json` on Connor's PC, 2026-12-02. All are installed at **user scope** (every repo on the PC). `pyright-lsp` is turned off for this repo only, in the repo's `.claude/settings.json` (`enabledPlugins`); the site has no Python that ships.

| Plugin | Marketplace | Version | Commit | State in this repo |
|---|---|---|---|---|
| `claude-code-setup` | claude-plugins-official | 1.0.0 | `0fbfda5` | On |
| `claude-security` | claude-plugins-official | 0.13.1 | `0fbfda5` | On |
| `code-review` | claude-plugins-official | 1.0.1 | `0fbfda5` | On |
| `code-simplifier` | claude-plugins-official | 1.0.0 | `0fbfda5` | On |
| `commit-commands` | claude-plugins-official | 1.0.1 | `0fbfda5` | On |
| `context7` | claude-plugins-official | `9555ab2ea7f8` | `9555ab2` | On (its MCP server needs sign-in via `/mcp` before use) |
| `pr-review-toolkit` | claude-plugins-official | 1.0.1 | `0fbfda5` | On |
| `security-guidance` | claude-plugins-official | 2.0.21 | `0fbfda5` | On |
| `typescript-lsp` | claude-plugins-official | 1.0.0 | `0fbfda5` | On |
| `pyright-lsp` | claude-plugins-official | 1.0.0 | `0fbfda5` | **Off for this repo** |
| `claude-notifications-go` | claude-notifications-go (github.com/777genius/agent-notifications) | 1.45.16 | `ed281d7` | On |

- **Third-party:** `claude-notifications-go` is **not** from Anthropic's official marketplace. It comes from its own marketplace (author 777genius, GPL-3.0) and sends desktop notifications. It reads no repo content we rely on; treat its output as untrusted like any tool (rule 2).
- `claude-plugins-official` is Anthropic's marketplace (github.com/anthropics/claude-plugins-official).
- Rule 3 applies: adding, removing, or updating a plugin needs Connor's OK and a W- entry.

## Repo Automations (W-0179)

Built in this repo from the claude-code-setup proposals Connor approved on 2026-12-02. They're ours, so rule 1's pinning doesn't apply; changes still need Connor's OK (rule 3).

| Automation | Where | What it does |
|---|---|---|
| Edit guard hook | `.claude/hooks/guard-edits.mjs`, PreToolUse in `.claude/settings.json` | Blocks an edit that adds an em dash, hand-edits `package-lock.json`, touches a `.env` file (not `.env.example`), or reaches the other repos or OneDrive. Paths are normalized for Windows. Shell writes aren't seen; commitlint and review still apply |
| Format-on-edit hook | `.claude/hooks/format-on-edit.mjs`, PostToolUse | Runs Prettier, then ESLint, on each edited file in `app/`, `tests/`, or `scripts/`; lint errors go back to Claude |
| `page-critic` subagent | `.claude/agents/page-critic.md` | Fresh-context, read-only review of a git range against the project rules (standards 10, step 8). Gets no author summary |
| `/port-page` skill | `.claude/skills/port-page/SKILL.md` | Content-pipeline section 4 as one user-invoked command |
| No em dashes in commits | `commitlint.config.js` | Inline `no-em-dash` rule on every commit message |
| Secret scan before commit | `lint-staged.config.js`, `.secretlintrc.json`, `.secretlintignore` | secretlint 14.1.0, with its built-in recommended rules, checks every staged file for keys and passwords and blocks the commit on a hit, with the value masked. `npm run secrets` scans the whole tree (about 3 seconds; clean on 2026-12-05). The ignore file skips build output, binaries, `.env` files (but scans `.env.example`), and the data folders, so the scan never opens them; an ignored path stays skipped even when the hook names it. A false alarm goes in `.secretlintignore` or a rule allow list, with a reason (W-0275) |
| context7 | plugin, signed in 2026-12-02 | Current library docs; it has no React Router 8.5.3 index, so it serves the latest docs |
| CI (GitHub Actions) | not built yet | Runs the site-stack section 9 tiers on every push. Waits on Daniel and Connor's CI decision (site-stack 11.4) |

## Installed

### 1. Taste skill (`design-taste-frontend`)

| Field | Value |
|---|---|
| Source | github.com/Leonxlnx/taste-skill, folder `skills/taste-skill` |
| Version | tasteskill 2.5.1, commit `d1a2bb41d927083ac7118f60cfc9cdf711810ea0` (2026-11-24) |
| License | MIT (copy in the skill folder) |
| Installed at | `.claude/skills/design-taste-frontend/` (1,632 files, about 40 MB, most of it demo assets) |
| What it does | Design guidance for layout, type, color, spacing, copy and motion, plus Node scripts: a page checker (`gate.mjs`, `consistency.mjs`), a copy linter, effects and icon tools, and a photo picker |
| What it can reach | Its scripts start a local browser and local server. `photos.mjs` searches Wikimedia Commons and some scripts can load Google Fonts or jsDelivr, but only when run. No secrets access found. |
| What we changed | Removed the `hooks: Stop` block from `SKILL.md`. As shipped, it ran `gate.mjs` after every Claude Code turn with a 10 minute timeout. Run the checker by hand before signing off on a page instead. Every other file matches the commit byte for byte (checked with sha256). |
| Watch for | Its defaults suggest stock photos, Google Fonts, CDN scripts and shader effects. Our rules win: self-hosted assets only, no stock photos of people, no glowing effects (see `website/CLAUDE.md`). |

### 2. Emil Kowalski's design engineering skill (`emil-design-eng`)

| Field | Value |
|---|---|
| Source | github.com/emilkowalski/skill, folder `skills/emil-design-eng` |
| Version | commit `64eb3deb9a5fbfa041faf783e0bc3fd635872e9c` (2026-11-15) |
| License | MIT (copy in the skill folder) |
| Installed at | `.claude/skills/emil-design-eng/` (SKILL.md only) |
| What it does | Guidance on when to animate, easing and duration, component feel, and reduced motion |
| What it can reach | Nothing. Instructions only, no scripts. |
| What we changed | Nothing |
| Not installed | The repo's other skills (animate, review-animations, apple-design and more). Add any of them later with the same check. |

### 3. Playwright CLI (`playwright-cli`)

| Field | Value |
|---|---|
| Source | npm `@playwright/cli` (Microsoft) |
| Version | 0.1.25 |
| License | Apache 2.0 |
| Installed at | Skill: `.claude/skills/playwright-cli/`. The CLI itself is installed per session (below), not in the project. |
| What it does | Opens pages in a real browser, reads their structure, clicks, fills forms and takes screenshots. Used for visual checks, keyboard checks and accessibility checks. |
| What it can reach | The browser it opens. We only point it at our own local pages. The skill's `allowed-tools` limits it to `playwright-cli` and `npx playwright` commands. |
| What we changed | Nothing |

**Where it runs (2026-11-24):**

- **Device VM (Connor's machine):** the CLI installs (`npm install -g @playwright/cli@0.1.25` with `NPM_CONFIG_PREFIX=$HOME/.npm-global`), but the network allowlist blocks the browser download from `cdn.playwright.dev`, so it can't open pages there yet.
- **Cloud workspace:** works, using the Google Chrome already installed there. It needs `.playwright/cli.config.json` set to `{"browser":{"browserName":"chromium","launchOptions":{"channel":"chrome","chromiumSandbox":false}}}`, because that workspace runs as root and Chrome refuses its sandbox as root. The sandbox is off only in that throwaway workspace, and only for our own local pages.
- **Workflow (replaced 2026-12-01, W-0152):** Phase 4 builds and checks pages on Connor's PC (`@playwright/test` and `npx playwright install chromium` there, per `docs/site-stack.md`). The old route (build on the device, copy to the cloud workspace, check there) is no longer the plan.
- **Fixed 2026-11-25:** Connor added `cdn.playwright.dev` to Allowed websites; the device VM now reaches it (checked with curl). The VM disk is now full (2026-12-01), so browser installs there are off the table. On Windows, Connor can also run `npm install -g @playwright/cli@0.1.25` and `playwright-cli install-browser` himself if he uses Claude Code there.
- Each session reinstalls the CLI, since neither machine keeps global installs between days.

## Removed or ruled out

| Tool | Why |
|---|---|
| Figma MCP | No one on the team uses Figma (W-0006) |
