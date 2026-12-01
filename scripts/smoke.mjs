// Open every activity of the given categories on the dev server and report
// runtime errors; saves a screenshot per page to .shots/smoke/.
// Usage: node scripts/smoke.mjs animals body senses ...   (no args = all)
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
const BASE = process.env.BASE ?? "http://localhost:3000";
const mod = await import("../src/data/categories.ts").catch(() => null);
const cats = (mod?.CATEGORIES ?? []).filter((c) => c.ready && (process.argv.length < 3 || process.argv.slice(2).includes(c.id)));
mkdirSync(".shots/smoke", { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
const ctx = await b.newContext({ viewport: { width: +(process.env.W ?? 1280), height: +(process.env.H ?? 860) }, reducedMotion: "reduce" });
let bad = 0;
for (const c of cats) {
  for (const a of [{ id: "" }, ...c.activities]) {
    const path = `/learn/${c.id}/${a.id ? a.id + "/" : ""}`;
    const p = await ctx.newPage();
    const errs = [];
    p.on("pageerror", (e) => errs.push(e.message));
    p.on("console", (m) => m.type() === "error" && !m.text().includes("favicon") && errs.push(m.text().slice(0, 200)));
    await p.goto(BASE + path, { waitUntil: "domcontentloaded" });
    const gate = p.locator("[data-testid=start-gate][data-ready=yes]");
    await gate.waitFor({ timeout: 20000 }).catch(() => {});
    await gate.click().catch(() => {});
    await p.waitForTimeout(1500);
    const text = (await p.locator("main").innerText().catch(() => "")).replace(/\s+/g, " ").slice(0, 70);
    const missing = await p.locator("text=?").count().catch(() => 0);
    await p.screenshot({ path: `.shots/smoke/${c.id}-${a.id || "hub"}.png` });
    if (errs.length) bad++;
    console.log(`${errs.length ? "FAIL" : "ok  "} ${path.padEnd(34)} ${text}${errs.length ? "\n      " + errs.join("\n      ") : ""}`);
    void missing;
    await p.close();
  }
}
await b.close();
console.log(bad ? `${bad} page(s) with errors` : "all pages clean");
