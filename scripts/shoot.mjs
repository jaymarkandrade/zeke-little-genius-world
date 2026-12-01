// Screenshot a page of the running dev server (npm run dev on :3000).
// Usage: node scripts/shoot.mjs "/dev/gallery/?set=food" out.png [width] [height]
// Uses the installed Google Chrome (this PC can't run browsers from %LOCALAPPDATA%).
import { chromium } from "@playwright/test";
const [path = "/", out = "shot.png", w = "1400", h = "900"] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: +w, height: +h }, reducedMotion: "reduce" });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 300)));
await p.goto("http://localhost:3000" + path, { waitUntil: "networkidle" });
const gate = p.locator("[data-testid=start-gate][data-ready=yes]");
for (let i = 0; i < 20 && (await gate.count()) === 0; i++) await p.waitForTimeout(250);
if (await gate.count()) await gate.click().catch(() => {});
await p.waitForTimeout(1200);
await p.screenshot({ path: out, fullPage: true });
console.log(errors.length ? "ERRORS:\n" + errors.join("\n") : "no console errors", "->", out);
await b.close();
