// Collect every line the teacher voice speaks, for generating voice clips.
//  1) Static: every fixed string literal passed to say()/speak/praise/intro/etc. in the source and data.
//  2) Dynamic: play every activity many times with a bot (answering, missing, tapping) on the
//     production build and record exactly what say() receives.
// Output: voice-lines.json  ({ "<key>": "<text>" }), keyed by the same speechKey() the app uses.
// Animal/vehicle/nature/instrument SOUNDS are not speech and are never collected.
//
// Usage: npm run build; node scripts/serve-out.mjs 3100 &  then
//        node --experimental-strip-types scripts/collect-lines.mjs [rounds=6]
import { chromium } from "@playwright/test";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
const { CATEGORIES } = await import("../src/data/categories.ts");
const { speechKey } = await import("../src/services/audio/speech-key.ts");

const BASE = "http://localhost:3100";
const ROUNDS = Number(process.argv[2] ?? 6);
const lines = new Map(existsSync("voice-lines.json") ? Object.entries(JSON.parse(readFileSync("voice-lines.json", "utf8"))) : []);
const add = (t) => {
  const s = String(t).trim();
  if (!s || s.length > 220) return;
  lines.set(speechKey(s), s);
};

const b = await chromium.launch({ channel: "chrome" });
const ctx = await b.newContext({ viewport: { width: 1280, height: 860 }, reducedMotion: "reduce" });
await ctx.exposeFunction("__collect", (t) => add(t));
await ctx.addInitScript(() => {
  globalThis.__zekeSpoken = (t) => globalThis.__collect(t);
  // make narration instant so the bot can play quickly
  const fake = { speak: (u) => setTimeout(() => u.onend?.(new Event("end")), 5), cancel() {}, getVoices: () => [], addEventListener() {}, removeEventListener() {} };
  Object.defineProperty(window, "speechSynthesis", { value: fake, configurable: true });
  sessionStorage.setItem("zeke.parentUntil", String(Date.now() + 3_600_000));
});

async function start(p) {
  const g = p.locator("[data-testid=start-gate][data-ready=yes]");
  await g.waitFor({ timeout: 15000 }).catch(() => {});
  await g.click({ timeout: 3000 }).catch(() => {});
}

/** One "turn" of a generic bot: tap things that are likely to produce speech. */
async function botTurn(p, k) {
  const tries = [
    // answers (right and sometimes wrong, to hear hints and praise)
    async () => {
      const wrong = p.locator("[data-choice]:not([data-answer])");
      if (k % 3 === 0 && (await wrong.count())) await wrong.first().click({ timeout: 800 });
      const right = p.locator('[data-answer="yes"]');
      if (await right.count()) await right.first().click({ timeout: 800 });
    },
    // tap-to-place drag games (try the matching zone)
    async () => {
      const pieces = p.locator("[data-draggable]");
      const n = await pieces.count();
      if (!n) return;
      const piece = pieces.nth(k % n);
      const id = await piece.getAttribute("data-draggable");
      await piece.click({ timeout: 800 });
      const z = p.locator(`[data-dropzone="${id}"]`);
      if (await z.count()) await z.click({ timeout: 800 });
      else {
        const zones = p.locator("[data-dropzone]");
        const zn = await zones.count();
        if (zn) await zones.nth(k % zn).click({ timeout: 800 });
      }
    },
    // explore grids, letters, people, memory cards, chips, body parts
    async () => {
      for (const sel of ["[data-item]", "[data-letter]", "[data-person]", "[data-word]", "[data-color]", "[data-shape]", "[data-chip]", "[data-card]", "[data-part]", "[data-category]"]) {
        const l = p.locator(sel);
        const n = await l.count();
        if (n) await l.nth(k % n).click({ timeout: 800, force: sel === "[data-part]" });
      }
    },
    // flashcards / album next
    async () => {
      const next = p.getByRole("button", { name: "Next", exact: true });
      if (await next.count()) await next.first().click({ timeout: 800 });
    },
    // misc big buttons
    async () => {
      for (const name of ["Spell it with me!", "Say my whole name", "Let's go!", "Surprise me", "Sing!", "Listen again", "Play the sound again", "Hear it again"]) {
        const btn = p.getByRole("button", { name, exact: true });
        if (await btn.count()) await btn.first().click({ timeout: 800 }).catch(() => {});
      }
    },
  ];
  for (const t of tries) await t().catch(() => {});
  await p.waitForTimeout(120);
}

const routes = ["/", "/today/", "/rewards/", ...CATEGORIES.flatMap((c) => [`/learn/${c.id}/`, ...c.activities.map((a) => `/learn/${c.id}/${a.id}/`)])];
let i = 0;
for (const r of routes) {
  const p = await ctx.newPage();
  for (let round = 0; round < ROUNDS; round++) {
    await p.goto(BASE + r).catch(() => {});
    await start(p);
    await p.waitForTimeout(400);
    const turns = r.split("/").length > 4 ? 14 : 3;
    for (let k = 0; k < turns; k++) await botTurn(p, k + round * 7);
    await p.getByRole("button", { name: "Again" }).click({ timeout: 500 }).catch(() => {});
  }
  await p.close();
  i++;
  if (i % 10 === 0) {
    writeFileSync("voice-lines.json", JSON.stringify(Object.fromEntries(lines), null, 1));
    console.log(`${i}/${routes.length} routes, ${lines.size} lines`);
  }
}
await b.close();
writeFileSync("voice-lines.json", JSON.stringify(Object.fromEntries(lines), null, 1));
console.log(`done: ${lines.size} unique lines -> voice-lines.json`);
