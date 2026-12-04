import type { ReactElement } from "react";
import { useId, useMemo, useState } from "react";

import type { CopySection } from "../../content/copyTree";
import { Copy } from "../Copy";
import { bandFor, fillGroup, lowestGroup, questionsOf, readScore } from "./selfCheckScore";

/** The id of the first group, which the hero's Start the Self-Check button jumps to. */
export const FIRST_QUESTION_ID = "q1";

/**
 * The Self-Check's quiz (sitemap 5g, canvas SelfCheck): each group's questions as ruled rows with
 * Yes, No, and Not Sure toggles, then the score on the night gradient, updated as answers change.
 * Answers live in this component's state only: no form, no network call, nothing stored, not even
 * in browser storage (the copy file's note). Where scripting is off the toggles and the score are
 * hidden, so the questions still read as a checklist.
 * Precondition: every group has a numbered list; options is not empty (the first scores the
 * point); the score section's bands run from 0 to the number of questions.
 */
export function SelfCheck({
  groups,
  options,
  score,
}: {
  groups: readonly CopySection[];
  /** Each question's toggle labels in order, such as Yes, No, Not Sure. */
  options: readonly string[];
  score: CopySection;
}): ReactElement {
  const baseId = useId();
  const { questions, sizes, starts, maxPoints, line, bands } = useMemo(() => {
    const perGroup = groups.map(questionsOf);
    const groupSizes = perGroup.map((group) => group.length);
    const count = groupSizes.reduce((sum, size) => sum + size, 0);
    return {
      questions: perGroup,
      sizes: groupSizes,
      // Each group's first question number across the page (0 is question 1).
      starts: groupSizes.map((_, index) =>
        groupSizes.slice(0, index).reduce((sum, size) => sum + size, 0),
      ),
      maxPoints: count,
      ...readScore(score, count),
    };
  }, [groups, score]);
  if (options.length === 0) throw new Error("The Self-Check has no answer options");
  // Picked option per question, by its number across all groups (0 is the first question).
  const [answers, setAnswers] = useState<ReadonlyMap<number, number>>(new Map());

  // A point for each question whose first option (Yes) is picked.
  const groupScores = questions.map(
    (group, groupIndex) =>
      group.filter((_, offset) => answers.get((starts[groupIndex] ?? 0) + offset) === 0).length,
  );
  const answeredPerGroup = questions.map(
    (group, groupIndex) =>
      group.filter((_, offset) => answers.has((starts[groupIndex] ?? 0) + offset)).length,
  );
  const total = groupScores.reduce((sum, points) => sum + points, 0);
  // The band and the lowest group wait for a first answer, so an empty quiz isn't a verdict.
  const band = answers.size > 0 ? bandFor(bands, total) : undefined;
  const lowestIndex = lowestGroup(groupScores, answeredPerGroup);
  const lowest = lowestIndex === undefined ? undefined : groups[lowestIndex]?.heading;

  return (
    <>
      <section className="mx-auto flex max-w-content flex-col gap-72 px-32 pt-72 pb-96 max-layout:gap-48 max-layout:px-20 max-layout:py-56">
        {groups.map((group, groupIndex) => (
          <div
            key={group.heading}
            id={groupIndex === 0 ? FIRST_QUESTION_ID : undefined}
            className="flex flex-col gap-8"
          >
            <div className="flex items-baseline justify-between gap-24">
              <h2 className="text-32 leading-120 font-medium tracking-wordmark text-plum max-layout:text-h3-wide">
                {group.heading}
              </h2>
              <p className="shrink-0 text-15 text-muted script-off:hidden">
                <span className="font-mono">{groupScores[groupIndex]}</span> of {sizes[groupIndex]}
              </p>
            </div>
            <ol start={(starts[groupIndex] ?? 0) + 1} className="border-b border-border-card">
              {(questions[groupIndex] ?? []).map((question, offset) => {
                const index = (starts[groupIndex] ?? 0) + offset;
                const labelId = `${baseId}-q${String(index + 1)}`;
                return (
                  <li
                    key={labelId}
                    className="flex items-center justify-between gap-32 border-t border-border-card py-24 max-layout:flex-col max-layout:items-start max-layout:gap-16"
                  >
                    <p id={labelId} className="text-18 leading-155">
                      <span className="mr-10 font-mono text-ochre-ink">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Copy nodes={question} />
                    </p>
                    <div
                      role="group"
                      aria-labelledby={labelId}
                      className="flex shrink-0 gap-8 script-off:hidden"
                    >
                      {options.map((option, optionIndex) => {
                        const picked = answers.get(index) === optionIndex;
                        return (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={picked}
                            onClick={() => {
                              setAnswers((current) => new Map(current).set(index, optionIndex));
                            }}
                            className={`min-h-tap-44 min-w-72 rounded-pill border px-18 py-12 text-15 leading-120 font-medium ${
                              picked
                                ? "border-plum bg-plum text-paper"
                                : "border-field-border text-plum hover:bg-hover"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </section>
      <section
        aria-labelledby={`${baseId}-score`}
        className="surface-night bg-night-gradient text-paper script-off:hidden"
      >
        <div className="mx-auto grid max-w-content grid-cols-split items-start gap-64 px-32 py-96 max-layout:grid-cols-1 max-layout:gap-40 max-layout:px-20 max-layout:py-56">
          <div className="flex flex-col gap-20">
            <h2 id={`${baseId}-score`} className="font-mono text-label font-normal text-ochre">
              {score.heading}
            </h2>
            {/* Read out on each change: the score and the band's name (the band's line stays on the page). */}
            <p aria-live="polite" aria-atomic="true" className="sr-only">
              {total} of {maxPoints}
              {band ? `. ${band.title}` : ""}
            </p>
            <p
              aria-hidden="true"
              className="text-96 leading-104 font-medium tracking-hero max-layout:text-64"
            >
              <span className="font-mono">{total}</span>
              <span className="text-32 text-night-muted"> of {maxPoints}</span>
            </p>
            {band && (
              <div className="flex flex-col gap-10">
                <h3 className="text-30 leading-120 font-medium tracking-wordmark">{band.title}</h3>
                <p className="max-w-sub-wide text-19 leading-150 text-night-muted">
                  <Copy nodes={band.message} />
                </p>
              </div>
            )}
            {lowest !== undefined && (
              <p className="text-17 text-ochre-soft">
                <Copy nodes={fillGroup(line, lowest)} />
              </p>
            )}
          </div>
          <ul className="border-b border-night-border text-17">
            {groups.map((group, groupIndex) => (
              <li
                key={group.heading}
                className="flex justify-between gap-24 border-t border-night-border py-12"
              >
                <span>{group.heading}</span>
                <span className="shrink-0 font-mono">
                  {groupScores[groupIndex]} of {sizes[groupIndex]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
