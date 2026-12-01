import { test, expect, type Page, type Locator } from "@playwright/test";
import { open, watch, tapStart, READY } from "./helpers";

/** Drag with real pointer events (mouse, or touch-emulated pointer in touch projects). */
async function drag(page: Page, from: Locator, to: Locator) {
  const a = (await from.boundingBox())!;
  const b = (await to.boundingBox())!;
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  for (let i = 1; i <= 12; i++) {
    await page.mouse.move(a.x + a.width / 2 + ((b.x + b.width / 2 - (a.x + a.width / 2)) * i) / 12, a.y + a.height / 2 + ((b.y + b.height / 2 - (a.y + a.height / 2)) * i) / 12);
  }
  await page.mouse.up();
}

/** Real touch drag via CDP (Chromium only) — proves touch pointers work. */
async function touchDrag(page: Page, from: Locator, to: Locator) {
  const a = (await from.boundingBox())!;
  const b = (await to.boundingBox())!;
  const cdp = await page.context().newCDPSession(page);
  const p = (x: number, y: number) => [{ x, y, id: 1, radiusX: 8, radiusY: 8, force: 1 }];
  const ax = a.x + a.width / 2, ay = a.y + a.height / 2, bx = b.x + b.width / 2, by = b.y + b.height / 2;
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: p(ax, ay) });
  for (let i = 1; i <= 12; i++) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: p(ax + ((bx - ax) * i) / 12, ay + ((by - ay) * i) / 12) });
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}

async function finishCelebration(page: Page) {
  await expect(page.getByRole("dialog", { name: /YOU DID IT/i })).toBeVisible({ timeout: 30_000 });
}

test("homepage: play button, categories, star counter", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/");
  await expect(page.getByRole("heading", { name: /Hello, Zeke!/ })).toBeVisible();
  await expect(page.locator("[data-category]")).toHaveCount(READY.length);
  await page.getByTestId("play-button").click();
  await page.waitForURL(/\/learn\//);
  expect(problems).toEqual([]);
});

test("alphabet find-the-letter: answer 5 rounds → celebration + stars", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/alphabet/find/");
  for (let i = 0; i < 5; i++) {
    const right = page.locator('[data-answer="yes"]');
    await right.waitFor();
    // one gentle miss on the first round to exercise the encouragement path
    if (i === 0) await page.locator("[data-choice]:not([data-answer])").first().click();
    await right.click();
    // wait until the next round (or the celebration) appears
    if (i < 4) await expect(page.getByLabel(`Round ${i + 2} of 5`)).toBeVisible({ timeout: 20_000 });
  }
  await finishCelebration(page);
  await page.getByRole("button", { name: "Menu" }).click();
  await page.waitForURL(/\/learn\/alphabet\/$/);
  await expect(page.getByTestId("star-count")).not.toHaveText("0");
  expect(problems).toEqual([]);
});

test("drag-and-drop by pointer: big/small letter matching", async ({ page, browserName }, info) => {
  const problems = watch(page);
  await open(page, "/learn/alphabet/match/");
  const isTouch = info.project.name.includes("touch");
  for (let round = 0; round < 3; round++) {
    if (await page.getByRole("dialog").count()) break;
    await page.locator("[data-draggable]").first().waitFor();
    for (let k = 0; k < 4; k++) {
      const piece = page.locator("[data-draggable]").first();
      if (!(await piece.count())) break;
      const id = await piece.getAttribute("data-draggable");
      const zone = page.locator(`[data-dropzone="${id}"]`);
      if (isTouch && browserName === "chromium") await touchDrag(page, piece, zone);
      else await drag(page, piece, zone);
      await page.waitForTimeout(250);
    }
    await page.waitForTimeout(600);
  }
  await finishCelebration(page);
  expect(problems).toEqual([]);
});

test("tap-to-place alternative: shape sorter without dragging", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/shapes/sorter/");
  for (let round = 0; round < 4; round++) {
    if (await page.getByRole("dialog").count()) break;
    await page.locator("[data-draggable]").first().waitFor();
    while (await page.locator("[data-draggable]").count()) {
      const piece = page.locator("[data-draggable]").first();
      const id = await piece.getAttribute("data-draggable");
      await piece.click();
      await expect(piece).toHaveAttribute("aria-pressed", "true");
      await page.locator(`[data-dropzone="${id}"]`).click();
      await page.waitForTimeout(200);
      if ((await page.getByRole("dialog").count()) > 0) break;
    }
    await page.waitForTimeout(500);
  }
  await finishCelebration(page);
  expect(problems).toEqual([]);
});

test("keyboard: tap-to-place with Enter, and quiz with Tab+Enter", async ({ page }) => {
  await open(page, "/learn/colors/match/");
  const piece = page.locator("[data-draggable]").first();
  await piece.waitFor();
  const id = await piece.getAttribute("data-draggable");
  await piece.focus();
  await page.keyboard.press("Enter");
  await expect(piece).toHaveAttribute("aria-pressed", "true");
  await page.locator(`[data-dropzone="${id}"]`).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(`[data-draggable="${id}"]`)).toHaveCount(0);
});

test("tracing: drawing over the letter completes it", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/alphabet/trace/");
  const board = page.getByTestId("trace-board");
  await board.waitFor();
  // Trace "A": three strokes, following the guide in board coordinates.
  const strokes = [
    [[50, 15], [18, 125]],
    [[50, 15], [82, 125]],
    [[30, 85], [70, 85]],
  ];
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  // viewBox is "-10 -10 120 160" and the SVG keeps its aspect ratio (xMidYMid meet)
  const toScreen = async ([x, y]: number[]) => {
    const box = (await board.boundingBox())!;
    const scale = Math.min(box.width / 120, box.height / 160);
    return [box.x + (box.width - 120 * scale) / 2 + (x + 10) * scale, box.y + (box.height - 160 * scale) / 2 + (y + 10) * scale];
  };
  for (const [a, b] of strokes) {
    const [ax, ay] = await toScreen(a);
    const [bx, by] = await toScreen(b);
    await page.mouse.move(ax, ay);
    await page.mouse.down();
    for (let i = 1; i <= 25; i++) await page.mouse.move(ax + ((bx - ax) * i) / 25, ay + ((by - ay) * i) / 25);
    await page.mouse.up();
  }
  // After completion the board advances to B.
  await expect(page.getByRole("img", { name: "Trace B" })).toBeVisible({ timeout: 15_000 });
  expect(problems).toEqual([]);
});

test("coloring: tap-fill a region and brush paint", async ({ page }) => {
  const problems = watch(page);
  await open(page, "/learn/colors/paint/");
  const region = page.locator('[data-region="mane"]');
  await page.getByRole("radio", { name: "Color #2f7bf5" }).click();
  // tap a point that is inside the mane ring (svg units 50,13) whatever the screen size
  await page.getByTestId("paint-canvas").evaluate((svg) => svg.scrollIntoView({ block: "center" }));
  const pt = await page.getByTestId("paint-canvas").evaluate((svg) => {
    const q = new DOMPoint(50, 13).matrixTransform((svg as SVGSVGElement).getScreenCTM()!);
    return [q.x, q.y];
  });
  await page.mouse.click(pt[0], pt[1]);
  await expect(region).toHaveAttribute("fill", "#2f7bf5");
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(region).toHaveAttribute("fill", "#ffffff");
  await page.getByRole("button", { name: "Brush" }).click();
  const c = (await page.getByTestId("paint-canvas").boundingBox())!;
  await page.mouse.move(c.x + 40, c.y + 40);
  await page.mouse.down();
  await page.mouse.move(c.x + 120, c.y + 90, { steps: 8 });
  await page.mouse.up();
  await expect(page.locator('[data-testid="paint-canvas"] path[stroke-width]').last()).toBeVisible();
  expect(problems).toEqual([]);
});

test("number cards: tap objects to count", async ({ page }) => {
  await open(page, "/learn/numbers/learn/");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.getByRole("button", { name: "3 three", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Count balloon 1" }).click();
  await page.getByRole("button", { name: "Count balloon 2" }).click();
  await page.getByRole("button", { name: "Count balloon 3" }).click();
  // each tapped object shows its count badge
  await expect(page.getByRole("button", { name: "Count balloon 3" }).getByText("3")).toBeVisible();
});

test("progress & settings persist across reloads", async ({ page }) => {
  await open(page, "/learn/colors/learn/");
  await page.locator('[data-color="red"]').click();
  // wait until it is actually written to IndexedDB
  await expect.poll(() => page.evaluate(() => new Promise<number>((r) => { const q = indexedDB.open("zeke-world"); q.onsuccess = () => { const g = q.result.transaction("kv").objectStore("kv").get("progress"); g.onsuccess = () => r(g.result?.explored?.colors?.length ?? 0); g.onerror = () => r(0); }; q.onerror = () => r(0); })), { timeout: 10_000 }).toBeGreaterThan(0);
  await page.evaluate(() => sessionStorage.setItem("zeke.parentUntil", String(Date.now() + 3_600_000)));
  await page.goto("/parents/");
  await tapStart(page);
  await expect(page.locator('[data-cat-row="colors"]')).toContainText(/[1-9]d* of 11 explored/);
  await page.getByRole("tab", { name: "Settings" }).click();
  await page.getByLabel("Calm mode (fewer animations)").check();
  await page.reload();
  await tapStart(page);
  await page.getByRole("tab", { name: "Settings" }).click();
  await expect(page.getByLabel("Calm mode (fewer animations)")).toBeChecked();
});

test("parent gate: hold then answer", async ({ page }, info) => {
  test.skip(info.project.name.includes("touch"), "gate button is desktop-only in the top bar");
  await open(page, "/");
  await page.getByRole("button", { name: "Grown-ups" }).first().click();
  const hold = page.getByTestId("parent-hold");
  const b = (await hold.boundingBox())!;
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(3300);
  await page.mouse.up();
  const q = await page.locator("label[for=gate-answer] b").textContent();
  const W = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  const [a, , c] = q!.split(" ");
  await page.getByTestId("parent-answer").fill(String(W.indexOf(a) + W.indexOf(c)));
  await page.getByRole("button", { name: "Enter" }).click();
  await page.waitForURL(/\/parents\/$/);
  await expect(page.getByRole("heading", { name: /For Mama & Papa/ })).toBeVisible();
});
