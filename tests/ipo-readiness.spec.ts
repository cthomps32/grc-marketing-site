import { expect, test } from "@playwright/test";

const PATH = "/solutions/ipo-readiness";

test.describe("IPO Readiness (sitemap 3h)", () => {
  test("shows the hero's two actions, the lead row, and the five steps in order", async ({
    page,
  }) => {
    await page.goto(PATH);
    await expect(page.locator("h1")).toHaveText(
      "Get Your ERP Access Controls Ready Before the First SOX Year",
    );
    // The Starter Pack is a "Second button:" line in the copy file.
    await expect(
      page.locator("main section").first().getByRole("link", { name: "Get a Starter Pack" }),
    ).toHaveAttribute("href", "/starter-pack");
    await expect(page.locator("main h2").first()).toHaveText(
      "Why the First Year Exposes Access Gaps",
    );
    const steps = page.locator("main ol > li");
    await expect(steps).toHaveCount(5);
    await expect(steps.first().locator("h3")).toContainText(
      "Get a Complete List of Users and Access",
    );
  });

  test("shows the blank worksheet and its self-check link", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PATH);
    const worksheet = page.getByRole("table", { name: "Readiness Worksheet" });
    await expect(worksheet.locator("tbody tr")).toHaveCount(7);
    await expect(
      page.getByRole("link", { name: "Take the Access Control Self-Check" }),
    ).toHaveAttribute("href", "/resources/self-check");
  });
});
