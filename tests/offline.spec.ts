import { test, expect } from "@playwright/test";
import { tapStart } from "./helpers";

// Real offline check on the production build: the service worker must cache
// every file, after which the app (including games loaded later) works with
// the network switched off.
test("whole app works offline after the first visit", async ({ page, context }) => {
  test.setTimeout(420_000);
  const t0 = Date.now();
  const step = (s: string) => console.log(`[${Math.round((Date.now() - t0) / 1000)}s] ${s}`);
  await page.goto("/");
  await tapStart(page);
  // wait until the SW controls the page and every precache file is cached
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect
    .poll(
      () =>
        page.evaluate(async () => {
          const files: string[] = await (await fetch("/precache.json")).json();
          const names = (await caches.keys()).filter((k) => k.startsWith("zeke-"));
          if (!names.length) return files.length;
          const c = await caches.open(names.sort().pop()!);
          const have = new Set((await c.keys()).map((r) => new URL(r.url).pathname));
          return files.filter((f) => !have.has(f)).length;
        }),
      { timeout: 180_000, intervals: [2000] },
    )
    .toBe(0);
  step("all files cached");
  await page.reload();
  await page.evaluate(() => navigator.serviceWorker.controller !== null);

  await context.setOffline(true);

  // home loads and says it works offline
  await page.goto("/");
  await tapStart(page);
  await expect(page.getByRole("heading", { name: /Hello, Zeke!/ })).toBeVisible();
  await expect(page.getByTestId("offline-badge")).toContainText(/offline/i);
  step("home offline ok");

  // open games from different categories (their code chunks were never loaded online)
  for (const [path, check] of [
    ["/learn/vehicles/explore/", '[data-item="car"]'],
    ["/learn/my-name/learn/", '[data-letter="0"]'],
    ["/learn/patterns/colors/", '[data-answer="yes"]'],
    ["/learn/family/learn/", '[data-person="mama"]'],
  ] as const) {
    await page.goto(path);
    await tapStart(page);
    await expect(page.locator(check).first()).toBeVisible({ timeout: 20_000 });
    step(`offline ok ${path}`);
  }
  // client-side navigation offline
  await page.locator('a[aria-label="Home"]').first().click({ timeout: 20_000 });
  await page.locator('[data-category="animals"]').click({ timeout: 20_000 });
  await expect(page.getByRole("heading", { name: "Animals & Sounds" })).toBeVisible({ timeout: 20_000 });
  step("client-side navigation offline ok");
  // a real sound file is served from the cache
  const ok = await page.evaluate(async () => (await fetch("/audio/animals/cow.mp3")).ok);
  expect(ok).toBe(true);
  await context.setOffline(false);
});

test("parent area reports offline readiness truthfully", async ({ page }) => {
  test.setTimeout(240_000);
  await page.goto("/rewards/");
  await page.evaluate(() => sessionStorage.setItem("zeke.parentUntil", String(Date.now() + 3_600_000)));
  await page.goto("/parents/");
  await tapStart(page);
  // let the service worker finish its first install
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForTimeout(20_000);
  await page.getByRole("tab", { name: "Data & backup" }).click();
  const box = page.getByTestId("offline-status");
  await expect(box).toBeVisible();
  // either already ready, or the download button finishes the job
  if (!(await box.getByText("Ready to play offline").count())) {
    const btn = page.getByTestId("download-all");
    if (await btn.count()) await btn.click();
  }
  await expect(box).toContainText("Ready to play offline", { timeout: 180_000 });
  await expect(box).toContainText(/(\d+) of \1 files saved/);
});
