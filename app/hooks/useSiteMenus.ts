import type { FocusEvent, KeyboardEvent, PointerEvent, RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";

export interface SiteMenus {
  headerRef: RefObject<HTMLElement | null>;
  /** The id of the open dropdown, or null. */
  openMenu: string | null;
  /** The phone menu (900px and under) is open. */
  navOpen: boolean;
  toggleMenu: (id: string) => void;
  /** Opens a dropdown on mouse hover only; a tap would fire this and then the click (docs/mobile.md). */
  hoverMenu: (id: string, event: PointerEvent) => void;
  toggleNav: () => void;
  /** The phone menu's "All menus" button: back from a dropdown to the list of six. */
  backToMenus: () => void;
  closeMenus: () => void;
  headerHandlers: {
    onKeyDown: (event: KeyboardEvent) => void;
    onBlur: (event: FocusEvent) => void;
    onPointerLeave: (event: PointerEvent) => void;
  };
}

/** CSS selectors for the elements focus moves to; they only show once React has rendered. */
const tabFor = (id: string) => `[aria-controls="menu-${id}"]`;
const BACK_BUTTON = "[data-nav-back]";
const MENU_BUTTON = '[aria-controls="site-nav"]';

/**
 * Nav state for the header (W-0109, W-0144, site-stack 8, WCAG 1.4.13).
 *
 * Desktop: one dropdown at a time; a tab opens on click, Enter, or Space, and on mouse hover. Escape
 * closes it and returns focus to its tab; tabbing out of the header, the mouse leaving it, a click
 * outside it, or a page change closes it.
 *
 * Phone: the menu button opens the list of six; a tab swaps the list for its dropdown and focus moves
 * to "All menus"; Escape steps back one level, returning focus to where it came from. Hover is off.
 *
 * Preconditions: headerRef is attached to the header element. Postconditions: at most one dropdown
 * is open, and nothing is open after a navigation.
 */
export function useSiteMenus(): SiteMenus {
  const headerRef = useRef<HTMLElement>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const { pathname } = useLocation();
  const [menuPathname, setMenuPathname] = useState(pathname);

  // A page change closes everything (React's reset-on-prop-change pattern, no effect needed).
  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setOpenMenu(null);
    setNavOpen(false);
  }

  // Focus moves after the render that shows its target: a hidden element can't take focus.
  const pendingFocus = useRef<string | null>(null);
  useEffect(() => {
    if (pendingFocus.current === null) return;
    headerRef.current?.querySelector<HTMLElement>(pendingFocus.current)?.focus();
    pendingFocus.current = null;
  });

  // Safari doesn't focus a clicked button, so blur alone can't catch a click outside the header.
  useEffect(() => {
    if (openMenu === null || navOpen) return;
    const closeOnOutsidePointer = (event: globalThis.PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, [openMenu, navOpen]);

  // The menu that mouse hover just opened. Moving onto a tab opens it, so the click that follows
  // must keep it open rather than toggle it shut; a second click closes it.
  const openedByHover = useRef<string | null>(null);

  const closeMenus = () => {
    openedByHover.current = null;
    setOpenMenu(null);
  };

  const backToMenus = () => {
    if (openMenu !== null) pendingFocus.current = tabFor(openMenu);
    closeMenus();
  };

  return {
    headerRef,
    openMenu,
    navOpen,
    toggleMenu: (id) => {
      const keepOpen = openedByHover.current === id;
      openedByHover.current = null;
      if (navOpen) pendingFocus.current = BACK_BUTTON;
      setOpenMenu((current) => (current === id && !keepOpen ? null : id));
    },
    hoverMenu: (id, event) => {
      if (event.pointerType !== "mouse" || navOpen || openMenu === id) return;
      openedByHover.current = id;
      setOpenMenu(id);
    },
    toggleNav: () => {
      closeMenus();
      setNavOpen((open) => !open);
    },
    backToMenus,
    closeMenus,
    headerHandlers: {
      onKeyDown: (event) => {
        if (event.key !== "Escape") return;
        if (openMenu !== null) {
          backToMenus();
        } else if (navOpen) {
          pendingFocus.current = MENU_BUTTON;
          setNavOpen(false);
        }
      },
      onBlur: (event) => {
        if (!navOpen && !event.currentTarget.contains(event.relatedTarget)) closeMenus();
      },
      onPointerLeave: (event) => {
        if (event.pointerType === "mouse" && !navOpen) closeMenus();
      },
    },
  };
}
