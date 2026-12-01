"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { OBJECTS, NATURE, WEATHER, PLANT_PARTS, INSTRUMENTS } from "@/data/world";
import { Art } from "@/illustrations";
import { ActivityShell } from "@/components/game/ActivityShell";
import { ExploreGrid } from "@/components/game/templates/ExploreGrid";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { MatchPairs } from "@/components/game/templates/MatchPairs";
import { SceneHunt } from "@/components/game/templates/SceneHunt";
import { playSound } from "@/services/audio/sounds";
import { say, sfx } from "@/services/audio/audio-manager";
import { markExplored, recordComplete } from "@/services/progress";
import { pick, sample, shuffle } from "@/utils/store";
import { BodySong } from "@/modules/body";
import { Volume2 } from "lucide-react";
import { scatter } from "@/modules/alphabet";

const a = (art: string, cls = "h-4/5 w-4/5") => <Art id={art} className={cls} />;

// ================================================================= everyday objects
function ThingsAtHome() {
  return (
    <ExploreGrid
      activityKey="objects/learn"
      title="Things at Home"
      prompt="Tap a thing to learn its name!"
      completeAfter={8}
      items={OBJECTS.map((o) => ({ id: o.id, name: o.name[0].toUpperCase() + o.name.slice(1), art: o.art, lines: [`This is a ${o.name}!`, o.fact] }))}
    />
  );
}

function WhereIsIt() {
  return (
    <QuizGame<string>
      activityKey="objects/find"
      title="Where Is It?"
      makeRound={(lvl, _i, prev) => {
        const t = pick(OBJECTS.filter((o) => o.id !== prev?.answer));
        const opts = sample(OBJECTS, lvl === 0 ? 3 : 4, t);
        return {
          prompt: `Where is the ${t.name}?`,
          speak: pick([`Where is the ${t.name}?`, `Can you find the ${t.name}?`]),
          answer: t.id,
          praise: [`Yes! The ${t.name}!`, t.fact],
          onCorrect: () => markExplored("objects", t.id),
          choices: opts.map((o) => ({ id: o.id, label: o.name, content: a(o.art) })),
        };
      }}
    />
  );
}

const GOES_WITH: [string, string, string][] = [
  ["toothbrush", "tongueIcon", "We brush our teeth with a toothbrush!"],
  ["spoon", "plate", "We eat from a plate with a spoon!"],
  ["shoes", "feet", "We wear shoes on our feet!"],
  ["soap", "handIcon", "We wash our hands with soap!"],
  ["cup", "milk", "We drink milk from a cup!"],
  ["bed", "pillow", "We sleep in a bed with a pillow!"],
  ["umbrella", "rain", "An umbrella keeps us dry in the rain!"],
  ["book", "eyeIcon", "We read a book with our eyes!"],
  ["chair", "table", "We sit on a chair at the table!"],
  ["key", "door", ""],
].filter(([x]) => x !== "key") as [string, string, string][];

function GoesTogether() {
  return (
    <MatchPairs
      activityKey="objects/match"
      title="What Goes Together?"
      prompt="Drag each thing to what it goes with!"
      makePairs={() =>
        sample(GOES_WITH, 3).map(([x, y, line]) => ({
          id: x,
          label: x,
          piece: a(x === "feet" ? "shoes" : x, "h-20 w-20 sm:h-24 sm:w-24"),
          target: a(y === "feet" ? "shoes" : y, "h-20 w-20 sm:h-24 sm:w-24"),
          sayOnMatch: line,
        }))
      }
    />
  );
}

function RoomScene() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <rect width="400" height="300" fill="#fff1c9" />
      <rect y="210" width="400" height="90" fill="#e9c39d" />
      <path d="M0 210 H400" stroke="#c99a6a" strokeWidth="4" />
      <rect x="20" y="30" width="360" height="12" rx="4" fill="#ffd9ea" />
      {[60, 140, 220, 300].map((x) => <circle key={x} cx={x} cy="120" r="3" fill="#ffc9a8" />)}
      <rect x="150" y="230" width="100" height="40" rx="20" fill="#ffd0d0" opacity="0.7" />
    </svg>
  );
}

function MyRoom() {
  return (
    <SceneHunt
      activityKey="objects/scene"
      title="My Room"
      background={<RoomScene />}
      make={(lvl) => {
        const items = sample(OBJECTS, [6, 8, 10][lvl] ?? 8);
        const targets = sample(items, lvl === 0 ? 1 : 2);
        const spots = scatter(items.length).map((p, i) => ({ id: items[i].id, ...p, size: p.size * 1.2, label: items[i].name, content: <Art id={items[i].art} className="h-full w-full" /> }));
        const names = targets.map((t) => `the ${t.name}`).join(" and ");
        return { prompt: `Find ${names}!`, speak: `Zeke, can you find ${names}?`, targets: targets.map((t) => t.id), spots, found: (id) => `The ${OBJECTS.find((o) => o.id === id)!.name}!` };
      }}
    />
  );
}

// ================================================================= nature
function NatureWalk() {
  return (
    <ExploreGrid
      activityKey="nature/learn"
      title="Nature Walk"
      prompt="Tap to explore nature!"
      completeAfter={8}
      items={NATURE.map((n) => ({
        id: n.id,
        name: n.name[0].toUpperCase() + n.name.slice(1),
        art: n.art,
        lines: [`${n.name === "rain" || n.name === "grass" ? "This is" : n.name.endsWith("s") ? "These are" : "This is the"} ${n.name}!`, n.fact],
        sound: n.id === "rain" ? () => playSound("nature", "rain") : n.id === "ocean" ? () => playSound("nature", "waves") : n.id === "river" ? () => playSound("nature", "stream") : n.id === "tree" ? () => playSound("nature", "birdsong") : undefined,
        motion: n.where === "sky" ? "float" : "bounce",
      }))}
    />
  );
}

function Weather() {
  const [sel, setSel] = useState<(typeof WEATHER)[number] | null>(null);
  const [seen, setSeen] = useState(new Set<string>());
  const tap = async (w: (typeof WEATHER)[number]) => {
    setSel(w);
    sfx("pop");
    markExplored("nature", w.id);
    const s = new Set(seen).add(w.id);
    setSeen(s);
    if (s.size === WEATHER.length && seen.size < WEATHER.length) recordComplete("nature/weather", 3);
    await say(`It's ${w.name}!`);
    await playSound("nature", w.sound);
    await say(w.fact.split("! ")[1] ?? w.fact);
  };
  return (
    <ActivityShell activityKey="nature/weather" title="What's the Weather?" prompt={sel ? `It's ${sel.name}!` : "Tap the weather, Zeke!"}>
      <div className="flex w-full flex-col items-center gap-4">
        {sel && (
          <motion.div key={sel.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex w-full max-w-2xl items-center gap-4 rounded-[2rem] bg-white p-4 shadow-pop">
            <Art id={sel.art} className="h-32 w-32 shrink-0 sm:h-40 sm:w-40" />
            <div className="flex flex-col gap-2">
              <span className="text-4xl font-bold capitalize sm:text-5xl">{sel.name}</span>
              <span className="text-xl font-semibold text-ink-soft">{sel.fact}</span>
              <span className="flex items-center gap-2 text-lg font-bold">
                Bring: <Art id={sel.wear} className="h-12 w-12" />
              </span>
            </div>
          </motion.div>
        )}
        <div className="grid w-full max-w-4xl grid-cols-3 gap-3 sm:grid-cols-5">
          {WEATHER.map((w) => (
            <button key={w.id} type="button" onClick={() => void tap(w)} className={`flex flex-col items-center rounded-3xl bg-white p-2 shadow-pop-sm ${sel?.id === w.id ? "ring-[5px] ring-grape" : ""}`} data-item={w.id}>
              <Art id={w.art} className="aspect-square w-full" />
              <span className="text-lg font-bold capitalize">{w.name}</span>
            </button>
          ))}
        </div>
      </div>
    </ActivityShell>
  );
}

function PlantParts() {
  return (
    <QuizGame<string>
      activityKey="nature/plant"
      title="Parts of a Plant"
      makeRound={(_lvl, i) => {
        const learn = i < PLANT_PARTS.length && i % 2 === 0;
        const t = learn ? PLANT_PARTS[i] : pick(PLANT_PARTS);
        return {
          prompt: `Which picture shows the ${t.name}?`,
          speak: [`${t.fact}`, `Zeke, which picture shows the ${t.name}?`],
          answer: t.id,
          praise: [`Yes! These are the ${t.name}!`.replace("These are the stem", "This is the stem").replace("These are the flower", "This is the flower").replace("These are the fruit", "This is the fruit"), t.fact],
          cols: 3,
          choices: sample(PLANT_PARTS, 3, t).map((p) => ({ id: p.id, label: p.name, content: <div className="flex h-full w-full flex-col items-center justify-center">{a(p.art, "h-3/4 w-3/4")}<span className="font-bold capitalize">{p.name}</span></div> })),
        };
      }}
    />
  );
}

function FindNature() {
  const ALL = [...NATURE, ...WEATHER.map((w) => ({ id: w.id, name: w.name, art: w.art, where: "sky", fact: w.fact }))];
  return (
    <QuizGame<string>
      activityKey="nature/find"
      title="Find in Nature"
      makeRound={(lvl, _i, prev) => {
        const t = pick(ALL.filter((x) => x.id !== prev?.answer));
        return {
          prompt: `Find the ${t.name}!`,
          speak: `Zeke, can you find the ${t.name}?`,
          answer: t.id,
          praise: [`Yes! ${t.fact}`],
          onCorrect: () => markExplored("nature", t.id),
          choices: sample(ALL.filter((x) => x.art !== t.art || x.id === t.id), lvl === 0 ? 3 : 4, t).map((x) => ({ id: x.id, label: x.name, content: a(x.art) })),
        };
      }}
    />
  );
}

function DayNight() {
  const DAY = ["sun", "sunny", "rainbow", "flower", "cloud"];
  const NIGHT = ["moon", "stars", "bed", "owl"];
  return (
    <QuizGame<string>
      activityKey="nature/sky"
      title="Day and Night"
      makeRound={() => {
        const isDay = Math.random() < 0.5;
        const t = pick(isDay ? DAY : NIGHT);
        return {
          prompt: "Is it day or night?",
          speak: "Look! Is it day or night?",
          answer: isDay ? "day" : "night",
          praise: isDay ? ["Yes! We see it in the day!"] : ["Yes! We see it at night! Goodnight!"],
          stage: <div className="rounded-[2rem] bg-white p-3 shadow-pop">{a(t, "h-28 w-28 sm:h-36 sm:w-36")}</div>,
          cols: 2,
          choices: [
            { id: "day", label: "Day", bg: "#fff1c9", content: <div className="flex flex-col items-center">{a("sun", "h-20 w-20 sm:h-28 sm:w-28")}<span className="text-2xl font-bold">Day</span></div> },
            { id: "night", label: "Night", bg: "#3b4a6b", content: <div className="flex flex-col items-center text-white">{a("moon", "h-20 w-20 sm:h-28 sm:w-28")}<span className="text-2xl font-bold">Night</span></div> },
          ],
        };
      }}
    />
  );
}

// ================================================================= music
function MusicMakers() {
  return (
    <ExploreGrid
      activityKey="music/instruments"
      title="Music Makers"
      prompt="Tap an instrument to play it!"
      completeAfter={6}
      cols="grid-cols-3 sm:grid-cols-4"
      items={INSTRUMENTS.map((x) => ({ id: x.id, name: x.name[0].toUpperCase() + x.name.slice(1), art: x.art, lines: [`This is a ${x.name.replace(/s$/, "")}!`, `It goes ${x.says}`], sound: () => playSound("sfx", x.sound), motion: "wiggle" as const }))}
    />
  );
}

function GuessInstrument() {
  const list = INSTRUMENTS.filter((x) => x.id !== "xylophone");
  return (
    <QuizGame<string>
      activityKey="music/guess"
      title="Guess the Instrument"
      makeRound={(lvl, i, prev) => {
        const t = pick(list.filter((x) => x.id !== prev?.answer));
        const play = () => playSound("sfx", t.sound);
        return {
          prompt: "Listen! Which instrument is it?",
          speak: "Listen, Zeke! Which instrument is it?",
          answer: t.id,
          praise: [`Yes! The ${t.name} goes ${t.says}`],
          stage: (
            <button type="button" onClick={() => void play()} ref={(el) => { if (el && el.dataset.k !== t.id + i) { el.dataset.k = t.id + i; setTimeout(() => void play(), 2200); } }} className="relative grid h-24 w-24 place-items-center rounded-full bg-grape-deep text-white shadow-pop" aria-label="Play the sound again" data-testid="listen">
              <span className="absolute inset-0 rounded-full bg-grape/60" style={{ animation: "pulse-ring 1.8s ease-out infinite" }} />
              <Volume2 className="relative h-12 w-12" />
            </button>
          ),
          choices: sample(list, lvl === 0 ? 3 : 4, t).map((x) => ({ id: x.id, label: x.name, content: a(x.art) })),
        };
      }}
    />
  );
}

/** A big friendly 8-key piano (C major scale), each key a colour. Free play. */
function MyPiano() {
  const KEYS = [
    { n: "Do", f: 261.63, c: "#ff4d5e" },
    { n: "Re", f: 293.66, c: "#ff9a1f" },
    { n: "Mi", f: 329.63, c: "#ffd21f" },
    { n: "Fa", f: 349.23, c: "#3cc44a" },
    { n: "So", f: 392.0, c: "#3fb8f5" },
    { n: "La", f: 440.0, c: "#2f7bf5" },
    { n: "Ti", f: 493.88, c: "#9050f0" },
    { n: "Do", f: 523.25, c: "#ff6fb0" },
  ];
  const [hit, setHit] = useState<number | null>(null);
  const [count, setCount] = useState(0);
  const play = async (i: number) => {
    const { audio } = await import("@/services/audio/audio-manager");
    const ctx = audio.context;
    const out = audio.effectsOut;
    setHit(i);
    setTimeout(() => setHit(null), 200);
    const c = count + 1;
    setCount(c);
    if (c === 16) {
      recordComplete("music/piano", 3);
      void say("What beautiful music, Zeke!");
    }
    if (!ctx || !out) return;
    const t = ctx.currentTime;
    [1, 2].forEach((h, k) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = k ? "sine" : "triangle";
      o.frequency.value = KEYS[i].f * h;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(k ? 0.06 : 0.3, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + 1.3);
    });
  };
  return (
    <ActivityShell activityKey="music/piano" title="My Piano" prompt="Tap the keys to make music!">
      <div className="play-surface grid w-full max-w-4xl grid-cols-4 gap-1.5 rounded-[2rem] bg-ink p-3 shadow-pop xs:flex sm:gap-3 sm:p-5">
        {KEYS.map((k, i) => (
          <motion.button
            key={i}
            type="button"
            aria-label={`${k.n} key`}
            onPointerDown={(e) => {
              e.preventDefault();
              void play(i);
            }}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && void play(i)}
            animate={hit === i ? { y: 8, scale: 0.97 } : { y: 0, scale: 1 }}
            className="flex h-[min(26dvh,11rem)] min-w-10 flex-1 flex-col xs:h-[min(50dvh,22rem)] items-center justify-end rounded-b-2xl rounded-t-md pb-3 text-lg font-bold text-white shadow-pop-sm sm:text-2xl"
            style={{ background: k.c }}
          >
            {k.n}
          </motion.button>
        ))}
      </div>
    </ActivityShell>
  );
}

export const OBJECT_ACTIVITIES = { learn: ThingsAtHome, find: WhereIsIt, match: GoesTogether, scene: MyRoom };
export const NATURE_ACTIVITIES = { learn: NatureWalk, weather: Weather, plant: PlantParts, find: FindNature, sky: DayNight };
export const MUSIC_ACTIVITIES = { instruments: MusicMakers, guess: GuessInstrument, song: () => <BodySong activityKey="music/song" />, piano: MyPiano };
void shuffle;
