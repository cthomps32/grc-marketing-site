import type { ReactNode } from "react";
import type { LinksFunction } from "react-router";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import hostGroteskUrl from "@fontsource-variable/host-grotesk/files/host-grotesk-latin-wght-normal.woff2?url";
import jetbrainsMonoUrl from "@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url";

import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { useFocusHeadingOnNavigate } from "./hooks/useFocusHeadingOnNavigate";
import "./styles/base.css";

/** Preload the two self-hosted font files so text doesn't reflow late (site-stack 8). */
export const links: LinksFunction = () =>
  [hostGroteskUrl, jetbrainsMonoUrl].map((href) => ({
    rel: "preload",
    href,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  }));

/**
 * The HTML shell shared by every page: skip link first, then header, one
 * main, and footer landmarks (site-stack 8).
 */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-20 rounded-btn bg-paper px-16 py-12 font-medium text-ink focus:not-sr-only focus:fixed focus:top-8 focus:left-8"
        >
          Skip to Main Content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

/** Renders the matched route inside Layout. */
export default function App() {
  useFocusHeadingOnNavigate();
  return <Outlet />;
}
