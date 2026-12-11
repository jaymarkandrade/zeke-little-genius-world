import { test, expect, type Page } from "@playwright/test";
import { open, openParents, watch } from "./helpers";
import path from "node:path";

async function celebrate(page: Page) {
  await expect(page.getByRole("dialog", { name: /YOU DID IT/i })).toBeVisible({ timeout: 40_000 });
}
async function playQuiz(page: Page, rounds = 5) {
  for (let i = 0; i < rounds; i++) {
    const right = page.locator('[data-answer="yes"]').first();
    await right.waitFor({ timeout: 20_000 });
    await right.click();
    if (i < rounds - 1) await expect(page.getByLabel(`Round ${i + 2} of ${rounds}`)).toBeVisible({ timeout: 25_000 });
  }
  await celebrate(page);
}

test("my name: tap Z E K E letters completes and earns stars", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/my-name/learn/");
  for (let i = 0; i < 4; i++) await page.locator(`[data-letter="${i}"]`).click();
  await expect(page.getByTestId("star-count")).not.toHaveText("0", { timeout: 15_000 });
  expect(problems).toEqual([]);
});

test("my name: spell ZEKE by tapping letters into place", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/my-name/spell/");
  for (let r = 0; r < 4; r++) {
    if (await page.getByRole("dialog").count()) break;
    await page.locator("[data-draggable]").first().waitFor();
    // place pieces in order: slot k accepts letter k
    for (let k = 0; k < 4; k++) {
      const slot = page.locator(`[data-dropzone="slot-${k}"]`);
      const piece = page.locator(`[data-draggable$="-${k}"]`);
      if (!(await piece.count())) continue;
      await piece.click();
      await slot.click();
      await page.waitForTimeout(200);
    }
    await page.waitForTimeout(800);
  }
  await celebrate(page);
  expect(problems).toEqual([]);
});

test("my name: find ZEKE among other names", async ({ page }) => {
  await open(page, "/learn/my-name/find/");
  await playQuiz(page);
});

test("my name: full name shows every part spelled correctly", async ({ page }) => {
  await open(page, "/learn/my-name/full/");
  for (const w of ["AKIO", "YZEKIEL", "G", "ANDRADE"]) await expect(page.locator(`[data-word="${w}"]`)).toBeVisible();
  await expect(page.locator("main")).toContainText("AKIO");
  await expect(page.locator("main")).toContainText("YZEKIEL");
  await expect(page.locator("main")).toContainText("G.");
  await expect(page.locator("main")).toContainText("ANDRADE");
  await expect(page.locator("main")).not.toContainText(/middle name/i);
  await expect(page.locator(`[data-word="YZEKIEL"]`)).toContainText(/first name/i);
});

test("family: Mama, Zeke, Papa with full names", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/family/learn/");
  const cases: [string, string][] = [
    ["mama", "Charmaine G. Andrade"],
    ["zeke", "Akio Yzekiel G. Andrade"],
    ["papa", "Jay Mark B. Andrade"],
  ];
  for (const [who, full] of cases) {
    await page.locator(`[data-person="${who}"]`).click();
    await expect(page.getByTestId("family-full-name")).toContainText(full);
  }
  await expect(page.locator("main")).not.toContainText(/mommy|daddy/i);
  expect(problems).toEqual([]);
});

test("family: find Mama quiz to celebration", async ({ page }) => {
  await open(page, "/learn/family/mama/");
  await playQuiz(page);
});

test("family: who am I quiz to celebration", async ({ page }) => {
  await open(page, "/learn/family/who/");
  await playQuiz(page);
});

test("parents: upload a portrait photo, it replaces the cartoon, and persists", async ({ page }) => {
  await openParents(page, "Family & voice");
  await page.getByTestId("portrait-mama").setInputFiles(path.join("public", "icons", "icon-512.png"));
  await expect(page.locator("main img").first()).toBeVisible({ timeout: 10_000 });
  await page.goto("/learn/family/learn/");
  await page.locator("[data-testid=start-gate][data-ready=yes]").click();
  await expect(page.locator('[data-person="mama"] img')).toBeVisible({ timeout: 10_000 });
  await expect(page.locator('[data-person="papa"] img')).toHaveCount(0);
});

test("parents: album photos show in My Family Album", async ({ page }) => {
  await openParents(page, "Family & voice");
  await page.getByTestId("album-input").setInputFiles([path.join("public", "icons", "icon-192.png"), path.join("public", "icons", "icon-512.png")]);
  await expect(page.getByText("2 photos")).toBeVisible({ timeout: 10_000 });
  await page.goto("/learn/family/album/");
  await page.locator("[data-testid=start-gate][data-ready=yes]").click();
  await expect(page.locator("main img")).toBeVisible({ timeout: 10_000 });
});

test("parents: pronunciation can be changed and is kept", async ({ page }) => {
  await openParents(page, "Family & voice");
  const input = page.getByLabel("Yzekiel", { exact: true });
  await input.fill("Ee-zeh-kyel");
  await page.reload();
  await page.locator("[data-testid=start-gate][data-ready=yes]").click();
  await page.getByRole("tab", { name: "Family & voice" }).click();
  await expect(page.getByLabel("Yzekiel", { exact: true })).toHaveValue("Ee-zeh-kyel");
});
