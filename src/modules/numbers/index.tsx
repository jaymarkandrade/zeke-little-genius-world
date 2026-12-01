"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { COUNTABLES, MAX_NUMBER, numberColor, numberWord } from "@/data/numbers";
import { Art } from "@/illustrations";
import { ActivityShell } from "@/components/game/ActivityShell";
import { Flashcards } from "@/components/game/Flashcards";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { MatchPairs } from "@/components/game/templates/MatchPairs";
import { SequenceGame, TrainEngine } from "@/components/game/templates/SequenceGame";
import { TraceGame } from "@/components/game/templates/TraceGame";
import { say, sfx } from "@/services/audio/audio-manager";
import { markExplored } from "@/services/progress";
import { pick, sample, shuffle } from "@/utils/store";

const CAT = "numbers";
/** Level ranges: start with 1–5, grow to 1–20. */
const range = (lvl: number) => [5, 10, 15, 20][lvl] ?? 20;
const NUMS = Array.from({ length: MAX_NUMBER }, (_, i) => i + 1);
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

const Num = ({ n, className = "" }: { n: number; className?: string }) => (
  <span className={`font-letter font-bold leading-none ${className}`} style={{ color: numberColor(n) }}>
    {n}
  </span>
);

/** A neat group of n counting objects. */
function Group({ n, art, size = "h-12 w-12 sm:h-14 sm:w-14", tapped, onTap }: { n: number; art: string; size?: string; tapped?: number; onTap?: (i: number) => void }) {
  return (
    <div className="flex max-w-md flex-wrap justify-center gap-1 sm:gap-2">
      {Array.from({ length: n }).map((_, i) => {
        const on = tapped !== undefined && i < tapped;
        const El = onTap ? motion.button : motion.div;
        return (
          <El
            key={i}
            type={onTap ? "button" : undefined}
            aria-label={onTap ? `Count ${art} ${i + 1}` : undefined}
            onClick={onTap ? () => onTap(i) : undefined}
            className={`${size} relative`}
            initial={{ scale: 0 }}
            animate={{ scale: on ? [1, 1.3, 1.1] : 1, y: on ? -4 : 0 }}
            transition={{ delay: onTap ? 0 : i * 0.04 }}
          >
            <Art id={art} className="h-full w-full" />
            {on && (
              <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-ink text-xs font-bold text-white">{i + 1}</span>
            )}
          </El>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------- number cards with tap-to-count
function NumberCards() {
  const [i, setI] = useState(0);
  const [tapped, setTapped] = useState(0);
  const n = NUMS[i];
  const thing = COUNTABLES[(n - 1) % COUNTABLES.length];
  const countAlong = (k: number) => {
    setTapped(0);
    void say(
      [`Let's count together, Zeke!`, ...Array.from({ length: k }, (_, j) => `${cap(numberWord(j + 1))}!`), `${cap(numberWord(k))} ${k === 1 ? thing.one : thing.many}!`],
      {
        onLine: (line) => {
          if (line >= 1 && line <= k) {
            setTapped(line);
            sfx("count", line - 1);
          }
        },
      },
    );
  };
  return (
    <ActivityShell activityKey={`${CAT}/learn`} title="Number Cards" prompt="Tap each one to count!" introOnMount={false}>
      <Flashcards
        items={NUMS}
        index={i}
        onIndex={(k) => {
          setI(k);
          setTapped(0);
        }}
        onShow={(k) => {
          markExplored(CAT, String(k));
          void say([`This is the number ${numberWord(k)}!`, "Tap each one to count!"]);
        }}
        onReplay={(k) => countAlong(k)}
        render={(k) => (
          <div className="flex flex-col items-center gap-3 rounded-[2.5rem] bg-white p-4 pb-12 shadow-pop sm:p-6 sm:pb-12">
            <button type="button" onClick={() => countAlong(k)} className="flex items-center gap-4">
              <Num n={k} className="text-[7rem] sm:text-[9rem]" />
              <span className="text-3xl font-bold capitalize text-ink-soft sm:text-4xl">{numberWord(k)}</span>
            </button>
            <Group
              n={k}
              art={thing.art}
              size={k > 12 ? "h-9 w-9 sm:h-11 sm:w-11" : undefined}
              tapped={tapped}
              onTap={(j) => {
                if (j !== tapped) return void say(tapped >= k ? `${cap(numberWord(k))}!` : `Tap the next one!`);
                const c = j + 1;
                setTapped(c);
                sfx("count", j);
                void say(c === k ? [`${cap(numberWord(c))}!`, `${cap(numberWord(k))} ${k === 1 ? thing.one : thing.many}! Great counting, Zeke!`] : `${cap(numberWord(c))}!`);
              }}
            />
          </div>
        )}
        stripLabel={(k) => `${k}`}
        strip={(k, _, active) => (
          <span className={`grid h-11 w-11 place-items-center rounded-xl font-letter text-xl font-bold shadow-pop-sm sm:h-12 sm:w-12 ${active ? "scale-110 text-white" : "bg-white"}`} style={active ? { background: numberColor(k) } : { borderBottom: `4px solid ${numberColor(k)}` }}>
            {k}
          </span>
        )}
      />
    </ActivityShell>
  );
}

// ---------------------------------------------------------------- how many?
function HowMany() {
  return (
    <QuizGame<number>
      activityKey={`${CAT}/count`}
      title="How Many?"
      makeRound={(lvl, _i, prev) => {
        const max = Math.min(range(lvl), 12);
        const n = pick(NUMS.slice(0, max).filter((x) => x !== prev?.answer));
        const thing = pick(COUNTABLES);
        const opts = sample(NUMS.slice(0, Math.max(max, 4)), 3, n).sort((a, b) => a - b);
        return {
          prompt: `How many ${thing.many}?`,
          speak: `Zeke, how many ${thing.many} can you count?`,
          answer: n,
          praise: [`Yes! ${cap(numberWord(n))} ${n === 1 ? thing.one : thing.many}!`],
          hint: "Let's count them together! Touch each one.",
          onCorrect: () => markExplored(CAT, String(n)),
          stage: (
            <div className="rounded-[2rem] bg-white/80 p-3 shadow-pop-sm">
              <Group n={n} art={thing.art} size={n > 8 ? "h-10 w-10 sm:h-12 sm:w-12" : "h-14 w-14 sm:h-16 sm:w-16"} />
            </div>
          ),
          cols: 3,
          choices: opts.map((k) => ({ id: k, label: `${k}`, content: <Num n={k} className="text-6xl sm:text-7xl" /> })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- find the number
function FindNumber() {
  return (
    <QuizGame<number>
      activityKey={`${CAT}/find`}
      title="Find the Number"
      makeRound={(lvl, _i, prev) => {
        const max = range(lvl);
        const n = pick(NUMS.slice(0, max).filter((x) => x !== prev?.answer));
        const opts = sample(NUMS.slice(0, Math.max(max, 6)), lvl === 0 ? 3 : 4, n);
        return {
          prompt: `Find the number ${n}!`,
          speak: `Zeke, can you find the number ${numberWord(n)}?`,
          answer: n,
          praise: `Yes! That's ${numberWord(n)}!`,
          onCorrect: () => markExplored(CAT, String(n)),
          choices: opts.map((k) => ({ id: k, label: `${k}`, content: <Num n={k} className="text-7xl sm:text-8xl" /> })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- match number to group
function MatchNumber() {
  return (
    <MatchPairs
      activityKey={`${CAT}/match`}
      title="Match the Number"
      prompt="Drag each number to the group with that many!"
      makePairs={(lvl) => {
        const thing = pick(COUNTABLES);
        return sample(NUMS.slice(0, [5, 6, 8][lvl] ?? 5), 3).map((n) => ({
          id: String(n),
          label: `Number ${n}`,
          piece: <Num n={n} className="text-6xl" />,
          target: <Group n={n} art={thing.art} size={n > 5 ? "h-6 w-6 sm:h-8 sm:w-8" : "h-8 w-8 sm:h-10 sm:w-10"} />,
          sayOnMatch: `${cap(numberWord(n))} ${n === 1 ? thing.one : thing.many}!`,
        }));
      }}
    />
  );
}

// ---------------------------------------------------------------- more or fewer
function MoreOrFewer() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/more`}
      title="More or Fewer"
      makeRound={(lvl, i) => {
        const fewer = i % 2 === 1;
        const thing = pick(COUNTABLES);
        let a = 1 + Math.floor(Math.random() * [5, 8, 10][lvl]!);
        let b = 1 + Math.floor(Math.random() * [5, 8, 10][lvl]!);
        if (lvl === 0) while (Math.abs(a - b) < 2) b = 1 + Math.floor(Math.random() * 6);
        while (a === b) b = 1 + Math.floor(Math.random() * 6);
        [a, b] = shuffle([a, b]);
        const ans = fewer ? (a < b ? "L" : "R") : a > b ? "L" : "R";
        const word = fewer ? "fewer" : "more";
        const box = (n: number) => <Group n={n} art={thing.art} size={n > 6 ? "h-9 w-9 sm:h-11 sm:w-11" : "h-11 w-11 sm:h-14 sm:w-14"} />;
        return {
          prompt: `Which group has ${word} ${thing.many}?`,
          speak: `Zeke, which group has ${word} ${thing.many}?`,
          answer: ans,
          praise: [`Yes! ${cap(numberWord(Math.max(a, b)))} is more than ${numberWord(Math.min(a, b))}!`],
          cols: 2,
          choices: [
            { id: "L", label: `${a} ${thing.many}`, content: box(a), bg: "#fff1c9" },
            { id: "R", label: `${b} ${thing.many}`, content: box(b), bg: "#d6f0ff" },
          ],
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- number train
function NumberTrain() {
  return (
    <SequenceGame
      activityKey={`${CAT}/sequence`}
      title="Number Train"
      prompt="Put the numbers in order!"
      engine={<TrainEngine color="#2fc99a" />}
      make={(lvl) => {
        const len = [3, 4, 5][lvl] ?? 4;
        const max = range(lvl);
        const start = 1 + Math.floor(Math.random() * (max - len + 1));
        const run = Array.from({ length: len }, (_, k) => start + k);
        return {
          items: run.map((n) => ({ id: String(n), label: `Number ${n}`, content: <Num n={n} className="text-5xl sm:text-6xl" />, speak: cap(numberWord(n)) })),
          given: lvl === 0 ? [0] : [],
          closing: [run.map((n) => cap(numberWord(n))).join(", ") + "!", "Choo choo!"],
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- tracing
function TraceNumbers() {
  return (
    <TraceGame
      activityKey={`${CAT}/trace`}
      title="Trace Numbers"
      targets={Array.from({ length: 10 }, (_, k) => {
        const n = k === 9 ? 0 : k + 1;
        const thing = COUNTABLES[k % COUNTABLES.length];
        return {
          char: String(n),
          label: `${n}`,
          speakStart: [`Let's trace the number ${numberWord(n)}!`, "Start at the green dot."],
          speakDone: `You traced ${numberWord(n)}!`,
          color: numberColor(n || 10),
          exploreId: String(n || 10),
          side: n > 0 ? <Group n={n} art={thing.art} size="h-10 w-10" /> : <span className="text-2xl font-bold">zero</span>,
        };
      })}
    />
  );
}

export const NUMBER_ACTIVITIES = {
  learn: NumberCards,
  count: HowMany,
  find: FindNumber,
  match: MatchNumber,
  more: MoreOrFewer,
  sequence: NumberTrain,
  trace: TraceNumbers,
};
