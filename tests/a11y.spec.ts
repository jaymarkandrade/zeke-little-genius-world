import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { open, READY } from "./helpers";

// axe-core WCAG 2.1 A/AA audit: home, every category hub, the parent dashboard,
// and one activity from each category.
const PAGES = ["/", "/today/", "/rewards/", "/parents/", ...READY.map((c) => `/learn/${c.id}/`), ...READY.map((c) => `/learn/${c.id}/${c.activities[0].id}/`)];

for (const path of PAGES) {
  test(`a11y ${path}`, async ({ page }) => {
    await open(page, path);
    await page.waitForTimeout(700);
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const issues = r.violations.map((v) => `${v.impact} ${v.id}: ${v.help} — ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
    expect(issues, issues.join("\n")).toEqual([]);
  });
}
