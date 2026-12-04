import type { ReactElement } from "react";

import { CloseSection } from "../components/CloseSection";
import { ProductHero } from "../components/product/ProductHero";
import { ProductReports } from "../components/product/ProductReports";
import { ProductSensitiveAccess } from "../components/product/ProductSensitiveAccess";
import { ProductSod } from "../components/product/ProductSod";
import {
  ProductAccessReviews,
  ProductDataIn,
  ProductLimits,
  RuledListSection,
} from "../components/product/ProductTextSections";
import { loadCopy } from "../content/copy.server";
import { findSection, getSection } from "../content/copyTree";
import { pageMeta } from "../content/pageMeta";
import type { Route } from "./+types/product";

/** Runs only in the pre-render: reads docs/messaging/pages/product.md (site-stack 5). */
export function loader() {
  return { copy: loadCopy("product") };
}

/** Title, description, canonical, and share tags from product.md's Meta section (site-stack 13). */
export function meta({ loaderData, location }: Route.MetaArgs): Route.MetaDescriptors {
  return pageMeta(loaderData.copy.meta, location.pathname);
}

/**
 * Product, ported from the canvas Product artboard one section at a time (content-pipeline
 * section 4). Every word comes from product.md, except the product screens' made-up data.
 */
export default function Product({ loaderData }: Route.ComponentProps): ReactElement {
  const { copy } = loaderData;
  // Ships only once access reviews are built (Q-09 C): cutting C-0104 removes the section.
  const accessReviews = findSection(copy, "User Access Reviews");
  return (
    <>
      <ProductHero hero={getSection(copy, "Hero")} />
      <ProductSensitiveAccess section={getSection(copy, "Sensitive Access Reporting")} />
      <ProductSod section={getSection(copy, "SoD Conflict Reporting")} />
      <ProductReports
        reports={getSection(copy, "Reports Management Can Act On")}
        auditTrail={getSection(copy, "An Audit Trail on Every Report")}
      />
      {accessReviews && <ProductAccessReviews section={accessReviews} />}
      <RuledListSection section={getSection(copy, "Every Ruleset Comes With")} />
      <ProductDataIn section={getSection(copy, "How Your Data Gets In")} />
      <ProductLimits
        limits={getSection(copy, "What the Software Doesn't Do")}
        partner={getSection(copy, "Running a System We Don't Cover Yet?")}
      />
      <CloseSection section={getSection(copy, "See the Reports in a 30-Minute Demo")} />
    </>
  );
}
