/** One ERP the product is Ready for (W-0100). */
export interface ReadySystem {
  /** Our own label for the system, used in thank you URLs (W-0162); never lead data (WEB-011). */
  code: string;
  /** The vendor's full name, as the forms and the nav list it. */
  name: string;
  /** The name in running text and headings ("Your NetSuite Check Is Next"). */
  shortName: string;
  /** The system's ERP page (sitemap 4a to 4d, W-0117); the five added on 2026-12-04 have none yet. */
  to?: string;
}

/**
 * The Ready systems: the W-0100 four, then the five shown as Ready on ERP Systems since W-0213,
 * in that table's order (Connor, 2026-12-04: the forms list all nine). The one list every form and
 * page that names systems reads (content-pipeline section 2); a new Ready system is added here
 * once, with a W- entry, and in the same order on ERP Systems and Pricing Questions.
 */
export const READY_SYSTEMS: readonly ReadySystem[] = [
  {
    code: "netsuite",
    name: "Oracle NetSuite",
    shortName: "NetSuite",
    to: "/erp-systems/netsuite",
  },
  {
    code: "sap-concur",
    name: "SAP Concur",
    shortName: "SAP Concur",
    to: "/erp-systems/sap-concur",
  },
  {
    code: "fusion-cloud",
    name: "Oracle Fusion Cloud",
    shortName: "Fusion Cloud",
    to: "/erp-systems/fusion-cloud",
  },
  {
    code: "business-central",
    name: "Microsoft Dynamics 365 Business Central",
    shortName: "Business Central",
    to: "/erp-systems/business-central",
  },
  { code: "sap-s4hana", name: "SAP S/4HANA", shortName: "S/4HANA" },
  {
    code: "dynamics-finance-operations",
    name: "Microsoft Dynamics 365 Finance and Operations",
    shortName: "Finance and Operations",
  },
  { code: "peoplesoft", name: "Oracle PeopleSoft", shortName: "PeopleSoft" },
  { code: "acumatica", name: "Acumatica", shortName: "Acumatica" },
  { code: "sage-intacct", name: "Sage Intacct", shortName: "Sage Intacct" },
];

/**
 * A system's ERP page. Precondition: the system has one; throws naming it otherwise, so a page
 * that links to a missing ERP page fails the build.
 */
export function pageOf(system: ReadySystem): string {
  if (system.to === undefined) throw new Error(`${system.name} has no ERP page yet`);
  return system.to;
}

/**
 * Finds a Ready system by its code, such as the one in a thank you URL.
 * Postcondition: undefined for any code not on the list, so the caller shows the 404 (docs/forms.md).
 */
export function findReadySystem(code: string): ReadySystem | undefined {
  return READY_SYSTEMS.find((system) => system.code === code);
}
