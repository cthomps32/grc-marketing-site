import { index, route, type RouteConfig } from "@react-router/dev/routes";

/**
 * Every route in one place. This list is also the pre-render list and,
 * later, the source for sitemap.xml (docs/site-stack.md sections 6 and 13).
 */
export default [
  index("routes/home.tsx"),
  route("product", "routes/product.tsx"),
  route("product/integrations", "routes/integrations.tsx"),
  route("product/audit-trail", "routes/audit-trail.tsx"),
  route("product/access-reviews", "routes/access-reviews.tsx"),
  route("product/how-we-build-rulesets", "routes/how-we-build-rulesets.tsx"),
  route("solutions", "routes/solutions.tsx"),
  route("solutions/problems", "routes/problems.tsx"),
  route("solutions/ipo-readiness", "routes/ipo-readiness.tsx"),
  route("solutions/sox-access-testing", "routes/sox-access-testing.tsx"),
  route("solutions/audit-firms", "routes/audit-firms.tsx"),
  route("solutions/internal-audit", "routes/internal-audit.tsx"),
  route("solutions/it-audit", "routes/it-audit.tsx"),
  route("solutions/sox-compliance", "routes/sox-compliance.tsx"),
  route("solutions/security-iam", "routes/security-iam.tsx"),
  route("solutions/finance-systems", "routes/finance-systems.tsx"),
  route("erp-systems", "routes/erp-systems.tsx"),
  route("erp-systems/netsuite", "routes/erp-system.tsx", { id: "erp-netsuite" }),
  route("erp-systems/sap-concur", "routes/erp-system.tsx", { id: "erp-sap-concur" }),
  route("erp-systems/fusion-cloud", "routes/erp-system.tsx", { id: "erp-fusion-cloud" }),
  route("erp-systems/business-central", "routes/erp-system.tsx", { id: "erp-business-central" }),
  route("erp-systems/release-notes", "routes/release-notes.tsx"),
  route("erp-systems/request", "routes/erp-request.tsx"),
  route("resources", "routes/resources.tsx"),
  route("resources/articles", "routes/resources-articles.tsx"),
  // Each slug in ARTICLE_SLUGS (app/content/articles.ts) is pre-rendered (sitemap 5e).
  route("resources/articles/:slug", "routes/resources-article.tsx"),
  route("resources/erp-access-guides", "routes/resources-erp-access-guides.tsx"),
  route("resources/training", "routes/resources-training.tsx"),
  route("resources/self-check", "routes/resources-self-check.tsx"),
  route("resources/buyers-guide", "routes/resources-buyers-guide.tsx"),
  route("who-we-are", "routes/who-we-are.tsx"),
  route("who-we-are/news", "routes/who-we-are-news.tsx"),
  route("who-we-are/partners", "routes/who-we-are-partners.tsx"),
  route("security", "routes/security.tsx"),
  route("contact", "routes/contact.tsx"),
] satisfies RouteConfig;
