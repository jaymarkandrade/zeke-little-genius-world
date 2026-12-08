// Post-build step for the static export in out/:
//  1. Next 16 requests route payloads as flat names like
//     /rewards/__next.rewards.__PAGE__.txt but writes them nested as
//     /rewards/__next.rewards/__PAGE__.txt. Write flat copies so any plain static
//     host (and offline mode) can serve them.
//  2. List every file so the service worker can cache the whole app offline.
//  3. Stamp the service worker with a build version.
import { readdirSync, statSync, writeFileSync, readFileSync, copyFileSync, existsSync } from "node:fs";
import { join, relative, sep, dirname, basename } from "node:path";

const OUT = "out";
// Same sub-folder the site was built for (see next.config.ts), e.g. /zeke-little-genius-world
const BASE = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

const all = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else all.push(p);
  }
})(OUT);

// 1. flatten __next.* segment payloads
let flattened = 0;
for (const p of all) {
  const parts = relative(OUT, p).split(sep);
  const i = parts.findIndex((s) => s.startsWith("__next.") && s !== basename(p));
  if (i < 0 || parts[i] === parts[parts.length - 1]) continue;
  const routeDir = join(OUT, ...parts.slice(0, i));
  const flat = join(routeDir, parts.slice(i).join("."));
  if (!existsSync(flat)) {
    copyFileSync(p, flat);
    flattened++;
  }
}

// 2. precache list (re-walk to include the flat copies)
const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else files.push("/" + relative(OUT, p).split(sep).join("/"));
  }
})(OUT);
const urls = files
  .filter((f) => f !== "/sw.js" && f !== "/_headers" && f !== "/.nojekyll")
  .filter((f) => !/\/__next\.[^/]+\/.+/.test(f)) // nested originals (flat copies are cached instead)
  .map((f) => (f.endsWith("/index.html") ? f.slice(0, -"index.html".length) : f));
if (!urls.includes("/precache.json")) urls.push("/precache.json");
writeFileSync(join(OUT, "precache.json"), JSON.stringify(urls.map((u) => BASE + u)));

// 3. version stamp
const version = Date.now().toString(36);
const swPath = join(OUT, "sw.js");
writeFileSync(swPath, readFileSync(swPath, "utf8").replace("__BUILD_ID__", version));
console.log(`postbuild${BASE ? " (" + BASE + ")" : ""}: flattened ${flattened} payloads, precache ${urls.length} files, version ${version}`);
void dirname;
