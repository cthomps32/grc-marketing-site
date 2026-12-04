import { expect, test } from "@playwright/test";

import { READY_SYSTEMS } from "../app/content/systems";

const PATH = "/demo";
const SYSTEM = "Which system? (required)";

test.describe("Book a Demo (sitemap 8a)", () => {
  test("shows the title, the hero with no button, the form, and the call details", async ({
    page,
  }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Book a Demo | Countersign");
    await expect(page.locator("h1")).toHaveText("Book a Demo of Countersign");
    // The only Book a Demo on the page is the header's; the hero has no button.
    await expect(page.locator("main").getByRole("link", { name: "Book a Demo" })).toHaveCount(0);
    await expect(page.locator("main h2")).toHaveText(["Demo Request", "What Happens on the Call"]);
    await expect(page.getByText("30 minutes, run by one of our founders.")).toBeVisible();
  });

  test("lists the Ready systems by code under a Pick one placeholder", async ({ page }) => {
    await page.goto(PATH);
    const system = page.getByLabel(SYSTEM);
    await expect(system.locator("option")).toHaveText([
      "Pick one",
      ...READY_SYSTEMS.map(({ name }) => name),
    ]);
    await expect(system.locator("option").last()).toHaveAttribute("value", "sage-intacct");
    await expect(system.locator("option").nth(1)).toHaveAttribute("value", "netsuite");
    await expect(page.getByRole("link", { name: "See the Design Partner Offer" })).toHaveAttribute(
      "href",
      "/erp-systems#design-partners",
    );
  });

  test("marks every field required and names the form", async ({ page }) => {
    await page.goto(PATH);
    const form = page.getByRole("form", { name: "Demo Request" });
    for (const label of ["Name", "Work email", "Company", "Which system?"]) {
      await expect(form.getByLabel(`${label} (required)`)).toHaveAttribute("required", "");
    }
  });

  test("an empty send shows a focused summary linking to each field", async ({ page }) => {
    await page.goto(PATH);
    await page.getByRole("button", { name: "Send Demo Request" }).click();
    const summary = page.getByRole("group", { name: "Fix these fields to send your request." });
    await expect(summary).toBeFocused();
    await expect(summary.getByRole("link")).toHaveCount(4);
    await expect(page.getByText("Pick the system you run.").first()).toBeVisible();
  });

  // Checks the redirect only: /thank-you/demo is built at the end of the port (Connor, 2026-12-04).
  test("a good request goes to the demo thank you page", async ({ page }) => {
    await page.goto(PATH);
    await page.getByLabel("Name (required)").fill("Ada Example");
    await page.getByLabel("Work email (required)").fill("ada@example.com");
    await page.getByLabel("Company (required)").fill("Example Co");
    await page.getByLabel(SYSTEM).selectOption("sap-concur");
    await page.getByRole("button", { name: "Send Demo Request" }).click();
    await expect(page).toHaveURL(/\/thank-you\/demo$/);
  });

  test("the server error names sales@ and keeps what was picked", async ({ page }) => {
    await page.goto(`${PATH}?forms-mock=error`);
    await page.getByLabel("Name (required)").fill("Ada Example");
    await page.getByLabel("Work email (required)").fill("ada@example.com");
    await page.getByLabel("Company (required)").fill("Example Co");
    await page.getByLabel(SYSTEM).selectOption("business-central");
    await page.getByRole("button", { name: "Send Demo Request" }).click();
    await expect(page.getByRole("alert")).toContainText("sales@");
    await expect(page.getByLabel(SYSTEM)).toHaveValue("business-central");
  });
});
