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
  route("erp-systems/covered", "routes/erp-systems-covered.tsx"),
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
  route("pricing", "routes/pricing.tsx"),
  route("pricing/questions", "routes/pricing-questions.tsx"),
  route("who-we-are", "routes/who-we-are.tsx"),
  route("who-we-are/news", "routes/who-we-are-news.tsx"),
  route("who-we-are/partners", "routes/who-we-are-partners.tsx"),
  route("security", "routes/security.tsx"),
  route("trust", "routes/trust-center.tsx"),
  route("contact", "routes/contact.tsx"),
  route("demo", "routes/demo.tsx"),
  route("talk-to-an-auditor", "routes/talk-to-an-auditor.tsx"),
  route("starter-pack", "routes/starter-pack.tsx"),
  // The legal pages (sitemap 12 to 15a) share one module, one id each.
  route("privacy", "routes/legal-page.tsx", { id: "legal-privacy" }),
  route("terms", "routes/legal-page.tsx", { id: "legal-terms" }),
  route("accessibility", "routes/legal-page.tsx", { id: "legal-accessibility" }),
  route("starter-pack/terms", "routes/legal-page.tsx", { id: "legal-starter-pack-terms" }),
  // Starter Pack upload (sitemap 15b): reached only from the upload link email; noindex.
  route("starter-pack/upload", "routes/starter-pack-upload.tsx"),
  route("subprocessors", "routes/legal-page.tsx", { id: "legal-subprocessors" }),
  // The thank you pages (sitemap 10 to 11d) share one module. They're noindex, and the sitemap.xml
  // script (not built yet) must skip them.
  route("thank-you/demo", "routes/thank-you.tsx", { id: "thank-you-demo" }),
  // One page per Ready system, from THANK_YOU_STARTER_PACK_PATHS (docs/forms.md section 8).
  route("thank-you/starter-pack/:system", "routes/thank-you.tsx", { id: "thank-you-starter-pack" }),
  route("thank-you/system-request", "routes/thank-you.tsx", { id: "thank-you-system-request" }),
  route("thank-you/auditor-call", "routes/thank-you.tsx", { id: "thank-you-auditor-call" }),
  route("thank-you/partner", "routes/thank-you.tsx", { id: "thank-you-partner" }),
  route("thank-you/security-documents", "routes/thank-you.tsx", {
    id: "thank-you-security-documents",
  }),
  // Page Not Found (sitemap 16): any unknown path. Pre-rendered once at NOT_FOUND_PATH; noindex.
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
