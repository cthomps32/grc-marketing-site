# Home Hero: Key and Lock (W-0141)

**Status:** approved by Connor on the canvas, 2026-11-29. Replaces the C2 Terrain wave (W-0040, W-0041) on Home.
**Canvas:** Home artboard (`Main.dc.html`) on the Countersign site mockups canvas; the option artboard `HomeHeroKeyLock.dc.html` stays beside it for reference.
**Reference code:** `docs/reference/home-hero-key-lock.js` is the canvas script as approved (2D canvas with a hand-written 3D projection, no library). Port it; don't copy it blind (it carries the canvas's nav and Problems row code too).

## What it says

Scattered access data (users, roles, and entitlements) comes together into one secure structure. Orange points are access risks that calm as they settle, the key locks the padlock, and the lock settles as a secure ERP.

## Layout

- **Split layout (Connor, 2026-12-03, W-0187; replaces the centered layout):** above 900px the copy (eyebrow, h1, sub-line, Book a Demo, Get a Starter Pack) sits left-aligned in the left half and the scene in the right half, so the lock is in the first view at 100% zoom. The hero fills the first screen under the header, 620 to 860px tall. The h1 is 64px (56px from 901 to 1040px).
- At 900px and under the copy is centered with the scene in a box under it (440px; 360px and a still at 760px and under).
- When the lock settles, three lines fade in under it, each with a short ochre rule: **Secure Your ERP**, **Better IT General Controls**, **Stabilize Your SOX Program** (claim C-0197; was Reach SOX Compliance Faster, W-0296). They are real text (`Graphic line:` fields in `home.md`), hidden at 1040px and under. ("IT General Controls" is the standard ITGC term; Connor wrote "General IT Controls".)
- **Framing in the build:** the scene reads `--scene-center-x`, `--scene-top`, `--scene-scale-width`, `--scene-scale-height`, and `--scene-spread` from the canvas's CSS (`app/components/home/HomeHero.css`), so the points gather on the right and never cross the headline.

## Timeline (seconds, at speed 1, as on the canvas; the build compresses it to about 5 seconds)

| Beat | Start | End | What happens |
|---|---|---|---|
| Gather | 0.3 | 3.1 | Points fly from random spots along curved paths into a wireframe key (left) and open padlock (right); lines firm up as the shape forms; risk points (about 1 in 10, orange) turn calm colors as they settle |
| Insert | 3.1 | 4.5 | Key slides into the keyhole |
| Turn | 4.5 | 5.2 | Key turns a quarter turn about its shaft |
| Swing | 5.0 | 5.8 | Shackle swings shut about its long leg |
| Drop | 5.8 | 6.25 | Shackle drops with a small bounce |
| Pulse | 6.2 | 7.6 | Ring of light spreads from the keyhole; lines brighten |
| Key out | 7.1 | 8.3 | Key breaks apart into dust and fades |
| Center | 7.5 | 9.3 | Lock glides to center, turns its face to the viewer, grows about 8% |
| Words | 8.7, 9.1, 9.5 | | The three lines fade in, one at a time |
| Idle | 9.6 | | Canvas only: slow sway, running lights, cursor tilt. The coded site drops the sway and lights (build notes) |

## Hover (after idle starts)

Over the lock: a light scan sweeps down it on a loop and brightens the points it passes, points near the cursor push away (about 120px radius), and the glow and lines brighten. Moving off eases it back.

## Colors (Plum Dusk)

Users paper `#FBF1EE`, roles ochre `#B98047`, entitlements muted `#C4ABBB`, risks orange `#DA5431`, secure glow `rgb(214,160,102)`, lines muted, blended additively. Background: the Home hero gradient (night to plum).

## Phones and reduced motion

- At 760px and under, and whenever the visitor prefers reduced motion: no animation. The scene draws once, as the finished, centered lock (a still image), below the copy.
- No 3D on phones anywhere else on the site; see `docs/mobile.md`.

## Build notes for the coded site

- **No pause or play buttons on any 3D graphic** (Connor, 2026-12-01). The motion rule for the other graphics (continuous loops, W-0166) and the shared wrapper are in `docs/graphics.md`. The canvas mockups still show Replay and Pause; leave them out of the build.
- **5 second intro, then still** (Connor, 2026-12-01, for WCAG 2.2.2): compress the timeline above to about 5 seconds, keeping the same beats in the same order, and drop the idle motion (sway and running lights). The cursor tilt and the hover scan stay, since the visitor starts them.
- Pause the loop when the hero is off screen or the tab is hidden (the canvas code already does this).
- Keep the canvas `aria-hidden`; the three lines and the hero copy carry the meaning.
- Hosting is AWS, CloudFront in front of S3 (W-0297, W-0300; was likely Vercel, 2026-11-29); the scene is plain canvas code with no library, so it needs nothing special there. A move to Three.js is optional, only for real lighting.
