"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { ALPHABET, type Letter } from "@/data/alphabet";
import { Art } from "@/illustrations";
import { ActivityShell } from "@/components/game/ActivityShell";
import { Flashcards } from "@/components/game/Flashcards";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { MatchPairs } from "@/components/game/templates/MatchPairs";
import { SortBins } from "@/components/game/templates/SortBins";
import { SequenceGame, TrainEngine } from "@/components/game/templates/SequenceGame";
import { TraceGame } from "@/components/game/templates/TraceGame";
import { SceneHunt, ParkScene } from "@/components/game/templates/SceneHunt";
import { say, sfx } from "@/services/audio/audio-manager";
import { markExplored } from "@/services/progress";
import { pick, sample, shuffle } from "@/utils/store";
import { playAnimalSound } from "@/services/audio/creature-sounds";

const CAT = "alphabet";
/** Difficulty pools: level 0 = first 10 letters, up to the whole alphabet. */
const pool = (lvl: number) => ALPHABET.slice(0, [10, 18, 26, 26][lvl] ?? 26);

const Big = ({ ch, color, className = "" }: { ch: string; color: string; className?: string }) => (
  <span className={`font-letter font-bold leading-none ${className}`} style={{ color }}>
    {ch}
  </span>
);

// ---------------------------------------------------------------- flashcards
function LetterCards() {
  const [i, setI] = useState(0);
  const [bounce, setBounce] = useState(0);
  const intro = (l: Letter) => [`This is the letter ${l.say}!`, `${l.say} is for ${l.word}!`, `Can you say ${l.say}?`];
  const tapLetter = (l: Letter) => {
    sfx("pop");
    setBounce((b) => b + 1);
    markExplored(CAT, l.upper);
    void say([l.say, `${l.say} is for ${l.word}!`]);
  };
  const tapArt = (l: Letter) => {
    sfx("boing");
    setBounce((b) => b + 1);
    if (l.sound) playAnimalSound(l.sound);
    void say(`${l.word}!`);
  };
  return (
    <ActivityShell activityKey={`${CAT}/flashcards`} title="Letter Cards" prompt="Tap the letter or the picture!" introOnMount={false}>
      <Flashcards
        items={ALPHABET}
        index={i}
        onIndex={setI}
        onShow={(l) => {
          markExplored(CAT, l.upper);
          void say(intro(l));
        }}
        onReplay={(l) => void say(intro(l))}
        render={(l) => (
          <div className="flex flex-col items-center gap-2 rounded-[2.5rem] bg-white p-4 pb-10 shadow-pop sm:flex-row sm:justify-around sm:p-8 sm:pb-12" style={{ boxShadow: `inset 0 -10px 0 ${l.color}33, var(--shadow-pop)` }}>
            <motion.button key={`l${bounce}`} type="button" onClick={() => tapLetter(l)} animate={{ scale: [1, 1.2, 1], rotate: [0, -6, 6, 0] }} transition={{ duration: 0.5 }} aria-label={`Letter ${l.upper}`} className="flex items-baseline gap-3 rounded-3xl px-3" data-testid="letter-big">
              <Big ch={l.upper} color={l.color} className="text-[7rem] sm:text-[9rem]" />
              <Big ch={l.lower} color={l.color} className="text-[5rem] opacity-80 sm:text-[6.5rem]" />
            </motion.button>
            <motion.button key={`a${bounce}`} type="button" onClick={() => tapArt(l)} animate={{ y: [0, -14, 0] }} transition={{ duration: 0.5 }} aria-label={l.word} className="flex flex-col items-center">
              <Art id={l.art} className="h-36 w-36 sm:h-44 sm:w-44" />
              <span className="text-3xl font-bold sm:text-4xl">
                <span style={{ color: l.color }}>{l.word[0]}</span>
                {l.word.slice(1)}
              </span>
            </motion.button>
          </div>
        )}
        stripLabel={(l) => `${l.upper}`}
        strip={(l, _, active) => (
          <span className={`grid h-11 w-11 place-items-center rounded-xl font-letter text-2xl font-bold shadow-pop-sm sm:h-12 sm:w-12 ${active ? "scale-110 text-white" : "bg-white"}`} style={active ? { background: l.color } : { borderBottom: `4px solid ${l.color}` }}>
            {l.upper}
          </span>
        )}
      />
    </ActivityShell>
  );
}

// ---------------------------------------------------------------- find the letter
function FindLetter() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/find`}
      title="Find the Letter"
      makeRound={(lvl, _i, prev) => {
        const p = pool(lvl).filter((l) => l.upper !== prev?.answer);
        const target = pick(p);
        const opts = sample(pool(lvl), [3, 4, 4, 6][lvl] ?? 4, target);
        return {
          prompt: `Find the letter ${target.upper}!`,
          speak: `Zeke, can you find the letter ${target.say}?`,
          answer: target.upper,
          praise: [`Yes! That's ${target.say}!`, `${target.say} is for ${target.word}!`],
          hint: `Good try! Look for ${target.say}.`,
          onCorrect: () => markExplored(CAT, target.upper),
          choices: opts.map((l) => ({ id: l.upper, label: `Letter ${l.upper}`, content: <Big ch={l.upper} color={l.color} className="text-7xl sm:text-8xl" /> })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- listen
function ListenLetter() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/listen`}
      title="Listen and Tap"
      makeRound={(lvl, _i, prev) => {
        const target = pick(pool(lvl).filter((l) => l.upper !== prev?.answer));
        const opts = sample(pool(lvl), [3, 4, 4, 4][lvl] ?? 4, target);
        return {
          prompt: "Listen! Which picture starts with this letter?",
          speak: [`${target.say}.`, `Which picture starts with ${target.say}?`],
          listen: true,
          answer: target.upper,
          praise: [`Yes! ${target.word} starts with ${target.say}!`],
          onCorrect: () => markExplored(CAT, target.upper),
          choices: opts.map((l) => ({
            id: l.upper,
            label: l.word,
            content: (
              <div className="flex h-full w-full flex-col items-center justify-center">
                <Art id={l.art} className="h-3/4 w-3/4" />
                <span className="text-lg font-bold sm:text-xl">{l.word}</span>
              </div>
            ),
          })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- upper/lower match
function MatchCase() {
  return (
    <MatchPairs
      activityKey={`${CAT}/match`}
      title="Big and Small"
      prompt="Drag the big letter to its small letter!"
      makePairs={(lvl) =>
        sample(pool(lvl), [3, 3, 4][lvl] ?? 3).map((l) => ({
          id: l.upper,
          label: `Letter ${l.upper}`,
          piece: <Big ch={l.upper} color={l.color} className="text-6xl sm:text-7xl" />,
          target: <Big ch={l.lower} color={l.color} className="text-6xl sm:text-7xl" />,
          sayOnMatch: `Big ${l.say}, little ${l.say}!`,
          bg: `${l.color}22`,
        }))
      }
    />
  );
}

// ---------------------------------------------------------------- tracing
function TraceLetters() {
  const [lower, setLower] = useState(false);
  return (
    <div className="flex flex-col items-center">
      <div className="mb-1 flex gap-2" role="radiogroup" aria-label="Letter size">
        {[false, true].map((v) => (
          <button key={String(v)} type="button" role="radio" aria-checked={lower === v} onClick={() => setLower(v)} className={`h-12 rounded-full px-5 font-letter text-2xl font-bold shadow-pop-sm ${lower === v ? "bg-grape-deep text-white" : "bg-white"}`}>
            {v ? "abc" : "ABC"}
          </button>
        ))}
      </div>
      <TraceGame
        key={String(lower)}
        activityKey={`${CAT}/trace`}
        title="Trace Letters"
        targets={ALPHABET.map((l) => ({
          char: lower ? l.lower : l.upper,
          label: lower ? `little ${l.lower}` : `${l.upper}`,
          speakStart: [`Let's trace ${lower ? "little" : "big"} ${l.say}!`, "Start at the green dot."],
          speakDone: [`You traced ${l.say}!`, `${l.say} is for ${l.word}!`],
          color: l.color,
          exploreId: l.upper,
          side: (
            <div className="flex flex-col items-center">
              <Art id={l.art} className="h-36 w-36" />
              <span className="text-2xl font-bold">{l.word}</span>
            </div>
          ),
        }))}
      />
    </div>
  );
}

// ---------------------------------------------------------------- ABC train
function AbcTrain() {
  return (
    <SequenceGame
      activityKey={`${CAT}/sequence`}
      title="ABC Train"
      prompt="Put the letters in ABC order!"
      engine={<TrainEngine />}
      make={(lvl) => {
        const len = [3, 4, 5][lvl] ?? 4;
        const start = Math.floor(Math.random() * (26 - len + 1));
        const run = ALPHABET.slice(start, start + len);
        const given = lvl === 0 ? [0] : [];
        return {
          items: run.map((l) => ({ id: l.upper, label: `Letter ${l.upper}`, content: <Big ch={l.upper} color={l.color} className="text-5xl sm:text-6xl" />, speak: l.say })),
          given,
          closing: [run.map((l) => l.say).join(", ") + "!", "Choo choo! Great job, Zeke!"],
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- missing letter
function MissingLetter() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/missing`}
      title="Missing Letter"
      makeRound={(lvl) => {
        const len = lvl === 0 ? 3 : 4;
        const start = Math.floor(Math.random() * (26 - len + 1));
        const run = ALPHABET.slice(start, start + len);
        const gap = lvl === 0 ? len - 1 : 1 + Math.floor(Math.random() * (len - 1));
        const target = run[gap];
        const opts = sample(ALPHABET.slice(Math.max(0, start - 3), Math.min(26, start + len + 3)), 3, target);
        return {
          prompt: "Which letter is missing?",
          speak: [run.map((l, k) => (k === gap ? "what" : l.say)).join(", ") + "?", "Which letter is missing?"],
          answer: target.upper,
          praise: [`Yes! ${run.map((l) => l.say).join(", ")}!`],
          stage: (
            <div className="flex gap-2 sm:gap-3">
              {run.map((l, k) => (
                <div key={l.upper} className={`grid h-20 w-16 place-items-center rounded-2xl shadow-pop-sm sm:h-28 sm:w-24 ${k === gap ? "border-4 border-dashed border-grape bg-grape-soft" : "bg-white"}`}>
                  {k === gap ? <span className="text-5xl font-bold text-grape-deep">?</span> : <Big ch={l.upper} color={l.color} className="text-5xl sm:text-7xl" />}
                </div>
              ))}
            </div>
          ),
          choices: opts.map((l) => ({ id: l.upper, label: `Letter ${l.upper}`, content: <Big ch={l.upper} color={l.color} className="text-6xl sm:text-7xl" /> })),
          cols: 3,
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- sort letters vs pictures
function LetterSort() {
  return (
    <SortBins
      activityKey={`${CAT}/sort`}
      title="Letter or Not?"
      prompt="Letters go in the ABC box. Pictures go in the picture box!"
      make={(lvl) => {
        const n = [2, 3, 3][lvl] ?? 3;
        const letters = sample(ALPHABET, n);
        const pics = sample(ALPHABET, n);
        return {
          bins: [
            { id: "letters", label: "the letter box", color: "#9468f5", header: <span className="font-letter text-grape-deep">ABC</span> },
            { id: "pictures", label: "the picture box", color: "#2fc99a", header: <Art id="star" className="h-10 w-10" /> },
          ],
          items: shuffle([
            ...letters.map((l) => ({ id: `L${l.upper}`, bin: "letters", label: `Letter ${l.upper}`, sayOnSort: `${l.say} is a letter!`, content: <Big ch={l.upper} color={l.color} className="text-6xl" /> })),
            ...pics.map((l) => ({ id: `P${l.upper}`, bin: "pictures", label: l.word, sayOnSort: `${l.word} is a picture!`, content: <Art id={l.art} className="h-full w-full" /> })),
          ]),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- letter hunt scene
function LetterHunt() {
  return (
    <SceneHunt
      activityKey={`${CAT}/scene`}
      title="Letter Hunt"
      background={<ParkScene />}
      make={(lvl) => {
        const target = pick(pool(lvl));
        const others = sample(ALPHABET.filter((l) => l.upper !== target.upper), [5, 7, 9][lvl] ?? 6);
        const count = lvl === 0 ? 2 : 3;
        const letters = shuffle([...Array.from({ length: count }, () => target), ...others]);
        const spots = scatter(letters.length).map((pos, k) => {
          const l = letters[k];
          return {
            id: `${l.upper}-${k}`,
            ...pos,
            label: `Letter ${l.upper}`,
            rotate: (k * 37) % 30 - 15,
            content: <Big ch={l.upper} color={l.color} className="text-[min(9vw,4.5rem)] drop-shadow-[0_3px_0_#fff]" />,
          };
        });
        return {
          prompt: `Find ${count} letter ${target.upper}s!`,
          speak: `Zeke, can you find ${count} letter ${target.say}s in the park?`,
          targets: spots.filter((s) => s.id.startsWith(`${target.upper}-`)).map((s) => s.id),
          spots,
          found: () => `You found ${target.say}!`,
        };
      }}
    />
  );
}

/** Spread n hotspots over a scene without overlaps (grid with jitter). */
export function scatter(n: number) {
  const cols = Math.ceil(Math.sqrt(n * 1.4));
  const rows = Math.ceil(n / cols);
  const cells = shuffle(Array.from({ length: cols * rows }, (_, i) => i)).slice(0, n);
  const size = Math.min(16, 80 / cols);
  return cells.map((c) => {
    const cx = c % cols;
    const cy = Math.floor(c / cols);
    return {
      x: 10 + ((cx + 0.5) / cols) * 80 + (Math.random() - 0.5) * (40 / cols),
      y: 14 + ((cy + 0.5) / rows) * 74 + (Math.random() - 0.5) * (30 / rows),
      size,
    };
  });
}

export const ALPHABET_ACTIVITIES = {
  flashcards: LetterCards,
  find: FindLetter,
  match: MatchCase,
  listen: ListenLetter,
  trace: TraceLetters,
  sequence: AbcTrain,
  missing: MissingLetter,
  sort: LetterSort,
  scene: LetterHunt,
};
