import type { FocusEvent, KeyboardEvent, PointerEvent, RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";

export interface SiteMenus {
  headerRef: RefObject<HTMLElement | null>;
  /** The id of the open dropdown, or null. */
  openMenu: string | null;
  toggleMenu: (id: string) => void;
  /** Opens a dropdown on mouse hover only; a tap would fire this and then the click (docs/mobile.md). */
  hoverMenu: (id: string, event: PointerEvent) => void;
  closeMenus: () => void;
  headerHandlers: {
    onKeyDown: (event: KeyboardEvent) => void;
    onBlur: (event: FocusEvent) => void;
    onPointerLeave: (event: PointerEvent) => void;
  };
}

/**
 * Nav dropdown state for the header (W-0109, site-stack 8, WCAG 1.4.13). One menu at a time; a tab
 * opens on click, Enter, or Space, and on mouse hover. Escape closes it and returns focus to its
 * tab; tabbing out of the header, the mouse leaving it, a click outside it, or a page change closes it.
 *
 * Preconditions: headerRef is attached to the header element. Postconditions: at most one menu is
 * open, and none is open after a navigation.
 */
export function useSiteMenus(): SiteMenus {
  const headerRef = useRef<HTMLElement>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { pathname } = useLocation();
  const [menuPathname, setMenuPathname] = useState(pathname);

  // A page change closes the menus (React's reset-on-prop-change pattern, no effect needed).
  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setOpenMenu(null);
  }

  // Safari doesn't focus a clicked button, so blur alone can't catch a click outside the header.
  useEffect(() => {
    if (openMenu === null) return;
    const closeOnOutsidePointer = (event: globalThis.PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, [openMenu]);

  // The menu that mouse hover just opened. Moving onto a tab opens it, so the click that follows
  // must keep it open rather than toggle it shut; a second click closes it.
  const openedByHover = useRef<string | null>(null);

  const closeMenus = () => {
    openedByHover.current = null;
    setOpenMenu(null);
  };

  return {
    headerRef,
    openMenu,
    toggleMenu: (id) => {
      const keepOpen = openedByHover.current === id;
      openedByHover.current = null;
      setOpenMenu((current) => (current === id && !keepOpen ? null : id));
    },
    hoverMenu: (id, event) => {
      if (event.pointerType !== "mouse" || openMenu === id) return;
      openedByHover.current = id;
      setOpenMenu(id);
    },
    closeMenus,
    headerHandlers: {
      onKeyDown: (event) => {
        if (event.key !== "Escape" || openMenu === null) return;
        headerRef.current
          ?.querySelector<HTMLElement>(`[aria-controls="menu-${openMenu}"]`)
          ?.focus();
        closeMenus();
      },
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      },
      onPointerLeave: (event) => {
        if (event.pointerType === "mouse") closeMenus();
      },
    },
  };
}
