import { expect, test } from "@playwright/test";

const PATH = "/solutions";

test.describe("Solutions (sitemap 3a)", () => {
  test("shows the headline and the four jobs in order, each with its menu anchor", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PATH);
    await expect(page.locator("h1")).toHaveText(
      "Solutions for Access Risks, ITGCs, and SOX Programs",
    );
    const jobs: [id: string, heading: string][] = [
      ["sox-itgc", "SOX ITGC Access Testing"],
      ["access-cleanup", "Access Cleanup and Role Redesign"],
      ["sensitive-access", "Sensitive Access and Least Privilege"],
      ["audit-readiness", "Audit and IPO Readiness"],
    ];
    for (const [id, heading] of jobs) {
      await expect(page.locator(`#${id} h2`)).toHaveText(heading);
    }
    await expect(page.locator("#sox-itgc")).toContainText(
      "For IT audit teams testing user access and SoD controls.",
    );
  });

  test("links each job to its proof and the hero to the starter pack", async ({ page }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    const links: [name: string, href: string][] = [
      ["Get a Starter Pack", "/starter-pack"],
      ["See SOX Access Testing", "/solutions/sox-access-testing"],
      ["See the Plans", "/pricing"],
      ["See the Product", "/product"],
      ["See IPO Readiness", "/solutions/ipo-readiness"],
    ];
    for (const [name, href] of links) {
      await expect(main.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
    }
  });

  test("shows Assemble on desktop and hides it on phones", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(PATH);
    await expect(page.locator(".split-hero-graphic canvas")).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator(".split-hero-graphic")).toBeHidden();
  });
});
