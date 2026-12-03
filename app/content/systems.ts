/** One ERP the product is Ready for (W-0100). */
export interface ReadySystem {
  /** Our own label for the system, used in thank you URLs (W-0162); never lead data (WEB-011). */
  code: string;
  /** The vendor's full name, as the forms and the nav list it. */
  name: string;
  /** The name in running text and headings ("Your NetSuite Check Is Next"). */
  shortName: string;
  /** The system's ERP page (sitemap 4a to 4d, W-0117). */
  to: string;
}

/**
 * The Ready systems, in the W-0100 order. The one list every form and page that names systems
 * reads (content-pipeline section 2); a new Ready system is added here once, with a W- entry.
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
];

/**
 * Finds a Ready system by its code, such as the one in a thank you URL.
 * Postcondition: undefined for any code not on the list, so the caller shows the 404 (docs/forms.md).
 */
export function findReadySystem(code: string): ReadySystem | undefined {
  return READY_SYSTEMS.find((system) => system.code === code);
}
