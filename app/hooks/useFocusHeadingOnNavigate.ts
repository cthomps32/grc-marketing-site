import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/** The element a #hash names, or null when there's none or the hash can't be decoded. */
function hashElement(hash: string): HTMLElement | null {
  if (hash.length <= 1) return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    // A malformed hash such as #%E0%A4 falls back to the h1 rather than breaking the page.
    return null;
  }
}

/**
 * Moves focus after a client-side navigation to another page, so screen readers announce it
 * (site-stack 8, W-0170): to the first heading of the element the link's #hash names, such as
 * Home's #finding, otherwise to the page's h1. React Router doesn't do this on its own.
 *
 * Does nothing on first load, where the browser already starts at the top or at the hash, or
 * when only the hash changes on the same page, where the browser handles the jump.
 */
export function useFocusHeadingOnNavigate(): void {
  const { pathname, hash } = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    const hashTarget = hashElement(hash);
    // A heading, not a whole section, so focus lands on a name and draws no ring round the block.
    const target =
      hashTarget?.querySelector<HTMLElement>("h2, h3") ??
      hashTarget ??
      document.querySelector<HTMLElement>("main h1");
    if (!target) return;
    target.setAttribute("tabindex", "-1");
    // Focus without scrolling, then bring a hash target into view; the h1 is already at the top.
    target.focus({ preventScroll: true });
    hashTarget?.scrollIntoView();
  }, [pathname, hash]);
}
