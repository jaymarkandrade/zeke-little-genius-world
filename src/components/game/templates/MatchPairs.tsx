"use client";
import { useCallback, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ActivityShell } from "../ActivityShell";
import { DndProvider, Draggable, DropZone } from "@/engine/dragdrop";
import { useRounds } from "@/engine/useRounds";
import { say, sfx } from "@/services/audio/audio-manager";
import { starBurst } from "@/components/rewards/StarBurst";
import { shuffle } from "@/utils/store";

export interface PairItem {
  id: string;
  label: string;
  piece: ReactNode; // what Zeke drags
  target: ReactNode; // where it goes
  sayOnMatch?: string;
  bg?: string;
}

interface Round {
  pairs: PairItem[];
  order: string[];
}

/**
 * Drag each piece onto its partner (or tap a piece, then tap its partner).
 * One round = a small set of pairs; finished when all are matched.
 */
export function MatchPairs({
  activityKey,
  title,
  prompt,
  total = 3,
  makePairs,
}: {
  activityKey: string;
  title: string;
  prompt: string;
  total?: number;
  makePairs: (level: number, index: number) => PairItem[];
}) {
  const mk = useCallback((lvl: number, i: number): Round => {
    const pairs = makePairs(lvl, i);
    return { pairs, order: shuffle(pairs.map((p) => p.id)) };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const g = useRounds<Round>({ activityKey, total, makeRound: mk, maxLevel: 2 });
  const [matched, setMatched] = useState<string[]>([]);
  const [lastRound, setLastRound] = useState(g.roundKey);
  if (lastRound !== g.roundKey) {
    setLastRound(g.roundKey);
    setMatched([]);
  }

  const onDrop = (itemId: string, zoneId: string) => {
    if (itemId === zoneId) {
      const p = g.round.pairs.find((x) => x.id === itemId)!;
      const next = [...matched, itemId];
      setMatched(next);
      const el = document.querySelector(`[data-dropzone="${zoneId}"]`)?.getBoundingClientRect();
      if (next.length === g.round.pairs.length) {
        void g.correct({ at: el ? { x: el.left + el.width / 2, y: el.top } : undefined });
      } else {
        sfx("drop");
        if (el) starBurst(el.left + el.width / 2, el.top);
        void say(p.sayOnMatch ?? "Yes!");
      }
      return true;
    }
    void g.miss();
    return false;
  };

  return (
    <ActivityShell activityKey={activityKey} title={title} prompt={prompt} index={g.index} total={g.total} done={g.done} onAgain={g.restart}>
      <DndProvider key={g.roundKey} onDrop={onDrop}>
        <div className="grid w-full max-w-4xl grid-cols-2 gap-4 sm:gap-10">
          <div className="flex flex-col items-center gap-3 sm:gap-4">
            {g.round.order.map((id) => {
              const p = g.round.pairs.find((x) => x.id === id)!;
              const done = matched.includes(id);
              return (
                <div key={id} className="w-full max-w-56">
                  {done ? (
                    <div className="h-24 rounded-[1.5rem] border-4 border-dashed border-ink/10 sm:h-28" />
                  ) : (
                    <Draggable id={id} label={p.label} className="grid h-24 place-items-center rounded-[1.5rem] bg-white shadow-pop sm:h-28">
                      {p.piece}
                    </Draggable>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex flex-col items-center gap-3 sm:gap-4">
            {g.round.pairs.map((p) => {
              const done = matched.includes(p.id);
              return (
                <DropZone key={p.id} id={p.id} label={`Put it on ${p.label}`} className="w-full max-w-56">
                  <motion.div
                    animate={done ? { scale: [1, 1.1, 1] } : {}}
                    className={`relative grid h-24 place-items-center rounded-[1.5rem] shadow-pop sm:h-28 ${done ? "ring-[5px] ring-mint" : ""}`}
                    style={{ background: p.bg ?? "#fff8ec" }}
                  >
                    {p.target}
                    {done && <span className="absolute -right-2 -top-2 grid h-9 w-9 place-items-center rounded-full bg-mint-deep text-xl text-white shadow-pop-sm">✓</span>}
                  </motion.div>
                </DropZone>
              );
            })}
          </div>
        </div>
      </DndProvider>
    </ActivityShell>
  );
}
