import { expect, test } from "@playwright/test";

import { mailtoFor } from "../app/config/site";

const PATH = "/security";

test.describe("Security (sitemap 7)", () => {
  test("shows the title, the hero, and every section in order", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Security | Countersign");
    await expect(page.locator("h1")).toHaveText("Security and Data Handling at Countersign");
    await expect(page.locator("main h2")).toHaveText([
      "How We Protect Your Data",
      "What We're Working Toward",
      "Reporting a Vulnerability",
      "Documents We Share",
      "Questions from Your Security Review",
    ]);
    // Six protections and three goals, each its own ruled row.
    await expect(page.locator("main li")).toHaveCount(9);
    // The Trust Center links here, so this heading keeps a fixed id.
    await expect(page.locator("#reporting-a-vulnerability")).toHaveText(
      "Reporting a Vulnerability",
    );
  });

  test("emails the security team from the hero and the close, and links the Trust Center", async ({
    page,
  }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    const emails = main.getByRole("link", { name: "Email the Security Team" });
    await expect(emails).toHaveCount(2);
    for (const email of await emails.all()) {
      await expect(email).toHaveAttribute("href", mailtoFor("security"));
    }
    await expect(main.getByRole("link", { name: "See the Trust Center" })).toHaveAttribute(
      "href",
      "/trust",
    );
  });
});
