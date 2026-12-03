import type { ReactElement, ReactNode } from "react";

import { PRODUCT_FRAME, PRODUCT_H2 } from "./productStyles";

/**
 * Product's most common layout: the heading in a narrow left column and the copy in a wider right
 * one (5 to 7, as on the canvas), stacked on phones. `surface` puts it on the pink band, so the
 * sections alternate. `after` sits full width under the two columns, such as a product screen.
 */
export function ProductSplit({
  heading,
  surface = false,
  after,
  children,
}: {
  heading: string;
  surface?: boolean;
  after?: ReactNode;
  children: ReactNode;
}): ReactElement {
  return (
    <section className={surface ? "bg-surface" : undefined}>
      <div className={PRODUCT_FRAME}>
        <div className="grid grid-cols-split items-start gap-64 max-layout:grid-cols-1 max-layout:gap-24">
          <h2 className={PRODUCT_H2}>{heading}</h2>
          <div className="flex flex-col gap-16">{children}</div>
        </div>
        {after}
      </div>
    </section>
  );
}
