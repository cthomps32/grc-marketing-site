# CLAUDE.md: Marketing Website

Rules for every session in this repo (the marketing site; `website/` in grc-project before the repo split, 2026-11-29). The project's `CLAUDE.md` (master in grc-access-tool) and `CODING_STANDARDS.md` (a copy of its master, imported below) still apply; this file adds the site's own rules. Where a skill's advice clashes with anything here or in the root files, these files win.

## Coding standards (auto-loaded)

@CODING_STANDARDS.md

## Read first

- `PROJECT_LOG.md`: where the site stands, decisions (W- IDs) and next steps.
- `docs/PLAN.md`: the site plan, pages, brand basics and open questions.
- `docs/TOOLS.md`: the skills and tools, their pinned versions, and how they run.
- `docs/design-tokens.md`: the exact colors, fonts, type and spacing values (W-0032).
- `docs/ux-principles.md`: the UX laws every page follows, and the page review checklist (W-0030).
- `docs/messaging/copy-lessons-learned.md`: Connor's copy corrections as rules. Read before writing any site copy (W-0137).
- `design-resources.md`: license notes, ruled-out tools, the inspiration sites (section F) and which one to open for each UI task (section G).

## Scope

- Work only in this repo. Never edit the other repos (grc-ruleset-builder, grc-access-tool) or the project's OneDrive files from a website session without Connor's OK.
- Lead magnet packs are exported copies of finished rules, never live links into the ruleset work.

## Skills

- `design-taste-frontend` (Taste skill): layout, type, color, copy and motion. Its Stop hook is removed; run its checker by hand before a page is signed off.
- `emil-design-eng`: animation and component feel.
- `playwright-cli`: screenshots, keyboard and accessibility checks. See `docs/TOOLS.md` for where it runs.

## Brand

- Placeholder name: Countersign. Palette: Plum Dusk (W-0029, replaces Ink and Brass): night `#1A0820`, plum `#541740`, raspberry `#A63B5B`, ochre `#B98047`, orange `#DA5431`, red `#C64042`, paper `#FBF1EE`, plus dark text versions for use on paper: ochre `#8A5A2B`, orange `#B03E1C`, red `#A8312F`. Roles and contrast rules in `docs/PLAN.md` section 5. Raspberry is for the main action only; red is for errors and the Critical ranking only.
- Labels: nav links, footer links, every button (W-0083, Connor's call; extends W-0034 and W-0074), every text link (W-0091), and every heading, the hero headline included (W-0042), are in Title Case; body copy, form labels, and hints stay in sentence case.
- Nav: six tabs, Product, Solutions, ERP Systems, Resources, Pricing, and Who We Are, each with a dropdown menu (How We Map sits under Product), plus Book a Demo (W-0043). One link per page in every menu; Pricing's menu holds Plans and Pricing Questions, its own page (W-0120, replaces W-0085's section links).
- Icons: Lucide for plain UI icons, used sparingly, plus one small custom set on Lucide's grid and stroke (standards 3.13).
- Fonts, icons and scripts are self-hosted. No Google Fonts calls, no CDN scripts, no third-party scripts beyond what's decided (WEB-014).

## Never ship these

1. Purple to blue gradients
2. 3 feature cards in a row
3. Fake testimonials, or quotes and logos without written approval (WEB-008)
4. Cursor-following beams
5. Empty bento grids
6. Generic 3-tier pricing
7. Low contrast dark mode
8. Inconsistent spacing
9. Vague button labels ("Learn more", "Get started" with no object)
10. A page with no real product proof
11. Claims without proof next to them
12. Forms asking for more than name, work email, company and system
13. Badges above headlines
14. Em dashes, anywhere: copy, code comments, commit messages
15. Lucide icons everywhere
16. Untouched shadcn/ui
17. Glowing background orbs
18. A missing privacy policy
19. Missing terms and conditions
20. "It's not X, it's Y" copy
21. Sparkle icons everywhere
22. Glassmorphism everywhere
23. Pointless terminal windows
24. Emoji in headlines or UI (standards 3.13)
25. Keyboard-unfriendly forms
26. Broken third-party embeds
27. Placeholder business info at launch
28. Scroll-triggered fade-ins or slide-ins (standards 3.18)
29. Stock photos of people or AI-generated people

## Working rules

- Small commits (about 100 lines), one logical change each, with clear messages (standards 10.1).
- WCAG 2.2 AA on every page: keyboard reachable, visible focus, reduced motion respected, contrast checked.
- Synthetic data only in any screenshot or demo (SEC-007).
- Update `PROJECT_LOG.md` at the end of every session.
