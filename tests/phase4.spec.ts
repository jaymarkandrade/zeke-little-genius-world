import { test, expect, type Page } from "@playwright/test";
import { open, watch } from "./helpers";

async function celebrate(page: Page) {
  await expect(page.getByRole("dialog", { name: /YOU DID IT/i })).toBeVisible({ timeout: 40_000 });
}
async function playQuiz(page: Page, rounds = 5) {
  for (let i = 0; i < rounds; i++) {
    const right = page.locator('[data-answer="yes"]').first();
    await right.waitFor({ timeout: 25_000 });
    await right.click();
    if (i < rounds - 1) await expect(page.getByLabel(`Round ${i + 2} of ${rounds}`)).toBeVisible({ timeout: 25_000 });
  }
  await celebrate(page);
}
/** Place every draggable on its matching zone by tap-to-place. */
async function placeAll(page: Page, zoneFor: (id: string) => string, rounds: number) {
  for (let r = 0; r < rounds; r++) {
    if (await page.getByRole("dialog").count()) break;
    await page.locator("[data-draggable]").first().waitFor({ timeout: 20_000 });
    while ((await page.locator("[data-draggable]").count()) && !(await page.getByRole("dialog").count())) {
      const piece = page.locator("[data-draggable]").first();
      const id = (await piece.getAttribute("data-draggable"))!;
      await piece.click();
      await page.locator(`[data-dropzone="${zoneFor(id)}"]`).click();
      await page.waitForTimeout(250);
    }
    await page.waitForTimeout(700);
  }
  await celebrate(page);
}

for (const [path, name] of [
  ["/learn/puzzles/different/", "find the different one"],
  ["/learn/puzzles/size/", "big or small"],
  ["/learn/puzzles/more/", "more or less"],
  ["/learn/puzzles/follow/", "follow the instructions"],
  ["/learn/patterns/colors/", "color patterns"],
  ["/learn/patterns/shapes/", "shape patterns"],
  ["/learn/patterns/pictures/", "picture patterns"],
  ["/learn/patterns/sound/", "sound patterns"],
  ["/learn/patterns/size/", "small bigger biggest"],
]) {
  test(`${name}: 5 rounds to celebration`, async ({ page }) => {
    const problems = watch(page);
    await open(page, path);
    await playQuiz(page);
    expect(problems).toEqual([]);
  });
}

test("picture puzzle: place both pieces, wrong spot bounces back", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/puzzles/picture/");
  await page.locator("[data-draggable]").first().waitFor();
  const n = await page.locator("[data-draggable]").count();
  // try the wrong place first
  const first = page.locator("[data-draggable]").first();
  const id = (await first.getAttribute("data-draggable"))!;
  const wrong = `z${(Number(id.slice(1)) + 1) % n}`;
  await first.click();
  await page.locator(`[data-dropzone="${wrong}"]`).click();
  await expect(page.locator(`[data-draggable="${id}"]`)).toHaveCount(1);
  for (let k = 0; k < n; k++) {
    const p = page.locator("[data-draggable]").first();
    if (!(await p.count())) break;
    const pid = (await p.getAttribute("data-draggable"))!;
    await p.click();
    await page.locator(`[data-dropzone="z${pid.slice(1)}"]`).click();
    await page.waitForTimeout(200);
  }
  await celebrate(page);
  expect(problems).toEqual([]);
});

test("shadow match by tap-to-place", async ({ page }) => {
  await open(page, "/learn/puzzles/shadow/");
  await placeAll(page, (id) => id, 3);
});

test("matching: what goes together", async ({ page }) => {
  await open(page, "/learn/matching/together/");
  await placeAll(page, (id) => id, 3);
});

test("matching: sorting baskets (find the right basket)", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/matching/sort/");
  await page.locator("[data-draggable]").first().waitFor();
  const before = await page.locator("[data-draggable]").count();
  const zones = page.locator("[data-dropzone]");
  const piece = page.locator("[data-draggable]").first();
  const id = (await piece.getAttribute("data-draggable"))!;
  for (let z = 0; z < (await zones.count()); z++) {
    if (!(await page.locator(`[data-draggable="${id}"]`).count())) break;
    await page.locator(`[data-draggable="${id}"]`).click();
    await zones.nth(z).click();
    await page.waitForTimeout(400);
  }
  await expect(page.locator("[data-draggable]")).toHaveCount(before - 1);
  expect(problems).toEqual([]);
});

test("what's missing: shows, hides, then asks", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/memory/missing/");
  await expect(page.getByText("Look carefully!").first()).toBeVisible();
  await playQuiz(page);
  expect(problems).toEqual([]);
});

test("memory: vehicle pairs", async ({ page }) => {
  await open(page, "/learn/memory/vehicles/");
  await page.locator("[data-card]").first().waitFor();
  const ids = [...new Set(await page.locator("[data-card]").evaluateAll((els) => els.map((e) => e.getAttribute("data-card")!)))];
  for (const id of ids) {
    const cards = page.locator(`[data-card="${id}"]`);
    await cards.nth(0).click();
    await page.waitForTimeout(150);
    await cards.nth(1).click();
    await page.waitForTimeout(600);
  }
  await celebrate(page);
});

test("no category is 'coming soon' anymore", async ({ page }) => {
  await open(page, "/");
  await expect(page.locator("[data-category]")).toHaveCount(20);
  await expect(page.getByText("Coming soon")).toHaveCount(0);
});
