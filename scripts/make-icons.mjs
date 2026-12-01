// Renders public/icons/icon.svg to PNG icons using the installed Playwright Chromium.
// Run: node scripts/make-icons.mjs
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
const svg = readFileSync("public/icons/icon.svg", "utf8");
const browser = await chromium.launch();
const page = await browser.newPage();
const jobs = [
  ["icon-192.png", 192, 0],
  ["icon-512.png", 512, 0],
  ["apple-touch-icon.png", 180, 0],
  ["icon-maskable-512.png", 512, 0.1],
];
for (const [name, size, pad] of jobs) {
  await page.setViewportSize({ width: size, height: size });
  const inset = Math.round(size * pad);
  await page.setContent(`<html><body style="margin:0;background:${pad ? "#ffe7a8" : "transparent"}"><div style="padding:${inset}px;width:${size - 2 * inset}px;height:${size - 2 * inset}px">${svg.replace("<svg", `<svg width="${size - 2 * inset}" height="${size - 2 * inset}"`)}</div></body></html>`);
  await page.screenshot({ path: `public/icons/${name}`, omitBackground: !pad, clip: { x: 0, y: 0, width: size, height: size } });
  console.log("wrote", name);
}
await browser.close();
