import type { ReactElement } from "react";

import { BaseHero } from "../components/base/BaseHero";
import { EditorialRows } from "../components/base/EditorialRows";
import { TextLink } from "../components/TextLink";
import { CloseSection } from "../components/CloseSection";
import { ARTICLE_SLUGS } from "../content/articles";
import { loadArticle, loadCopy } from "../content/copy.server";
import type { CopyNode, CopySection } from "../content/copyTree";
import { getField, getFields, getSection, textOf } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import { READY_SYSTEMS } from "../content/systems";
import type { Route } from "./+types/resources-article";

/** The Body section's first code span names the draft, such as `articles/netsuite/...-v3.md`. */
function draftPathFrom(body: CopySection): string {
  for (const block of body.blocks) {
    if (typeof block === "string") continue;
    const code = block.children.find(
      (node): node is Exclude<CopyNode, string> => typeof node !== "string" && node.tag === "code",
    );
    if (code) return textOf(code.children);
  }
  throw new Error(`"## ${body.heading}" names no article file`);
}

/**
 * The margin facts, from the Body's list of `Article Heading: fact` lines, keyed by heading. The
 * fact keeps its markup (a link, bold, or a claim's mark); only the heading must be plain text.
 * Precondition: each item opens with plain text holding ": " after its heading.
 */
function marginFacts(body: CopySection): Map<string, CopyNode[]> {
  const list = body.blocks.find((block) => typeof block !== "string" && block.tag === "ul");
  if (!list || typeof list === "string") return new Map();
  return new Map(
    list.children.map((item) => {
      const [first, ...rest] = typeof item === "string" ? [item] : item.children;
      const split = typeof first === "string" ? first.indexOf(": ") : -1;
      if (typeof first !== "string" || split < 0) {
        const line = typeof item === "string" ? item : textOf(item.children);
        throw new Error(`Margin fact "${line}" has no "Heading: " before it`);
      }
      const fact = [first.slice(split + 2).trimStart(), ...rest].filter((node) => node !== "");
      return [first.slice(0, split).trim(), fact];
    }),
  );
}

/**
 * The draft's sections with each margin fact beside its heading and the pulled line after the
 * opening, as layout E reads them. A margin fact naming no heading fails, so a renamed heading
 * can't drop its fact unseen.
 */
function placeFacts(sections: CopySection[], body: CopySection): CopySection[] {
  const facts = marginFacts(body);
  const pulled = getFields(body, "Pulled line")[0];
  const placed = sections.map((section, index) => {
    const fact = facts.get(section.heading);
    facts.delete(section.heading);
    return {
      ...section,
      fields: [
        ...(fact ? [{ key: "Margin fact", value: fact }] : []),
        ...(index === 0 && pulled ? [{ key: "Pulled line", value: pulled }] : []),
      ],
    };
  });
  const [unplaced] = facts.keys();
  if (unplaced !== undefined) throw new Error(`Margin fact for "${unplaced}" matches no heading`);
  return placed;
}

/**
 * Where a general article (one that covers every ERP) sends its Body link, by slug. Its copy
 * file's Link line names that page (article-sox-access-testing.md: See SOX Access Testing).
 */
const GENERAL_ARTICLE_LINKS: Readonly<Record<string, string>> = {
  "sox-access-testing": "/solutions/sox-access-testing",
};

/**
 * An article's slug and where its Body link goes: an ERP's article (by its slug's code prefix,
 * netsuite-access-model is NetSuite's) to that ERP's other guides, a general article to the page
 * GENERAL_ARTICLE_LINKS gives. Throws for a slug that is neither, so a new one can't link nowhere.
 */
function articleFor(slug: string) {
  if (!ARTICLE_SLUGS.includes(slug)) throw new Error(`"${slug}" isn't in ARTICLE_SLUGS`);
  const general = GENERAL_ARTICLE_LINKS[slug];
  if (general !== undefined) return { slug, link: general };
  const system = READY_SYSTEMS.find(({ code }) => slug.startsWith(`${code}-`));
  if (!system) throw new Error(`"${slug}" names no Ready ERP and has no general article link`);
  return { slug, link: `/resources/erp-access-guides#${system.code}` };
}

/**
 * Runs only in the pre-render: reads docs/messaging/pages/article-<slug>.md and the draft its Body
 * names (W-0112), so each article page is one slug in ARTICLE_SLUGS.
 */
export function loader({ params }: Route.LoaderArgs) {
  const { slug, link } = articleFor(params.slug);
  const copy = loadCopy(`article-${slug}`);
  const body = getSection(copy, "Body");
  return {
    copy,
    sections: placeFacts(loadArticle(draftPathFrom(body)), body),
    bodyLink: link,
  };
}

/** Title, description, canonical, and share tags from the copy file's Meta section. */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * An article page (sitemap 5e; the template is NetSuite Access Model), in layout E from the canvas
 * ArticleNetSuiteAccessModel artboard: the hero with its eyebrow and byline, the draft's sections
 * with margin facts and the pulled line after the opening, the Body link (the ERP's other guides,
 * or a general article's own page), then the close. The publish date waits for a real date (copy file note), so it isn't shown.
 */
export default function ResourcesArticle({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy, sections, bodyLink } = loaderData;
  const hero = getSection(copy, "Hero");
  const bodyLinkLabel = textOf(getField(getSection(copy, "Body"), "Link"));
  const close = copy.sections.at(-1);
  if (!close) throw new Error("The article's copy file has no close");
  return (
    <>
      <BaseHero
        hero={hero}
        eyebrow={textOf(getField(hero, "Eyebrow"))}
        links={{ "Get a Starter Pack": "/starter-pack" }}
        layout="list"
      />
      <EditorialRows
        sections={sections}
        links={{}}
        after={
          <TextLink to={bodyLink} tone="paper" className="self-start text-19">
            {bodyLinkLabel}
          </TextLink>
        }
      />
      <CloseSection section={close} />
    </>
  );
}
