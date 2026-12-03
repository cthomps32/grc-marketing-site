import type { FocusEvent, PointerEvent, RefObject } from "react";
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
  /** The mouse left a tab, so a later click on it toggles as usual. */
  leaveTab: () => void;
  toggleNav: () => void;
  /** The phone menu's "All menus" button: back from a dropdown to the list of six. */
  backToMenus: () => void;
  closeMenus: () => void;
  headerHandlers: {
    onBlur: (event: FocusEvent) => void;
    onPointerLeave: (event: PointerEvent) => void;
  };
}

/** CSS selectors for the elements focus moves to; they only show once React has rendered. */
const tabFor = (id: string) => `[aria-controls="menu-${id}"]`;
const FIRST_TAB = '#site-nav [aria-controls^="menu-"]';
const BACK_BUTTON = "[data-nav-back]";
const MENU_BUTTON = '[aria-controls="site-nav"]';
const PHONE_NAV = "(width <= 900px)"; // the max-nav breakpoint in base.css

/**
 * Nav state for the header (W-0109, W-0144, site-stack 8, WCAG 1.4.13, a11y-protocol 3).
 *
 * Desktop: one dropdown at a time; a tab opens on click, Enter, or Space, and on mouse hover. Escape
 * closes it from anywhere on the page, returning focus to its tab if focus was in the header; tabbing
 * out of the header, the mouse leaving it, a click outside it, or a page change closes it.
 *
 * Phone: the menu button opens the list of six and focus moves to the first tab; a tab swaps the list
 * for its dropdown and focus moves to "All menus"; Escape steps back one level, returning focus to
 * where it came from. Hover is off. Widening past 900px closes the phone menu.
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

  // Escape works from anywhere: a hover-opened menu can cover the focused item (WCAG 1.4.13).
  useEffect(() => {
    if (openMenu === null && !navOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const focusInHeader = headerRef.current?.contains(document.activeElement) ?? false;
      openedByHover.current = null;
      if (openMenu !== null) {
        if (focusInHeader) pendingFocus.current = tabFor(openMenu);
        setOpenMenu(null);
      } else {
        pendingFocus.current = MENU_BUTTON;
        setNavOpen(false);
      }
    };
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("keydown", onEscape);
    };
  }, [openMenu, navOpen]);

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

  // The phone menu only exists at 900px and under; widening past it would leave desktop menus
  // unable to close on blur, outside click, or mouse leave.
  useEffect(() => {
    if (!navOpen) return;
    const query = window.matchMedia(PHONE_NAV);
    const closeOnDesktop = () => {
      if (!query.matches) {
        openedByHover.current = null;
        setOpenMenu(null);
        setNavOpen(false);
      }
    };
    query.addEventListener("change", closeOnDesktop);
    return () => {
      query.removeEventListener("change", closeOnDesktop);
    };
  }, [navOpen]);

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
    leaveTab: () => {
      openedByHover.current = null;
    },
    toggleNav: () => {
      closeMenus();
      if (!navOpen) pendingFocus.current = FIRST_TAB;
      setNavOpen(!navOpen);
    },
    backToMenus,
    closeMenus,
    headerHandlers: {
      onBlur: (event) => {
        if (!navOpen && !event.currentTarget.contains(event.relatedTarget)) closeMenus();
      },
      onPointerLeave: (event) => {
        if (event.pointerType === "mouse" && !navOpen) closeMenus();
      },
    },
  };
}
