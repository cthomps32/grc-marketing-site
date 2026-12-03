import "./HomeHero.css";

import type { ReactElement } from "react";
import { useCallback, useRef, useState } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getField, getFields, textOf } from "../../content/copyTree";
import { useRevealReady } from "../../hooks/useRevealReady";
import { Copy } from "../Copy";
import { DemoButton } from "../DemoButton";
import { Graphic } from "../Graphic";
import { TextLink } from "../TextLink";

const STARTER_PACK_PATH = "/starter-pack";

const loadKeyLock = () => import("../../graphics/key-lock/scene");

/**
 * Home's hero from the canvas (Main artboard): label, headline, sub-line, Book a Demo, and the
 * Starter Pack link, centered on the night gradient over the key and lock scene (W-0141,
 * docs/home-hero.md), with the three Graphic lines fading in beside the settled lock. The scene's
 * code loads after first paint; with reduced motion, and on phones, it draws the finished lock.
 * Precondition: home.md's Hero has a Label, an h1, one paragraph, two Button lines, and three
 * Graphic lines.
 */
export function HomeHero({ hero }: { hero: CopySection }): ReactElement {
  const [demoLabel, packLabel] = getFields(hero, "Button").map(textOf);
  // The demo button's label is fixed site-wide (WCAG 3.2.6); copy that says otherwise fails the build.
  if (demoLabel !== "Book a Demo" || packLabel === undefined) {
    throw new Error('home.md Hero: expected "Button: Book a Demo" then the Starter Pack button');
  }
  const subLine = getBlock(hero, "p");
  const lines = getFields(hero, "Graphic line");
  const heroRef = useRef<HTMLElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  useRevealReady(linesRef);
  const [linesShown, setLinesShown] = useState(0);
  const onSceneEvent = useCallback(
    (name: string, value: number) => {
      if (name === "words") setLinesShown(value);
      // If the scene can't load, the lines still show.
      if (name === "failed") setLinesShown(lines.length);
    },
    [lines.length],
  );
  return (
    <section ref={heroRef} className="home-hero surface-night bg-night-gradient text-paper">
      <Graphic
        className="home-hero-canvas"
        load={loadKeyLock}
        pointerTarget={heroRef}
        stillOnPhones
        onEvent={onSceneEvent}
      />
      <div className="home-hero-copy mx-auto flex max-w-content flex-col items-center gap-24 px-32 pt-104 text-center max-layout:px-20 max-layout:pt-56 max-layout:pb-56">
        <p className="text-label text-night-muted">
          <Copy nodes={getField(hero, "Label")} />
        </p>
        <h1 className="max-w-hero text-h1 font-medium tracking-hero max-layout:text-40 max-layout:leading-108">
          <Copy nodes={getBlock(hero, "h1")} />
        </h1>
        <p className="max-w-lead text-19 leading-150 text-night-muted">
          <Copy nodes={subLine} />
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-28">
          <DemoButton />
          <TextLink to={STARTER_PACK_PATH} tone="night">
            {packLabel}
          </TextLink>
        </div>
      </div>
      <div ref={linesRef} className="home-hero-lines">
        {lines.map((line, index) => (
          <p
            key={textOf(line)}
            className={index < linesShown ? "home-hero-line is-on" : "home-hero-line"}
          >
            <Copy nodes={line} />
            <span className="home-hero-rule" aria-hidden="true" />
          </p>
        ))}
      </div>
    </section>
  );
}
