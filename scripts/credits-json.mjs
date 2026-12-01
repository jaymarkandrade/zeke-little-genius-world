// Converts docs/AUDIO-CREDITS.md tables into src/data/audio-credits.json (shown on /parents/credits/).
import { readFileSync, writeFileSync } from "node:fs";
const md = readFileSync("docs/AUDIO-CREDITS.md", "utf8");
const out = [];
let group = "";
for (const line of md.split(/\r?\n/)) {
  const h = /^## (\w+) \(/.exec(line);
  if (h) group = h[1];
  if (!line.startsWith("|") || /^\|\s*(id|-)/.test(line)) continue;
  const cells = line.split("|").slice(1, -1).map((c) => c.trim());
  if (cells.length < 5 || !group) continue;
  const strip = (s) => s.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*]/g, "");
  const link = (s) => /\((https?:[^)]+)\)/.exec(s)?.[1] ?? "";
  out.push({ group, id: strip(cells[0]), title: strip(cells[1]), author: strip(cells[2]), license: strip(cells[3]), licenseUrl: link(cells[3]), source: link(cells[4]) || strip(cells[4]) });
}
writeFileSync("src/data/audio-credits.json", JSON.stringify(out, null, 1));
console.log("credits:", out.length);
