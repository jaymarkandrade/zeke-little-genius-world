// Serves out/ with the production CSP headers and reports CSP violations.
import http from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { chromium } from "@playwright/test";
const cfg = JSON.parse(readFileSync("vercel.json", "utf8"));
const headers = Object.fromEntries(cfg.headers[0].headers.map((h) => [h.key, h.value]));
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".txt": "text/plain", ".webmanifest": "application/manifest+json" };
const srv = http.createServer((req, res) => {
  let p = join("out", decodeURIComponent(req.url.split("?")[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
  if (!existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { ...headers, "Content-Type": MIME[extname(p)] ?? "application/octet-stream" });
  res.end(readFileSync(p));
}).listen(3200);
const b = await chromium.launch({ channel: "chrome" });
const ctx = await b.newContext();
const p = await ctx.newPage();
const bad = [];
p.on("console", (m) => /Content Security Policy|Refused to/.test(m.text()) && bad.push(m.text().slice(0, 200)));
p.on("pageerror", (e) => bad.push("pageerror " + e.message));
for (const u of ["/", "/learn/alphabet/flashcards/", "/learn/vehicles/explore/", "/learn/colors/paint/", "/parents/"]) {
  await p.goto("http://localhost:3200" + u);
  await p.locator("[data-testid=start-gate][data-ready=yes]").click({ timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(1500);
}
await p.goto("http://localhost:3200/learn/animals/learn/");
await p.locator("[data-testid=start-gate][data-ready=yes]").click();
await p.locator('[data-item="cow"]').click();
await p.waitForTimeout(3000);
console.log(bad.length ? "CSP PROBLEMS:\n" + [...new Set(bad)].join("\n") : "CSP OK: no violations");
await b.close();
srv.close();
