import { expect, test } from "@playwright/test";

const PATH = "/product/access-reviews";

test.describe("User Access Reviews, numbered path layout B (W-0116)", () => {
  test("lists the five steps in order under their pinned intro", async ({ page }) => {
    await page.goto(PATH);
    const steps = page.getByRole("list", { name: "Five Steps in Every Review" });
    await expect(steps.getByRole("heading", { level: 3 })).toHaveText([
      "Start with the Whole Population",
      "Review at the Level the ERP Grants Access",
      "Risk Marked Before Anyone Decides",
      "A Real Decision on Every Line",
      "Close the Loop",
    ]);
  });

  test("pins the intro on desktop and not on phones", async ({ page }) => {
    const intro = page.getByRole("heading", { name: "Five Steps in Every Review" }).locator("..");
    const position = () => intro.evaluate((element) => getComputedStyle(element).position);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PATH);
    expect(await position()).toBe("sticky");
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await position()).toBe("static");
  });

  test("keeps each link after its own paragraph and links it to its page", async ({ page }) => {
    await page.goto(PATH);
    const row = page
      .getByRole("heading", { name: "Get Ready Before Your Next Review" })
      .locator("xpath=following-sibling::div");
    await expect(row.locator(":scope > *")).toHaveText([
      /UAR readiness checklist/,
      "See the Free Tools",
      "Included from the Professional plan up.",
      "See the Plans",
    ]);
    await expect(row.getByRole("link", { name: "See the Plans" })).toHaveAttribute(
      "href",
      "/pricing#plans",
    );
  });

  test("has no sideways scroll on a 320px phone", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(PATH);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      320,
    );
  });
});
