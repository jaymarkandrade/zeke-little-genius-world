"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { SHAPES, type ShapeInfo } from "@/data/shapes";
import { Art } from "@/illustrations";
import { ActivityShell } from "@/components/game/ActivityShell";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { MatchPairs } from "@/components/game/templates/MatchPairs";
import { TraceGame } from "@/components/game/templates/TraceGame";
import { say, sfx } from "@/services/audio/audio-manager";
import { markExplored } from "@/services/progress";
import { pick, sample } from "@/utils/store";

const CAT = "shapes";
const pool = (lvl: number) => SHAPES.slice(0, [4, 6, 10][lvl] ?? 10);

export function ShapeIcon({ s, className = "", color, hole }: { s: ShapeInfo; className?: string; color?: string; hole?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d={s.path}
        fill={hole ? "#3a2e4f" : (color ?? s.color)}
        fillOpacity={hole ? 0.18 : 1}
        stroke="#3a2e4f"
        strokeWidth={hole ? 3 : 4}
        strokeDasharray={hole ? "6 5" : undefined}
        strokeLinejoin="round"
      />
      {!hole && <path d={s.path} fill="none" stroke="#fff" strokeWidth="3" opacity="0.35" transform="translate(50 50) scale(0.8) translate(-50 -50)" />}
    </svg>
  );
}

// ---------------------------------------------------------------- learn
function ShapeFriends() {
  const [sel, setSel] = useState<ShapeInfo | null>(null);
  const [n, setN] = useState(0);
  const tap = (s: ShapeInfo) => {
    setSel(s);
    setN((x) => x + 1);
    sfx("pop");
    markExplored(CAT, s.id);
    void say([`This is a ${s.name.toUpperCase()}!`, s.fact]);
  };
  return (
    <ActivityShell activityKey={`${CAT}/learn`} title="Shape Friends" prompt={sel ? `This is a ${sel.name}!` : "Tap a shape, Zeke!"}>
      <div className="flex w-full flex-col items-center gap-5">
        {sel && (
          <motion.div key={n} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex w-full max-w-3xl flex-col items-center gap-3 rounded-[2.5rem] bg-white p-4 shadow-pop sm:flex-row sm:gap-6 sm:p-6">
            <motion.div animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }} transition={{ duration: 0.8 }}>
              <ShapeIcon s={sel} className="h-32 w-32 sm:h-40 sm:w-40" />
            </motion.div>
            <div className="flex flex-col items-center gap-2 sm:items-start">
              <span className="text-5xl font-bold" style={{ color: sel.color }}>
                {sel.name}
              </span>
              <p className="text-center text-xl font-semibold text-ink-soft sm:text-left">{sel.fact}</p>
              {sel.sides && (
                <div className="flex gap-1.5" aria-label={`${sel.sides} sides`}>
                  {Array.from({ length: sel.sides }).map((_, k) => (
                    <span key={k} className="grid h-9 w-9 place-items-center rounded-full font-bold text-white" style={{ background: sel.color }}>
                      {k + 1}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
        <div className="grid w-full max-w-4xl grid-cols-3 gap-3 xs:grid-cols-4 sm:gap-4 md:grid-cols-5">
          {SHAPES.map((s) => (
            <motion.button key={s.id} type="button" onClick={() => tap(s)} whileTap={{ scale: 0.9 }} whileHover={{ rotate: 6 }} aria-label={s.name} className={`flex flex-col items-center rounded-3xl bg-white p-2 shadow-pop-sm ${sel?.id === s.id ? "ring-[5px] ring-grape" : ""}`} data-shape={s.id}>
              <ShapeIcon s={s} className="h-16 w-16 sm:h-20 sm:w-20" />
              <span className="text-lg font-bold">{s.name}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </ActivityShell>
  );
}

// ---------------------------------------------------------------- find the shape
function FindShape() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/find`}
      title="Find the Shape"
      makeRound={(lvl, _i, prev) => {
        const target = pick(pool(lvl).filter((s) => s.id !== prev?.answer));
        const opts = sample(pool(lvl), lvl === 0 ? 3 : 4, target);
        return {
          prompt: `Find the ${target.name.toLowerCase()}!`,
          speak: `Zeke, can you find the ${target.name.toLowerCase()}?`,
          answer: target.id,
          praise: [`Yes! That's a ${target.name.toLowerCase()}!`],
          onCorrect: () => markExplored(CAT, target.id),
          choices: opts.map((s) => ({ id: s.id, label: s.name, content: <ShapeIcon s={s} className="h-4/5 w-4/5" /> })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- same shape (different colour)
function SameShape() {
  const pastel = ["#ff7eb6", "#3fb8f5", "#2fc99a", "#ffb627", "#9468f5", "#ff6b6b"];
  return (
    <QuizGame<string>
      activityKey={`${CAT}/match`}
      title="Same Shape"
      makeRound={(lvl) => {
        const target = pick(pool(lvl));
        const opts = sample(pool(lvl), lvl === 0 ? 3 : 4, target);
        const tint = pick(pastel.filter((p) => p !== target.color));
        return {
          prompt: "Find the shape that is the same!",
          speak: `Look at this ${target.name.toLowerCase()}. Can you find the same shape?`,
          answer: target.id,
          praise: [`Yes! They are both ${target.name.toLowerCase()}s!`],
          stage: (
            <div className="rounded-[2rem] bg-white p-3 shadow-pop">
              <ShapeIcon s={target} className="h-28 w-28 sm:h-36 sm:w-36" />
            </div>
          ),
          choices: opts.map((s) => ({ id: s.id, label: s.name, content: <ShapeIcon s={s} color={tint} className="h-4/5 w-4/5" /> })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- shape sorter (drag into holes)
function ShapeSorter() {
  return (
    <MatchPairs
      activityKey={`${CAT}/sorter`}
      title="Shape Sorter"
      prompt="Drag each shape into its hole!"
      total={4}
      makePairs={(lvl) =>
        sample(pool(lvl), [3, 3, 4][lvl] ?? 3).map((s) => ({
          id: s.id,
          label: s.name,
          piece: <ShapeIcon s={s} className="h-20 w-20 sm:h-24 sm:w-24" />,
          target: <ShapeIcon s={s} hole className="h-20 w-20 sm:h-24 sm:w-24" />,
          sayOnMatch: `${s.name}! It fits!`,
          bg: "#e9ddc9",
        }))
      }
    />
  );
}

// ---------------------------------------------------------------- shapes around us
function ShapesAroundUs() {
  const withThings = SHAPES.filter((s) => s.things.length);
  return (
    <QuizGame<string>
      activityKey={`${CAT}/things`}
      title="Shapes Around Us"
      makeRound={(lvl, _i, prev) => {
        const target = pick(withThings.filter((s) => s.id !== prev?.answer));
        const thing = pick(target.things);
        const opts = sample(withThings, lvl === 0 ? 3 : 4, target);
        return {
          prompt: `What shape is the ${thing.word}?`,
          speak: `Zeke, what shape is the ${thing.word}?`,
          answer: target.id,
          praise: [`Yes! The ${thing.word} is a ${target.name.toLowerCase()}!`],
          stage: (
            <div className="rounded-[2rem] bg-white p-3 shadow-pop">
              <Art id={thing.art} className="h-28 w-28 sm:h-36 sm:w-36" />
            </div>
          ),
          choices: opts.map((s) => ({
            id: s.id,
            label: s.name,
            content: (
              <div className="flex h-full w-full flex-col items-center justify-center">
                <ShapeIcon s={s} className="h-3/4 w-3/4" />
                <span className="text-lg font-bold">{s.name}</span>
              </div>
            ),
          })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- trace shapes
function TraceShapes() {
  return (
    <TraceGame
      activityKey={`${CAT}/trace`}
      title="Trace Shapes"
      targets={SHAPES.map((s) => ({
        char: s.id,
        label: `the ${s.name.toLowerCase()}`,
        speakStart: [`Let's trace a ${s.name.toLowerCase()}!`, "Start at the green dot."],
        speakDone: `You made a ${s.name.toLowerCase()}!`,
        color: s.color,
        exploreId: s.id,
        side: <ShapeIcon s={s} className="h-32 w-32" />,
      }))}
    />
  );
}

export const SHAPE_ACTIVITIES = {
  learn: ShapeFriends,
  find: FindShape,
  match: SameShape,
  sorter: ShapeSorter,
  things: ShapesAroundUs,
  trace: TraceShapes,
};
