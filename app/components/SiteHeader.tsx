import { ChevronDown } from "lucide-react";
import type { ReactElement } from "react";
import { Link, useLocation } from "react-router";

import { menuHolds, NAV_MENUS } from "../content/navigation";
import { useSiteMenus } from "../hooks/useSiteMenus";
import { DemoButton } from "./DemoButton";
import { NavMenuPanel } from "./NavMenuPanel";

/**
 * The sticky night header from the canvas (W-0024, W-0043, W-0109): wordmark, six tabs that each
 * open a dropdown, and Book a Demo in the same place on every page (WCAG 3.2.6). Each tab is a
 * real disclosure button; the tab for the section you're in shows in paper, like an open one.
 */
export function SiteHeader(): ReactElement {
  const { pathname } = useLocation();
  const { headerRef, openMenu, toggleMenu, hoverMenu, closeMenus, headerHandlers } = useSiteMenus();

  return (
    <header
      ref={headerRef}
      {...headerHandlers}
      className="surface-night sticky top-0 z-10 border-b border-night-border bg-night"
    >
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-24 px-32 py-12 max-nav:px-20 max-nav:py-10">
        <Link
          to="/"
          prefetch="intent"
          className="text-22 font-medium tracking-wordmark text-paper no-underline"
        >
          Countersign
        </Link>
        <nav aria-label="Main">
          <ul className="flex flex-wrap items-center gap-28">
            {NAV_MENUS.map((menu) => {
              const open = openMenu === menu.id;
              const here = menuHolds(menu, pathname);
              return (
                <li key={menu.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`menu-${menu.id}`}
                    onClick={() => {
                      toggleMenu(menu.id);
                    }}
                    onPointerEnter={(event) => {
                      hoverMenu(menu.id, event);
                    }}
                    className={`inline-flex min-h-tap-44 cursor-pointer items-center gap-6 rounded-focus text-15 hover:text-paper aria-expanded:text-paper ${here ? "text-paper" : "text-night-muted"}`}
                  >
                    {menu.label}
                    <ChevronDown aria-hidden="true" size={14} strokeWidth={2} />
                  </button>
                  <NavMenuPanel menu={menu} open={open} onNavigate={closeMenus} />
                </li>
              );
            })}
          </ul>
        </nav>
        <DemoButton />
      </div>
    </header>
  );
}
