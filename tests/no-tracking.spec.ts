import { expect, test } from "@playwright/test";

import { FORM_PAGES } from "../app/forms/handleForm.server";
import routes from "../app/routes";
import { sitePaths } from "./routePaths";

/**
 * Domains a page may call besides its own before the visitor opts in (standards 5.13). Empty:
 * fonts, icons, and scripts are self-hosted (WEB-014). Umami runs on our own domain and only
 * after consent, so it never belongs here.
 */
const APPROVED_DOMAINS: readonly string[] = [];

/**
 * The six form pages may also load Cloudflare's Turnstile bot check, as strictly necessary for the
 * form (W-0266, flagged for counsel). No other page may.
 */
const FORM_PAGE_DOMAINS: readonly string[] = ["challenges.cloudflare.com"];
const FORM_PAGE_PATHS: ReadonlySet<string> = new Set(Object.values(FORM_PAGES));

for (const path of sitePaths(routes)) {
  test(`page ${path} sets nothing and calls no other domain before consent (standards 5.13)`, async ({
    page,
    context,
    baseURL,
  }) => {
    const origin = new URL(baseURL ?? "http://localhost").origin;
    const approved = FORM_PAGE_PATHS.has(path)
      ? [...APPROVED_DOMAINS, ...FORM_PAGE_DOMAINS]
      : APPROVED_DOMAINS;
    const outside: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.protocol === "data:" || url.protocol === "blob:") return;
      if (url.origin !== origin && !approved.includes(url.hostname)) {
        outside.push(url.origin);
      }
    });
    await page.goto(path, { waitUntil: "networkidle" });
    expect(outside, "requests to unapproved domains").toEqual([]);
    expect(await context.cookies(), "cookies").toEqual([]);
    const stored = await page.evaluate(async () => ({
      local: Object.keys(localStorage),
      session: Object.keys(sessionStorage),
      databases: (await indexedDB.databases()).map((database) => database.name),
    }));
    expect(stored).toEqual({ local: [], session: [], databases: [] });
  });
}
