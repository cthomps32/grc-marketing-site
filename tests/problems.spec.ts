import { expect, test } from "@playwright/test";

const PATH = "/solutions/problems";

test.describe("Access Control Problems We Solve (sitemap 3b)", () => {
  test("lists the seven problems, each with its two labeled parts and a link", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.locator("h1")).toHaveText("The Access Control Problems We Solve");
    const rows = page.locator("main ul > li");
    await expect(rows).toHaveCount(7);
    const first = rows.first();
    await expect(first.locator("h2")).toHaveText("Reviewers Approve Access They Can't Judge");
    await expect(first.locator("p").nth(0)).toHaveText("The problem");
    await expect(first.locator("p").nth(1)).toHaveText(/^Reviewers get a list of users/);
    await expect(first.locator("p").nth(2)).toHaveText("How we solve it");
    await expect(first.getByRole("link", { name: "See a Finding" })).toHaveAttribute(
      "href",
      "/#finding",
    );
    await expect(rows.last().getByRole("link")).toHaveAttribute(
      "href",
      "/solutions#access-cleanup",
    );
  });

  test("the See a Finding link lands on Home's finding section", async ({ page }) => {
    await page.goto("/#finding");
    await expect(page.locator("#finding h2")).toHaveText("What a Finding Looks Like");
  });
});

test("clicking See a Finding lands on and focuses Home's finding section", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(PATH);
  await page.getByRole("link", { name: "See a Finding" }).click();
  await expect(page).toHaveURL(/\/#finding$/);
  await expect(page.locator("#finding h2")).toBeFocused();
  await expect(page.locator("#finding")).toBeInViewport();
});
