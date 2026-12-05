import { expect, test } from "@playwright/test";

import { NOT_FOUND_PATH } from "../app/config/site";

test.describe("Page Not Found (sitemap 16)", () => {
  test("the 404 page offers the home page and the team, and stays out of search", async ({
    page,
  }) => {
    await page.goto(NOT_FOUND_PATH);
    await expect(page).toHaveTitle("Page Not Found | Countersign");
    await expect(page.locator("h1")).toHaveText("Page Not Found");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    const hero = page.locator("main section").first();
    await expect(hero.getByText("404", { exact: true })).toBeVisible();
    await expect(hero.getByRole("link", { name: "Go to the Home Page" })).toHaveAttribute(
      "href",
      "/",
    );
    await expect(hero.getByRole("link", { name: "Contact the Team" })).toHaveAttribute(
      "href",
      "/contact",
    );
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
