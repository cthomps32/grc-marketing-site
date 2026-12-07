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
      "The 20 Key Risks",
      "Your Data",
      "Request Your Access Risk Check",
      "The Rest of the Ruleset",
    ]);
    await expect(page.locator("main ol > li")).toHaveCount(4);
    await expect(page.getByRole("link", { name: "Free Access Risk Check Terms" })).toHaveAttribute(
      "href",
      "/starter-pack/terms",
    );
    // The only Book a Demo in main is the close's.
    await expect(page.locator("main").getByRole("link", { name: "Book a Demo" })).toHaveCount(1);
  });

  test("shows the four step check graphic on desktop with no hero button, and hides it on phones", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PATH);
    const hero = page.locator("main section").first();
    await expect(hero.locator(".split-hero-graphic canvas")).toBeVisible();
    await expect(hero.getByRole("link")).toHaveCount(0);
    await expect(hero).toContainText("Graphic: the free check in four steps.");
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".split-hero-graphic")).toBeHidden();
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

  test("a good request goes to its system's thank you page", async ({ page }) => {
    await page.goto(PATH);
    await page.getByLabel("Name (required)").fill("Ada Example");
    await page.getByLabel("Work email (required)").fill("ada@example.com");
    await page.getByLabel("Company (required)").fill("Example Co");
    await page.getByLabel(SYSTEM).selectOption("fusion-cloud");
    await page.getByLabel("Also send the UAR readiness checklist").check();
    await page.getByRole("button", { name: SEND }).click();
    await expect(page).toHaveURL(/\/thank-you\/starter-pack\/fusion-cloud$/);
    await expect(page.locator("h1")).toHaveText("Your Fusion Cloud Check Is Next");
  });
});
