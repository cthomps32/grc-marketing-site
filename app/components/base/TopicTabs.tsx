import type { KeyboardEvent, ReactElement } from "react";
import { useEffect, useId, useRef, useState } from "react";

import type { CopySection } from "../../content/copyTree";
import type { PageLinks } from "./pageLinks";
import { SECTION_COPY, SectionCopy } from "./SectionCopy";

/** Where each key moves the selection in a list of count tabs (WAI-ARIA tabs pattern). */
function nextIndex(key: string, current: number, count: number): number | undefined {
  if (key === "ArrowDown" || key === "ArrowRight") return (current + 1) % count;
  if (key === "ArrowUp" || key === "ArrowLeft") return (current + count - 1) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return undefined;
}

/**
 * Layout D, the topic explorer (W-0116), from the canvas TeamItAudit artboard: the intro's heading,
 * then a vertical list of numbered tabs beside the picked topic's panel. Arrow keys, Home, and End
 * move between tabs, and the panel follows. Every panel stays in the page (the copy file's note).
 * The pre-rendered HTML is already the tabbed layout, so nothing moves when the script runs; where
 * scripting is off, CSS (the script-off and script-on variants) hides the tabs and shows every
 * panel, one after another (standards 3.18). Known gap, accepted like the nav menus: where
 * scripting is on but the page's script fails to load, or before it hydrates, the tabs don't
 * switch, so only the first topic can be read (W-0205).
 * With anchors, each topic's heading carries its anchor, and a page opened at one (such as
 * #netsuite, from an ERP page) picks that tab and scrolls to it.
 * With panel, the page draws each topic's heading and body itself (ERP Access Guides' boxes).
 * Precondition: topics is not empty; every Link and Button label in them is in links; anchors,
 * when given, has one per topic.
 */
export function TopicTabs({
  intro,
  topics,
  links,
  anchors,
  panel,
}: {
  /** The section whose heading introduces the topics, such as "What IT Audit Gets, Topic by Topic". */
  intro: CopySection;
  topics: readonly CopySection[];
  links: PageLinks;
  /** Each topic's anchor, in order, such as "netsuite". */
  anchors?: readonly string[];
  /** Draws one topic's heading (with headingId as its id) and body in place of the default. */
  panel?: (topic: CopySection, headingId: string) => ReactElement;
}): ReactElement {
  if (topics.length === 0) throw new Error(`"## ${intro.heading}" has no topics after it`);
  if (anchors && anchors.length !== topics.length) {
    throw new Error(
      `"## ${intro.heading}": ${String(anchors.length)} anchors for ${String(topics.length)} topics`,
    );
  }
  const baseId = useId();
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  // Open the tab the address names, and again if the anchor changes while the page is open.
  useEffect(() => {
    if (!anchors) return;
    let frame = 0;
    const openFromHash = () => {
      const index = anchors.indexOf(window.location.hash.slice(1));
      if (index < 0) return;
      setSelected(index);
      // The panel was hidden when the browser looked for the anchor, so scroll once it shows.
      frame = requestAnimationFrame(() => {
        document.getElementById(anchors[index] ?? "")?.scrollIntoView();
      });
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      cancelAnimationFrame(frame);
    };
  }, [anchors]);
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const next = nextIndex(event.key, selected, topics.length);
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <section
      aria-labelledby={`${baseId}-intro`}
      className="mx-auto flex max-w-content flex-col gap-36 px-32 pt-96 pb-104 max-layout:gap-24 max-layout:px-20 max-layout:py-56"
    >
      <h2
        id={`${baseId}-intro`}
        className="text-40 leading-120 font-medium tracking-wordmark text-plum max-layout:text-h3-wide"
      >
        {intro.heading}
      </h2>
      <div className="grid grid-cols-topic items-start gap-56 max-layout:grid-cols-1 max-layout:gap-24 script-off:flex script-off:flex-col">
        <div
          role="tablist"
          aria-labelledby={`${baseId}-intro`}
          aria-orientation="vertical"
          className="flex flex-col gap-4 border-r border-border-card pr-24 max-layout:border-r-0 max-layout:border-b max-layout:pr-0 max-layout:pb-16 script-off:hidden"
        >
          {topics.map((topic, index) => (
            <button
              key={topic.heading}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${String(index)}`}
              aria-controls={`${baseId}-panel-${String(index)}`}
              aria-selected={index === selected}
              tabIndex={index === selected ? 0 : -1}
              onClick={() => {
                setSelected(index);
              }}
              onKeyDown={onKeyDown}
              className="group flex min-h-tap-56 items-center gap-12 rounded-btn-lg px-16 py-12 text-left text-body font-medium text-plum hover:bg-hover aria-selected:bg-plum aria-selected:text-paper"
            >
              {/* The tab list already says "1 of 5", so the number is for the eye only. */}
              <span
                aria-hidden="true"
                className="font-mono text-label font-normal text-ochre-ink group-aria-selected:text-ochre-soft"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              {topic.heading}
            </button>
          ))}
        </div>
        <div className="min-h-panel-300 script-off:flex script-off:flex-col script-off:gap-40">
          {topics.map((topic, index) => {
            const headingId = anchors?.[index] ?? `${baseId}-heading-${String(index)}`;
            return (
              <div
                key={topic.heading}
                id={`${baseId}-panel-${String(index)}`}
                role="tabpanel"
                // A tab stop on the panel, so Tab from a tab reaches the topic's text, not only its
                // last link; the WAI-ARIA tabs pattern makes tab panels focusable.
                // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- see above
                tabIndex={0}
                aria-labelledby={`${baseId}-tab-${String(index)}`}
                data-picked={index === selected}
                // Not the hidden attribute: it would hide the panel where scripting is off too.
                className={`${SECTION_COPY} flex max-w-lead flex-col gap-16 text-19 leading-160 ${index === selected ? "" : "script-on:hidden"}`}
              >
                {panel ? (
                  panel(topic, headingId)
                ) : (
                  <>
                    <h3
                      id={headingId}
                      className="text-32 leading-120 font-medium tracking-wordmark text-plum"
                    >
                      {topic.heading}
                    </h3>
                    <SectionCopy section={topic} links={links} headingId={headingId} />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
