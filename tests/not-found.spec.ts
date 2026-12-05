import { expect, test } from "@playwright/test";

import { NOT_FOUND_PATH } from "../app/routes/not-found";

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

  test("the page never shows the address the visitor typed (404.md)", async ({ page }) => {
    await page.goto(NOT_FOUND_PATH);
    await expect(page.locator("main")).not.toContainText(NOT_FOUND_PATH);
  });
});
