import type { ReactElement } from "react";

import type { CopyElement, CopySection } from "../../content/copyTree";
import { getBlock, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";
import { DemoButton } from "../DemoButton";
import { PrimaryButton } from "../PrimaryButton";
import { TextLink } from "../TextLink";
import { linkTo, type PageLinks } from "./pageLinks";

/**
 * Type and spacing per layout (W-0116), scaled down on short windows (W-0198): the base layout
 * (canvas ProductIntegrations), the editorial layout E (canvas ProductRunRecord), whose larger
 * headline has a short ochre rule under it, and the numbered path layout B (canvas
 * ProductAccessReviews), centered, and the simple list layout (canvas ResourcesArticles): the
 * base type with the ochre rule, and a byline under the sub-line.
 */
const LAYOUTS = {
  base: {
    frame: "items-start hero-gap-22 hero-pt-112 hero-pb-96",
    headline: "max-w-hero text-64 max-layout:text-40",
    sub: "max-w-lead text-19",
    actions: "",
  },
  editorial: {
    frame: "items-start hero-gap-26 hero-pt-128 hero-pb-88",
    headline: "max-w-hero-wide text-76 max-layout:text-44",
    sub: "max-w-sub-wide text-21",
    actions: "",
  },
  list: {
    frame: "items-start hero-gap-24 hero-pt-120 hero-pb-88",
    headline: "max-w-hero-wide text-64 max-layout:text-44",
    sub: "max-w-sub-wide text-19",
    actions: "",
  },
  centered: {
    frame: "items-center hero-gap-22 hero-pt-120 hero-pb-104 text-center",
    headline: "max-w-hero text-64 max-layout:text-40",
    sub: "max-w-lead text-19",
    actions: "justify-center",
  },
  // The compact hero (canvas Privacy, Terms, Accessibility, StarterPackTerms, ThankYouDemo, and
  // ThankYouPack): a smaller headline, then any Effective date or Version line at the sub-line's size.
  compact: {
    frame: "items-start hero-gap-20 hero-pt-96 hero-pb-80",
    headline: "max-w-hero text-56 max-layout:text-40",
    sub: "max-w-lead text-19",
    actions: "",
  },
};

/** The legal pages' dated lines, shown under the sub-line with their key, as on the canvas. */
const DATED_KEYS: readonly string[] = ["Effective date", "Version"];

/**
 * The base and editorial layouts' hero on the night gradient (W-0116): the menu's label, the
 * headline, one sub-line, any further paragraphs (a byline) as small lines, Book a Demo, and any
 * further buttons as text links, as on the canvas. No graphic.
 * Precondition: the Hero section has an h1, a paragraph, and "Button: Book a Demo" first (or no
 * Button line when action is null); every other Button or Second button label is in links.
 */
export function BaseHero({
  hero,
  eyebrow,
  links,
  layout = "base",
  action = "Book a Demo",
}: {
  hero: CopySection;
  /**
   * The small label above the headline: the menu the page sits in (menuLabelFor), or for a By
   * Team page that menu plus the page's own link label, such as "Solutions for Internal Audit",
   * or for a thank you page the page its form was sent from, such as "Trust Center". Null where
   * the canvas shows no label, such as Demo.
   */
  eyebrow: string | null;
  links: PageLinks;
  layout?: keyof typeof LAYOUTS;
  /**
   * The main button's label, which the first Button line must match: Book a Demo, or the page's
   * own start (the Self-Check's Start the Self-Check, Partners' Apply to Partner), linked through
   * links in the ochre tool style, so raspberry stays with Book a Demo and the form's send
   * (question 20). Null for a page that is itself the destination, such as Demo: no button at all.
   */
  action?: string | null;
}): ReactElement {
  const styles = LAYOUTS[layout];
  // Paragraphs after the sub-line, such as "Written by ...", shown as small lines.
  const bylines = hero.blocks
    .filter((block): block is CopyElement => typeof block !== "string" && block.tag === "p")
    .slice(1);
  // Only the list layout has a byline; a second paragraph anywhere else is a copy mistake.
  if (layout !== "list" && bylines.length > 0) {
    throw new Error(`"## ${hero.heading}": only the list layout's hero has a second paragraph`);
  }
  // A legal page's date or version line, in the compact layout only.
  const dated =
    layout === "compact" ? hero.fields.filter(({ key }) => DATED_KEYS.includes(key)) : [];
  // The page builder writes a hero's later buttons as "Second button:" lines; keep file order.
  const [mainLabel, ...others] = hero.fields
    .filter((field) => field.key === "Button" || field.key === "Second button")
    .map((field) => textOf(field.value));
  // The demo button's label is fixed site-wide (WCAG 3.2.6); copy that says otherwise fails the build.
  if (action === null) {
    if (mainLabel !== undefined) throw new Error(`"## ${hero.heading}": expected no Button line`);
  } else if (mainLabel !== action) {
    throw new Error(`"## ${hero.heading}": expected "Button: ${action}" first`);
  }
  return (
    <section className="surface-night bg-night-gradient text-paper">
      <div
        className={`mx-auto flex max-w-content flex-col px-32 ${styles.frame} max-layout:px-20 max-layout:py-56`}
      >
        {eyebrow !== null && (
          <p className="font-mono text-label font-normal text-ochre">{eyebrow}</p>
        )}
        <h1
          className={`${styles.headline} leading-104 font-medium tracking-hero max-layout:leading-108`}
        >
          <Copy nodes={getBlock(hero, "h1")} />
        </h1>
        {(layout === "editorial" || layout === "list") && (
          <span aria-hidden="true" className="h-2 w-96 bg-ochre" />
        )}
        <p className={`${styles.sub} leading-150 text-night-muted`}>
          <Copy nodes={getBlock(hero, "p")} />
        </p>
        {dated.map(({ key, value }) => (
          <p key={key} className={`${styles.sub} leading-150 text-night-muted`}>
            {key}: <Copy nodes={value} />
          </p>
        ))}
        {bylines.map((line, index) => (
          <p key={index} className="text-15 text-night-muted">
            <Copy nodes={line.children} />
          </p>
        ))}
        {action !== null && (
          <div className={`mt-8 flex flex-wrap items-center gap-28 ${styles.actions}`}>
            {action === "Book a Demo" ? (
              <DemoButton />
            ) : (
              <PrimaryButton to={linkTo(links, action)} kind="tool">
                {action}
              </PrimaryButton>
            )}
            {others.map((label) => (
              <TextLink key={label} to={linkTo(links, label)} tone="night">
                {label}
              </TextLink>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
