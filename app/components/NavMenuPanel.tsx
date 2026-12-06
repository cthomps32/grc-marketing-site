import type { ReactElement } from "react";
import { NavLink } from "react-router";

import type { NavColumn, NavMenu } from "../content/navigation";
import { MENU_DEMO_CARD } from "../content/navigation";
import { DemoButton } from "./DemoButton";

interface NavMenuPanelProps {
  menu: NavMenu;
  open: boolean;
  /** Closes the menus when a link is followed, even to the page already open. */
  onNavigate: () => void;
}

function MenuColumn({
  column,
  onNavigate,
}: {
  column: NavColumn;
  onNavigate: () => void;
}): ReactElement {
  return (
    <div className="flex flex-col gap-8">
      <p className="mx-12 text-label text-ochre">{column.heading}</p>
      <ul className="flex flex-col gap-2">
        {column.links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end
              prefetch="intent"
              onClick={onNavigate}
              className="flex flex-col gap-4 rounded-md px-12 py-10 text-paper no-underline hover:bg-night-hover"
            >
              <span className="flex flex-wrap items-center gap-8">
                <span className="text-body leading-125 font-medium">{link.label}</span>
                {link.badge && (
                  <span className="rounded-pill border border-muted px-8 py-2 text-label text-night-muted">
                    {link.badge}
                  </span>
                )}
              </span>
              <span className="text-small leading-145 text-night-muted">{link.description}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * One dropdown from the canvas: two link columns (or one, W-0276) and the Book a Demo card
 * (W-0043), the card always in the last track so it sits in the same place on every menu. It stays in the
 * page HTML when closed (hidden), so the links are pre-rendered and aria-controls always resolves.
 * Desktop: a full-width panel under the header. Phone: one column in the menu (docs/mobile.md).
 */
export function NavMenuPanel({ menu, open, onNavigate }: NavMenuPanelProps): ReactElement {
  return (
    <div
      id={`menu-${menu.id}`}
      hidden={!open}
      className="absolute inset-x-0 top-full border-b border-night-border bg-night-surface max-nav:static max-nav:-mx-32 max-nav:border-b-0 max-layout:-mx-20"
    >
      <div className="mx-auto grid max-w-content grid-cols-menu gap-32 px-32 py-28 max-nav:grid-cols-1 max-nav:gap-20 max-nav:pt-4 max-nav:pb-24 max-layout:px-20">
        {menu.columns.map((column) => (
          <MenuColumn key={column.heading} column={column} onNavigate={onNavigate} />
        ))}
        <div className="col-start-3 flex flex-col items-start gap-14 self-start rounded-lg border border-night-border bg-night p-24 max-nav:col-start-auto">
          <p className="text-19 leading-130 font-medium text-paper">{MENU_DEMO_CARD.title}</p>
          <p className="text-small leading-150 text-night-muted">{MENU_DEMO_CARD.body}</p>
          <DemoButton />
        </div>
      </div>
    </div>
  );
}
