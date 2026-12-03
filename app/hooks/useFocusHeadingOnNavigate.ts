import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/**
 * Moves focus after a client-side navigation, so screen readers announce the new page
 * (site-stack 8, W-0170): to the element the link's #hash names when there is one, such as
 * Home's #finding, otherwise to the page's h1. React Router doesn't do this on its own.
 *
 * Does nothing on first load, where the browser already starts at the top or at the hash.
 */
export function useFocusHeadingOnNavigate(): void {
  const { pathname, hash } = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    const hashTarget =
      hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    const target = hashTarget ?? document.querySelector<HTMLHeadingElement>("main h1");
    if (!target) return;
    target.setAttribute("tabindex", "-1");
    // Focus without scrolling, then bring a hash target into view; the h1 is already at the top.
    target.focus({ preventScroll: true });
    hashTarget?.scrollIntoView();
  }, [pathname, hash]);
}
