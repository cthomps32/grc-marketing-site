/**
 * Every article page's slug, pre-rendered at /resources/articles/<slug> from article-<slug>.md
 * (sitemap 5e). Add a slug when its copy file lands; a test checks every copy file is listed.
 * Ordered by system, then each guide's number in its series.
 */
export const ARTICLE_SLUGS: readonly string[] = [
  "netsuite-access-model",
  "netsuite-sensitive-access",
  "netsuite-four-areas",
  "netsuite-mitigating-controls",
  "netsuite-access-reviews",
  "business-central-access-model",
  "business-central-sensitive-access",
  "business-central-four-areas",
  "business-central-mitigating-controls",
  "business-central-access-reviews",
  "fusion-cloud-access-model",
  "fusion-cloud-sensitive-access",
  "fusion-cloud-four-areas",
  "fusion-cloud-mitigating-controls",
  "fusion-cloud-access-reviews",
  "sap-concur-access-model",
  "sap-concur-sensitive-access",
  "sap-concur-four-areas",
  "sap-concur-mitigating-controls",
  "sap-concur-access-reviews",
  "sox-access-testing",
];

/** An article page's path, such as /resources/articles/netsuite-access-model. */
export const articlePath = (slug: string) => `/resources/articles/${slug}`;
