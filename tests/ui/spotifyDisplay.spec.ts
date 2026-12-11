import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // Mount the real MainPlayer in isolation. The fixture never connects to Spotify.
  await page.route("**/src/main.tsx", route => route.fulfill({
    contentType: "application/javascript",
    body: 'import "/tests/ui/fixtures/spotifyMain.tsx";',
  }));
  await page.route(/fixture-cover\.png|Spotify_Logo_RGB_White\.png/, route => route.fulfill({
    contentType: "image/svg+xml",
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="white"/></svg>',
  }));
});

for (const skin of ["default", "legacy"]) {
  for (const scale of ["single", "double"]) {
    test(`${skin} skin at ${scale} size shows linked artwork with the playlist closed`, async ({ page }) => {
      await page.goto(`/?${skin}&${scale}`);
      const link = page.locator('[data-spotify-ready="spotify:track:abc"]');
      await expect(link).toHaveAttribute("href", "https://open.spotify.com/track/abc");
      await expect(link).toContainText("Fixture song — Fixture artist");
      for (const name of ["Album cover", "Open Spotify"]) {
        await expect(link.getByRole("img", { name })).toBeInViewport({ ratio: 0.95 });
      }
      await expect(page.locator('[data-window-id="playlist"]')).toHaveCount(0);
      await page.getByRole("button", { name: "Shade AMP99", exact: true }).click();
      await expect(link).toHaveCount(0);
    });
  }
}

test("broken cover keeps the player unavailable", async ({ page }) => {
  await page.route("**/fixture-cover.png", route => route.abort());
  await page.goto("/");
  await expect(page.getByRole("status")).toHaveText("Track details unavailable");
  await expect(page.locator("[data-spotify-ready]")).toHaveCount(0);
});
