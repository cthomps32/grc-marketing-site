import { expect, test } from "@playwright/test";

const PATH = "/erp-systems/request";

test.describe("Request a System (sitemap 4f)", () => {
  test("shows the title, the menu label, the steps, the form, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Request a System | Countersign");
    await expect(page.locator("main p").first()).toHaveText("ERP Systems");
    await expect(page.locator("h1")).toHaveText("Request a System We Don't Map Yet");
    await expect(page.locator("main h2")).toHaveText([
      "How a New System Gets Mapped",
      "Request a System",
      "Running a Ready System Too?",
    ]);
    await expect(page.locator("main h3")).toHaveText([
      "Tell Us the System",
      "Talk It Through",
      "We Map It with You",
      "It Passes Our Acceptance Check",
      "You Get 80% Off Your First Year",
    ]);
    await expect(
      page.locator("main").getByRole("link", { name: "See the Design Partner Terms" }),
    ).toHaveAttribute("href", "/pricing#design-partners");
  });

  test("marks every field required and names the form by its heading", async ({ page }) => {
    await page.goto(PATH);
    const form = page.getByRole("form", { name: "Request a System" });
    for (const label of ["Name", "Work email", "Company", "Which system?"]) {
      await expect(form.getByLabel(`${label} (required)`)).toHaveAttribute("required", "");
    }
  });

  test("an empty send shows a focused summary linking to each field", async ({ page }) => {
    await page.goto(PATH);
    await page.getByRole("button", { name: "Send System Request" }).click();
    const summary = page.getByRole("group", { name: "Fix these fields to send your request." });
    await expect(summary).toBeFocused();
    await expect(summary.getByRole("link")).toHaveCount(4);
    await summary.getByRole("link").nth(1).click();
    await expect(page.getByLabel("Work email (required)")).toBeFocused();
  });

  test("a sent request lands on its thank you page", async ({ page }) => {
    await page.goto(PATH);
    await page.getByLabel("Name (required)").fill("Ada Example");
    await page.getByLabel("Work email (required)").fill("ada@example.com");
    await page.getByLabel("Company (required)").fill("Example Co");
    await page.getByLabel("Which system? (required)").fill("Example ERP");
    await page.getByRole("button", { name: "Send System Request" }).click();
    await expect(page).toHaveURL(/\/thank-you\/system-request$/);
    await expect(page.locator("h1")).toHaveText("Your System Request Is In");
  });

  test("the server error message shows and keeps what was typed", async ({ page }) => {
    await page.goto(`${PATH}?forms-mock=error`);
    await page.getByLabel("Name (required)").fill("Ada Example");
    await page.getByLabel("Work email (required)").fill("ada@example.com");
    await page.getByLabel("Company (required)").fill("Example Co");
    await page.getByLabel("Which system? (required)").fill("Example ERP");
    await page.getByRole("button", { name: "Send System Request" }).click();
    await expect(page.getByRole("alert")).toContainText("didn't go through");
    await expect(page.getByLabel("Company (required)")).toHaveValue("Example Co");
  });
});
