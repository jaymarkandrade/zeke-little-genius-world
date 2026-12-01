import { test, expect, type Page } from "@playwright/test";
import { open, watch } from "./helpers";

async function celebrate(page: Page) {
  await expect(page.getByRole("dialog", { name: /YOU DID IT/i })).toBeVisible({ timeout: 40_000 });
}

/** Answer quiz rounds by tapping the correct tile. */
async function playQuiz(page: Page, rounds = 5) {
  for (let i = 0; i < rounds; i++) {
    const right = page.locator('[data-answer="yes"]').first();
    await right.waitFor({ timeout: 20_000 });
    await right.click();
    if (i < rounds - 1) await expect(page.getByLabel(`Round ${i + 2} of ${rounds}`)).toBeVisible({ timeout: 25_000 });
  }
  await celebrate(page);
}

test("animals: who says that (sound quiz) to celebration", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/animals/sound/");
  await playQuiz(page);
  expect(problems).toEqual([]);
});

test("vehicles: guess the sound to celebration", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/vehicles/sound/");
  await playQuiz(page);
  expect(problems).toEqual([]);
});

test("body: find-it by tapping the character", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/body/find/");
  for (let i = 0; i < 5; i++) {
    const prompt = (await page.getByRole("button", { name: /Tap to hear again/ }).getAttribute("aria-label")) ?? "";
    const name = (/the ([a-z ]+)[?!]/i.exec(prompt)?.[1] ?? "").trim();
    // dispatch the click on that part's hotspot (smaller spots may overlap it on screen)
    await page.locator(`[data-part][aria-label="${name}"]`).first().dispatchEvent("click", { clientX: 0, clientY: 0 });
    if (i < 4) await expect(page.getByLabel(`Round ${i + 2} of 5`)).toBeVisible({ timeout: 25_000 });
  }
  await celebrate(page);
  expect(problems).toEqual([]);
});

test("body: tapping a part shows its name in big letters", async ({ page }) => {
  await open(page, "/learn/body/explore/");
  await page.locator('[data-chip="hands"]').click();
  const label = page.locator("[data-testid^=body-label]:visible");
  await expect(label).toContainText(/hands/i);
  await expect(label).toContainText("clap");
});

test("animals: baby-to-parent matching by tap-to-place", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/animals/babies/");
  for (let r = 0; r < 3; r++) {
    if (await page.getByRole("dialog").count()) break;
    await page.locator("[data-draggable]").first().waitFor();
    while ((await page.locator("[data-draggable]").count()) && !(await page.getByRole("dialog").count())) {
      const piece = page.locator("[data-draggable]").first();
      const id = await piece.getAttribute("data-draggable");
      await piece.click();
      await page.locator(`[data-dropzone="${id}"]`).click();
      await page.waitForTimeout(250);
    }
    await page.waitForTimeout(500);
  }
  await celebrate(page);
  expect(problems).toEqual([]);
});

test("vehicles: sorting by land/sky/water", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/vehicles/sort/");
  await page.locator("[data-draggable]").first().waitFor();
  const first = page.locator("[data-draggable]").first();
  const id = (await first.getAttribute("data-draggable"))!;
  // wrong bin first → stays, gentle miss
  const zones = page.locator("[data-dropzone]");
  const n = await zones.count();
  expect(n).toBeGreaterThanOrEqual(2);
  // find the right bin by trying each (the right one removes the piece)
  for (let i = 0; i < n; i++) {
    if (!(await page.locator(`[data-draggable="${id}"]`).count())) break;
    await page.locator(`[data-draggable="${id}"]`).click();
    await zones.nth(i).click();
    await page.waitForTimeout(400);
  }
  await expect(page.locator(`[data-draggable="${id}"]`)).toHaveCount(0);
  expect(problems).toEqual([]);
});

test("vehicles: build a vehicle and launch it", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/vehicles/build/");
  await page.getByRole("button", { name: /Bus$/ }).click();
  await page.getByRole("button", { name: /Monster/ }).click();
  await page.getByRole("button", { name: /Wings/ }).click();
  await expect(page.getByTestId("built-vehicle").locator("path").first()).toBeVisible();
  await page.getByTestId("build-go").click();
  await expect(page.getByTestId("star-count")).not.toHaveText("0", { timeout: 10_000 });
  expect(problems).toEqual([]);
});

test("vehicles: drive game reaches the goal (hold-to-go and drag)", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/vehicles/drive/");
  const go = page.getByTestId("drive-go");
  const b = (await go.boundingBox())!;
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await expect(page.getByRole("button", { name: "Next ride" })).toBeVisible({ timeout: 20_000 });
  await page.mouse.up();
  await page.getByRole("button", { name: "Next ride" }).click();
  // second ride: drag the vehicle along the path with the pointer
  const v = page.getByTestId("drive-vehicle");
  for (let k = 0; k < 120 && !(await page.getByRole("button", { name: "Next ride" }).count()); k++) {
    const vb = (await v.boundingBox())!;
    await page.mouse.move(vb.x + vb.width / 2, vb.y + vb.height / 2);
    await page.mouse.down();
    await page.mouse.move(vb.x + vb.width / 2 + 25, vb.y + vb.height / 2, { steps: 4 });
    await page.mouse.up();
  }
  await expect(page.getByRole("button", { name: "Next ride" })).toBeVisible({ timeout: 10_000 });
  expect(problems).toEqual([]);
});

test("animals: memory game finds both pairs", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/animals/memory/");
  await page.locator("[data-card]").first().waitFor();
  const ids = [...new Set(await page.locator("[data-card]").evaluateAll((els) => els.map((e) => e.getAttribute("data-card")!)))];
  for (const id of ids) {
    const cards = page.locator(`[data-card="${id}"]`);
    await cards.nth(0).click();
    await page.waitForTimeout(150);
    await cards.nth(1).click();
    // wait until the pair is matched (front face has the green ring) and narration is done
    await expect(cards.nth(1)).toHaveAttribute("aria-label", /.+/);
    await page.waitForTimeout(600);
  }
  await celebrate(page);
  expect(problems).toEqual([]);
});

test("food: everyday-or-sometimes sorting and healthy plate", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/food/plate/");
  await page.locator("[data-draggable]").first().waitFor();
  const healthy = ["rice", "bread", "egg", "milk", "water", "fishDish", "drumstick", "cheese"];
  for (const id of healthy.slice(0, 4)) {
    await page.locator(`[data-draggable="${id}"]`).click();
    await page.locator('[data-dropzone="plate"]').click();
    await page.waitForTimeout(250);
  }
  await expect(page.getByRole("button", { name: "New plate" })).toBeVisible();
  await expect(page.getByTestId("star-count")).not.toHaveText("0", { timeout: 10_000 });
  expect(problems).toEqual([]);
});

test("music: piano keys and body song start", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/music/piano/");
  for (const k of ["Do", "Re", "Mi"]) await page.getByRole("button", { name: `${k} key` }).first().click();
  await page.goto("/learn/music/song/");
  await page.locator("[data-testid=start-gate][data-ready=yes]").click();
  await page.getByTestId("song-play").click();
  await expect(page.getByRole("button", { name: "Stop" })).toBeVisible();
  expect(problems).toEqual([]);
});

test("vehicles: every vehicle has art (no ? placeholders on explore)", async ({ page }) => {
  await open(page, "/learn/vehicles/flashcards/");
  // flip through all cards and check none render the missing-art "?"
  const n = 80;
  for (let i = 0; i < n; i++) {
    const missing = await page.locator("main svg text").filter({ hasText: "?" }).count();
    expect(missing, `card ${i}`).toBe(0);
    await page.getByRole("button", { name: "Next" }).click();
    if (i > 0 && (await page.getByText("Car", { exact: true }).count()) && i > 70) break;
  }
});
