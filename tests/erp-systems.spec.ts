import { expect, test } from "@playwright/test";

const PATH = "/erp-systems";
const SYSTEMS = [
  "Oracle NetSuite",
  "SAP Concur",
  "Oracle Fusion Cloud",
  "Microsoft Dynamics 365 Business Central",
  "SAP S/4HANA",
  "Microsoft Dynamics 365 Finance and Operations",
  "Oracle PeopleSoft",
  "Acumatica",
  "Sage Intacct",
];

test.describe("ERP Systems (sitemap 4)", () => {
  test("shows the title, the hero, every section, and every Ready system", async ({ page }) => {
    await page.goto(PATH);
    await expect(page).toHaveTitle("ERP Systems | Countersign");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /^Which ERP systems Countersign covers/,
    );
    await expect(page.locator("h1")).toHaveText("ERP Systems We Map");
    await expect(page.locator("main h2")).toHaveText([
      "Systems",
      "Systems Not on This List",
      "Start with the System You Run Today",
    ]);
    const tiles = page.getByRole("list", { name: "Systems" }).getByRole("group");
    await expect(tiles).toHaveCount(SYSTEMS.length);
    for (const name of SYSTEMS) {
      await expect(page.getByRole("group", { name, exact: true })).toBeVisible();
    }
    await expect(
      page.getByText("Product names are trademarks of their owners.", { exact: true }),
    ).toBeVisible();
  });

  test("says under the tiles which Ready systems no signed client runs yet (W-0296)", async ({
    page,
  }) => {
    await page.goto(PATH);
    await expect(
      page.getByText(/^SAP S\/4HANA, .* no signed client runs them with us yet/),
    ).toBeVisible();
  });

  for (const width of [1024, 768]) {
    test(`fits every tile's words, rows even, at ${String(width)}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(PATH);
      const tiles = await page.$$eval(".system-tile", (all) =>
        all.map((tile) => ({
          top: Math.round(tile.getBoundingClientRect().top),
          height: Math.round(tile.getBoundingClientRect().height),
          cut: [...tile.querySelectorAll<HTMLElement>(".system-tile-face")].some(
            (face) => face.scrollHeight > face.clientHeight + 1,
          ),
        })),
      );
      expect(tiles.filter((tile) => tile.cut)).toEqual([]);
      for (const tile of tiles) {
        const row = tiles.filter((other) => other.top === tile.top);
        expect(new Set(row.map((other) => other.height)).size).toBe(1);
      }
    });
  }

  test("turns a tile over on keyboard focus to show its fact", async ({ page }) => {
    await page.goto(PATH);
    const tile = page.getByRole("group", { name: "Oracle NetSuite" });
    const inner = tile.locator(".system-tile-inner");
    await expect(inner).toHaveCSS("transform", "none");
    await tile.focus();
    // rotateY(180deg) computes to a matrix that mirrors the x axis.
    await expect(inner).toHaveCSS("transform", /^matrix3d\(-1,/);
    await expect(tile).toHaveAccessibleDescription(/^Release v1\.0 covers NetSuite/);
  });

  test("sends Become a Design Partner to the demo form, and the close link to the offer", async ({
    page,
  }) => {
    await page.goto(PATH);
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "Become a Design Partner" })).toHaveAttribute(
      "href",
      "/demo",
    );
    await main.getByRole("link", { name: "See the Design Partner Offer" }).click();
    await expect(page).toHaveURL(/\/erp-systems#design-partners$/);
    await expect(page.locator("#design-partners")).toBeInViewport();
  });
});

test.describe("ERP Systems with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("shows the back at once, with no turn", async ({ page }) => {
    await page.goto(PATH);
    const inner = page
      .getByRole("group", { name: "Oracle NetSuite" })
      .locator(".system-tile-inner");
    // The site-wide reduced motion rule leaves 0.01ms, so check for under a frame.
    const seconds = await inner.evaluate((element) => getComputedStyle(element).transitionDuration);
    expect(Number.parseFloat(seconds)).toBeLessThan(0.016);
  });
});

test.describe("ERP Systems tile links (W-0281)", () => {
  test("links each system with a page under its tile, and only those", async ({ page }) => {
    await page.goto("/erp-systems");
    const list = page.getByRole("list", { name: "Systems" });
    await expect(list.getByRole("link")).toHaveText([
      "Explore NetSuite Coverage",
      "Explore SAP Concur Coverage",
      "Explore Fusion Cloud Coverage",
      "Explore Business Central Coverage",
    ]);
    await expect(list.getByRole("link", { name: "Explore SAP Concur Coverage" })).toHaveAttribute(
      "href",
      "/erp-systems/sap-concur",
    );
  });
});
