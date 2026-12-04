import { expect, test } from "@playwright/test";

const PATH = "/pricing/questions";

test.describe("Pricing Questions (sitemap 5f)", () => {
  test("shows the title, the six questions, and the close", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("Pricing Questions | Countersign");
    await expect(page.locator("h1")).toHaveText("Pricing Questions");
    await expect(page.locator("main h2")).toHaveText([
      "What Buyers Ask Before a Quote",
      "Get a Quote for Your Systems",
    ]);
    await expect(page.locator("main h3")).toHaveText([
      "Free Trial",
      "Payment",
      "Adding Systems or Users",
      "Renewal",
      "Systems",
      "Your Data",
    ]);
  });

  test("links back to the Pricing sections it names", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "See the Add-Ons" })).toHaveAttribute(
      "href",
      "/pricing#add-ons",
    );
    await expect(main.getByRole("link", { name: "See the Design Partner Terms" })).toHaveAttribute(
      "href",
      "/pricing#design-partners",
    );
    await expect(main.getByRole("link", { name: "Get a Starter Pack" })).toHaveAttribute(
      "href",
      "/starter-pack",
    );
  });
});
