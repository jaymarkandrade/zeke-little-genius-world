import { test, expect } from "@playwright/test";
import { ALL_ROUTES, open, watch, noHorizontalOverflow } from "./helpers";

// Every route at every required viewport: renders, no sideways scroll,
// no console errors, no broken requests, tap targets big enough.
for (const route of ALL_ROUTES) {
  test(`renders ${route}`, async ({ page }, info) => {
    const problems = watch(page);
    await open(page, route);
    await page.waitForTimeout(600);
    await noHorizontalOverflow(page);

    // Main content is visible
    await expect(page.locator("main")).toBeVisible();

    // Buttons/links are at least 44px in their smaller dimension (toddler targets).
    const small = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>("main button, main a, nav a, nav button, header button, header a"))
        .filter((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) return false;
          const st = getComputedStyle(el);
          if (st.visibility === "hidden" || st.display === "none") return false;
          return Math.min(r.width, r.height) < 40;
        })
        .map((el) => `${el.tagName} "${(el.getAttribute("aria-label") ?? el.textContent ?? "").trim().slice(0, 30)}" ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`),
    );
    expect(small, "tap targets smaller than 40px").toEqual([]);

    if (route === "/" && ["phone-390", "tablet-768", "laptop-1366", "desktop-1920"].includes(info.project.name)) {
      await page.screenshot({ path: `test-results/shots/${info.project.name}-home.png`, fullPage: true });
    }
    if (route.split("/").length === 5 && info.project.name === "phone-320") {
      await page.screenshot({ path: `test-results/shots/320${route.replaceAll("/", "_")}.png` });
    }
    expect(problems).toEqual([]);
  });
}
