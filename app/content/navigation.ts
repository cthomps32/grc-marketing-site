/**
 * Every nav and footer link in one place, copied from the canvas (Home's header, W-0109 and W-0120;
 * the footer on every page). The header, the phone menu, the footer, and the tests all read from here,
 * so a link can't drift between them. Links to pages not built yet point at their planned routes
 * (docs/messaging/sitemap.md) and show the not-found page until each page lands.
 */

export interface NavLink {
  label: string;
  to: string;
  /** One line under the label in a dropdown. */
  description?: string;
  /** A small chip beside the label, such as "After launch" (W-0111). */
  badge?: string;
}

export interface NavColumn {
  heading: string;
  links: NavLink[];
}

export interface NavMenu {
  /** Used for element IDs, such as menu-product. */
  id: string;
  label: string;
  columns: [NavColumn, NavColumn];
}

export const DEMO_PATH = "/demo";

/** The side card in every dropdown, beside the two link columns (W-0043). */
export const MENU_DEMO_CARD = {
  title: "See the reports in a 30-minute demo",
  body: "A 30-minute call, run by one of our founders.",
} as const;

export const NAV_MENUS: NavMenu[] = [
  {
    id: "product",
    label: "Product",
    columns: [
      {
        heading: "Product",
        links: [
          {
            label: "Product Overview",
            to: "/product",
            description: "Sensitive access and SoD reporting, finding by finding",
          },
          {
            label: "User Access Reviews",
            to: "/product/access-reviews",
            description: "Reviewer lists with sensitive access and conflicts marked",
            badge: "After launch",
          },
        ],
      },
      {
        heading: "How It Works",
        links: [
          {
            label: "How We Build Rulesets",
            to: "/product/how-we-build-rulesets",
            description:
              "Five steps from the vendor's own entitlement sources to a signed-off release",
          },
          {
            label: "Integrations: API and Upload",
            to: "/product/integrations",
            description: "How your users, roles, and entitlements get in, ERP by ERP",
          },
          {
            label: "Report Audit Trail",
            to: "/product/audit-trail",
            description: "What testers get with every report, run after run",
          },
        ],
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    columns: [
      {
        heading: "By Job",
        links: [
          {
            label: "Solutions Overview",
            to: "/solutions",
            description: "Fewer access risks, cleaner audits, and faster compliance",
          },
          {
            label: "Access Control Problems We Solve",
            to: "/solutions/problems",
            description: "Seven problems, and how we solve each one",
          },
          {
            label: "IPO Readiness",
            to: "/solutions/ipo-readiness",
            description: "Access controls ready before the first SOX year",
          },
          {
            label: "SOX Access Testing",
            to: "/solutions/sox-access-testing",
            description: "What testers ask, and how a finding answers",
          },
        ],
      },
      {
        heading: "By Team",
        links: [
          {
            label: "Internal Audit",
            to: "/solutions/internal-audit",
            description: "Rules and rankings you can defend to the audit committee",
          },
          {
            label: "IT Audit",
            to: "/solutions/it-audit",
            description: "Access testing with an audit trail on every report",
          },
          {
            label: "SOX and Compliance",
            to: "/solutions/sox-compliance",
            description: "A report each quarter that reads the same way",
          },
          {
            label: "Security and IAM",
            to: "/solutions/security-iam",
            description: "Least privilege beyond the finance conflicts",
          },
          {
            label: "ERP and Finance Systems Teams",
            to: "/solutions/finance-systems",
            description: "Role fixes with a reason behind each one",
          },
          {
            label: "For Audit and Advisory Firms",
            to: "/solutions/audit-firms",
            description: "Check the rules before you rely on a report",
          },
        ],
      },
    ],
  },
  {
    id: "erp",
    label: "ERP Systems",
    columns: [
      {
        heading: "Ready ERPs",
        links: [
          {
            label: "Oracle NetSuite",
            to: "/erp-systems/netsuite",
            description: "Its ruleset, access model, and report",
          },
          {
            label: "SAP Concur",
            to: "/erp-systems/sap-concur",
            description: "Its ruleset, access model, and report",
          },
          {
            label: "Oracle Fusion Cloud",
            to: "/erp-systems/fusion-cloud",
            description: "Its ruleset, access model, and report",
          },
          {
            label: "Microsoft Dynamics 365 Business Central",
            to: "/erp-systems/business-central",
            description: "Its ruleset, access model, and report",
          },
        ],
      },
      {
        heading: "Coverage",
        links: [
          {
            label: "Every System's Stage",
            to: "/erp-systems",
            description: "Ready, in final review, mapping in progress, started, or planned",
          },
          {
            label: "Ruleset Release Notes",
            to: "/erp-systems/release-notes",
            description: "A summary of each release; customers get the full notes",
          },
          {
            label: "Request a System",
            to: "/erp-systems/request",
            description: "Tell us which ERP we should map next",
          },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    columns: [
      {
        heading: "Free Tools",
        links: [
          {
            label: "Starter Pack",
            to: "/starter-pack",
            description: "A free SoD check on your own data",
          },
          {
            label: "Access Control Self-Check",
            to: "/resources/self-check",
            description: "Twenty questions, scored in your browser",
          },
          {
            label: "Resources Overview",
            to: "/resources",
            description: "Free tools for access reviews, and the glossary",
          },
        ],
      },
      {
        heading: "Learn",
        links: [
          {
            label: "Articles",
            to: "/resources/articles",
            description: "SoD, sensitive access, and SOX ITGC evidence",
          },
          {
            label: "ERP Access Guides",
            to: "/resources/erp-access-guides",
            description: "How each ready ERP grants access",
          },
          {
            label: "Training and Docs",
            to: "/resources/training",
            description: "Guides and the on-demand onboarding class",
          },
          {
            label: "How to Choose Access Control Software",
            to: "/resources/buyers-guide",
            description: "Ten questions to ask any SoD vendor",
          },
        ],
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    columns: [
      {
        heading: "Plans",
        links: [
          {
            label: "Plans",
            to: "/pricing",
            description: "Four plans, priced by users in scope and ERPs covered",
          },
        ],
      },
      {
        heading: "More",
        links: [
          {
            label: "Pricing Questions",
            to: "/pricing/questions",
            description: "Trials, payment, renewal, and your data",
          },
        ],
      },
    ],
  },
  {
    id: "who",
    label: "Who We Are",
    columns: [
      {
        heading: "Company",
        links: [
          {
            label: "Our Story and Team",
            to: "/who-we-are",
            description: "The team behind Countersign",
          },
          {
            label: "News",
            to: "/who-we-are/news",
            description: "The launch announcement and ruleset releases",
          },
          { label: "Partners", to: "/who-we-are/partners", description: "Become a partner" },
          {
            label: "Contact",
            to: "/contact",
            description: "Role mailboxes and our mailing address",
          },
        ],
      },
      {
        heading: "Trust",
        links: [
          {
            label: "Security",
            to: "/security",
            description: "How we handle your users, roles, and entitlements",
          },
          {
            label: "Trust Center",
            to: "/trust",
            description: "SOC 2, accessibility report, and policies, as each one lands",
          },
        ],
      },
    ],
  },
];

/** The footer's first row, in canvas order. Contact stays in the same place on every page (WCAG 3.2.6). */
export const FOOTER_LINKS: NavLink[] = [
  { label: "Product", to: "/product" },
  { label: "How We Build Rulesets", to: "/product/how-we-build-rulesets" },
  { label: "Solutions", to: "/solutions" },
  { label: "ERP Systems", to: "/erp-systems" },
  { label: "Resources", to: "/resources" },
  { label: "Pricing", to: "/pricing" },
  { label: "Who We Are", to: "/who-we-are" },
  { label: "Security", to: "/security" },
  { label: "Contact", to: "/contact" },
];

/** The footer's legal row, after the entity and address. */
export const FOOTER_LEGAL_LINKS: NavLink[] = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  { label: "Accessibility", to: "/accessibility" },
  { label: "Subprocessors", to: "/subprocessors" },
];

export const FOOTER_TRADEMARK_NOTICE =
  "NetSuite and Oracle Fusion Cloud are trademarks of Oracle and/or its affiliates. SAP Concur is a " +
  "trademark of SAP SE. Microsoft Dynamics 365 Business Central is a trademark of Microsoft " +
  "Corporation. Workday, Salesforce, Sage Intacct, Coupa, and other product names are trademarks of " +
  "their owners. Countersign is not affiliated with, endorsed by, or sponsored by any of them. " +
  "Countersign is not a CPA firm and does not perform audits, reviews, compilations, or other attest " +
  "services.";

/**
 * True when the page at pathname belongs to the link: the same path, or a page under it.
 *
 * Preconditions: both start with "/". Postconditions: "/" only matches itself, so Home never
 * marks a whole menu as current.
 */
export function isWithin(pathname: string, to: string): boolean {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

/** True when the page at pathname is one of the menu's links or sits under one. */
export function menuHolds(menu: NavMenu, pathname: string): boolean {
  return menu.columns.some((column) => column.links.some((link) => isWithin(pathname, link.to)));
}

/**
 * The label of the menu a page sits in, such as "Product" for /product/integrations: the small
 * label above a base layout page's headline (W-0116). Throws when no menu holds the page, so a
 * page missing from the nav fails the build instead of showing no label.
 */
export function menuLabelFor(pathname: string): string {
  const menu = NAV_MENUS.find((candidate) => menuHolds(candidate, pathname));
  if (!menu) throw new Error(`No nav menu holds ${pathname}`);
  return menu.label;
}

/**
 * The menu link's own label for a page, such as "Internal Audit" for /solutions/internal-audit.
 * The By Team pages read "Solutions for Internal Audit" above the headline (the canvas Team
 * artboards, from the page builder's batch2.py). Throws when no menu links straight to the page.
 */
export function linkLabelFor(pathname: string): string {
  const link = NAV_MENUS.flatMap((menu) => menu.columns.flatMap((column) => column.links)).find(
    (candidate) => candidate.to === pathname,
  );
  if (!link) throw new Error(`No nav link goes to ${pathname}`);
  return link.label;
}

/**
 * The label above a By Team page's headline: its menu, "for", and its own link label, such as
 * "Solutions for Internal Audit" (the canvas Team artboards). Throws as menuLabelFor and
 * linkLabelFor do when the nav doesn't hold the page.
 */
export function teamLabelFor(pathname: string): string {
  return `${menuLabelFor(pathname)} for ${linkLabelFor(pathname)}`;
}
