import "./HomeProblems.css";

import type { ReactElement } from "react";
import { Link } from "react-router";

import type { CopyNode, CopySection } from "../../content/copyTree";
import { getBlock, getField, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";

const PROBLEMS_PATH = "/solutions/problems";

interface ProblemRow {
  problem: string;
  fix: CopyNode[];
}

/**
 * Splits a home.md row (`**Problem:** fix`) into the problem and its fix, with the fix's first
 * letter capitalized as the canvas shows it. Throws on a row without the bold problem.
 */
function toRow(item: CopyNode): ProblemRow {
  if (typeof item === "string") throw new Error("home.md problems: a row isn't a list item");
  const [title, ...rest] = item.children;
  if (typeof title === "string" || title?.tag !== "strong") {
    throw new Error("home.md problems: each row starts with the problem in bold");
  }
  const [first, ...fix] = rest;
  const lead = typeof first === "string" ? first.trimStart() : "";
  const fixNodes = typeof first === "string" ? fix : rest;
  return {
    problem: textOf(title.children).replace(/:$/, ""),
    fix: lead === "" ? fixNodes : [lead.charAt(0).toUpperCase() + lead.slice(1), ...fixNodes],
  };
}

/** The ochre countersign stroke drawn under each fix (W-0104). */
function Signature(): ReactElement {
  return (
    <svg aria-hidden="true" width="132" height="14" viewBox="0 0 132 14" fill="none">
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
  const list = section.blocks.find((block) => typeof block !== "string" && block.tag === "ul");
  if (list === undefined || typeof list === "string") throw new Error("home.md problems: no list");
  const rows = list.children.map(toRow);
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
      <ul className="border-b border-border">
        {rows.map((row, index) => (
          <li key={row.problem}>
            <Link to={PROBLEMS_PATH} prefetch="intent" className="problem-row">
              <span className="font-mono text-label text-ochre-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-30 leading-120 font-medium tracking-wordmark text-muted max-layout:text-h3">
                <span className="problem-strike">{row.problem}</span>
              </span>
              <span className="problem-fix flex flex-col gap-6 text-19 leading-145">
                <span>
                  <Copy nodes={row.fix} />
                </span>
                <Signature />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        to={PROBLEMS_PATH}
        prefetch="intent"
        className="self-start text-17 font-medium text-plum underline underline-offset-3"
      >
        {textOf(getField(section, "Link"))}
      </Link>
    </section>
  );
}
