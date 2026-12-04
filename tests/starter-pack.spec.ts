import { expect, test } from "@playwright/test";

import { READY_SYSTEMS } from "../app/content/systems";

const PATH = "/starter-pack";
const SYSTEM = "Which system? (required)";
const SEND = "Request My Access Risk Check";

test.describe("Starter Pack (sitemap 9)", () => {
  test("shows the title, the hero with no button, the steps, the notes, the form, and the close", async ({
    page,
  }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Free access risk check on your ERP data | Countersign");
    await expect(page.locator("h1")).toHaveText("20 Key Access Risks, Checked Against Your Data");
    await expect(page.locator("main h2")).toHaveText([
      "How It Works",
      "Request Your Access Risk Check",
      "The Rest of the Ruleset",
    ]);
    await expect(page.locator("main h3")).toHaveText(["The 20 Key Risks", "Your Data"]);
    await expect(page.locator("main ol > li")).toHaveCount(4);
    await expect(page.getByRole("link", { name: "Free Access Risk Check Terms" })).toHaveAttribute(
      "href",
      "/starter-pack/terms",
    );
    // The only Book a Demo in main is the close's.
    await expect(page.locator("main").getByRole("link", { name: "Book a Demo" })).toHaveCount(1);
  });

  test("lists every Ready system and leaves every optional box unticked", async ({ page }) => {
    await page.goto(PATH);
    const form = page.getByRole("form", { name: "Request Your Access Risk Check" });
    await expect(form.getByLabel(SYSTEM).locator("option")).toHaveText([
      "Pick one",
      ...READY_SYSTEMS.map(({ name }) => name),
    ]);
    const extras = form.getByRole("group", { name: "Optional extras" });
    await expect(extras.getByRole("checkbox")).toHaveCount(4);
    for (const box of await extras.getByRole("checkbox").all()) {
      await expect(box).not.toBeChecked();
      await expect(box).not.toHaveAttribute("required");
    }
  });

  test("an empty send flags only the four required fields", async ({ page }) => {
    await page.goto(PATH);
    await page.getByRole("button", { name: SEND }).click();
    const summary = page.getByRole("group", { name: "Fix these fields to send your request." });
    await expect(summary).toBeFocused();
    await expect(summary.getByRole("link")).toHaveCount(4);
  });

  // Checks the redirect only: the thank you pages are built at the end of the port (Connor, 2026-12-04).
  test("a good request goes to its system's thank you page", async ({ page }) => {
    await page.goto(PATH);
    await page.getByLabel("Name (required)").fill("Ada Example");
    await page.getByLabel("Work email (required)").fill("ada@example.com");
    await page.getByLabel("Company (required)").fill("Example Co");
    await page.getByLabel(SYSTEM).selectOption("fusion-cloud");
    await page.getByLabel("Also send the UAR readiness checklist").check();
    await page.getByRole("button", { name: SEND }).click();
    await expect(page).toHaveURL(/\/thank-you\/starter-pack\/fusion-cloud$/);
  });
});
