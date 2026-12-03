import type { ReactElement } from "react";
import { Link } from "react-router";

import type { CopySection } from "../../content/copyTree";
import { getBlock, getField, textOf } from "../../content/copyTree";
import { Copy } from "../Copy";

const STARTER_PACK_PATH = "/starter-pack";

/**
 * Home's starter pack band (W-0078): heading and offer on a surface panel, the outline Starter
 * Pack button beside them, wrapping under the text on narrow screens.
 */
export function HomeStarterPack({ section }: { section: CopySection }): ReactElement {
  return (
    <section className="mx-auto max-w-content px-32 pb-96 max-layout:px-20 max-layout:pb-56">
      <div className="flex flex-wrap items-center justify-between gap-32 rounded-lg bg-surface p-40 max-layout:gap-24 max-layout:p-24">
        <div className="flex max-w-intro flex-col gap-10">
          <h2 className="text-h3-wide leading-120 font-medium tracking-tight text-plum">
            {section.heading}
          </h2>
          <p className="text-body leading-155">
            <Copy nodes={getBlock(section, "p")} />
          </p>
        </div>
        <Link
          to={STARTER_PACK_PATH}
          prefetch="intent"
          className="rounded-btn border border-plum px-20 py-12 text-body font-medium text-plum no-underline hover:bg-hover"
        >
          {textOf(getField(section, "Button"))}
        </Link>
      </div>
    </section>
  );
}
