import "./ProductSensitiveAccess.css";

import type { ReactElement } from "react";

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

function SampleReport(): ReactElement {
  return (
    <figure className="report-frame overflow-hidden rounded-md border border-border bg-white">
      <figcaption className="report-frame-label border-b border-border px-16 py-14 text-label text-muted">
        {REPORT.label}
      </figcaption>
      {/* Fits from 901px (837px wide or more); cards at 900px and under, so it never scrolls. */}
      <div>
        <table className="report-table w-full border-collapse">
          <thead className="bg-surface">
            <tr>
              {["Rule", "User", "Role", "Entitlement", "Minimum Access Level", "Ranking"].map(
                (heading) => (
                  <th key={heading} scope="col" className={`${CELL} font-medium`}>
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {REPORT.rows.map((row) => (
              <tr key={row.rule}>
                <th scope="row" className={`${CELL} font-medium`}>
                  {row.rule}
                </th>
                <td data-label="User" className={`${CELL} whitespace-nowrap`}>
                  {row.user}
                </td>
                <td data-label="Role" className={CELL}>
                  {row.role}
                </td>
                <td data-label="Entitlement" className={CELL}>
                  <code className="font-mono text-label">{row.entitlement}</code>
                </td>
                <td data-label="Minimum Access Level" className={CELL}>
                  {row.level}
                </td>
                <td data-label="Ranking" className={CELL}>
                  <span
                    className={`rounded-sm px-10 py-4 text-label whitespace-nowrap ${RANK_BADGE[row.rank]}`}
                  >
                    {row.rank}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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
