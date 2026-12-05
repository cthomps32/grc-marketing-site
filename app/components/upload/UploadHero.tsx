import type { ReactElement, ReactNode } from "react";
import { useEffect, useRef } from "react";

import type { CopyNode } from "../../content/copyTree";
import { Copy } from "../Copy";

/**
 * The upload page's dark band, in the compact hero's type and spacing (canvas Privacy, as no
 * upload artboard exists yet, W-0157): the state's headline and its lines. When the visitor's own
 * action brings a new state (Success), its headline takes focus so a screen reader hears it.
 */
export function UploadHero({
  id,
  heading,
  paragraphs,
  focus,
  children,
}: {
  /** The headline's id, when a form below is named by it. */
  id?: string;
  heading: readonly CopyNode[];
  paragraphs: readonly (readonly CopyNode[])[];
  /** True when the visitor's own action brought this state, so its headline takes focus. */
  focus: boolean;
  /** Anything under the lines, such as the checking status. */
  children?: ReactNode;
}): ReactElement {
  const headline = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focus) headline.current?.focus();
  }, [focus]);
  return (
    <section className="surface-night bg-night-gradient text-paper">
      <div className="mx-auto flex max-w-content flex-col items-start hero-gap-20 px-32 hero-pt-96 hero-pb-80 max-layout:px-20 max-layout:py-56">
        <h1
          ref={headline}
          id={id}
          tabIndex={-1}
          className="max-w-hero text-56 leading-104 font-medium tracking-hero focus:outline-none max-layout:text-40 max-layout:leading-108"
        >
          <Copy nodes={heading} />
        </h1>
        {paragraphs.map((nodes, index) => (
          <p key={index} className="max-w-lead text-19 leading-150 text-night-muted">
            <Copy nodes={nodes} />
          </p>
        ))}
        {children}
      </div>
    </section>
  );
}
