import "./ProductSensitiveAccess.css";

import type { ReactElement, ReactNode } from "react";

import type { CopySection } from "../../content/copyTree";
import { getBlock } from "../../content/copyTree";
import { Copy } from "../Copy";
import { PRODUCT_BODY } from "./productStyles";
import { ProductSplit } from "./ProductSplit";

type Rank = "Critical" | "High" | "Medium";

const RANK_BADGE: Record<Rank, string> = {
  Critical: "bg-rank-critical text-rank-critical-ink",
  High: "bg-rank-high text-rank-high-ink",
  Medium: "bg-rank-medium text-rank-medium-ink",
};

/**
 * The sample report from the canvas (W-0102): a made-up company, users, and roles (SEC-007) with
 * four real rules from the NetSuite Standard Ruleset v1.0, real names OK'd by Connor (2026-11-26).
 * It's a product screen, so its words live here rather than in product.md (product.md notes).
 */
const REPORT = {
  label: "Sensitive access report · Northgate Supply (made-up company)",
  rows: [
    {
      rule: "View and Maintain Employee SSNs and Government IDs",
      user: "A. Patel",
      role: "HR Generalist",
      entitlement: "Advanced Government-Issued IDs",
      level: "View",
      rank: "Critical",
    },
    {
      rule: "Administer Users",
      user: "J. Alvarez",
      role: "Administrator",
      entitlement: "Manage Users",
      level: "Full",
      rank: "Critical",
    },
    {
      rule: "Post Journals",
      user: "R. Okafor",
      role: "Staff Accountant",
      entitlement: "Journal Approval",
      level: "Create",
      rank: "High",
    },
    {
      rule: "Record and Maintain Purchase Requisitions",
      user: "M. Chen",
      role: "Warehouse Lead",
      entitlement: "Requisition",
      level: "Create",
      rank: "Medium",
    },
  ] satisfies {
    rule: string;
    user: string;
    role: string;
    entitlement: string;
    level: string;
    rank: Rank;
  }[],
};

const CELL = "border-b border-border px-16 py-14 text-left align-top text-15";

type Row = (typeof REPORT.rows)[number];

/** The report's columns after Rule, shared by the table and the phone cards. */
const COLUMNS: { label: string; render: (row: Row) => ReactNode; cellClass?: string }[] = [
  { label: "User", render: (row) => row.user, cellClass: "whitespace-nowrap" },
  { label: "Role", render: (row) => row.role },
  {
    label: "Entitlement",
    render: (row) => <code className="font-mono text-label">{row.entitlement}</code>,
  },
  { label: "Minimum Access Level", render: (row) => row.level },
  {
    label: "Ranking",
    render: (row) => (
      <span
        className={`rounded-sm px-10 py-4 text-label whitespace-nowrap ${RANK_BADGE[row.rank]}`}
      >
        {row.rank}
      </span>
    ),
  },
];

function SampleReport(): ReactElement {
  return (
    <figure className="report-frame overflow-hidden rounded-md border border-border bg-white">
      <figcaption className="report-frame-label border-b border-border px-16 py-14 text-label text-muted">
        {REPORT.label}
      </figcaption>
      {/* A table from 901px, where it always fits (837px wide or more); cards at 900px and under,
          so it never scrolls. Two real structures, one shown at a time, so each keeps its meaning
          for screen readers in every browser (display: none hides the other from them too). */}
      <table className="report-table w-full border-collapse">
        <thead className="bg-surface">
          <tr>
            {["Rule", ...COLUMNS.map((column) => column.label)].map((heading) => (
              <th key={heading} scope="col" className={`${CELL} font-medium`}>
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {REPORT.rows.map((row) => (
            <tr key={row.rule}>
              <th scope="row" className={`${CELL} font-medium`}>
                {row.rule}
              </th>
              {COLUMNS.map((column) => (
                <td key={column.label} className={`${CELL} ${column.cellClass ?? ""}`}>
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="report-cards">
        {REPORT.rows.map((row) => (
          <li key={row.rule} className="report-card">
            <p className="pb-8 text-17 leading-130 font-medium">{row.rule}</p>
            <dl>
              {COLUMNS.map((column) => (
                <div key={column.label} className="flex justify-between gap-16 py-6 text-15">
                  <dt className="text-muted">{column.label}</dt>
                  <dd className="text-right">{column.render(row)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/**
 * "Sensitive Access Reporting": the heading beside its paragraph, then the sample report.
 * Precondition: the section has one paragraph.
 */
export function ProductSensitiveAccess({ section }: { section: CopySection }): ReactElement {
  return (
    <ProductSplit heading={section.heading} after={<SampleReport />}>
      <p className={PRODUCT_BODY}>
        <Copy nodes={getBlock(section, "p")} />
      </p>
    </ProductSplit>
  );
}
