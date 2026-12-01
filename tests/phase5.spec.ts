import { test, expect } from "@playwright/test";
import { open, openParents, tapStart, watch } from "./helpers";
import { readFileSync } from "node:fs";

test("typing /parents/ directly shows the parent gate, not the dashboard", async ({ page }) => {
  await page.goto("/parents/");
  await tapStart(page);
  await expect(page.getByRole("dialog", { name: "Grown-ups only" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /For Mama & Papa/ })).toHaveCount(0);
  await page.getByRole("button", { name: "Close" }).click();
  await page.waitForURL(/\/$/);
});

test("dashboard reflects play: explored items, games finished, recent achievement", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/colors/find/");
  for (let i = 0; i < 5; i++) {
    await page.locator('[data-answer="yes"]').first().click();
    if (i < 4) await expect(page.getByLabel(`Round ${i + 2} of 5`)).toBeVisible({ timeout: 25_000 });
  }
  await expect(page.getByRole("dialog", { name: /YOU DID IT/i })).toBeVisible({ timeout: 30_000 });
  await page.waitForTimeout(800);
  await page.evaluate(() => sessionStorage.setItem("zeke.parentUntil", String(Date.now() + 3_600_000)));
  await page.goto("/parents/");
  await tapStart(page);
  await expect(page.locator('[data-cat-row="colors"]')).toContainText(/[1-9]\d* of 11 explored/);
  await expect(page.getByText(/Finished Find the Color/)).toBeVisible();
  await expect(page.getByTestId("stat-games")).toHaveText(/^1/);
  // chart table view
  await page.getByRole("button", { name: "Show table" }).click();
  await expect(page.locator("table tbody tr")).toHaveCount(14);
  expect(problems).toEqual([]);
});

test("backup and restore round-trip", async ({ page }) => {
  // make some progress
  await open(page, "/learn/animals/learn/");
  await page.locator('[data-item="cow"]').click();
  await page.waitForTimeout(1200);
  await openParents(page, "Data & backup");
  const [dl] = await Promise.all([page.waitForEvent("download"), page.getByTestId("backup").click()]);
  const path = await dl.path();
  const json = JSON.parse(readFileSync(path!, "utf8"));
  expect(json.app).toBe("zekes-little-genius-world");
  expect(json.progress.explored.animals).toContain("cow");
  // wipe progress, then restore
  page.on("dialog", (d) => void d.accept());
  await page.getByRole("button", { name: "Reset progress" }).click();
  await page.waitForTimeout(500);
  await page.getByTestId("restore-input").setInputFiles(path!);
  await expect(page.getByText("Backup restored.")).toBeVisible();
  await page.getByRole("tab", { name: "Progress" }).click();
  await expect(page.locator('[data-cat-row="animals"]')).toContainText(/[1-9]\d* of 38 explored/);
});

test("restore rejects a file that is not a backup", async ({ page }) => {
  await openParents(page, "Data & backup");
  page.on("dialog", (d) => void d.accept());
  await page.getByTestId("restore-input").setInputFiles({ name: "x.json", mimeType: "application/json", buffer: Buffer.from('{"hello":1}') });
  await expect(page.getByText("That file is not a backup from this app.")).toBeVisible();
});

test("lock button leaves and re-locks the parent area", async ({ page }) => {
  await openParents(page);
  await page.getByRole("button", { name: "Lock the parent area" }).click();
  await page.waitForURL(/\/$/);
  await page.goto("/parents/");
  await tapStart(page);
  await expect(page.getByRole("dialog", { name: "Grown-ups only" })).toBeVisible();
});
