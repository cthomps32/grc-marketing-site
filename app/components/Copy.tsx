import type { ReactElement, ReactNode } from "react";
import { createElement } from "react";
import { Link } from "react-router";

import type { CopyNode } from "../content/copyTree";

function renderNode(node: CopyNode, key: number): ReactNode {
  if (typeof node === "string") return node;
  const children = node.children.map(renderNode);
  if (node.tag === "a" && node.href?.startsWith("/")) {
    return (
      <Link key={key} to={node.href} prefetch="intent" className="copy-link">
        {children}
      </Link>
    );
  }
  if (node.tag === "a") {
    return (
      <a key={key} href={node.href} className="copy-link">
        {children}
      </a>
    );
  }
  if (node.tag === "mark") {
    // Only reaches a page outside the production build, which fails on any open item (W-0186).
    return (
      <mark key={key} className="rounded-badge bg-ochre px-4 text-night">
        {children}
      </mark>
    );
  }
  if (node.tag === "br" || node.tag === "hr") return createElement(node.tag, { key });
  return createElement(node.tag, { key }, ...children);
}

/**
 * Renders copy from a copy file (copyTree.ts) as plain elements, styled by the page around it.
 * Links to our own pages become router links; open tags show as a highlighted mark.
 * Our own small renderer, so no markdown tools ship to the browser (site-stack 5, W-0186).
 */
export function Copy({ nodes }: { nodes: readonly CopyNode[] }): ReactElement {
  return <>{nodes.map(renderNode)}</>;
}
