import { expect, test } from "@playwright/test";

/** A problem row's fix text, by row number from 1. */
const fixText = (page: import("@playwright/test").Page, row: number) =>
  page
    .locator(".problem-row")
    .nth(row - 1)
    .locator(".problem-fixtext");

const clipPath = (locator: import("@playwright/test").Locator) =>
  locator.evaluate((element) => getComputedStyle(element).clipPath);

test.describe("problems reveal with a mouse (W-0104)", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("row 1 starts signed, the rest sign on first hover and stay signed", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    await expect.poll(() => clipPath(fixText(page, 1))).toBe("none");
    await expect.poll(() => clipPath(fixText(page, 2))).not.toBe("none");
    await page.locator(".problem-row").nth(1).hover();
    await expect.poll(() => clipPath(fixText(page, 2))).toBe("none");
    await page.mouse.move(0, 0);
    await expect.poll(() => clipPath(fixText(page, 2))).toBe("none");
  });

  test("a row signs when it takes keyboard focus", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator(".problem-row").nth(2).focus();
    await expect.poll(() => clipPath(fixText(page, 3))).toBe("none");
  });

  test("keeps every fix in the page for screen readers", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(fixText(page, 7)).toHaveText(/We consult with your team/);
  });
});

test.describe("problems show signed without the reveal", () => {
  test("with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    for (const row of [2, 5, 7]) expect(await clipPath(fixText(page, row))).toBe("none");
  });

  test.describe("on touch screens", () => {
    test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

    test("show every fix", async ({ page }) => {
      await page.goto("/", { waitUntil: "networkidle" });
      for (const row of [2, 5, 7]) expect(await clipPath(fixText(page, row))).toBe("none");
    });
  });
});
