import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { NAV_MENUS } from "../app/content/navigation";

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/** The header's tab button for a menu, by its visible label. */
const tab = (page: import("@playwright/test").Page, label: string) =>
  page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: label, exact: true });

test.describe("desktop nav", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("renders every menu closed, each tab controlling its panel", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    for (const menu of NAV_MENUS) {
      await expect(tab(page, menu.label)).toHaveAttribute("aria-expanded", "false");
      await expect(tab(page, menu.label)).toHaveAttribute("aria-controls", `menu-${menu.id}`);
      await expect(page.locator(`#menu-${menu.id}`)).toBeHidden();
    }
  });

  test("opens one menu at a time from the keyboard", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    await tab(page, "Product").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#menu-product")).toBeVisible();
    await tab(page, "Pricing").focus();
    await page.keyboard.press("Space");
    await expect(page.locator("#menu-pricing")).toBeVisible();
    await expect(page.locator("#menu-product")).toBeHidden();
  });

  test("opens a menu when its tab takes focus, and Escape back to it doesn't reopen", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    await tab(page, "ERP Systems").focus();
    await expect(page.locator("#menu-erp")).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: /ERPs We Currently Cover/ })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(tab(page, "ERP Systems")).toBeFocused();
    await expect(page.locator("#menu-erp")).toBeHidden();
  });

  test("closes on Escape and returns focus to the tab (site-stack 8)", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    await tab(page, "Solutions").click();
    await page.getByRole("link", { name: /Solutions Overview/ }).focus();
    await page.keyboard.press("Escape");
    await expect(page.locator("#menu-solutions")).toBeHidden();
    await expect(tab(page, "Solutions")).toBeFocused();
  });

  test("closes when focus leaves the header", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    await tab(page, "Who We Are").click();
    await page.getByRole("link", { name: /Trust Center/ }).focus();
    await page.keyboard.press("Tab"); // the card's Book a Demo
    await page.keyboard.press("Tab"); // the header's Book a Demo
    await page.keyboard.press("Tab"); // out of the header
    await expect(page.locator("#menu-who")).toBeHidden();
  });

  test("opens on mouse hover, stays open on click, and closes when the mouse leaves", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    await tab(page, "Resources").hover();
    await expect(page.locator("#menu-resources")).toBeVisible();
    await tab(page, "Resources").click();
    await expect(page.locator("#menu-resources")).toBeVisible();
    await page.mouse.move(700, 880);
    await expect(page.locator("#menu-resources")).toBeHidden();
  });

  test("closes a hover-opened menu on Escape with focus outside the header (1.4.13)", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    await page.locator("main").focus();
    await tab(page, "Pricing").hover();
    await expect(page.locator("#menu-pricing")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#menu-pricing")).toBeHidden();
    await expect(page.locator("main")).toBeFocused();
  });

  test("has no axe violations with a menu open", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    await tab(page, "Product").click();
    const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe("phone nav", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("hides the tabs behind the menu button", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    await expect(page.getByRole("button", { name: "Open Menu" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
  });

  test("opens a menu, moves focus to All Menus, and steps back on Escape", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    await page.getByRole("button", { name: "Open Menu" }).tap();
    await expect(tab(page, "Product")).toBeFocused(); // a11y-protocol 5: focus moves into it
    await tab(page, "ERP Systems").tap();
    await expect(page.getByRole("link", { name: /ERPs We Currently Cover/ })).toBeVisible();
    await expect(page.getByRole("button", { name: "All Menus" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(tab(page, "ERP Systems")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open Menu" })).toBeFocused();
    await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
  });

  test("has no axe violations or sideways scroll with the menu open at 320px", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" }); // React must be running first
    await page.getByRole("button", { name: "Open Menu" }).tap();
    await tab(page, "Solutions").tap();
    const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
    expect(results.violations).toEqual([]);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
});
