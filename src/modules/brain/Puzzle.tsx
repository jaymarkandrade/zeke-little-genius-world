"use client";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ActivityShell } from "@/components/game/ActivityShell";
import { DndProvider, Draggable, DropZone } from "@/engine/dragdrop";
import { ART } from "@/illustrations";
import { say, sfx } from "@/services/audio/audio-manager";
import { recordComplete, getLevel, setLevel } from "@/services/progress";
import { pick, shuffle } from "@/utils/store";
import { starBurst } from "@/components/rewards/StarBurst";
import { Celebration } from "@/components/rewards/Celebration";

/**
 * Picture puzzle: an illustration is cut into a grid (2 → 3 → 4 → 6 → 9 pieces).
 * Drag each piece (or tap it, then tap its place) onto the faint outline.
 * Pieces only snap into their own spot; a wrong spot gently bounces back.
 */
const PICTURES = [
  { art: "lion", name: "lion" }, { art: "elephant", name: "elephant" }, { art: "car", name: "car" }, { art: "fireTruck", name: "fire truck" },
  { art: "jeepney", name: "jeepney" }, { art: "train", name: "train" }, { art: "airplane", name: "airplane" }, { art: "house", name: "house" },
  { art: "sun", name: "sun" }, { art: "rainbow", name: "rainbow" }, { art: "giraffe", name: "giraffe" }, { art: "pig", name: "pig" },
  { art: "watermelon", name: "watermelon" }, { art: "butterfly", name: "butterfly" }, { art: "rocket", name: "rocket" }, { art: "excavator", name: "excavator" },
];
const GRIDS: [number, number][] = [[2, 1], [3, 1], [2, 2], [3, 2], [3, 3]];

function Piece({ art, cols, rows, i, size }: { art: string; cols: number; rows: number; i: number; size: string }) {
  const C = ART[art];
  const cx = i % cols;
  const cy = Math.floor(i / cols);
  const w = 100 / cols;
  const h = 100 / rows;
  return (
    <svg viewBox={`${cx * w} ${cy * h} ${w} ${h}`} className={size} style={{ aspectRatio: `${w} / ${h}` }} aria-hidden>
      <rect x={cx * w} y={cy * h} width={w} height={h} fill="#fff8ec" />
      {C && <C />}
      <rect x={cx * w} y={cy * h} width={w} height={h} fill="none" stroke="#3a2e4f" strokeOpacity="0.15" strokeWidth="0.8" />
    </svg>
  );
}

export function PuzzleGame({ activityKey = "puzzles/picture" }: { activityKey?: string }) {
  const [round, setRound] = useState(0);
  const [lvl, setLvl] = useState(() => Math.min(getLevel(activityKey), GRIDS.length - 1));
  const pic = useMemo(() => pick(PICTURES), [round]); // eslint-disable-line react-hooks/exhaustive-deps
  const [cols, rows] = GRIDS[lvl];
  const n = cols * rows;
  const order = useMemo(() => shuffle(Array.from({ length: n }, (_, i) => i)), [n, round]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const onDrop = (item: string, zone: string) => {
    const i = Number(item.replace("p", ""));
    if (`z${i}` !== zone) {
      sfx("tryAgain");
      void say("Good try! That piece goes somewhere else.");
      return false;
    }
    const next = [...placed, i];
    setPlaced(next);
    sfx("drop");
    const el = document.querySelector(`[data-dropzone="${zone}"]`)?.getBoundingClientRect();
    if (el) starBurst(el.left + el.width / 2, el.top + el.height / 2);
    if (next.length === n) {
      recordComplete(activityKey, 3);
      setLevel(activityKey, Math.min(lvl + 1, GRIDS.length - 1));
      void say([`You finished the puzzle! It's a ${pic.name}!`, "Super job, Zeke!"]).then(() => setDone(true));
    }
    return true;
  };

  const again = () => {
    setDone(false);
    setPlaced([]);
    setLvl(Math.min(getLevel(activityKey), GRIDS.length - 1));
    setRound((r) => r + 1);
  };

  return (
    <ActivityShell activityKey={activityKey} title="Picture Puzzle" prompt={`Put the ${n} pieces together!`} speak={[`Let's make a puzzle, Zeke!`, `Put the ${n} pieces in their places.`]} index={round}>
      <DndProvider key={round} onDrop={onDrop}>
        <div className="flex w-full max-w-5xl flex-col items-center gap-4 md:flex-row md:items-start md:justify-center md:gap-8">
          <div className="relative aspect-square w-[min(88vw,52dvh,26rem)] rounded-[1.5rem] bg-white p-2 shadow-pop">
            <div className="grid h-full w-full" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}>
              {Array.from({ length: n }).map((_, i) => (
                <DropZone key={i} id={`z${i}`} label={`Puzzle place ${i + 1}`} className="relative" activeClass="ring-4 ring-mint ring-inset">
                  <div className="absolute inset-0 opacity-20 grayscale">
                    <Piece art={pic.art} cols={cols} rows={rows} i={i} size="h-full w-full" />
                  </div>
                  {placed.includes(i) && (
                    <motion.div initial={{ scale: 1.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute inset-0">
                      <Piece art={pic.art} cols={cols} rows={rows} i={i} size="h-full w-full" />
                    </motion.div>
                  )}
                  <div className="absolute inset-0 border border-dashed border-ink/15" />
                </DropZone>
              ))}
            </div>
          </div>
          <div className="flex max-w-sm flex-wrap justify-center gap-2 sm:gap-3">
            {order
              .filter((i) => !placed.includes(i))
              .map((i) => (
                <Draggable key={i} id={`p${i}`} label={`Puzzle piece ${i + 1}`} className="overflow-hidden rounded-xl bg-white shadow-pop">
                  <Piece art={pic.art} cols={cols} rows={rows} i={i} size={n <= 3 ? "h-36 sm:h-44" : n <= 6 ? "h-24 sm:h-28" : "h-20 sm:h-24"} />
                </Draggable>
              ))}
          </div>
        </div>
      </DndProvider>
      <Celebration open={done} onAgain={again} onHome={() => history.back()} />
    </ActivityShell>
  );
}
