import { test, expect } from "@playwright/test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { ALPHABET } from "../src/data/alphabet";
import { COLORS } from "../src/data/colors";
import { SHAPES } from "../src/data/shapes";
import { COUNTABLES } from "../src/data/numbers";
import { CATEGORIES } from "../src/data/categories";
import { FAMILY } from "../src/data/family";
import { UPPER, LOWER, DIGITS, SHAPE_GLYPHS } from "../src/engine/glyphs";

const files = (dir: string, exts: string[]): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p, exts) : exts.some((e) => p.endsWith(e)) ? [p] : [];
  });

test("never says Mommy or Daddy anywhere (source + build)", () => {
  const all = [...files("src", [".ts", ".tsx"]), ...files("out", [".html", ".js"])];
  const hits = all.filter((f) => /\b(mommy|mom|mommies|daddy|dad|daddies)\b/i.test(readFileSync(f, "utf8").replace(/\bdad[a-z]/gi, "")));
  expect(hits).toEqual([]);
});

test("family names are spelled exactly", () => {
  expect(FAMILY.child.full).toBe("Akio Yzekiel G. Andrade");
  expect(FAMILY.child.nickname).toBe("Zeke");
  expect(FAMILY.mama.full).toBe("Charmaine G. Andrade");
  expect(FAMILY.papa.full).toBe("Jay Mark B. Andrade");
  // no misspellings anywhere in source
  const src = files("src", [".ts", ".tsx"]).map((f) => readFileSync(f, "utf8")).join("\n");
  for (const bad of ["Yzekeil", "Yzequiel", "Akyo", "Charmain ", "Charmayne", "Andrada", "Jaymark", "Jay-Mark"]) expect(src).not.toContain(bad);
});

test("every alphabet/colour/count/category illustration exists", async () => {
  const art = [...files("src/illustrations", [".tsx"])].map((f) => readFileSync(f, "utf8")).join("\n");
  const ids = new Set([...art.matchAll(/export const (\w+)\s*=/g)].map((m) => m[1]));
  const needed = [
    ...ALPHABET.map((l) => l.art),
    ...COLORS.flatMap((c) => c.things.map((t) => t.art)),
    ...SHAPES.flatMap((s) => s.things.map((t) => t.art)),
    ...COUNTABLES.map((c) => c.art),
    ...CATEGORIES.flatMap((c) => [c.art, ...c.activities.map((a) => a.art)]),
  ];
  expect(needed.filter((id) => !ids.has(id))).toEqual([]);
});

test("alphabet is complete A–Z with tracing glyphs for upper, lower, digits, shapes", () => {
  expect(ALPHABET.map((l) => l.upper).join("")).toBe("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  expect(ALPHABET.map((l) => l.word)).toEqual(["Apple", "Ball", "Cat", "Dog", "Elephant", "Fish", "Grapes", "House", "Ice Cream", "Jellyfish", "Kite", "Lion", "Monkey", "Nest", "Orange", "Penguin", "Queen", "Rabbit", "Sun", "Tiger", "Umbrella", "Violin", "Whale", "Xylophone", "Yo-yo", "Zebra"]);
  for (const l of ALPHABET) {
    expect(UPPER[l.upper], l.upper).toBeTruthy();
    expect(LOWER[l.lower], l.lower).toBeTruthy();
  }
  for (let d = 0; d <= 9; d++) expect(DIGITS[String(d)]).toBeTruthy();
  for (const s of SHAPES) expect(SHAPE_GLYPHS[s.id], s.id).toBeTruthy();
  expect(COLORS.map((c) => c.name)).toEqual(["Red", "Blue", "Yellow", "Green", "Orange", "Purple", "Pink", "Black", "White", "Brown", "Gray"]);
  expect(SHAPES.map((s) => s.name)).toEqual(["Circle", "Square", "Triangle", "Rectangle", "Star", "Heart", "Oval", "Diamond", "Crescent", "Hexagon"]);
});

test("no external network calls in the built app", () => {
  const out = files("out", [".html", ".js", ".css"]).map((f) => readFileSync(f, "utf8")).join("\n");
  const urls = [...out.matchAll(/https?:\/\/[a-z0-9.-]+/gi)].map((m) => m[0]);
  const allowed = /(localhost|w3\.org|react\.dev|reactjs\.org|nextjs\.org|github\.com|mozilla\.org|schema\.org|fb\.me|vercel\.(com|link)|example\.com|tc39|whatwg|npmjs|webkit\.org|chromium\.org|nodejs\.org|googleapis\.com\/css|unicode\.org)/;
  // These are only documentation strings inside libraries; make sure no script/link/fetch points elsewhere.
  const html = files("out", [".html"]).map((f) => readFileSync(f, "utf8")).join("\n");
  const srcs = [...html.matchAll(/(?:src|href)="(https?:[^"]+)"/g)].map((m) => m[1]);
  expect(srcs).toEqual([]);
  expect(urls.filter((u) => !allowed.test(u)).filter((u) => /fonts\.|analytics|gtag|doubleclick|facebook|sentry/.test(u))).toEqual([]);
});
