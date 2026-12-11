// Turn collected lines (voice-lines.json) into the sentence list the voice generator uses
// (voice-sentences.json), with a priority so the most-heard lines are made first.
//   priority 1: greetings, praise, encouragement, family & name lines, Leo's instructions
//   priority 2: alphabet, numbers, colours, shapes (Phase 1 content)
//   priority 3: everything else
// Usage: node --experimental-strip-types scripts/voice-sentences.mjs
import { readFileSync, writeFileSync } from "node:fs";
const { speechKey, splitSentences } = await import("../src/services/audio/speech-key.ts");
const { PRAISE, ENCOURAGE, WELCOMES } = await import("../src/data/family.ts");
const { CATEGORIES } = await import("../src/data/categories.ts");

const lines = Object.values(JSON.parse(readFileSync("voice-lines.json", "utf8")));
// also every fixed line we know of, even if the bot didn't reach it
for (const l of [...PRAISE, ...ENCOURAGE, ...WELCOMES]) lines.push(l);
for (const c of CATEGORIES) {
  lines.push(c.intro, `${c.intro} Pick a game!`, "Pick a game!", `${c.title} is coming soon, Zeke!`);
  for (const a of c.activities) lines.push(a.intro);
}

/** The cloned voice reads text; tell it how to say tricky words. The app's own keys stay
 *  on the original text, so nothing in the app changes. */
const SAY = [
  [/\bZeke\b/g, "Zeek"],
  [/\bZeek\b/g, "Zeek"],
  // Words in CAPITALS ("These are your EYES!") get spelled out letter by letter: say them as words.
  // Real abbreviations stay as they are.
  [/\b[A-Z]{2,}\b/g, (w) => (["ABC", "SUV", "UV"].includes(w) ? w : w[0] + w.slice(1).toLowerCase())],
  // Papa approved (2026-12-10): the voice only says Yzekiel clearly when written "Ezekiel".
  [/\bYzekiel\b/g, "Ezekiel"],
];
const sayFor = (t) => SAY.reduce((s, [re, to]) => s.replace(re, to), t);

const P1 = /Zeke|Zeek|Mama|Papa|Charmaine|Jay Mark|Akio|Ah-kee-oh|Yzekiel|Ee-zeh|Andrade|An-drah|Super job|You did it|Amazing|Good try|Great|Excellent|Hooray|Wow|Yes!|Let's|Hello|Welcome|Tap|Drag|Find|Listen|Can you|Pick|Put|Trace|Look|try again|Keep looking|Close your eyes|What's missing|Which/i;
const P2 = /\bletter\b|is for|\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\b|count|\b(red|blue|yellow|green|orange|purple|pink|black|white|brown|gray)\b|circle|square|triangle|rectangle|star|heart|oval|diamond|crescent|hexagon/i;

const out = new Map();
for (const line of lines) {
  for (const sent of splitSentences(String(line))) {
    const key = speechKey(sent);
    if (out.has(key)) continue;
    const priority = P1.test(sent) ? 1 : P2.test(sent) ? 2 : 3;
    out.set(key, { key, text: sent, say: sayFor(sent), priority });
  }
}
const items = [...out.values()];
writeFileSync("voice-sentences.json", JSON.stringify(items, null, 1));
const by = (p) => items.filter((i) => i.priority === p).length;
const chars = items.reduce((n, i) => n + i.say.length, 0);
console.log(`${lines.length} lines -> ${items.length} unique sentences (p1 ${by(1)}, p2 ${by(2)}, p3 ${by(3)}), ${chars} characters`);
