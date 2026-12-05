import { expect, type Page, test } from "@playwright/test";

import { READY_SYSTEMS } from "../app/content/systems";

/** A token-shaped value; the mock accepts any (docs/forms.md section 9). */
const TOKEN = "a".repeat(43);
const PATH = "/starter-pack/upload";
const SYSTEM = READY_SYSTEMS[0]?.shortName ?? "";

const open = (page: Page, query = "") => page.goto(`${PATH}${query}#t=${TOKEN}`);

/** A synthetic CSV export (SEC-007). */
const csv = (name: string) => ({
  name,
  mimeType: "text/csv",
  buffer: Buffer.from("user_id,status,role\nU001,active,AP Clerk\n"),
});

async function fillForm(page: Page, files: Parameters<Page["setInputFiles"]>[1]) {
  await page.getByLabel("Your name").fill("Sam Example");
  await page.getByLabel("Reports (CSV files)").setInputFiles(files);
  await page.getByRole("checkbox").check();
}

test.describe("Starter Pack upload (sitemap 15b)", () => {
  test("a valid link shows the form for that system and company, out of search", async ({
    page,
  }) => {
    await open(page);
    await expect(page).toHaveTitle("Upload Your Reports | Countersign");
    await expect(page.locator("h1")).toHaveText(`Upload Your ${SYSTEM} Reports`);
    await expect(page.locator("main")).toContainText("For Example Co's free access risk check.");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    await expect(page.getByRole("link", { name: "Free Access Risk Check Terms" })).toHaveAttribute(
      "href",
      "/starter-pack/terms",
    );
    await expect(page.getByRole("checkbox")).not.toBeChecked();
  });

  test("the token leaves the address bar once read, without a new history entry", async ({
    page,
  }) => {
    await page.goto("/");
    await open(page, "?link-mock=valid");
    await expect(page.locator("h1")).toHaveText(`Upload Your ${SYSTEM} Reports`);
    expect(new URL(page.url()).hash).toBe("");
    expect(new URL(page.url()).search).toBe("?link-mock=valid");
    // Replaced, not pushed: Back goes to the page before, not to the address with the token.
    await page.goBack();
    expect(new URL(page.url()).pathname).toBe("/");
  });

  test("a dead token leaves the address bar too", async ({ page }) => {
    await open(page, "?link-mock=expired");
    await expect(page.locator("h1")).toHaveText("This Upload Link Has Expired");
    expect(new URL(page.url()).hash).toBe("");
  });

  test("each link state shows its own headline or message", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.locator("h1")).toHaveText("We Can't Find This Upload Link");
    const states = [
      ["?link-mock=expired", "This Upload Link Has Expired"],
      ["?link-mock=used", "These Reports Are Already Uploaded"],
      ["?link-mock=invalid", "We Can't Find This Upload Link"],
    ] as const;
    for (const [query, h1] of states) {
      await open(page, query);
      await expect(page.locator("h1")).toHaveText(h1);
    }
    await open(page, "?link-mock=rate");
    await expect(page.locator("main")).toContainText("That's a lot of uploads from this link.");
    await open(page, "?link-mock=error");
    await expect(page.locator("main")).toContainText("Your upload didn't go through on our side.");
  });

  test("an empty send lists each missing field in a focused summary", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Upload My Reports" }).click();
    const summary = page.getByRole("group", { name: "Fix these fields to upload your reports." });
    await expect(summary).toBeFocused();
    await expect(summary.getByRole("link")).toHaveText([
      "Enter your name.",
      "Choose at least one CSV file.",
      "Tick the box to accept the terms for your company.",
    ]);
    // A summary link moves focus to its field and puts nothing back in the cleared address hash.
    await summary.getByRole("link", { name: "Enter your name." }).click();
    await expect(page.getByLabel("Your name")).toBeFocused();
    expect(await page.evaluate(() => window.location.hash)).toBe("");
  });

  test("good files upload and the page thanks you", async ({ page }) => {
    await open(page);
    await fillForm(page, [csv("users.csv"), csv("roles.csv")]);
    await page.getByRole("button", { name: "Upload My Reports" }).click();
    await expect(page.locator("h1")).toHaveText("Thanks, We Have Your Reports");
    await expect(page.locator("h1")).toBeFocused();
  });

  test("the page's own checks name each file that fails, and too many files", async ({ page }) => {
    await open(page);
    const sheet = { name: "users.xlsx", mimeType: "application/zip", buffer: Buffer.from([0, 1]) };
    await fillForm(page, [sheet]);
    await page.getByRole("button", { name: "Upload My Reports" }).click();
    await expect(page.locator("main")).toContainText("users.xlsx isn't a CSV file.");
    await fillForm(
      page,
      ["a", "b", "c", "d", "e", "f"].map((name) => csv(`${name}.csv`)),
    );
    await page.getByRole("button", { name: "Upload My Reports" }).click();
    await expect(page.locator("main")).toContainText("You can upload up to 5 files.");
  });

  test("the server's answers show where the visitor can act on them", async ({ page }) => {
    await open(page, "?upload-mock=columns");
    await fillForm(page, [csv("users.csv")]);
    await page.getByRole("button", { name: "Upload My Reports" }).click();
    await expect(page.locator("main")).toContainText("users.csv is missing these columns: role.");
    await open(page, "?upload-mock=error");
    await fillForm(page, [csv("users.csv")]);
    await page.getByRole("button", { name: "Upload My Reports" }).click();
    await expect(page.getByRole("alert")).toContainText("Your upload didn't go through");
  });
});
