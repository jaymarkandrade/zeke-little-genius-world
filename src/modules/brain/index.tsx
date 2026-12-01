"use client";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Art } from "@/illustrations";
import { ANIMALS } from "@/data/animals";
import { FOODS, FRUITS } from "@/data/food";
import { VEHICLES } from "@/data/vehicles";
import { COLORS, colorBy } from "@/data/colors";
import { SHAPES, shapeBy } from "@/data/shapes";
import { OBJECTS } from "@/data/world";
import { ActivityShell } from "@/components/game/ActivityShell";
import { ChoiceGrid } from "@/components/game/ChoiceGrid";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { MatchPairs } from "@/components/game/templates/MatchPairs";
import { MemoryGame } from "@/components/game/templates/MemoryGame";
import { SortBins } from "@/components/game/templates/SortBins";
import { ShapeIcon } from "@/modules/shapes";
import { Splat } from "@/modules/colors";
import { useRounds } from "@/engine/useRounds";
import { say, sfx } from "@/services/audio/audio-manager";
import { playAnimal } from "@/services/audio/sounds";
import { pick, sample, shuffle, sleep } from "@/utils/store";
import { PuzzleGame } from "./Puzzle";
import { Eye } from "lucide-react";

const art = (id: string, cls = "h-4/5 w-4/5", color?: string) => <Art id={id} color={color} className={cls} />;
const EASY_ANIMALS = ANIMALS.filter((a) => ["dog", "cat", "cow", "pig", "duck", "lion", "elephant", "monkey", "frog", "sheep", "horse", "rabbit"].includes(a.id));
const EASY_VEHICLES = VEHICLES.filter((v) => v.level === 1 || ["fireTruck", "helicopter", "tractor", "rocket", "jeepney", "schoolBus"].includes(v.id));

// ================================================================= MEMORY (category "memory")
function MemoryAnimals() {
  return <MemoryGame activityKey="memory/animals" title="Animal Memory" pool={ANIMALS.slice(0, 20).map((a) => ({ id: a.id, label: a.name, content: art(a.art, "h-full w-full"), onMatch: async () => { await say(`${a.name}!`); if (a.sound) await playAnimal(a.sound); } }))} />;
}
function MemoryVehicles() {
  return <MemoryGame activityKey="memory/vehicles" title="Vehicle Memory" pool={EASY_VEHICLES.map((v) => ({ id: v.id, label: v.name, content: art(v.art, "h-full w-full") }))} />;
}
function MemoryFruits() {
  return <MemoryGame activityKey="memory/fruits" title="Fruit Memory" pool={FRUITS.map((f) => ({ id: f.id, label: f.name, content: art(f.art, "h-full w-full") }))} />;
}
function MemoryShapes() {
  return <MemoryGame activityKey="memory/shapes" title="Shape & Color Memory" pool={[...SHAPES.map((s) => ({ id: `s-${s.id}`, label: s.name, content: <ShapeIcon s={s} className="h-full w-full" /> })), ...COLORS.filter((c) => c.id !== "white").map((c) => ({ id: `c-${c.id}`, label: c.name, content: <Splat c={c} className="h-full w-full" /> }))]} />;
}

/** What's missing? Show 3–5 things, cover them, take one away, ask which disappeared. */
interface MissingRound {
  items: { id: string; name: string; art: string }[];
  gone: string;
}
function WhatsMissing() {
  const make = useCallback((lvl: number): MissingRound => {
    const pool = pick([EASY_ANIMALS.map((a) => ({ id: a.id, name: a.name.toLowerCase(), art: a.art })), FRUITS.map((f) => ({ id: f.id, name: f.name.toLowerCase(), art: f.art })), EASY_VEHICLES.map((v) => ({ id: v.id, name: v.name.toLowerCase(), art: v.art }))]);
    const items = sample(pool, [3, 4, 5][lvl] ?? 3);
    return { items, gone: pick(items).id };
  }, []);
  const g = useRounds<MissingRound>({ activityKey: "memory/missing", total: 5, makeRound: make, maxLevel: 2 });
  const [phase, setPhase] = useState<"look" | "hide" | "ask">("look");
  const r = g.round;
  useEffect(() => {
    let alive = true;
    setPhase("look");
    void (async () => {
      await sleep(400);
      await say(["Look carefully, Zeke!", `Remember all ${r.items.length}!`]);
      await sleep(1800);
      if (!alive) return;
      setPhase("hide");
      sfx("whoosh");
      await say("Close your eyes!");
      await sleep(900);
      if (!alive) return;
      setPhase("ask");
      sfx("pop");
      await say("What's missing?");
    })();
    return () => {
      alive = false;
    };
  }, [g.roundKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const shown = r.items.filter((x) => phase === "look" || x.id !== r.gone);
  const goneItem = r.items.find((x) => x.id === r.gone)!;
  return (
    <ActivityShell activityKey="memory/missing" title="What's Missing?" prompt={phase === "look" ? "Look carefully!" : phase === "hide" ? "Close your eyes!" : "What's missing?"} index={g.index} total={g.total} done={g.done} onAgain={g.restart} introOnMount={false}>
      <div className="flex w-full flex-col items-center gap-5">
        <div className="relative flex min-h-36 w-full max-w-3xl flex-wrap items-center justify-center gap-3 rounded-[2rem] bg-white/80 p-4 shadow-pop sm:gap-5">
          {phase === "hide" ? (
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center gap-2 py-4">
              <Eye className="h-16 w-16 text-grape-deep" />
              <span className="text-2xl font-bold">Close your eyes!</span>
            </motion.div>
          ) : (
            shown.map((x) => (
              <motion.div key={x.id} layout initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-24 w-24 rounded-3xl bg-white p-1 shadow-pop-sm sm:h-28 sm:w-28">
                {art(x.art, "h-full w-full")}
              </motion.div>
            ))
          )}
          {phase === "ask" && <div className="grid h-24 w-24 place-items-center rounded-3xl border-4 border-dashed border-grape bg-grape-soft text-5xl font-bold text-grape-deep sm:h-28 sm:w-28">?</div>}
        </div>
        {phase === "ask" && (
          <ChoiceGrid
            key={g.roundKey}
            choices={shuffle([goneItem, ...sample(r.items.filter((x) => x.id !== r.gone), 2)]).map((x) => ({ id: x.id, label: x.name, content: art(x.art) }))}
            answer={r.gone}
            cols={3}
            hint={g.showHint}
            disabled={g.locked}
            onCorrect={(at) => void g.correct({ praise: [`Yes! The ${goneItem.name} was missing!`, "What a great memory!"], at })}
            onMiss={() => void g.miss("Good try! Look at the picture again.")}
          />
        )}
      </div>
    </ActivityShell>
  );
}

// ================================================================= PUZZLES (category "puzzles")
/** Shadow matching: drag each picture onto its dark shadow. */
function ShadowMatch() {
  const pool = [...EASY_ANIMALS.map((a) => a.art), ...EASY_VEHICLES.map((v) => v.art), ...["apple", "banana", "pineapple", "star", "umbrella", "house", "teddy", "guitar"]];
  return (
    <MatchPairs
      activityKey="puzzles/shadow"
      title="Shadow Match"
      prompt="Drag each picture to its shadow!"
      makePairs={(lvl) =>
        sample(pool, [2, 3, 4][lvl] ?? 3).map((id) => ({
          id,
          label: id,
          piece: art(id, "h-20 w-20 sm:h-24 sm:w-24"),
          target: <div className="h-20 w-20 sm:h-24 sm:w-24" style={{ filter: "brightness(0) opacity(0.55)" }}>{art(id, "h-full w-full")}</div>,
          sayOnMatch: "It matches the shadow!",
          bg: "#e9e4f0",
        }))
      }
    />
  );
}

/** Find the different one: three the same, one different. */
function FindDifferent() {
  return (
    <QuizGame<string>
      activityKey="puzzles/different"
      title="Find the Different One"
      makeRound={(lvl) => {
        const kind = pick(lvl === 0 ? ["object", "object", "color"] : ["object", "color", "shape", "category"]);
        if (kind === "color") {
          const base = pick(COLORS.filter((c) => !["white", "black"].includes(c.id)));
          const odd = pick(COLORS.filter((c) => c.id !== base.id && c.id !== "white"));
          const thing = pick(["balloon", "star", "heart", "flower"]);
          const choices = shuffle([0, 1, 2, 3]).map((k) => ({ id: k === 0 ? "odd" : `s${k}`, label: k === 0 ? odd.name : base.name, content: art(thing, "h-4/5 w-4/5", k === 0 ? odd.hex : base.hex) }));
          return { prompt: "Which one is different?", speak: "Zeke, which one is different?", answer: "odd", praise: [`Yes! That one is ${odd.name.toLowerCase()}! The others are ${base.name.toLowerCase()}.`], choices, cols: 2 };
        }
        if (kind === "shape") {
          const [a, b] = sample(SHAPES, 2);
          const choices = shuffle([0, 1, 2, 3]).map((k) => ({ id: k === 0 ? "odd" : `s${k}`, label: k === 0 ? b.name : a.name, content: <ShapeIcon s={k === 0 ? b : a} color={a.color} className="h-4/5 w-4/5" /> }));
          return { prompt: "Which shape is different?", speak: "Which shape is different?", answer: "odd", praise: [`Yes! That one is a ${b.name.toLowerCase()}!`], choices, cols: 2 };
        }
        if (kind === "category") {
          const fruits = sample(FRUITS, 3);
          const odd = pick(EASY_ANIMALS);
          const choices = shuffle([...fruits.map((f) => ({ id: f.id, label: f.name, content: art(f.art) })), { id: "odd", label: odd.name, content: art(odd.art) }]);
          return { prompt: "Which one does not belong?", speak: "Three are fruits. Which one does not belong?", answer: "odd", praise: [`Yes! The ${odd.name.toLowerCase()} is not a fruit!`], choices, cols: 2 };
        }
        const [a, b] = sample([...EASY_ANIMALS.map((x) => x.art), ...FRUITS.slice(0, 8).map((x) => x.art), ...EASY_VEHICLES.map((x) => x.art)], 2);
        const choices = shuffle([0, 1, 2, 3]).map((k) => ({ id: k === 0 ? "odd" : `s${k}`, label: k === 0 ? b : a, content: art(k === 0 ? b : a) }));
        return { prompt: "Which one is different?", speak: "Look! Which one is different?", answer: "odd", praise: ["Yes! That one is different!"], choices, cols: 2 };
      }}
    />
  );
}

/** Big or small? */
function BigSmall() {
  const pool = [...EASY_ANIMALS.map((a) => a.art), "apple", "ball", "car", "teddy", "star", "house"];
  return (
    <QuizGame<string>
      activityKey="puzzles/size"
      title="Big or Small?"
      makeRound={(lvl, i) => {
        const id = pick(pool);
        const wantBig = i % 2 === 0;
        const sizes = lvl === 0 ? ["h-[95%] w-[95%]", "h-[40%] w-[40%]"] : ["h-[95%] w-[95%]", "h-[62%] w-[62%]", "h-[35%] w-[35%]"];
        const order = shuffle(sizes.map((s, k) => ({ s, k })));
        const target = wantBig ? 0 : sizes.length - 1;
        return {
          prompt: wantBig ? "Tap the BIG one!" : "Tap the small one!",
          speak: wantBig ? "Zeke, can you find the big one?" : "Zeke, can you find the small one?",
          answer: String(target),
          praise: wantBig ? ["Yes! That one is BIG!"] : ["Yes! That one is small!"],
          cols: sizes.length,
          choices: order.map(({ s, k }) => ({ id: String(k), label: k === 0 ? "big" : k === sizes.length - 1 ? "small" : "medium", content: <div className="grid h-full w-full place-items-center">{art(id, s)}</div> })),
        };
      }}
    />
  );
}

/** Follow the instructions: "Tap the red ball", "Find the big elephant", "Touch the yellow star". */
function FollowInstructions() {
  return (
    <QuizGame<string>
      activityKey="puzzles/follow"
      title="Follow the Instructions"
      makeRound={(lvl) => {
        const things = ["ball", "star", "balloon", "car", "heart", "flower"];
        const thing = pick(things);
        const cs = sample(COLORS.filter((c) => !["white", "black", "gray", "brown"].includes(c.id)), lvl === 0 ? 3 : 4);
        const target = cs[0];
        const withSize = lvl >= 1 && Math.random() < 0.5;
        const nice = thing === "ball" ? "ball" : thing;
        if (withSize) {
          // same colour twice, different size: "tap the BIG red ball"
          const big = Math.random() < 0.5;
          const choices = shuffle([
            { id: "t", label: `${big ? "big" : "small"} ${target.name} ${nice}`, content: <div className="grid h-full w-full place-items-center">{art(thing, big ? "h-[95%] w-[95%]" : "h-[45%] w-[45%]", target.hex)}</div> },
            { id: "x1", label: `${big ? "small" : "big"} ${target.name} ${nice}`, content: <div className="grid h-full w-full place-items-center">{art(thing, big ? "h-[45%] w-[45%]" : "h-[95%] w-[95%]", target.hex)}</div> },
            ...cs.slice(1, 3).map((c, k) => ({ id: `y${k}`, label: `${c.name} ${nice}`, content: <div className="grid h-full w-full place-items-center">{art(thing, "h-[80%] w-[80%]", c.hex)}</div> })),
          ]);
          return { prompt: `Tap the ${big ? "BIG" : "small"} ${target.name.toLowerCase()} ${nice}!`, speak: `Tap the ${big ? "big" : "small"} ${target.name.toLowerCase()} ${nice}!`, answer: "t", praise: ["You listened so well, Zeke!"], choices, cols: 2 };
        }
        return {
          prompt: `Tap the ${target.name.toLowerCase()} ${nice}!`,
          speak: pick([`Tap the ${target.name.toLowerCase()} ${nice}!`, `Touch the ${target.name.toLowerCase()} ${nice}!`, `Find the ${target.name.toLowerCase()} ${nice}!`]),
          answer: target.id,
          praise: [`Yes! The ${target.name.toLowerCase()} ${nice}!`],
          choices: shuffle(cs).map((c) => ({ id: c.id, label: `${c.name} ${nice}`, content: art(thing, "h-4/5 w-4/5", c.hex) })),
        };
      }}
    />
  );
}

// ================================================================= MATCHING (category "matching")
function MatchSame() {
  const pool = [...EASY_ANIMALS.map((a) => a.art), ...FRUITS.slice(0, 10).map((f) => f.art), ...EASY_VEHICLES.map((v) => v.art)];
  return (
    <MatchPairs
      activityKey="matching/same"
      title="Match the Same"
      prompt="Drag each picture to the one that is the same!"
      makePairs={(lvl) => sample(pool, [2, 3, 4][lvl] ?? 3).map((id) => ({ id, label: id, piece: art(id, "h-20 w-20 sm:h-24 sm:w-24"), target: art(id, "h-20 w-20 sm:h-24 sm:w-24"), sayOnMatch: "They are the same!" }))}
    />
  );
}

const GOES: { a: string; b: string; say: string }[] = [
  { a: "dog", b: "ball", say: "The dog plays with the ball!" },
  { a: "monkey", b: "banana", say: "The monkey eats a banana!" },
  { a: "rabbit", b: "carrot", say: "The rabbit loves carrots!" },
  { a: "bee", b: "flower", say: "The bee visits the flower!" },
  { a: "rain", b: "umbrella", say: "We use an umbrella in the rain!" },
  { a: "toothbrush", b: "tongueIcon", say: "We brush our teeth!" },
  { a: "bed", b: "pillow", say: "The pillow goes on the bed!" },
  { a: "spoon", b: "plate", say: "We eat from a plate with a spoon!" },
  { a: "cow", b: "milk", say: "Cows give us milk!" },
  { a: "chicken", b: "egg", say: "Chickens lay eggs!" },
  { a: "fireTruck", b: "stormy", say: "" },
  { a: "airplane", b: "airport", say: "The airplane lands at the airport!" },
  { a: "boat", b: "harbor", say: "The boat stops at the harbor!" },
  { a: "mouse", b: "cheese", say: "The mouse likes cheese!" },
].filter((x) => x.say);

function GoesTogether() {
  return (
    <MatchPairs
      activityKey="matching/together"
      title="What Goes Together?"
      prompt="Drag each picture to what goes with it!"
      makePairs={(lvl) => sample(GOES, [2, 3, 3][lvl] ?? 3).map((g) => ({ id: g.a, label: g.a, piece: art(g.a, "h-20 w-20 sm:h-24 sm:w-24"), target: art(g.b, "h-20 w-20 sm:h-24 sm:w-24"), sayOnMatch: g.say }))}
    />
  );
}

function MatchColor() {
  return (
    <MatchPairs
      activityKey="matching/color"
      title="Color Match"
      prompt="Drag each fruit to its color!"
      makePairs={() => {
        const seen = new Set<string>();
        const picks = shuffle(FOODS.filter((f) => f.kind === "fruit" || f.kind === "vegetable")).filter((f) => (seen.has(f.color) || f.color === "white" ? false : (seen.add(f.color), true)));
        return picks.slice(0, 3).map((f) => ({ id: f.color, label: f.name, piece: art(f.art, "h-20 w-20 sm:h-24 sm:w-24"), target: <Splat c={colorBy(f.color)} className="h-20 w-20 sm:h-24 sm:w-24" />, sayOnMatch: `The ${f.name.toLowerCase()} is ${colorBy(f.color).name.toLowerCase()}!` }));
      }}
    />
  );
}

function MatchShape() {
  const pairs = SHAPES.flatMap((s) => s.things.map((t) => ({ shape: s.id, art: t.art, word: t.word })));
  return (
    <MatchPairs
      activityKey="matching/shape"
      title="Shape Match"
      prompt="Drag each thing to its shape!"
      makePairs={() => {
        const seen = new Set<string>();
        return shuffle(pairs)
          .filter((p) => (seen.has(p.shape) ? false : (seen.add(p.shape), true)))
          .slice(0, 3)
          .map((p) => ({ id: p.shape, label: p.word, piece: art(p.art, "h-20 w-20 sm:h-24 sm:w-24"), target: <ShapeIcon s={shapeBy(p.shape)} className="h-20 w-20 sm:h-24 sm:w-24" />, sayOnMatch: `The ${p.word} is a ${shapeBy(p.shape).name.toLowerCase()}!` }));
      }}
    />
  );
}

/** Object sorting into baskets: fruits / animals / vehicles, or by colour or shape. */
function SortObjects() {
  return (
    <SortBins
      activityKey="matching/sort"
      title="Sorting Baskets"
      prompt="Put each thing in the right basket!"
      total={4}
      make={(lvl, i) => {
        const mode = i % 2 === 0 ? "kind" : lvl === 0 ? "kind" : pick(["color", "shape"]);
        if (mode === "color") {
          const cs = sample(COLORS.filter((c) => ["red", "yellow", "blue", "green"].includes(c.id)), 2);
          return {
            bins: cs.map((c) => ({ id: c.id, label: `the ${c.name.toLowerCase()} basket`, color: c.hex, header: <><Splat c={c} className="h-9 w-9" />{c.name}</> })),
            items: shuffle(cs.flatMap((c) => sample(["ball", "star", "balloon", "heart", "car"], 2).map((t) => ({ id: `${c.id}-${t}`, bin: c.id, label: `${c.name} ${t}`, content: art(t, "h-full w-full", c.hex), sayOnSort: `${c.name}!` })))),
          };
        }
        if (mode === "shape") {
          const ss = sample(SHAPES.slice(0, 6), 2);
          const tints = ["#ff7eb6", "#3fb8f5", "#2fc99a", "#ffb627"];
          return {
            bins: ss.map((s) => ({ id: s.id, label: `the ${s.name.toLowerCase()} basket`, color: s.color, header: <><ShapeIcon s={s} className="h-9 w-9" />{s.name}</> })),
            items: shuffle(ss.flatMap((s) => sample(tints, 2).map((t, k) => ({ id: `${s.id}-${k}`, bin: s.id, label: s.name, content: <ShapeIcon s={s} color={t} className="h-full w-full" />, sayOnSort: `${s.name}!` })))),
          };
        }
        const groups = [
          { id: "fruit", name: "Fruits", art: "apple", color: "#ff4d5e", items: FRUITS.map((f) => f.art) },
          { id: "animal", name: "Animals", art: "lion", color: "#ffb627", items: EASY_ANIMALS.map((a) => a.art) },
          { id: "vehicle", name: "Vehicles", art: "car", color: "#3fb8f5", items: EASY_VEHICLES.map((v) => v.art) },
        ];
        const use = lvl === 0 ? sample(groups, 2) : groups;
        return {
          bins: use.map((g) => ({ id: g.id, label: g.name, color: g.color, header: <><Art id={g.art} className="h-9 w-9" />{g.name}</> })),
          items: shuffle(use.flatMap((g) => sample(g.items, 2).map((a) => ({ id: `${g.id}-${a}`, bin: g.id, label: a, content: art(a, "h-full w-full"), sayOnSort: `Yes! It goes with the ${g.name.toLowerCase()}!` })))),
        };
      }}
    />
  );
}

// ================================================================= PATTERNS (category "patterns")
type Tok = { id: string; label: string; node: ReactNode };
const colorTok = (id: string, thing = "balloon"): Tok => {
  const c = colorBy(id);
  return { id: `c-${id}`, label: c.name, node: art(thing, "h-full w-full", c.hex) };
};
const shapeTok = (id: string): Tok => {
  const s = shapeBy(id);
  return { id: `s-${id}`, label: s.name, node: <ShapeIcon s={s} className="h-full w-full" /> };
};
const artTok = (id: string, label: string): Tok => ({ id: `a-${id}`, label, node: art(id, "h-full w-full") });

function makePattern(lvl: number, kind: "color" | "shape" | "picture" | "mixed") {
  const k = kind === "mixed" ? pick(["color", "shape", "picture"] as const) : kind;
  const pool: Tok[] =
    k === "color" ? sample(["red", "blue", "yellow", "green", "purple", "orange"], 3).map((c) => colorTok(c)) : k === "shape" ? sample(["circle", "square", "triangle", "star", "heart"], 3).map(shapeTok) : sample([["cat", "cat"], ["dog", "dog"], ["apple", "apple"], ["banana", "banana"], ["car", "car"], ["sun", "sun"], ["moon", "moon"], ["duck", "duck"]], 3).map(([a, l]) => artTok(a, l));
  // AB, AAB, ABB, ABC — from easy to hard
  const unit = lvl === 0 ? [0, 1] : lvl === 1 ? pick([[0, 1], [0, 0, 1], [0, 1, 1]]) : pick([[0, 1, 2], [0, 0, 1], [0, 1, 1], [0, 1]]);
  const len = Math.max(unit.length * 2 + 1, 5);
  const seq = Array.from({ length: len }, (_, i) => pool[unit[i % unit.length]]);
  const answer = seq[seq.length - 1];
  const used = Array.from(new Set(unit)).map((u) => pool[u]);
  const options = shuffle(Array.from(new Map([...used, ...pool].map((t) => [t.id, t])).values()).slice(0, 3));
  return { seq: seq.slice(0, -1), answer, options };
}

function PatternGame({ activityKey, title, kind }: { activityKey: string; title: string; kind: "color" | "shape" | "picture" | "mixed" }) {
  return (
    <QuizGame<string>
      activityKey={activityKey}
      title={title}
      makeRound={(lvl) => {
        const p = makePattern(lvl, kind);
        const readOut = [...p.seq.map((t) => t.label), "what?"].join(", ");
        return {
          prompt: "What comes next?",
          speak: [readOut, "What comes next, Zeke?"],
          answer: p.answer.id,
          praise: [`Yes! ${p.answer.label}!`, "You found the pattern!"],
          stage: (
            <div className="flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-[2rem] bg-white/80 p-3 shadow-pop sm:gap-3">
              {p.seq.map((t, i) => (
                <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.12 }} className="h-12 w-12 xs:h-14 xs:w-14 sm:h-20 sm:w-20">
                  {t.node}
                </motion.div>
              ))}
              <div className="grid h-12 w-12 place-items-center rounded-2xl border-4 border-dashed border-grape bg-grape-soft text-3xl font-bold text-grape-deep xs:h-14 xs:w-14 sm:h-20 sm:w-20">?</div>
            </div>
          ),
          cols: 3,
          choices: p.options.map((t) => ({ id: t.id, label: t.label, content: <div className="h-4/5 w-4/5">{t.node}</div> })),
        };
      }}
    />
  );
}

/** Sound pattern: Leo plays a rhythm with animal sounds, Zeke picks what comes next. */
function SoundPattern() {
  const voices = [
    { id: "dog", label: "Woof" },
    { id: "cat", label: "Meow" },
    { id: "cow", label: "Moo" },
    { id: "duck", label: "Quack" },
  ];
  return (
    <QuizGame<string>
      activityKey="patterns/sound"
      title="Sound Patterns"
      makeRound={() => {
        const [a, b] = sample(voices, 2);
        const seq = [a, b, a, b, a];
        return {
          prompt: "Listen! What comes next?",
          speak: [...seq.map((x) => x.label), "What comes next?"],
          answer: b.id,
          praise: [`Yes! ${b.label}!`, "Great listening!"],
          stage: (
            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-[2rem] bg-white/80 p-3 shadow-pop sm:gap-3">
              {seq.map((x, i) => (
                <button key={i} type="button" onClick={() => void playAnimal(x.id)} aria-label={x.label} className="h-12 w-12 sm:h-20 sm:w-20">
                  {art(ANIMALS.find((q) => q.id === x.id)!.art, "h-full w-full")}
                </button>
              ))}
              <div className="grid h-12 w-12 place-items-center rounded-2xl border-4 border-dashed border-grape bg-grape-soft text-3xl font-bold text-grape-deep sm:h-20 sm:w-20">?</div>
            </div>
          ),
          cols: 2,
          choices: shuffle([a, b]).map((x) => ({ id: x.id, label: x.label, content: art(ANIMALS.find((q) => q.id === x.id)!.art) })),
        };
      }}
    />
  );
}

/** Ordering by size: smallest to biggest (a sequence). */
function SizeOrder() {
  return (
    <QuizGame<string>
      activityKey="patterns/size"
      title="Small, Bigger, Biggest"
      makeRound={() => {
        const id = pick(["teddy", "ball", "star", "apple", "elephant", "car"]);
        const sizes = ["h-[35%] w-[35%]", "h-[62%] w-[62%]", "h-[95%] w-[95%]"];
        const missing = pick([0, 1, 2]);
        const names = ["small", "bigger", "biggest"];
        return {
          prompt: "Which one goes in the empty box?",
          speak: ["Small, bigger, biggest!", "Which one goes in the empty box?"],
          answer: String(missing),
          praise: [`Yes! ${names[missing]}!`],
          stage: (
            <div className="flex items-end gap-2 rounded-[2rem] bg-white/80 p-3 shadow-pop sm:gap-4">
              {sizes.map((s, k) => (
                <div key={k} className={`grid h-24 w-24 place-items-center rounded-2xl sm:h-28 sm:w-28 ${k === missing ? "border-4 border-dashed border-grape bg-grape-soft" : "bg-white"}`}>
                  {k === missing ? <span className="text-4xl font-bold text-grape-deep">?</span> : art(id, s)}
                </div>
              ))}
            </div>
          ),
          cols: 3,
          choices: shuffle([0, 1, 2]).map((k) => ({ id: String(k), label: names[k], content: <div className="grid h-full w-full place-items-center">{art(id, sizes[k])}</div> })),
        };
      }}
    />
  );
}

/** More or less (moved here from Numbers for the brain-games set too). */
function MoreLess() {
  return (
    <QuizGame<string>
      activityKey="puzzles/more"
      title="More or Less?"
      makeRound={(lvl, i) => {
        const less = i % 2 === 1;
        const thing = pick(["apple", "star", "duck", "ball", "car", "fish"]);
        let a = 1 + Math.floor(Math.random() * [5, 8, 10][lvl]!);
        let b = 1 + Math.floor(Math.random() * [5, 8, 10][lvl]!);
        while (Math.abs(a - b) < (lvl === 0 ? 2 : 1)) b = 1 + Math.floor(Math.random() * 6);
        [a, b] = shuffle([a, b]);
        const ans = less ? (a < b ? "L" : "R") : a > b ? "L" : "R";
        const group = (n: number) => (
          <div className="flex flex-wrap justify-center gap-1">
            {Array.from({ length: n }).map((_, k) => (
              <div key={k} className={n > 6 ? "h-8 w-8 sm:h-10 sm:w-10" : "h-11 w-11 sm:h-14 sm:w-14"}>
                {art(thing, "h-full w-full")}
              </div>
            ))}
          </div>
        );
        return {
          prompt: less ? "Which side has LESS?" : "Which side has MORE?",
          speak: less ? "Which side has less?" : "Which side has more?",
          answer: ans,
          praise: [less ? "Yes! That side has less!" : "Yes! That side has more!"],
          cols: 2,
          choices: [
            { id: "L", label: `${a}`, content: group(a), bg: "#fff1c9" },
            { id: "R", label: `${b}`, content: group(b), bg: "#d6f0ff" },
          ],
        };
      }}
    />
  );
}

export const MEMORY_ACTIVITIES = { animals: MemoryAnimals, vehicles: MemoryVehicles, fruits: MemoryFruits, shapes: MemoryShapes, missing: WhatsMissing };
export const PUZZLE_ACTIVITIES = { picture: () => <PuzzleGame />, shadow: ShadowMatch, different: FindDifferent, size: BigSmall, more: MoreLess, follow: FollowInstructions };
export const MATCHING_ACTIVITIES = { same: MatchSame, together: GoesTogether, color: MatchColor, shape: MatchShape, sort: SortObjects };
export const PATTERN_ACTIVITIES = {
  colors: () => <PatternGame activityKey="patterns/colors" title="Color Patterns" kind="color" />,
  shapes: () => <PatternGame activityKey="patterns/shapes" title="Shape Patterns" kind="shape" />,
  pictures: () => <PatternGame activityKey="patterns/pictures" title="Picture Patterns" kind="picture" />,
  sound: SoundPattern,
  size: SizeOrder,
  mixed: () => <PatternGame activityKey="patterns/mixed" title="Pattern Master" kind="mixed" />,
};
void OBJECTS;
