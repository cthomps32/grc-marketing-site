/**
 * Every article page's slug, pre-rendered at /resources/articles/<slug> from article-<slug>.md
 * (sitemap 5e). Add a slug when its copy file lands; the rest wait on their meta descriptions.
 */
export const ARTICLE_SLUGS: readonly string[] = ["netsuite-access-model"];

/** An article page's path, such as /resources/articles/netsuite-access-model. */
export const articlePath = (slug: string) => `/resources/articles/${slug}`;
