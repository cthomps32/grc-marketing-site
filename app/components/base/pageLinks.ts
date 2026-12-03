/**
 * Where a page's Button and Link lines go, by label. Copy files hold the labels only; each route
 * says where they point, so a URL never lives in copy.
 */
export type PageLinks = Readonly<Record<string, string>>;

/**
 * The path for a Button or Link label. Throws when the route didn't give one, so a new link in a
 * copy file fails the build instead of rendering a dead link (standards 3.10).
 */
export function linkTo(links: PageLinks, label: string): string {
  const to = links[label];
  if (to === undefined) throw new Error(`No path given for the link "${label}"`);
  return to;
}
