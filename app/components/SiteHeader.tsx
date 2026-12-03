import { ChevronDown, ChevronLeft, Menu, X } from "lucide-react";
import type { ReactElement } from "react";
import { Link, useLocation } from "react-router";

import { menuHolds, NAV_MENUS } from "../content/navigation";
import { useSiteMenus } from "../hooks/useSiteMenus";
import { DemoButton } from "./DemoButton";
import { NavMenuPanel } from "./NavMenuPanel";

/**
 * The sticky night header from the canvas (W-0024, W-0043, W-0109): wordmark, six tabs that each
 * open a dropdown, and Book a Demo in the same place on every page (WCAG 3.2.6). Each tab is a
 * real disclosure button; the tab for the section you're in shows in paper with a 2px underline,
 * so color isn't the only cue (WCAG 1.4.1), and carries aria-current for screen readers (W-0183).
 *
 * At 1040px and under the tabs and Book a Demo sit behind a menu button (docs/mobile.md, W-0144, W-0181):
 * the list of six as full-width rows with Book a Demo under them, and a tab swaps the list for its
 * dropdown with an "All menus" button back. The max-nav classes below apply only there.
 */
export function SiteHeader(): ReactElement {
  const { pathname } = useLocation();
  const {
    headerRef,
    openMenu,
    navOpen,
    toggleMenu,
    hoverMenu,
    focusMenu,
    leaveTab,
    toggleNav,
    backToMenus,
    closeMenus,
    headerHandlers,
  } = useSiteMenus();
  const phoneMenuOpen = navOpen && openMenu !== null;

  return (
    <header
      ref={headerRef}
      {...headerHandlers}
      className={`surface-night sticky top-0 z-10 border-b border-night-border bg-night ${navOpen ? "max-nav:max-h-dvh max-nav:overflow-y-auto" : ""}`}
    >
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-24 px-32 py-12 max-nav:gap-0 max-nav:py-10 max-layout:px-20">
        <Link
          to="/"
          prefetch="intent"
          className="text-22 font-medium tracking-wordmark text-paper no-underline"
        >
          Countersign
        </Link>
        <button
          type="button"
          aria-label={navOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={navOpen}
          aria-controls="site-nav"
          onClick={toggleNav}
          className="hidden size-tap-44 cursor-pointer items-center justify-center rounded-btn text-paper max-nav:inline-flex"
        >
          {navOpen ? (
            <X aria-hidden="true" size={22} strokeWidth={2} />
          ) : (
            <Menu aria-hidden="true" size={22} strokeWidth={2} />
          )}
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={navOpen ? "max-nav:order-3 max-nav:w-full max-nav:py-8" : "max-nav:hidden"}
        >
          <button
            type="button"
            data-nav-back
            onClick={backToMenus}
            className={`hidden min-h-48 w-full cursor-pointer items-center gap-8 text-15 text-night-muted hover:text-paper ${phoneMenuOpen ? "max-nav:inline-flex" : ""}`}
          >
            <ChevronLeft aria-hidden="true" size={16} strokeWidth={2} />
            All Menus
          </button>
          <ul className="flex flex-wrap items-center gap-28 max-nav:flex-col max-nav:items-stretch max-nav:gap-0">
            {NAV_MENUS.map((menu) => {
              const open = openMenu === menu.id;
              const here = menuHolds(menu, pathname);
              return (
                <li key={menu.id} className={phoneMenuOpen && !open ? "max-nav:hidden" : ""}>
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
                    onPointerLeave={leaveTab}
                    onFocus={() => {
                      focusMenu(menu.id);
                    }}
                    aria-current={here ? "true" : undefined}
                    className={`inline-flex min-h-tap-44 cursor-pointer items-center gap-6 rounded-focus text-15 hover:text-paper aria-expanded:text-paper max-nav:min-h-tap-52 max-nav:w-full max-nav:justify-between max-nav:border-b max-nav:border-night-border max-nav:text-17 ${here ? "text-paper underline decoration-2 underline-offset-8" : "text-night-muted"} ${phoneMenuOpen ? "max-nav:hidden" : ""}`}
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
        <DemoButton
          className={
            navOpen && !phoneMenuOpen
              ? "max-nav:order-4 max-nav:mt-16 max-nav:mb-8 max-nav:block max-nav:w-full max-nav:text-center"
              : "max-nav:hidden"
          }
        />
      </div>
    </header>
  );
}
