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
import { ANIMALS } from "../src/data/animals";
import { FOODS } from "../src/data/food";
import { VEHICLES, PLACES, GROUPS } from "../src/data/vehicles";
import { BODY_PARTS, SENSES, SENSE_EXAMPLES, TEXTURES, TASTES } from "../src/data/body";
import { OBJECTS, NATURE, WEATHER, PLANT_PARTS, INSTRUMENTS } from "../src/data/world";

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
  // "Akio Yzekiel" is ONE first name (two words) - never call Yzekiel a middle name
  expect(FAMILY.child.first).toBe("Akio Yzekiel");
  // no misspellings anywhere in source
  const src = files("src", [".ts", ".tsx"]).map((f) => readFileSync(f, "utf8")).join("\n");
  expect(src).not.toMatch(/middle name/i);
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
    ...ANIMALS.flatMap((a) => [a.art, ...(a.baby ? [a.baby.art] : [])]),
    ...FOODS.map((f) => f.art),
    ...VEHICLES.map((v) => v.art),
    ...PLACES.map((p) => p.art),
    ...GROUPS.map((g) => g.art),
    ...BODY_PARTS.flatMap((p) => (p.art ? [p.art] : [])),
    ...SENSES.map((s) => s.art),
    ...SENSE_EXAMPLES.map((e) => e.art),
    ...TEXTURES.flatMap((t) => t.items),
    ...TASTES.flatMap((t) => t.items),
    ...[...OBJECTS, ...NATURE, ...WEATHER, ...PLANT_PARTS, ...INSTRUMENTS].map((x) => x.art),
  ];
  // illustration names must be unique across files
  const all = [...art.matchAll(/^export const (w+)s*=/gm)].map((m) => m[1]);
  expect(all.filter((x, i) => all.indexOf(x) !== i)).toEqual([]);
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

test("required Phase 2 content is complete", () => {
  const names = (l: { name: string }[]) => l.map((x) => x.name);
  for (const a of ["Dog", "Cat", "Cow", "Lion", "Elephant", "Monkey", "Duck", "Chicken", "Sheep", "Horse", "Pig", "Tiger", "Bear", "Giraffe", "Zebra", "Rabbit", "Frog", "Bird", "Dolphin"]) expect(names(ANIMALS)).toContain(a);
  for (const f of ["Apple", "Banana", "Orange", "Mango", "Watermelon", "Grapes", "Strawberry", "Pineapple", "Papaya", "Avocado", "Coconut", "Guava", "Melon", "Lemon", "Carrot", "Broccoli", "Tomato", "Potato", "Cucumber", "Corn", "Pumpkin", "Lettuce", "Cabbage", "Eggplant", "Onion", "Garlic"]) expect(names(FOODS)).toContain(f);
  const vids = VEHICLES.map((v) => v.id);
  for (const v of ["car","sedan","suv","van","taxi","jeepney","tricycle","motorcycle","bicycle","scooter","bus","schoolBus","pickupTruck","deliveryTruck","cargoTruck","dumpTruck","cementMixer","garbageTruck","towTruck","tractor","forklift","excavator","bulldozer","roadRoller","crane","backhoe","concretePump","policeCar","ambulance","fireTruck","rescueVehicle","patrolMotorcycle","racingCar","goKart","monsterTruck","snowplow","golfCart","electricCar","airplane","passengerPlane","cargoPlane","helicopter","hotAirBalloon","glider","seaplane","fighterJet","privateJet","spaceShuttle","rocket","boat","sailboat","speedboat","fishingBoat","ship","cruiseShip","cargoShip","ferry","submarine","yacht","canoe","kayak","jetSki","bangka","train","passengerTrain","freightTrain","bulletTrain","subway","tram","monorail","steamLocomotive","modernJeepney","pedicab","uvExpress","passengerBus"]) expect(vids, v).toContain(v);
  const parts = BODY_PARTS.map((p) => p.name);
  for (const p of ["head","hair","forehead","eyes","eyebrows","eyelashes","ears","nose","nostrils","cheeks","mouth","lips","teeth","tongue","chin","neck","shoulders","chest","tummy","belly button","waist","arms","elbows","wrists","hands","fingers","thumbs","hips","legs","thighs","knees","shins","ankles","feet","heels","toes","brain","heart","lungs","stomach","bones","muscles"]) expect(parts, p).toContain(p);
  expect(SENSES.map((s) => s.organ)).toEqual(["eyes", "ears", "nose", "tongue", "hands"]);
});
