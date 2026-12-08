import { expect, type Page } from "@playwright/test";
import { CATEGORIES } from "../src/data/categories";

export const READY = CATEGORIES.filter((c) => c.ready);
export const ALL_ROUTES = [
  "/",
  "/today/",
  "/rewards/",
  "/parents/",
  ...READY.map((c) => `/learn/${c.id}/`),
  ...READY.flatMap((c) => c.activities.map((a) => `/learn/${c.id}/${a.id}/`)),
];

/** Collect console errors, page errors and failed requests for a page. */
export function watch(page: Page) {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") problems.push(`console: ${m.text().slice(0, 300)}`);
  });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => {
    const u = r.url();
    // Prefetches cancelled by navigation / page close are normal.
    // (WebKit/Safari words it "Load request cancelled" — e.g. a voice clip stopped by the next tap.)
    const err = r.failure()?.errorText ?? "";
    if (err === "net::ERR_ABORTED" || err === "NS_BINDING_ABORTED" || /cancel/i.test(err)) return;
    if (!u.includes("favicon")) problems.push(`requestfailed: ${u} ${r.failure()?.errorText}`);
  });
  page.on("response", (r) => {
    if (r.status() >= 400 && !r.url().includes("favicon")) problems.push(`http ${r.status()}: ${r.url()}`);
  });
  return problems;
}

/** Open a page and tap through the "Tap to start" gate (unlocks audio). */
export async function open(page: Page, path: string) {
  await page.addInitScript(() => {
    // Silence real speech in tests but keep timing realistic & fast.
    // @ts-expect-error test hook
    window.__TEST__ = true;
    const fake = {
      speak: (u: SpeechSynthesisUtterance) => setTimeout(() => u.onend?.(new Event("end") as SpeechSynthesisEvent), 30),
      cancel: () => {},
      getVoices: () => [],
      addEventListener: () => {},
      removeEventListener: () => {},
    };
    Object.defineProperty(window, "speechSynthesis", { value: fake, configurable: true });
    if (!("SpeechSynthesisUtterance" in window)) {
      // @ts-expect-error minimal stand-in for browsers without Web Speech (headless Firefox)
      window.SpeechSynthesisUtterance = class {
        text: string;
        onend: ((e: Event) => void) | null = null;
        onerror: ((e: Event) => void) | null = null;
        constructor(t: string) {
          this.text = t;
        }
      };
    }
  });
  if (path.startsWith("/parents")) {
    // unlock once (as if the grown-up passed the gate), not on every load
    await page.goto("/rewards/");
    await page.evaluate(() => sessionStorage.setItem("zeke.parentUntil", String(Date.now() + 3_600_000)));
  }
  await page.goto(path);
  await tapStart(page);
}

/** Open the parent area (already unlocked) on a given tab. */
export async function openParents(page: Page, tab: "Progress" | "Family & voice" | "Settings" | "Data & backup" = "Progress") {
  await open(page, "/parents/");
  await page.getByRole("tab", { name: tab }).click();
}

export async function noHorizontalOverflow(page: Page) {
  const { sw, w } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, w: window.innerWidth }));
  expect(sw, `page is ${sw}px wide in a ${w}px viewport`).toBeLessThanOrEqual(w);
}

/** The start gate renders only after hydration (it is client-only), so a visible gate is interactive. */
export async function tapStart(page: Page) {
  const gate = page.locator("[data-testid=start-gate][data-ready=yes]");
  await gate.waitFor({ state: "visible", timeout: 20_000 });
  await expect(async () => {
    if (await gate.isVisible()) await gate.click({ timeout: 8000 });
    await expect(gate).toBeHidden({ timeout: 4000 });
  }).toPass({ timeout: 45_000 });
}
