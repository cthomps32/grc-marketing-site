import type { Page } from "@playwright/test";
import { expect, test } from "@playwright/test";

import routes from "../app/routes";
import { sitePaths } from "./routePaths";

/**
 * Every page carries its own Content-Security-Policy and the security headers (site-stack 10,
 * W-0300), and loads and hydrates with no policy violation: a missed inline script hash, an
 * inline style, or a source the policy doesn't allow fails here before it can break a page.
 */

/** Records every policy violation the browser reports, from the first script on. */
async function watchViolations(page: Page): Promise<() => Promise<string[]>> {
  await page.addInitScript(() => {
    const seen: string[] = [];
    (window as unknown as { cspViolations: string[] }).cspViolations = seen;
    document.addEventListener("securitypolicyviolation", (event) => {
      seen.push(`${event.effectiveDirective} blocked ${event.blockedURI || "inline"}`);
    });
  });
  return () =>
    page.evaluate(() => (window as unknown as { cspViolations: string[] }).cspViolations);
}

for (const path of sitePaths(routes)) {
  test(`page ${path} has its policy and headers, and breaks no rule`, async ({ page }) => {
    const violations = await watchViolations(page);
    const response = await page.goto(path);
    const headers = response?.headers() ?? {};
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["strict-transport-security"]).toContain("max-age=63072000");
    const meta = page.locator('meta[http-equiv="Content-Security-Policy"]');
    await expect(meta).toHaveCount(1);
    await expect(meta).toHaveAttribute("content", /script-src 'self'/);
    await page.waitForLoadState("networkidle");
    expect(await violations()).toEqual([]);
  });
}

test("a form reached by an in-site link keeps Turnstile allowed (critic review, W-0300)", async ({
  page,
}) => {
  const violations = await watchViolations(page);
  await page.goto("/");
  await page.locator("header").getByRole("link", { name: "Book a Demo" }).first().click();
  await expect(page).toHaveURL(/\/demo$/);
  // The document, and so its policy, is still Home's: the move didn't reload the page.
  const policy = await page
    .locator('meta[http-equiv="Content-Security-Policy"]')
    .getAttribute("content");
  expect(policy).toContain("script-src 'self' https://challenges.cloudflare.com");
  expect(policy).toContain("frame-src https://challenges.cloudflare.com");
  await page.waitForLoadState("networkidle");
  expect(await violations()).toEqual([]);
});
