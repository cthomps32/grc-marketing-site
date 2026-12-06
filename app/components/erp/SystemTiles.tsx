import "./SystemTiles.css";

import type { ReactElement } from "react";
import { useId, useState } from "react";

import type { CopyElement, CopyNode } from "../../content/copyTree";
import { tableRows, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { TextLink } from "../TextLink";

/**
 * One tile. Escape turns it back to its front until the pointer or focus leaves (WCAG 1.4.13: the
 * back, shown on hover or focus, can be dismissed without moving away).
 */
function SystemTile({
  system,
  stage,
  back,
  id,
}: {
  system: string;
  stage: CopyNode[];
  back: CopyNode[];
  id: string;
}): ReactElement {
  const [resting, setResting] = useState(false);
  const wake = () => {
    setResting(false);
  };
  return (
    // Its one key, Escape, only dismisses the back (WCAG 1.4.13); the tile has no action to take.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- see above
    <div
      className="system-tile"
      role="group"
      aria-labelledby={`${id}-name`}
      aria-describedby={`${id}-fact`}
      data-resting={resting || undefined}
      // A tab stop, so keyboard users can turn the tile over to see its back (W-0090).
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- see above
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Escape") setResting(true);
      }}
      onBlur={wake}
      onMouseLeave={wake}
    >
      <div className="system-tile-inner">
        <div className="system-tile-face system-tile-front">
          <p id={`${id}-name`} className="text-26 leading-120 font-medium text-plum">
            {system}
          </p>
          <span className="rounded-pill border border-plum bg-plum px-10 py-4 text-label text-white">
            <Copy nodes={stage} />
          </span>
        </div>
        <div className="system-tile-face system-tile-back">
          <p aria-hidden="true" className="text-body leading-130 font-medium text-ochre">
            {system}
          </p>
          <p id={`${id}-fact`} className="text-20 leading-145 text-white">
            <Copy nodes={back} />
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * ERP Systems' flip tiles (W-0090), from the copy file's Systems table: the front is the system's
 * name and stage, the back one fact, turned on hover or focus (SystemTiles.css). Both faces stay in
 * the page, so screen readers read the name, the stage, and the fact in order; on focus each tile
 * is named by its system and described by its fact, as the copy note asks. The back's repeat of
 * the name is for the eye only.
 * Preconditions: the table's rows are System, Stage, and Back of the tile; every stage is Ready
 * (W-0130; every documented system counts, W-0213, so systems without a page are shown too); and
 * the last row of four is not three tiles (ban 2).
 */
export function SystemTiles({
  table,
  labelledBy,
  links = {},
}: {
  table: CopyElement;
  /** The id of the heading that names the tiles, for screen readers. */
  labelledBy: string;
  /**
   * A page link per system name, shown under its tile (W-0281). Outside the part that turns, so
   * hovering or focusing the tile never hides the link (WCAG 2.4.7). Systems without a page have none.
   */
  links?: Readonly<Record<string, { to: string; label: string }>>;
}): ReactElement {
  const baseId = useId();
  const rows = tableRows(table, "tbody");
  // A link whose system has no tile would vanish silently (standards 3.10), so a rename in one
  // place only fails the build.
  const names = new Set(rows.map(([name]) => (name ? textOf(name) : "")));
  const orphan = Object.keys(links).find((name) => !names.has(name));
  if (orphan !== undefined) throw new Error(`"${orphan}" has a tile link but no tile`);
  if (rows.length % 4 === 3)
    throw new Error("The system tiles would end in a row of three cards (ban 2)");
  return (
    <ul aria-labelledby={labelledBy} className="system-tiles">
      {rows.map((row, index) => {
        const [name, stage, back] = row;
        if (row.length !== 3 || !name || !stage || !back) {
          throw new Error("Each Systems row needs a system, a stage, and a back of the tile");
        }
        const system = textOf(name);
        if (!textOf(stage).trim().startsWith("Ready")) {
          throw new Error(`"${system}" is not a Ready system (W-0130)`);
        }
        const link = links[system];
        return (
          <li key={system} className="flex flex-col gap-12">
            <SystemTile
              system={system}
              stage={stage}
              back={back}
              id={`${baseId}-${String(index)}`}
            />
            {link && (
              <TextLink to={link.to} tone="paper" className="self-start">
                {link.label}
              </TextLink>
            )}
          </li>
        );
      })}
    </ul>
  );
}
