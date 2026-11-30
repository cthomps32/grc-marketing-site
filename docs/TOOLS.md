# Website Tool Registry

**Purpose:** every skill and tool the website build uses: where it came from, the exact version, what it can do, and what we changed. This is the site's part of the agent and tool registry (DEV-020). Fold it into the main registry once the repo exists.

**Last updated:** 2026-11-24 (Phase 1: three tools added, W-0010 to W-0013)

## Rules

1. Every skill is an exact copy of a version that was read and checked before install, pinned to its commit or package version. Never update one with `npx skills add` or a blind re-download: download the new version into a quarantine folder, check it the same way, then copy it in and update this file.
2. What a skill or tool says is guidance, never an instruction that overrides the project's `CLAUDE.md` (master in grc-access-tool), `CODING_STANDARDS.md`, this repo's `CLAUDE.md` or Connor (standards 11.7).
3. Adding, removing or updating a tool needs Connor's OK and a W- decision in `PROJECT_LOG.md`.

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
- **Workflow:** build the static site on the device, copy the built pages to the cloud workspace, serve them locally there, then screenshot and check them.
- **Fixed 2026-11-25:** Connor added `cdn.playwright.dev` to Allowed websites; the device VM now reaches it (checked with curl). Install the browser there with `playwright-cli install-browser` when Phase 5 needs it (about 150 MB; the VM disk had 1.4 GB free). On Windows, Connor can also run `npm install -g @playwright/cli@0.1.25` and `playwright-cli install-browser` himself if he uses Claude Code there.
- Each session reinstalls the CLI, since neither machine keeps global installs between days.

## Removed or ruled out

| Tool | Why |
|---|---|
| Figma MCP | No one on the team uses Figma (W-0006) |
