import "./ProductSod.css";

import type { AnimationEvent, ReactElement } from "react";
import { useEffect, useRef, useState } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getField } from "../../content/copyTree";
import { useRevealReady } from "../../hooks/useRevealReady";
import { Copy } from "../Copy";
import { PRODUCT_BODY, PRODUCT_FRAME, PRODUCT_H2 } from "./productStyles";

/**
 * The Second Key story (W-0106): a made-up user (SEC-007) and the real SoD rule SOD-R2R-0001. It's
 * a product screen, so its words live here rather than in product.md, like Home's example finding.
 */
const STORY = {
  description:
    "Animation: a made-up user, R. Okafor, Staff Accountant. The GL Clerk role gives the Make " +
    "Journal Entry entitlement at Create, the Create Journals side; alone it is no conflict. The " +
    "Period Close role adds Journal Approval at Create, the Post Journals side. Holding both fires " +
    "the SoD conflict Record and Maintain Manual Journal Entries vs Approve Journal Entries, " +
    "ranked Critical.",
  sideA: {
    role: "GL Clerk role",
    rule: "Create Journals",
    entitlement: "Make Journal Entry: Create",
  },
  sideB: {
    role: "Period Close role",
    rule: "Post Journals",
    entitlement: "Journal Approval: Create",
  },
  user: { initials: "RO", name: "R. Okafor", title: "Staff Accountant" },
  oneSide: "One side alone: no conflict",
  bothSides: "Both sides held: SoD conflict",
  finding: "R. Okafor holds Create Journals + Post Journals through GL Clerk and Period Close",
};

type Status = "waiting" | "playing" | "paused" | "done";

const BUTTON: Record<Status, { text: string; label: string }> = {
  waiting: { text: "Play", label: "Play the SoD animation" },
  playing: { text: "Pause", label: "Pause the SoD animation" },
  paused: { text: "Play", label: "Play the SoD animation" },
  done: { text: "Replay", label: "Replay the SoD animation" },
};

function Chip({ side, className }: { side: typeof STORY.sideA; className: string }) {
  return (
    <div className={`sod-chip ${className}`}>
      <span className="sod-role">{side.role}</span>
      <span className="sod-rule">{side.rule}</span>
      <code>{side.entitlement}</code>
    </div>
  );
}

/**
 * The animation in its white frame. Plays once, the first time half of it is on screen, then holds
 * the final frame; one button plays it early, pauses and plays it, then replays it (W-0107). Replay remounts the
 * story, which restarts its CSS animations from the start.
 */
function SecondKey(): ReactElement {
  const figureRef = useRef<HTMLElement>(null);
  useRevealReady(figureRef);
  const [status, setStatus] = useState<Status>("waiting");
  const [run, setRun] = useState(0);

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;
    // Half of it on screen starts the run, or half the screen filled by it when it's taller than
    // that (stacked, zoomed, or a short window), so the story never waits hidden (WCAG 1.4.10).
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        const screenHeight = entry.rootBounds?.height ?? window.innerHeight;
        const seen =
          entry.intersectionRatio >= 0.5 || entry.intersectionRect.height >= screenHeight / 2;
        if (!seen) return;
        setStatus((current) => (current === "waiting" ? "playing" : current));
        observer.disconnect();
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5] },
    );
    observer.observe(figure);
    return () => {
      observer.disconnect();
    };
  }, []);

  // The badge lands last, so its animation ending means the story is done.
  const onAnimationEnd = (event: AnimationEvent) => {
    if (event.animationName === "sodBadge") setStatus("done");
  };
  const onButton = () => {
    if (status === "done") {
      setRun((count) => count + 1);
      setStatus("playing");
    } else {
      setStatus(status === "playing" ? "paused" : "playing");
    }
  };

  return (
    <figure
      ref={figureRef}
      className={`sod-figure rounded-md border border-border bg-white ${status === "playing" ? "is-playing" : ""}`}
    >
      <figcaption className="sr-only">{STORY.description}</figcaption>
      <div key={run} className="sod" aria-hidden="true" onAnimationEnd={onAnimationEnd}>
        <div className="sod-row">
          <Chip side={STORY.sideA} className="sod-a" />
          <div className="sod-line">
            <span />
          </div>
          <div className="sod-user">
            <span className="sod-avatar">{STORY.user.initials}</span>
            <span className="sod-name">{STORY.user.name}</span>
            <span className="sod-title">{STORY.user.title}</span>
          </div>
          <div className="sod-line sod-line-b">
            <span />
          </div>
          <Chip side={STORY.sideB} className="sod-b" />
        </div>
        <div className="sod-status">
          <span className="sod-status-one">{STORY.oneSide}</span>
          <span className="sod-status-both">{STORY.bothSides}</span>
        </div>
        <div className="sod-finding">
          <span className="sod-finding-label">Finding</span>
          <span className="sod-finding-text">{STORY.finding}</span>
          <span className="sod-badge">Critical</span>
        </div>
      </div>
      <button
        type="button"
        className="sod-button"
        aria-label={BUTTON[status].label}
        onClick={onButton}
      >
        {BUTTON[status].text}
      </button>
    </figure>
  );
}

/**
 * "SoD Conflict Reporting" on the pink band: heading, paragraph, and the animation's caption on
 * the left, the Second Key animation on the right; stacked at 1040px and under, so the story's
 * row keeps room for both roles and the user until it stacks too, at 760px.
 * Precondition: the section has one paragraph and a Caption line.
 */
export function ProductSod({ section }: { section: CopySection }): ReactElement {
  return (
    <section className="bg-surface">
      <div className={PRODUCT_FRAME}>
        <div className="grid grid-cols-split items-center gap-56 max-nav:grid-cols-1 max-nav:gap-40 max-layout:gap-24">
          <div className="flex flex-col gap-16">
            <h2 className={PRODUCT_H2}>{section.heading}</h2>
            <p className={PRODUCT_BODY}>
              <Copy nodes={getBlock(section, "p")} />
            </p>
            <p className="text-15 leading-150 text-muted">
              <Copy nodes={getField(section, "Caption")} />
            </p>
          </div>
          <SecondKey />
        </div>
      </div>
    </section>
  );
}
