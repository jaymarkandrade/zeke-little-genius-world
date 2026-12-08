// Lists source files that nothing imports, and named exports that are never used
// anywhere else. A maintenance helper: run before a cleanup, then check each hit by hand.
// Usage: node scripts/find-unused.mjs
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|mjs)$/.test(f)) files.push(p);
  }
})("src");
const rel = (p) => relative("src", p).split(sep).join("/").replace(/\.(tsx?|mjs)$/, "").replace(/\/index$/, "");
const src = Object.fromEntries(files.map((f) => [f, readFileSync(f, "utf8")]));
const everything = Object.values(src).join("\n") + "\n" + readdirSync("tests").map((f) => readFileSync(join("tests", f), "utf8")).join("\n");

// 1) files never imported (routes under src/app are entry points)
const unusedFiles = files.filter((f) => {
  const r = rel(f);
  if (r.startsWith("app/")) return false;
  const pats = [`@/${r}"`, `@/${r}'`];
  const base = r.split("/").pop();
  return !pats.some((p) => everything.includes(p)) && !Object.entries(src).some(([g, s]) => g !== f && new RegExp(`from ["']\\.{1,2}/(?:[\\w-]+/)*${base}["']`).test(s) || (g !== f && s.includes(`import("./${base}")`)) || (g !== f && s.includes(`import("@/${r}")`)));
});

// 2) exported names used in no other file
const unusedExports = [];
for (const [f, s] of Object.entries(src)) {
  if (rel(f).startsWith("app/")) continue;
  for (const m of s.matchAll(/export (?:async )?(?:const|function|class|interface|type) (\w+)/g)) {
    const name = m[1];
    const used = Object.entries(src).some(([g, t]) => g !== f && new RegExp(`\\b${name}\\b`).test(t));
    // illustrations are looked up by id string from data files
    const byId = rel(f).startsWith("illustrations/") && new RegExp(`["']${name}["']`).test(everything);
    if (!used && !byId) unusedExports.push(`${rel(f)}: ${name}`);
  }
}
console.log("Files nothing imports:\n  " + (unusedFiles.map(rel).join("\n  ") || "(none)"));
console.log("Exports used nowhere else:\n  " + (unusedExports.join("\n  ") || "(none)"));
