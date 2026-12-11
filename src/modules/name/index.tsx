"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { FAMILY } from "@/data/family";
import { letterBy } from "@/data/alphabet";
import { Art } from "@/illustrations";
import { ActivityShell } from "@/components/game/ActivityShell";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { MatchPairs } from "@/components/game/templates/MatchPairs";
import { SequenceGame } from "@/components/game/templates/SequenceGame";
import { TraceGame } from "@/components/game/templates/TraceGame";
import { Portrait } from "@/components/family/Portrait";
import { say, sfx } from "@/services/audio/audio-manager";
import { markExplored, recordComplete } from "@/services/progress";
import { LETTER_SAY, spell, spoken } from "@/services/names";
import { pick, sample, shuffle } from "@/utils/store";
import { starBurst } from "@/components/rewards/StarBurst";

const CAT = "my-name";
const COLORS = ["#ff4d5e", "#3fb8f5", "#2fc99a", "#ffb627", "#9468f5", "#ff7eb6", "#ff8a1f"];
const col = (i: number) => COLORS[i % COLORS.length];
const Big = ({ ch, i, className = "" }: { ch: string; i: number; className?: string }) => (
  <span className={`font-letter font-bold leading-none ${className}`} style={{ color: col(i) }}>
    {ch}
  </span>
);

/** The words Zeke learns, easiest first. */
const WORDS = () => {
  const s = spoken();
  return {
    ZEKE: { say: s.zeke, about: `Your name is ${s.zeke}!` },
    AKIO: { say: s.akio, about: `${s.akio} ${s.yzekiel} is your first name!` },
    YZEKIEL: { say: s.yzekiel, about: `${s.akio} ${s.yzekiel} is your first name!` },
    G: { say: "Jee", about: "G is your middle initial!" },
    ANDRADE: { say: s.andrade, about: `${s.andrade} is your family name, just like Mama and Papa!` },
  } as Record<string, { say: string; about: string }>;
};

// ---------------------------------------------------------------- learn my name: tap letters
function LearnName({ word = "ZEKE", activityKey = `${CAT}/learn`, title = "Learn My Name" }: { word?: string; activityKey?: string; title?: string }) {
  const w = WORDS()[word];
  const [lit, setLit] = useState<number | null>(null);
  const [tapped, setTapped] = useState<Set<number>>(new Set());
  const letters = word.split("");
  const tap = async (i: number) => {
    setLit(i);
    sfx("pop");
    const t = new Set(tapped).add(i);
    setTapped(t);
    const L = letters[i];
    const line = i === 0 && word === "ZEKE" ? [LETTER_SAY[L], `${LETTER_SAY[L]} is for ${spoken().zeke}!`] : [LETTER_SAY[L]];
    await say(line);
    if (t.size === letters.length && tapped.size < letters.length) {
      markExplored(CAT, word);
      recordComplete(activityKey, 3);
      starBurst();
      await say([`${spell(word)}.`, `${w.say}! ${w.about}`, `Excellent work, ${spoken().zeke}!`]);
    }
  };
  const all = async () => {
    for (let i = 0; i < letters.length; i++) {
      setLit(i);
      sfx("count", i);
      await say(LETTER_SAY[letters[i]]);
    }
    setLit(null);
    await say(`${w.say}!`);
  };
  return (
    <ActivityShell activityKey={activityKey} title={title} prompt="Tap each letter of your name!" speak={[`Hello, ${spoken().zeke}!`, w.about, "Tap each letter!"]}>
      <div className="flex w-full flex-col items-center gap-5">
        {word === "ZEKE" && <Portrait who="zeke" className="h-28 w-28 sm:h-36 sm:w-36" />}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
          {letters.map((L, i) => (
            <motion.button
              key={i}
              type="button"
              onClick={() => void tap(i)}
              aria-label={`Letter ${L}`}
              data-letter={i}
              animate={lit === i ? { y: [0, -24, 0], scale: [1, 1.15, 1] } : {}}
              className={`grid h-28 w-20 place-items-center rounded-3xl bg-white shadow-pop sm:h-40 sm:w-32 ${tapped.has(i) ? "ring-[5px] ring-sun" : ""}`}
            >
              <Big ch={L} i={i} className="text-7xl sm:text-9xl" />
            </motion.button>
          ))}
        </div>
        <button type="button" onClick={() => void all()} className="h-14 rounded-full bg-grape-deep px-6 text-xl font-bold text-white shadow-pop-sm" data-testid="spell-all">
          Spell it with me!
        </button>
      </div>
    </ActivityShell>
  );
}

// ---------------------------------------------------------------- spell my name (put letters in order)
function SpellName() {
  return (
    <SequenceGame
      activityKey={`${CAT}/spell`}
      title="Spell My Name"
      prompt="Put the letters in order to spell your name!"
      engine={<Portrait who="zeke" className="h-20 w-20 shrink-0 self-center sm:h-28 sm:w-28" />}
      make={(lvl, i) => {
        const word = lvl >= 2 && i % 2 === 1 ? "AKIO" : "ZEKE";
        const letters = word.split("");
        const given = lvl === 0 ? [0, 1] : lvl === 1 ? [0] : [];
        return {
          items: letters.map((L, k) => ({ id: `${word}-${k}`, label: `Letter ${L}`, content: <Big ch={L} i={k} className="text-5xl sm:text-6xl" />, speak: LETTER_SAY[L] })),
          given,
          closing: [spell(word), `${WORDS()[word].say}! You spelled your name, ${spoken().zeke}!`],
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- find my name
const DECOYS = ["ZACK", "ZOE", "MAX", "LEO", "KEN", "ELI", "ZEB", "JAKE", "MIKE", "BEN", "SAM", "TOM"];
function FindName() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/find`}
      title="Find My Name"
      makeRound={(lvl, i) => {
        const word = lvl >= 2 && i % 2 === 1 ? "AKIO" : "ZEKE";
        const near = lvl >= 1 ? ["ZEEK", "KEZE", "ZEKO", "ZEKI"] : [];
        const pool = word === "AKIO" ? ["AIKO", "OKIA", "ALEX", "AKIN", "KAI", "LEO"] : [...near, ...DECOYS.filter((d) => !near.includes(d))];
        const opts = shuffle([word, ...sample(pool, lvl === 0 ? 2 : 3)]);
        return {
          prompt: `Can you find ${word}?`,
          speak: `${spoken().zeke}, can you find ${WORDS()[word].say}?`,
          answer: word,
          praise: [`Yes! That says ${WORDS()[word].say}!`, spell(word)],
          onCorrect: () => markExplored(CAT, word),
          cols: opts.length === 4 ? 2 : 3,
          choices: opts.map((o) => ({
            id: o,
            label: o,
            content: (
              <span className="flex flex-wrap justify-center">
                {o.split("").map((L, k) => (
                  <Big key={k} ch={L} i={k} className="text-4xl sm:text-6xl" />
                ))}
              </span>
            ),
          })),
          tileClass: "!aspect-[2/1]",
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- missing letter  Z _ K E
function MissingLetter() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/missing`}
      title="Missing Letter"
      makeRound={(lvl, i) => {
        const word = lvl >= 2 && i % 2 === 1 ? "AKIO" : "ZEKE";
        const k = Math.floor(Math.random() * word.length);
        const L = word[k];
        const opts = shuffle([L, ...sample("ZEKAIOMBS".split("").filter((x) => x !== L), 2)]);
        return {
          prompt: "Which letter is missing?",
          speak: [`${word.split("").map((x, j) => (j === k ? "what" : LETTER_SAY[x])).join(", ")}?`, "Which letter is missing?"],
          answer: L,
          praise: [`Yes! ${LETTER_SAY[L]}!`, spell(word), `${WORDS()[word].say}!`],
          stage: (
            <div className="flex gap-2 sm:gap-3">
              {word.split("").map((x, j) => (
                <div key={j} className={`grid h-20 w-16 place-items-center rounded-2xl shadow-pop-sm sm:h-28 sm:w-24 ${j === k ? "border-4 border-dashed border-grape bg-grape-soft" : "bg-white"}`}>
                  {j === k ? <span className="text-5xl font-bold text-grape-deep">?</span> : <Big ch={x} i={j} className="text-5xl sm:text-7xl" />}
                </div>
              ))}
            </div>
          ),
          cols: 3,
          choices: opts.map((x) => ({ id: x, label: `Letter ${x}`, content: <Big ch={x} i={word.indexOf(x)} className="text-6xl sm:text-7xl" /> })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- uppercase & lowercase
function BigSmall() {
  return (
    <MatchPairs
      activityKey={`${CAT}/case`}
      title="Big and Small"
      prompt="Match the big letters to the small letters of your name!"
      total={2}
      makePairs={(lvl, i) => {
        const word = lvl >= 1 && i === 1 ? "AKIO" : "ZEKE";
        const uniq = Array.from(new Set(word.split("")));
        return uniq.map((L, k) => ({
          id: L,
          label: `Big ${L}`,
          piece: <Big ch={L} i={k} className="text-6xl sm:text-7xl" />,
          target: <Big ch={L.toLowerCase()} i={k} className="text-6xl sm:text-7xl" />,
          sayOnMatch: `Big ${LETTER_SAY[L]}, little ${LETTER_SAY[L]}!`,
          bg: `${col(k)}22`,
        }));
      }}
    />
  );
}

// ---------------------------------------------------------------- full name
function FullName() {
  const parts = [
    { w: "AKIO", k: "AKIO" },
    { w: "YZEKIEL", k: "YZEKIEL" },
    { w: "G.", k: "G" },
    { w: "ANDRADE", k: "ANDRADE" },
  ];
  const [sel, setSel] = useState<string | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const W = WORDS();
  const tap = async (k: string) => {
    setSel(k);
    sfx("pop");
    const s = new Set(seen).add(k);
    setSeen(s);
    await say([W[k].say, W[k].about]);
    if (s.size === parts.length && seen.size < parts.length) {
      recordComplete(`${CAT}/full`, 3);
      starBurst();
      await say([`Your whole name is ${W.AKIO.say} ${W.YZEKIEL.say} Jee ${W.ANDRADE.say}!`, `And we call you ${W.ZEKE.say}!`]);
    }
  };
  const readAll = async () => {
    for (const p of parts) {
      setSel(p.k);
      await say(W[p.k].say);
    }
    setSel(null);
    await say(`But everyone calls you ${W.ZEKE.say}!`);
  };
  return (
    <ActivityShell activityKey={`${CAT}/full`} title="My Whole Name" prompt="Tap each part of your whole name!" speak={["This is your whole name!", "Tap each part to hear it!"]}>
      <div className="flex w-full flex-col items-center gap-5">
        <Portrait who="zeke" className="h-24 w-24 sm:h-32 sm:w-32" />
        <div className="flex flex-wrap items-end justify-center gap-2 sm:gap-4" aria-label={FAMILY.child.full}>
          {parts.map((p, i) => (
            <motion.button
              key={p.k}
              type="button"
              onClick={() => void tap(p.k)}
              data-word={p.k}
              animate={sel === p.k ? { y: [0, -14, 0], scale: [1, 1.08, 1] } : {}}
              className={`rounded-3xl bg-white px-3 py-3 shadow-pop sm:px-5 ${sel === p.k ? "ring-[5px] ring-sun" : ""} ${seen.has(p.k) ? "" : ""}`}
            >
              <Big ch={p.w} i={i} className="text-3xl tracking-wide xs:text-4xl sm:text-6xl" />
              <div className="mt-1 text-xs font-bold uppercase text-ink-soft sm:text-sm">{["first name", "first name", "middle initial", "family name"][i]}</div>
            </motion.button>
          ))}
        </div>
        <div className="rounded-2xl bg-sun-soft px-4 py-2 text-xl font-bold">
          We call you <span className="text-coral-deep">ZEKE</span>!
        </div>
        <button type="button" onClick={() => void readAll()} className="h-14 rounded-full bg-grape-deep px-6 text-xl font-bold text-white shadow-pop-sm">
          Say my whole name
        </button>
      </div>
    </ActivityShell>
  );
}

// ---------------------------------------------------------------- trace my name
function TraceName() {
  const [word, setWord] = useState<"ZEKE" | "AKIO">("ZEKE");
  return (
    <div className="flex flex-col items-center">
      <div className="mb-1 flex gap-2" role="radiogroup" aria-label="Name">
        {(["ZEKE", "AKIO"] as const).map((w) => (
          <button key={w} type="button" role="radio" aria-checked={word === w} onClick={() => setWord(w)} className={`h-12 rounded-full px-5 font-letter text-2xl font-bold shadow-pop-sm ${word === w ? "bg-grape-deep text-white" : "bg-white"}`}>
            {w}
          </button>
        ))}
      </div>
      <TraceGame
        key={word}
        activityKey={`${CAT}/trace`}
        title="Trace My Name"
        everyN={word.length}
        targets={word.split("").map((L, i) => ({
          char: L,
          label: `${L}, letter ${i + 1} of ${word}`,
          speakStart: [`Let's trace ${LETTER_SAY[L]}!`, "Start at the green dot."],
          speakDone: i === word.length - 1 ? [`You traced ${spell(word)}!`, `${WORDS()[word].say}!`] : [`${LETTER_SAY[L]}!`],
          color: col(i),
          side: (
            <div className="flex flex-col items-center gap-2">
              <div className="flex gap-1">
                {word.split("").map((x, j) => (
                  <span key={j} className={`grid h-12 w-10 place-items-center rounded-xl font-letter text-3xl font-bold ${j === i ? "bg-sun text-ink" : "bg-white"}`} style={j === i ? undefined : { color: col(j) }}>
                    {x}
                  </span>
                ))}
              </div>
              {word === "ZEKE" && <Portrait who="zeke" className="h-24 w-24" />}
            </div>
          ),
        }))}
      />
    </div>
  );
}

// ---------------------------------------------------------------- Z is for Zeke (letters of my name in words)
function NameLetters() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/letters`}
      title="Letters in My Name"
      makeRound={(lvl) => {
        const word = lvl >= 1 && Math.random() < 0.4 ? "AKIO" : "ZEKE";
        const inName = pick(Array.from(new Set(word.split(""))));
        const others = sample("BCDFHMNPRSTUVW".split("").filter((c) => !word.includes(c)), lvl === 0 ? 2 : 3);
        const L = letterBy(inName);
        return {
          prompt: `Which letter is in ${word}?`,
          speak: `Which letter is in your name, ${WORDS()[word].say}?`,
          answer: inName,
          praise: [`Yes! ${LETTER_SAY[inName]} is in ${WORDS()[word].say}!`, `${LETTER_SAY[inName]} is also for ${L.word}!`],
          stage: (
            <div className="flex gap-1.5 rounded-3xl bg-white px-4 py-2 shadow-pop">
              {word.split("").map((x, j) => (
                <Big key={j} ch={x} i={j} className="text-5xl sm:text-6xl" />
              ))}
            </div>
          ),
          choices: shuffle([inName, ...others]).map((x, k) => ({ id: x, label: `Letter ${x}`, content: <div className="flex flex-col items-center"><Big ch={x} i={k} className="text-6xl" /><Art id={letterBy(x).art} className="h-10 w-10" /></div> })),
        };
      }}
    />
  );
}

export const NAME_ACTIVITIES = {
  learn: () => <LearnName />,
  spell: SpellName,
  find: FindName,
  missing: MissingLetter,
  case: BigSmall,
  akio: () => <LearnName word="AKIO" activityKey={`${CAT}/akio`} title="My First Name" />,
  full: FullName,
  trace: TraceName,
  letters: NameLetters,
};
