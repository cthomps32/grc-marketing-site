import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import routes from "../app/routes";
import { routePaths } from "./routePaths";

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const path of routePaths(routes)) {
  test.describe(`page ${path}`, () => {
    test("has no axe violations", async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
      expect(results.violations).toEqual([]);
    });

    test("puts the skip link first and shows it on focus", async ({ page }) => {
      await page.goto(path);
      await page.keyboard.press("Tab");
      const skipLink = page.getByRole("link", { name: "Skip to Main Content" });
      await expect(skipLink).toBeFocused();
      await expect(skipLink).toBeInViewport();
    });

    test("has exactly one main and one h1", async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("main")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveCount(1);
    });

    test("has no horizontal scroll at 320px", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });
  });
}
