import { expect, test } from "@playwright/test";

const PATH = "/talk-to-an-auditor";
const SYSTEM = "Which system? (required)";

test.describe("Talk to an Auditor (sitemap 8b)", () => {
  test("shows the title, no label over the headline, the rows, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Talk to an Auditor | Countersign");
    // No gold label above the headline (Connor, question 28): the hero starts with the h1.
    await expect(page.locator("main section").first().locator("p.text-ochre")).toHaveCount(0);
    await expect(page.locator("h1")).toHaveText("Talk to an Auditor");
    await expect(page.locator("main h2")).toHaveText([
      "Call Request",
      "What the Call Covers",
      "Want the Product Walkthrough Instead?",
    ]);
    // The hero has no button; Book a Demo shows only as the row's link and the close's button.
    await expect(page.locator("main").getByRole("link", { name: "Book a Demo" })).toHaveCount(2);
    for (const link of await page
      .locator("main")
      .getByRole("link", { name: "Book a Demo" })
      .all()) {
      await expect(link).toHaveAttribute("href", "/demo");
    }
  });

  test("marks every field required and names the form by its heading", async ({ page }) => {
    await page.goto(PATH);
    const form = page.getByRole("form", { name: "Call Request" });
    for (const label of ["Name", "Work email", "Company or firm", "Which system?"]) {
      await expect(form.getByLabel(`${label} (required)`)).toHaveAttribute("required", "");
    }
    await expect(form.getByLabel(SYSTEM)).toHaveAttribute("type", "text");
  });

  test("an empty send shows a focused summary linking to each field", async ({ page }) => {
    await page.goto(PATH);
    await page.getByRole("button", { name: "Send Call Request" }).click();
    const summary = page.getByRole("group", { name: "Fix these fields to send your request." });
    await expect(summary).toBeFocused();
    await expect(summary.getByRole("link")).toHaveCount(4);
    await expect(page.getByText("Type the system you'd like to talk about.").first()).toBeVisible();
  });

  // Checks the redirect only: /thank-you/auditor-call is built at the end of the port (Connor, 2026-12-04).
  test("a good request goes to the auditor call thank you page", async ({ page }) => {
    await page.goto(PATH);
    await page.getByLabel("Name (required)").fill("Ada Example");
    await page.getByLabel("Work email (required)").fill("ada@example.com");
    await page.getByLabel("Company or firm (required)").fill("Example Advisory");
    await page.getByLabel(SYSTEM).fill("Workday");
    await page.getByRole("button", { name: "Send Call Request" }).click();
    await expect(page).toHaveURL(/\/thank-you\/auditor-call$/);
  });
});
