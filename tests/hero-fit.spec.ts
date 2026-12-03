import { expect, test } from "@playwright/test";

import routes from "../app/routes";
import { routePaths } from "./routePaths";

/**
 * Every page's hero, graphic included, is fully on screen at 100% zoom on the shortest common
 * laptop window (W-0198, Connor): a 1920 x 1080 laptop at Windows 150% scaling shows about
 * 1280 x 587 CSS pixels. Tall screens keep the canvas sizes; on short ones only spacing and
 * graphics shrink, never text, so browser zoom still enlarges headlines fully (WCAG 1.4.4).
 */
const SHORT_LAPTOP = { width: 1280, height: 587 };

for (const path of routePaths(routes)) {
  test(`page ${path} shows its whole hero at 1280 x 587 (W-0198)`, async ({ page }) => {
    await page.setViewportSize(SHORT_LAPTOP);
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const hero = page.locator("main section").first();
    const box = await hero.boundingBox();
    expect(box, "the page has a hero section").not.toBeNull();
    expect(Math.round((box?.y ?? 0) + (box?.height ?? 0))).toBeLessThanOrEqual(SHORT_LAPTOP.height);
  });
}

test("tall windows keep the canvas hero spacing (W-0198)", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 });
  await page.goto("/product/integrations");
  // The base layout's frame: the canvas's 112px above and 22px between items.
  const frame = page.locator("main section").first().locator("> div");
  await expect(frame).toHaveCSS("padding-top", "112px");
  await expect(frame).toHaveCSS("row-gap", "22px");
});

test("short windows shrink hero spacing, never the headline (W-0198, WCAG 1.4.4)", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 587 });
  await page.goto("/product/integrations");
  const frame = page.locator("main section").first().locator("> div");
  await expect(frame).toHaveCSS("padding-top", "28px");
  await expect(frame.locator("h1")).toHaveCSS("font-size", "64px");
});
