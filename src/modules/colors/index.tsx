"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { COLORS, type ColorInfo } from "@/data/colors";
import { Art } from "@/illustrations";
import { ActivityShell } from "@/components/game/ActivityShell";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { MatchPairs } from "@/components/game/templates/MatchPairs";
import { SortBins } from "@/components/game/templates/SortBins";
import { SceneHunt, ParkScene } from "@/components/game/templates/SceneHunt";
import { PaintCanvas } from "@/engine/PaintCanvas";
import { COLORING_PAGES } from "./pictures";
import { say, sfx } from "@/services/audio/audio-manager";
import { markExplored, recordComplete } from "@/services/progress";
import { pick, sample, shuffle } from "@/utils/store";
import { scatter } from "../alphabet";
import { starBurst } from "@/components/rewards/StarBurst";

const CAT = "colors";
const BASIC = COLORS.slice(0, 7); // red..pink first
const pool = (lvl: number) => (lvl === 0 ? COLORS.slice(0, 4) : lvl === 1 ? BASIC : COLORS);

/** Paint-splat swatch for a colour. */
export function Splat({ c, className = "" }: { c: ColorInfo; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M50 10 C62 8 66 20 76 18 C88 16 92 30 86 40 C82 48 92 56 88 66 C84 80 70 76 62 86 C54 96 40 92 34 84 C28 76 12 80 10 66 C8 54 18 50 14 40 C10 28 22 18 32 20 C40 22 40 12 50 10 Z"
        fill={c.hex}
        stroke={c.id === "white" ? "#c9c3d3" : "#3a2e4f"}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ellipse cx="38" cy="36" rx="8" ry="5" fill="#fff" opacity="0.45" transform="rotate(-30 38 36)" />
    </svg>
  );
}

const thingArt = (c: ColorInfo, k: number, cls = "h-full w-full") => {
  const t = c.things[k % c.things.length];
  return <Art id={t.art} color={t.tint} className={cls} />;
};

// ---------------------------------------------------------------- learn
function ColorFriends() {
  const [sel, setSel] = useState<ColorInfo | null>(null);
  const [n, setN] = useState(0);
  const tap = (c: ColorInfo) => {
    setSel(c);
    setN((x) => x + 1);
    sfx("pop");
    markExplored(CAT, c.id);
    void say([`Wow, Zeke! This is ${c.name.toUpperCase()}!`, `${c.things.map((t) => t.word).slice(0, 3).join(", ")}, are ${c.name.toLowerCase()}!`]);
  };
  return (
    <ActivityShell activityKey={`${CAT}/learn`} title="Color Friends" prompt={sel ? `This is ${sel.name}!` : "Tap a color, Zeke!"}>
      <div className="flex w-full flex-col items-center gap-5">
        {sel && (
          <motion.div key={n} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex w-full max-w-3xl flex-col items-center gap-3 rounded-[2.5rem] p-4 shadow-pop sm:flex-row sm:p-6" style={{ background: `${sel.hex}26` }}>
            <div className="flex items-center gap-3">
              <Splat c={sel} className="h-24 w-24 sm:h-32 sm:w-32" />
              <span className="text-5xl font-bold sm:text-6xl" style={{ color: sel.id === "white" ? "#8f8aa0" : sel.deep }}>
                {sel.name}
              </span>
            </div>
            <div className="grid flex-1 grid-cols-4 gap-2">
              {sel.things.map((t, k) => (
                <motion.button
                  key={k}
                  type="button"
                  aria-label={t.word}
                  onClick={() => {
                    sfx("boing");
                    void say(`A ${sel.name.toLowerCase()} ${t.word}!`);
                  }}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * k }}
                  className="flex aspect-square flex-col items-center justify-center rounded-2xl bg-white p-1 shadow-pop-sm"
                >
                  <Art id={t.art} color={t.tint} className="h-4/5 w-4/5" />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
        <div className="grid w-full max-w-4xl grid-cols-3 gap-3 xs:grid-cols-4 sm:gap-4 md:grid-cols-6">
          {COLORS.map((c) => (
            <motion.button key={c.id} type="button" onClick={() => tap(c)} whileTap={{ scale: 0.9 }} whileHover={{ rotate: -4 }} aria-label={c.name} className={`flex flex-col items-center rounded-3xl bg-white p-2 shadow-pop-sm ${sel?.id === c.id ? "ring-[5px] ring-grape" : ""}`} data-color={c.id}>
              <Splat c={c} className="h-16 w-16 sm:h-20 sm:w-20" />
              <span className="text-lg font-bold" style={{ color: c.id === "white" ? "#8f8aa0" : c.deep }}>
                {c.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </ActivityShell>
  );
}

// ---------------------------------------------------------------- find the color
function FindColor() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/find`}
      title="Find the Color"
      makeRound={(lvl, i, prev) => {
        const target = pick(pool(lvl).filter((c) => c.id !== prev?.answer));
        const opts = sample(pool(lvl), lvl === 0 ? 3 : 4, target);
        const objects = i % 2 === 1; // alternate swatches and real objects
        return {
          prompt: objects ? `Find the ${target.name.toLowerCase()} one!` : `Find ${target.name}!`,
          speak: objects ? `Zeke, can you find the ${target.name.toLowerCase()} one?` : `Zeke, can you find ${target.name.toLowerCase()}?`,
          answer: target.id,
          praise: [`Yes! That's ${target.name.toLowerCase()}!`],
          onCorrect: () => markExplored(CAT, target.id),
          choices: opts.map((c, k) => ({
            id: c.id,
            label: objects ? `${c.name} ${c.things[k % c.things.length].word}` : c.name,
            content: objects ? thingArt(c, k, "h-4/5 w-4/5") : <Splat c={c} className="h-4/5 w-4/5" />,
          })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- match by color
function ColorMatch() {
  return (
    <MatchPairs
      activityKey={`${CAT}/match`}
      title="Color Match"
      prompt="Drag each thing to its matching color!"
      makePairs={(lvl) =>
        sample(pool(lvl), 3).map((c) => {
          const k = Math.floor(Math.random() * c.things.length);
          return {
            id: c.id,
            label: `${c.name} ${c.things[k].word}`,
            piece: thingArt(c, k, "h-20 w-20 sm:h-24 sm:w-24"),
            target: <Splat c={c} className="h-20 w-20 sm:h-24 sm:w-24" />,
            sayOnMatch: `${c.name}!`,
            bg: `${c.hex}30`,
          };
        })
      }
    />
  );
}

// ---------------------------------------------------------------- sort into buckets
function ColorBuckets() {
  return (
    <SortBins
      activityKey={`${CAT}/sort`}
      title="Color Buckets"
      prompt="Put each thing in the bucket with the same color!"
      make={(lvl) => {
        const cs = sample(pool(lvl), lvl === 2 ? 3 : 2);
        const per = lvl === 0 ? 2 : 3;
        return {
          bins: cs.map((c) => ({ id: c.id, label: `the ${c.name.toLowerCase()} bucket`, color: c.id === "white" ? "#c9c3d3" : c.hex, header: <><Splat c={c} className="h-10 w-10" /> <span style={{ color: c.id === "white" ? "#8f8aa0" : c.deep }}>{c.name}</span></> })),
          items: shuffle(
            cs.flatMap((c) =>
              shuffle(c.things.map((_, k) => k))
                .slice(0, per)
                .map((k) => ({ id: `${c.id}-${k}`, bin: c.id, label: `${c.name} ${c.things[k].word}`, sayOnSort: `${c.name}!`, content: thingArt(c, k) })),
            ),
          ),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- coloring book
function PaintTime() {
  const [page, setPage] = useState(0);
  const [painted, setPainted] = useState<Set<string>>(new Set());
  const p = COLORING_PAGES[page];
  return (
    <ActivityShell activityKey={`${CAT}/paint`} title="Paint Time" prompt="Pick a color, then tap the picture!">
      <div className="flex w-full flex-col items-center gap-4">
        <div className="flex w-full flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center" role="radiogroup" aria-label="Pictures">
          {COLORING_PAGES.map((cp, k) => (
            <button
              key={cp.id}
              type="button"
              role="radio"
              aria-checked={page === k}
              onClick={() => {
                sfx("whoosh");
                setPage(k);
                setPainted(new Set());
                void say(`Let's color the ${cp.name.toLowerCase()}!`);
              }}
              className={`h-11 shrink-0 rounded-full px-3 text-base font-bold shadow-pop-sm sm:h-12 sm:px-4 sm:text-lg ${page === k ? "bg-grape text-white" : "bg-white"}`}
            >
              {cp.name}
            </button>
          ))}
        </div>
        <PaintCanvas
          key={p.id}
          regions={p.regions}
          outline={p.details}
          name={p.id}
          onPaint={(rid, color) => {
            const c = COLORS.find((x) => x.hex === color);
            if (c) void say(c.name);
            const next = new Set(painted).add(rid);
            setPainted(next);
            if (next.size === p.regions.length && painted.size !== p.regions.length) {
              starBurst();
              recordComplete(`${CAT}/paint`, 3);
              void say(["Wow, Zeke! What a beautiful picture!", "You're a great artist!"]);
            }
          }}
        />
      </div>
    </ActivityShell>
  );
}

// ---------------------------------------------------------------- color hunt
function ColorHunt() {
  return (
    <SceneHunt
      activityKey={`${CAT}/scene`}
      title="Color Hunt"
      background={<ParkScene />}
      make={(lvl) => {
        const target = pick(pool(lvl).filter((c) => c.id !== "white"));
        const count = lvl === 0 ? 2 : 3;
        const others = sample(COLORS.filter((c) => c.id !== target.id), [4, 6, 8][lvl] ?? 5);
        const list = shuffle([...Array.from({ length: count }, (_, k) => ({ c: target, k })), ...others.map((c, k) => ({ c, k }))]);
        const spots = scatter(list.length).map((pos, j) => {
          const { c, k } = list[j];
          return { id: `${c.id}-${j}`, ...pos, label: `${c.name} ${c.things[k % c.things.length].word}`, content: thingArt(c, k + j) };
        });
        return {
          prompt: `Find ${count} ${target.name.toLowerCase()} things!`,
          speak: `Zeke, can you find ${count} ${target.name.toLowerCase()} things?`,
          targets: spots.filter((s) => s.id.startsWith(`${target.id}-`)).map((s) => s.id),
          spots,
          found: () => `${target.name}!`,
        };
      }}
    />
  );
}

export const COLOR_ACTIVITIES = {
  learn: ColorFriends,
  find: FindColor,
  match: ColorMatch,
  sort: ColorBuckets,
  paint: PaintTime,
  scene: ColorHunt,
};
