import { expect, test } from "@playwright/test";

import { NOT_FOUND_PATH } from "../app/config/site";

test.describe("Page Not Found (sitemap 16)", () => {
  test("the 404 page offers the demo form and the rulesets, and stays out of search", async ({
    page,
  }) => {
    await page.goto(NOT_FOUND_PATH);
    await expect(page).toHaveTitle("Page Not Found | Countersign");
    await expect(page.locator("h1")).toHaveText("Page Not Found");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    const hero = page.locator("main section").first();
    await expect(hero.getByText("404", { exact: true })).toBeVisible();
    await expect(hero.getByRole("link", { name: "Book a Demo" })).toHaveAttribute("href", "/demo");
    await expect(hero.getByRole("link", { name: "See How We Build Rulesets" })).toHaveAttribute(
      "href",
      "/product/how-we-build-rulesets",
    );
  });

  test("a typed address that doesn't exist gets a real 404 status and the 404 page", async ({
    page,
  }) => {
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toHaveText("Page Not Found");
    // The page never echoes the typed address back (it holds no visitor text).
    await expect(page.locator("main")).not.toContainText("no-such-page");
  });

  test("the trailing slash form of a page moves to its bare path with a 301", async ({
    request,
  }) => {
    const response = await request.get("/contact/", { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(response.headers().location).toBe("/contact");
  });

  test("a site link to a page that was never built loads it for real, so the host answers", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForFunction(() => "__reactRouterDataRouter" in window);
    await page.evaluate(() => {
      Object.assign(window, { stillHere: true });
      const router = (
        window as unknown as { __reactRouterDataRouter: { navigate: (to: string) => void } }
      ).__reactRouterDataRouter;
      router.navigate("/no-such-page");
    });
    await page.waitForURL("**/no-such-page");
    // A full page load drops the marker; a client-side change would keep it.
    await expect.poll(() => page.evaluate(() => "stillHere" in window)).toBe(false);
  });
});
