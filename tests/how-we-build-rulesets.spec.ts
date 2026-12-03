import { expect, test } from "@playwright/test";

const PATH = "/product/how-we-build-rulesets";

test.describe("How We Build Rulesets (sitemap 3)", () => {
  test("shows the headline, the five steps in order, and the sections after them", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PATH);
    await expect(page.locator("h1")).toHaveText("How We Build Sensitive Access and SoD Rulesets");
    const steps = page.locator("main ol > li");
    await expect(steps).toHaveCount(5);
    await expect(steps.locator("h2")).toHaveText([
      "Step 1: Build the Entitlement List from the Vendor's Sources",
      "Step 2: Define How the ERP Grants Access",
      "Step 3: Write Each Sensitive Access and SoD Rule",
      "Step 4: Check Every Rule Before Release",
      "Step 5: Sign Off",
    ]);
    await expect(steps.first().locator("[aria-hidden]")).toHaveText("01");
    await expect(page.locator("main h2")).toContainText([
      "Consistent Core Fields in Every Risk Report",
      "From Ruleset to Report",
      "A New Release for Every Vendor Release",
      "Mapping a System We Don't Cover Yet",
      "See the Software Run a Ruleset",
    ]);
  });

  test("lists the six core fields with their meanings", async ({ page }) => {
    await page.goto(PATH);
    const fields = page.locator("main dl dt");
    await expect(fields).toHaveCount(6);
    await expect(fields.first()).toHaveText("Access Description");
    await expect(page.locator("main dl dd").first()).toHaveText("What the access lets a person do");
  });

  test("links the design partner terms", async ({ page }) => {
    await page.goto(PATH);
    await expect(
      page.locator("main").getByRole("link", { name: "See the Design Partner Terms" }),
    ).toHaveAttribute("href", "/pricing#design-partners");
  });

  test("shows the clock on desktop and hides it on phones", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PATH);
    await expect(page.locator(".split-hero-graphic canvas")).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".split-hero-graphic")).toBeHidden();
  });
});
