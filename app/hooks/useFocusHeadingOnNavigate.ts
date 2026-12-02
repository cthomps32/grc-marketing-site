import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/**
 * Moves focus to the page's h1 after a client-side navigation, so screen
 * readers announce the new page (site-stack 8, W-0170). React Router
 * doesn't do this on its own.
 *
 * Does nothing on first load, where the browser already starts at the top.
 */
export function useFocusHeadingOnNavigate(): void {
  const { pathname } = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    const heading = document.querySelector<HTMLHeadingElement>("main h1");
    if (!heading) return;
    heading.setAttribute("tabindex", "-1");
    heading.focus();
  }, [pathname]);
}
