import { expect, test } from "@playwright/test";

const opacity = (locator: import("@playwright/test").Locator) =>
  locator.evaluate((element) => getComputedStyle(element).opacity);

test.describe("Second Key animation (W-0106, W-0107)", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("plays once when seen, holds, then replays", async ({ page }) => {
    await page.goto("/product", { waitUntil: "networkidle" });
    const figure = page.locator(".sod-figure");
    const button = page.locator(".sod-button");
    await expect(figure).not.toHaveClass(/is-playing/);
    await figure.scrollIntoViewIfNeeded();
    await expect(figure).toHaveClass(/is-playing/);
    await expect(button).toHaveText("Replay", { timeout: 10_000 });
    await expect(figure).not.toHaveClass(/is-playing/);
    await expect.poll(() => opacity(page.locator(".sod-badge"))).toBe("1");
    await button.click();
    await expect(button).toHaveText("Pause");
    await expect(figure).toHaveClass(/is-playing/);
  });

  test("pauses and plays from the button", async ({ page }) => {
    await page.goto("/product", { waitUntil: "networkidle" });
    await page.locator(".sod-figure").scrollIntoViewIfNeeded();
    const button = page.getByRole("button", { name: "Pause the SoD animation" });
    await button.click();
    await expect(page.getByRole("button", { name: "Play the SoD animation" })).toBeVisible();
    await expect(page.locator(".sod-figure")).not.toHaveClass(/is-playing/);
  });

  test("starts when it fills half a short screen, even if half of it never fits", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 250 });
    await page.goto("/product", { waitUntil: "networkidle" });
    await page.locator(".sod-badge").scrollIntoViewIfNeeded();
    await expect(page.locator(".sod-figure")).toHaveClass(/is-playing/);
  });

  test("offers Play before it starts, which starts it", async ({ page }) => {
    await page.goto("/product", { waitUntil: "networkidle" });
    const play = page.getByRole("button", { name: "Play the SoD animation" });
    await play.evaluate((button: HTMLButtonElement) => {
      button.click();
    });
    await expect(page.locator(".sod-figure")).toHaveClass(/is-playing/);
  });

  test("shows the final frame still, with no button, under reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/product", { waitUntil: "networkidle" });
    await page.locator(".sod-figure").scrollIntoViewIfNeeded();
    await expect(page.locator(".sod-button")).toBeHidden();
    expect(await opacity(page.locator(".sod-badge"))).toBe("1");
    expect(await opacity(page.locator(".sod-b"))).toBe("1");
  });

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("shows the final frame and no button", async ({ page }) => {
      await page.goto("/product");
      await expect(page.locator(".sod-button")).toBeHidden();
      expect(await opacity(page.locator(".sod-badge"))).toBe("1");
      expect(await opacity(page.locator(".sod-finding"))).toBe("1");
    });
  });
});

test.describe("sample sensitive access report", () => {
  test("is a table with column headings on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/product");
    await expect(page.getByRole("columnheader", { name: "Minimum Access Level" })).toBeVisible();
    await expect(page.getByRole("rowheader", { name: "Administer Users" })).toBeVisible();
  });

  test("becomes labeled cards at 900px and under, with no sideways scroll", async ({ page }) => {
    await page.setViewportSize({ width: 820, height: 900 });
    await page.goto("/product");
    await expect(page.getByRole("table")).toBeHidden();
    const card = page.locator(".report-card").filter({ hasText: "Administer Users" });
    await expect(card.getByRole("term").filter({ hasText: "Role" })).toBeVisible();
    await expect(card.getByRole("definition").filter({ hasText: "Administrator" })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
});

test.describe("Product graphics (docs/graphics.md)", () => {
  test("draw above 900px", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/product", { waitUntil: "networkidle" });
    await expect(page.locator(".product-hero-canvas")).toBeVisible();
    await expect
      .poll(() => page.locator(".product-hero-canvas").evaluate((c: HTMLCanvasElement) => c.width))
      .toBeGreaterThan(0);
    await expect(page.locator(".reports-canvas")).toBeVisible();
  });

  test("are hidden at 900px and under", async ({ page }) => {
    await page.setViewportSize({ width: 900, height: 900 });
    await page.goto("/product", { waitUntil: "networkidle" });
    await expect(page.locator(".product-hero-canvas")).toBeHidden();
    await expect(page.locator(".reports-graphic")).toBeHidden();
  });

  test("keep a text alternative for the landscape", async ({ page }) => {
    await page.goto("/product");
    await expect(page.locator(".reports-graphic .sr-only")).toHaveText(
      /Assistant Controller 12 open, 3 Critical/,
    );
  });
});
