import type { ReactElement } from "react";

import type { CopyElement, CopyNode } from "../../content/copyTree";
import { textOf } from "../../content/copyTree";
import { Copy } from "../Copy";

const isElement = (node: CopyNode, tag: string): node is CopyElement =>
  typeof node !== "string" && node.tag === tag;

/** The cells of each row under a table part (thead or tbody), as copy. */
function rowsOf(table: CopyElement, part: "thead" | "tbody"): CopyNode[][][] {
  const section = table.children.find((node) => isElement(node, part));
  if (section === undefined || typeof section === "string") return [];
  return section.children
    .filter((row) => isElement(row, "tr"))
    .map((row) => (typeof row === "string" ? [] : row.children))
    .map((cells) => cells.flatMap((cell) => (typeof cell === "string" ? [] : [cell.children])));
}

/**
 * A table from a copy file, as the base layout shows it (W-0116): above 760px a table whose first
 * column labels each row; at 760px and under the same rows as cards, the first cell as the title
 * and each other column as a labeled line, from the canvas's phone v1 rule. Two real structures
 * rather than a restyled table, as on Product (ProductSensitiveAccess.css).
 * Preconditions: the table has a header row, every row has one cell per heading, and no two rows
 * share a first cell.
 */
export function CopyTable({
  table,
  labelledBy,
}: {
  table: CopyElement;
  /** The id of the heading that names the table, for screen readers. */
  labelledBy: string;
}): ReactElement {
  const [headings] = rowsOf(table, "thead");
  const rows = rowsOf(table, "tbody");
  if (!headings || headings.length === 0) throw new Error("A copy table needs a header row");
  const labels = headings.map(textOf);
  const firsts = rows.map((row) => textOf(row[0] ?? []));
  if (rows.some((row) => row.length !== labels.length) || new Set(firsts).size !== rows.length) {
    throw new Error(
      `Copy table "${labels.join(", ")}": each row needs one cell per heading and its own first cell`,
    );
  }
  return (
    <>
      <table aria-labelledby={labelledBy} className="copy-table w-full border-collapse text-body">
        <thead>
          <tr>
            {labels.map((label) => (
              <th
                key={label}
                scope="col"
                className="border-b border-border px-12 py-10 text-left text-label text-ochre-ink"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first = [], ...rest]) => (
            <tr key={textOf(first)}>
              <th
                scope="row"
                className="border-b border-border-soft px-12 py-14 text-left align-top font-normal"
              >
                <Copy nodes={first} />
              </th>
              {rest.map((cell, index) => (
                <td
                  key={labels[index + 1]}
                  className="border-b border-border-soft px-12 py-14 align-top"
                >
                  <Copy nodes={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul aria-labelledby={labelledBy} className="copy-table-cards">
        {rows.map(([first = [], ...rest]) => (
          <li
            key={textOf(first)}
            className="mb-12 rounded-md border border-border bg-white px-16 py-14"
          >
            <p className="pb-8 text-17 leading-130 font-medium">
              <Copy nodes={first} />
            </p>
            <dl>
              {rest.map((cell, index) => (
                <div key={labels[index + 1]} className="flex justify-between gap-16 py-6 text-15">
                  <dt className="text-muted">{labels[index + 1]}</dt>
                  <dd className="text-right">
                    <Copy nodes={cell} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
