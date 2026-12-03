import "./HomeProblems.css";

import type { ReactElement } from "react";
import { useRef, useState } from "react";
import { Link } from "react-router";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getField, getLists, splitTitledItem, textOf } from "../../content/copyTree";
import { useRevealReady } from "../../hooks/useRevealReady";
import { Copy } from "../Copy";
import { TextLink } from "../TextLink";

const PROBLEMS_PATH = "/solutions/problems";

/** The ochre countersign stroke drawn under each fix (W-0104). */
function Signature(): ReactElement {
  return (
    <svg
      className="problem-sig"
      aria-hidden="true"
      width="132"
      height="14"
      viewBox="0 0 132 14"
      fill="none"
    >
      <path
        d="M2 9 C 14 2, 22 2, 28 8 S 42 13, 50 7 S 66 1, 76 8 S 96 12, 108 6 L 130 5"
        className="stroke-ochre-ink"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength="100"
      />
    </svg>
  );
}

/**
 * Home's "The Access Control Problems We Solve": seven numbered rows, each linking to the full
 * Problems page, the problem struck through and the fix beside it (W-0103, W-0104).
 * Precondition: the section has an intro paragraph, one list of rows, and a Link line.
 */
export function HomeProblems({ section }: { section: CopySection }): ReactElement {
  const [items] = getLists(section);
  if (!items) throw new Error("home.md problems: no list");
  const rows = items.map(splitTitledItem);
  // Row 1 starts signed as a cue; every other row signs on its first hover or focus, and stays.
  const [signed, setSigned] = useState<ReadonlySet<number>>(() => new Set([0]));
  // The unsigned look waits for the script, so without JavaScript every fix stays in view.
  const listRef = useRef<HTMLUListElement>(null);
  useRevealReady(listRef);
  const sign = (index: number) => {
    setSigned((current) => (current.has(index) ? current : new Set(current).add(index)));
  };
  return (
    <section className="mx-auto flex max-w-content flex-col gap-40 px-32 py-96 max-layout:gap-24 max-layout:px-20 max-layout:py-56">
      <div className="flex max-w-intro flex-col gap-16">
        <h2 className="text-46 leading-110 font-medium tracking-display text-plum max-layout:text-32">
          {section.heading}
        </h2>
        <p className="text-19 leading-155">
          <Copy nodes={getBlock(section, "p")} />
        </p>
      </div>
      <ul className="border-b border-border" ref={listRef}>
        {rows.map((row, index) => (
          <li key={row.title}>
            <Link
              to={PROBLEMS_PATH}
              prefetch="intent"
              className={signed.has(index) ? "problem-row is-signed" : "problem-row"}
              onMouseEnter={() => {
                sign(index);
              }}
              onFocus={() => {
                sign(index);
              }}
            >
              <span className="font-mono text-label text-ochre-ink" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="problem-title text-30 leading-120 font-medium tracking-wordmark text-muted max-layout:text-h3">
                <span className="problem-strike">{row.title}</span>
              </span>
              <span className="problem-fix flex flex-col gap-6 text-19 leading-145">
                <span className="problem-fixtext">
                  <Copy nodes={row.text} />
                </span>
                <Signature />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <TextLink to={PROBLEMS_PATH} tone="paper" className="self-start text-17">
        {textOf(getField(section, "Link"))}
      </TextLink>
    </section>
  );
}
