# Design and Content Resources

**Purpose:** the tools and sources for making the marketing site and the app look professional, and for producing strong content. Each entry says what it offers, when to reach for it, and what it costs. Section G says which source to open first for each UI task. Read this before any design, branding or content work. Add or remove design resources here, never in a separate file (Connor, 2026-11-25).

**Last updated:** 2026-11-25 (section G: the home hero network graphic is the one exception to the background and motion rows, website W-0035)

---

## Rules for using anything on this list

1. **Inspiration, not imitation.** Borrow layout patterns, spacing and type ideas. Never copy another company's logo, illustrations, copy or exact look.
2. **Check the license before adding a package.** Everything goes through license scanning (PRV-011, SEC-012). Two items here are not standard open source: React Bits (MIT + Commons Clause) and Remotion (free only for teams of 3 or fewer). Record both.
3. **Synthetic data only** in screenshots, demos and videos (SEC-007).
4. **Accessibility first** (FE-016): WCAG 2.2 AA contrast, alt text, and motion that respects the user's "reduce motion" setting.
5. **Any MCP server or skill** we add is listed in the agent and tool registry (DEV-020), and what it returns is untrusted data (standards 11.7).
6. **No extra third-party scripts on the site** beyond what we decide (WEB-014).
7. **Look, don't lift.** Galleries are full of patterns the site bans (`website/CLAUDE.md`): purple to blue gradients, glowing orbs, glassmorphism, cursor beams, scroll-triggered reveals, sparkles, emoji. Treat such an example as a layout reference only.
8. **Copied code is a dependency.** Before any component, snippet or prompt from section F goes in: check its license, read every line, strip anything loaded from a CDN, add `prefers-reduced-motion` handling (standards 3.18), and log a W- decision. No MCP server, plugin or API key from these sites without Connor's OK.
9. **Open-source fonts only** (Connor, 2026-11-25): SIL Open Font License or similar, self-hosted. On Fontshare, use only the families it lists under the SIL license, never its ITF Free Font License fonts or its API link.

---

## A. Inspiration and research

| # | Resource | Type | What it offers | When to use it | Cost / license |
|---|---|---|---|---|---|
| 1 | **Refero Styles** (styles.refero.design) | Website | Design systems pulled from real product sites (colors, type scale, spacing, components), packaged as DESIGN.md files an AI agent can read. | Choosing the visual direction for the brand (WEB-003) and site. Pick 2 or 3 references, hand them to Claude, then build our own look from them. | Free to browse with an account; parent Refero library is a paid subscription with a short trial. |
| 2 | **Refero MCP and skill** | Claude Code integration | Lets Claude Code search Refero styles, screens and flows before it builds UI, instead of falling back on generic AI styling. | Once the site and app repos exist. Pairs with #14. | Check Refero pricing; register in DEV-020. |
| 3 | **Mobbin** (mobbin.com) | Website | Large library of real app screens and user flows, searchable by pattern. | App UI patterns: data tables, filters, review and approval flows, settings, onboarding. | Limited free tier; paid plans. |
| 4 | **Godly and Land-book** (godly.website, land-book.com) | Websites | Curated galleries of standout landing pages. | Homepage and product page layout ideas (WEB-006, WEB-010). | Free. |

## B. Building and styling

| # | Resource | Type | What it offers | When to use it | Cost / license |
|---|---|---|---|---|---|
| 5 | **Tailwind CSS** (tailwindcss.com) | npm | Utility-first CSS. Brand colors, type and spacing live in one theme config, so the site and app stay consistent. | Styling the site (decided: Tailwind v4 built from the design tokens, website W-0154; see the site's `docs/site-stack.md`) and the app (FE-018, leaning). | Free, MIT. |
| 6 | **shadcn/ui** (ui.shadcn.com) | npm CLI, copy-in components | Accessible React components (built on Radix primitives and Tailwind) copied into our codebase, so we own and can read every line. | App forms, tables, dialogs, menus; site sections. Its CLI also installs React Bits components. | Free, MIT. |
| 7 | **React Bits** (reactbits.dev) | Copy-in components | 215+ animated text effects, backgrounds and components in TS or JS, CSS or Tailwind. Its free **Center Stage** tool turns screenshots into polished device mockups. | Sparingly on the marketing site: one hero background or headline effect. Not in the app's report screens. Center Stage for WEB-008 product shots. | Free for commercial use; MIT + Commons Clause (we can't resell the components themselves). |
| 8 | **Motion** (motion.dev, formerly Framer Motion) | npm | React animation library with built-in support for "reduce motion". | Subtle transitions in the app and site where React Bits is too much. | Free, MIT. |
| 9 | **Lucide** (lucide.dev) | npm | Clean, consistent open-source icon set; the default icons for shadcn/ui. | Plain UI icons in the site and app, used sparingly. The site adds one small custom set for key moments, matched to Lucide's grid and stroke (standards 3.13, website W-0009). Icon-only buttons get an aria-label. | Free, ISC. |
| 10 | **Fontsource** (fontsource.org) | npm | Google and other open-source fonts as packages we host ourselves. | Brand fonts. Self-hosting means visitors' browsers never call Google, which fits the privacy lean (WEB-014, PRV-015). | Free; each font keeps its own open license. |
| 11 | **Astro** (astro.build) | npm framework | Static-first framework for fast marketing sites that can still use React components where needed. | Ruled out for the site: React Router (framework mode) was chosen instead (website W-0003). | Free, MIT. |

## C. Claude and Anthropic

| # | Resource | Type | What it offers | When to use it | Cost / license |
|---|---|---|---|---|---|
| 12 | **Claude Design** | Artifact type in the Claude app | Design canvas for landing pages, app screens, mockups, posters and social visuals, with versions you can compare and export as PDF or image. | Mock up the homepage, product page and key app screens before any code. Compare 2 or 3 directions side by side. | Included in your Claude plan. |
| 13 | **Claude Design System** | Artifact type in the Claude app | One reference for the brand: tokens (colors, type, spacing), components with live previews, guidelines and assets that later designs and decks build on. | The home for the WEB-003 brand guide. Once set as default, every design and deck uses it. | Included in your Claude plan. |
| 14 | **frontend-design skill and the anthropics/skills repo** (github.com/anthropics/skills) | Claude skills | Anthropic's guidance for distinctive, non-templated UI, plus official skills for documents, spreadsheets and decks. | Load whenever Claude builds UI. In the repo, add chosen skills under .claude/skills (DEV-014, DEV-020). | Free. |
| 15 | **Claude Docs and Slides** | Artifact types in the Claude app | Editable docs and decks that export to Word, PDF or PowerPoint. | Resource articles (WEB-008), one-pagers, the security overview, and Jorgen's sales deck. | Included in your Claude plan. |

## D. Content: video, screenshots and visuals

| # | Resource | Type | What it offers | When to use it | Cost / license |
|---|---|---|---|---|---|
| 16 | **Remotion** (remotion.dev) | npm | Make videos with React code: product walkthroughs, feature clips and social cuts, built from the same components as the app. | The WEB-008 demo video and launch clips. | Free for companies of up to 3 people, commercial use included. We are 3 (Connor, Daniel, Jorgen): a 4th person, or a collaboration with an outside team that brings the combined headcount to 4+, needs a Company License. |
| 17 | **Playwright** (playwright.dev) | npm, already decided (TST-004) | Scripted, repeatable screenshots of the app at exact sizes. | Product screenshots from a seeded synthetic tenant. Re-run when the UI changes so site images never go stale. | Free, Apache 2.0. |
| 18 | **Figma** (figma.com) | Website and app | The industry-standard design tool. | Working with a freelance designer later, or hand-tuning the logo and brand assets. | Free starter tier; paid plans. |

## E. Quality checks

| # | Resource | Type | What it offers | When to use it | Cost / license |
|---|---|---|---|---|---|
| 19 | **WebAIM Contrast Checker and Realtime Colors** (webaim.org/resources/contrastchecker, realtimecolors.com) | Websites | Check that each text and background pair passes WCAG AA (4.5:1 for normal text); preview a palette on a realistic page. | Picking the brand palette (WEB-003) and any new color pairing. | Free. |
| 20 | **PageSpeed Insights / Lighthouse and axe DevTools** (pagespeed.web.dev, deque.com/axe) | Websites and browser extension | Performance (Core Web Vitals), SEO and accessibility audits. | Every page before launch and after big changes (WEB-012, WEB-014). axe can also run inside Playwright tests. | Free core tools. |

---

## F. Inspiration sites (added 2026-11-25, website W-0022)

| # | Resource | Type | What it offers | When to use it | Cost / license |
|---|---|---|---|---|---|
| 21 | **Supahero** (supahero.io) | Website | A curated gallery of website hero sections, refreshed monthly. | Home and inner page heroes: where the h1, sub-line, buttons and proof sit. Our hero leads with the category h1 and one hard fact. | Free to browse. |
| 22 | **Fontshare** (fontshare.com) | Website | About 100 font families from the Indian Type Foundry, with variable fonts and pairings. The catalog mixes fonts under ITF's own Free Font License and fonts under the SIL Open Font License. | Choosing brand fonts (WEB-003). Only its SIL-licensed families (rule 9). | Free; check each family's license. Download and self-host. |
| 23 | **21st.dev** | Community registry | React components, templates, shadcn themes and shaders on Tailwind and Radix, installed with the shadcn CLI. | Ready patterns for our stack: FAQ accordions, pricing layouts, nav, footer, forms, tables, tabs. | Marketplace components MIT; some templates sold by their authors. Check each one. Its Magic MCP needs Connor's OK. |
| 24 | **Originkit** (originkit.dev) | Component library | Free animated components (text, buttons, backgrounds, galleries, interactive elements) for React, Next.js, Vite and Framer. | Timing of small interactions: a button press, a hero text reveal, a rule card hover. | Free, API key to fetch code. Code license not stated: confirm before copying. Many effects are banned decoration. |
| 25 | **100 Text Animations, Kawai Design** (ui.xiaowei.fun/libraries/kawai-text-animation) | Showcase | 100 text animations by Kawai Takuya in plain CSS and light JavaScript; each card copies its HTML, keyframes and script. | Ideas for the one headline animation the site allows, and its timing. | License and cost not stated: confirm before copying. No reduced motion handling shown, so we add it. |
| 26 | **MotionSites** (motionsites.ai) | Prompt library | A paid library of animated hero designs, each with a long build prompt, plus animated backgrounds and templates. | Studying how polished motion heroes and build prompts are put together. | Paid. Its prompts load third-party fonts and background videos, which break WEB-014 and our bans: never paste one in unedited. |

## G. Where to look, by UI task

| UI task | Open first | Then | Our limits |
|---|---|---|---|
| Home hero | Supahero (#21) | Godly, Land-book (#4); MotionSites (#26) for motion polish only | Type-first: big h1, the ruleset counts, no video. One exception (website W-0035): a 3D network graphic (users, roles, permissions) behind the home hero only, drawn on a canvas, slow drift with a pause button, still under reduced motion, text 4.5:1 over its brightest point |
| Brand fonts and type scale | Fontshare SIL families (#22) | Fontsource (#10) | One headline face, one body face; test them on a number-heavy table |
| Colors and overall look | Refero Styles (#1) | Connor's reference screenshots | Plum Dusk palette (website W-0029, `website/docs/PLAN.md` section 5) |
| Navbar (with the always-visible Book a demo button) and footer | 21st.dev (#23) | Land-book (#4) | Footer holds facts only (WEB-006) |
| Rule sample (click a conflict to see both sides) | 21st.dev (#23): accordions, tabs, expandable cards | Mobbin (#3) for detail panels | Keyboard first; no hover-only reveals |
| Report screens in the product mockups | Mobbin (#3) | 21st.dev (#23) tables | Synthetic data only (SEC-007) |
| Systems stage table | 21st.dev (#23) tables and badges | Mobbin (#3) | Stage in words, never color alone |
| Pricing plans (not three cards) | 21st.dev (#23) pricing and comparison tables | Godly (#4) | Website ban 6: no generic 3-tier cards |
| FAQ and forms | 21st.dev (#23) | Mobbin (#3) | Four fields, visible labels, errors per standards 3.17 |
| Button and link feel | Originkit (#24) | Emil's skill (website TOOLS.md) | Under 200 ms, visible focus ring |
| Headline text animation | Kawai text animations (#25) | Originkit (#24), React Bits (#7) | One on the hero at most; text visible on load; off under reduced motion |
| Background treatment | Refero Styles (#1) | 21st.dev (#23) | Most animated backgrounds are banned; plain paper and ink by default. Only exception: the home hero graphic (W-0035); nothing like it below the hero or on any other page |
| Page motion overall | MotionSites (#26) | Emil's skill | No scroll-triggered reveals; motion only on interaction, except the home hero graphic's slow drift (W-0035) |
| Thank you and 404 pages | Land-book (#4) | Supahero (#21) | Short and plain |

Sources for section F (read 2026-11-25): [Supahero on Product Hunt](https://www.producthunt.com/posts/supahero); [Fontshare launch](https://www.indiantypefoundry.com/news/introducing-fontshare) and [license summary](https://freetier.co/directory/products/fontshare); [21st.dev help: marketplace](https://help.21st.dev/community.md); [Originkit plugin page](https://www.vellum.ai/plugins/originkit); [Kawai text animations](https://ui.xiaowei.fun/libraries/kawai-text-animation); [MotionSites lesson](https://motionsites.ai/lesson/build-animated-website-with-motionsites).

## Considered and not included

| Resource | Why not (for now) |
|---|---|
| **yt-dlp** | Downloading from YouTube breaches YouTube's terms and risks copyright claims. Our own videos already exist as local files, so there's no legitimate need. |
| **Higgsfield** | AI video focused on photorealistic people. Paid plans allow commercial use, but its terms give the company a broad license to what you upload and generate, so product screens or anything confidential should never go in. AI-generated people on a compliance product's site can also undercut trust with auditors. Revisit only for abstract background footage. |
| **Apify** | Web scraping platform. Useful for large-scale market research, but scraping other sites (LinkedIn especially) raises terms-of-service and data collection risk. Claude's web search covers one-off competitor research. Revisit with legal review if lead research needs it. |
| **Editly** | Free (MIT) command-line tool for stitching clips, images and music into a video. Overlaps with Remotion; keep it as a fallback for quick edits of screen recordings. |
