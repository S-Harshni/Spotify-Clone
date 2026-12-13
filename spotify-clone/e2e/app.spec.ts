import { test, expect, type Page } from "@playwright/test";
import { BRAND } from "../libs/brand";

function trackErrors(page: Page) {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    return errors;
}

test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.clear());
});

test("home lists the demo catalogue and plays a song", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/");
    await expect(page).toHaveTitle(BRAND.name);
    await page.getByRole("button", { name: /^Play Morning Circuit/ }).click();
    await expect(page.getByRole("button", { name: "Next track" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Pause" }).first()).toBeVisible();
    expect(errors).toEqual([]);
});

test("library item in the sidebar starts playback", async ({ page }) => {
    await page.goto("/");
    const library = page.getByRole("region", { name: "Your library" });
    await library.getByRole("button").first().click();
    await expect(page.getByRole("button", { name: "Pause" }).first()).toBeVisible();
});

test("liking a song adds it to Liked Songs", async ({ page }) => {
    await page.goto("/search/?title=Neon");
    await expect(page.getByText("Neon Drift").first()).toBeVisible();
    await page.getByRole("button", { name: "Add to liked songs" }).first().click();
    await expect(page.getByRole("button", { name: "Remove from liked songs" }).first()).toBeVisible();
    await page.goto("/liked/");
    await expect(page.getByText("Neon Drift").first()).toBeVisible();
});

test("search filters by title", async ({ page }) => {
    await page.goto("/search/");
    await page.getByPlaceholder("What do you want to listen to?").fill("Low Tide");
    await expect(page).toHaveURL(/title=Low/);
    await expect(page.getByText("Low Tide Lounge").first()).toBeVisible();
    await expect(page.getByText("Morning Circuit")).toHaveCount(0);
});

test("mobile header buttons navigate", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await page.getByRole("button", { name: "Search", exact: true }).click();
    await expect(page).toHaveURL(/\/search/);
    await page.getByRole("button", { name: "Home", exact: true }).click();
    await expect(page.getByText("Newest Songs")).toBeVisible();
});

for (const [name, width, height] of [["mobile", 375, 812], ["tablet", 768, 1024], ["desktop", 1280, 800]] as const) {
    test(`screenshot ${name}`, async ({ page }) => {
        const errors = trackErrors(page);
        await page.setViewportSize({ width, height });
        await page.goto("/");
        await page.getByRole("button", { name: /^Play Neon Drift/ }).click();
        await expect(page.getByRole("button", { name: "Pause" }).first()).toBeVisible();
        await page.screenshot({ path: `../docs/screenshots/${name}.png` });
        expect(errors).toEqual([]);
    });
}
