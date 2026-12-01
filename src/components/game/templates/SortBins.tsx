"use client";
import { useCallback, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ActivityShell } from "../ActivityShell";
import { DndProvider, Draggable, DropZone } from "@/engine/dragdrop";
import { useRounds } from "@/engine/useRounds";
import { say, sfx } from "@/services/audio/audio-manager";
import { starBurst } from "@/components/rewards/StarBurst";

export interface SortItem {
  id: string;
  bin: string;
  label: string;
  content: ReactNode;
  sayOnSort?: string;
}
export interface Bin {
  id: string;
  label: string;
  header: ReactNode;
  color: string;
}

/** Drag (or tap → tap) each item into the right basket. */
export function SortBins({
  activityKey,
  title,
  prompt,
  total = 3,
  make,
}: {
  activityKey: string;
  title: string;
  prompt: string;
  total?: number;
  make: (level: number, index: number) => { bins: Bin[]; items: SortItem[] };
}) {
  const mk = useCallback(make, []); // eslint-disable-line react-hooks/exhaustive-deps
  const g = useRounds({ activityKey, total, makeRound: mk, maxLevel: 2 });
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [rk, setRk] = useState(g.roundKey);
  if (rk !== g.roundKey) {
    setRk(g.roundKey);
    setPlaced({});
  }
  const { bins, items } = g.round;
  const remaining = items.filter((i) => !placed[i.id]);

  const onDrop = (itemId: string, binId: string) => {
    const it = items.find((i) => i.id === itemId)!;
    if (it.bin !== binId) {
      void g.miss();
      return false;
    }
    const next = { ...placed, [itemId]: binId };
    setPlaced(next);
    const el = document.querySelector(`[data-dropzone="${binId}"]`)?.getBoundingClientRect();
    if (Object.keys(next).length === items.length) void g.correct({ at: el ? { x: el.left + el.width / 2, y: el.top } : undefined });
    else {
      sfx("drop");
      if (el) starBurst(el.left + el.width / 2, el.top + 20);
      void say(it.sayOnSort ?? "Yes!");
    }
    return true;
  };

  return (
    <ActivityShell activityKey={activityKey} title={title} prompt={prompt} index={g.index} total={g.total} done={g.done} onAgain={g.restart}>
      <DndProvider key={g.roundKey} onDrop={onDrop}>
        <div className="flex w-full max-w-5xl flex-col gap-5">
          <div className="flex min-h-28 flex-wrap justify-center gap-3 sm:gap-4">
            {remaining.map((it) => (
              <Draggable key={it.id} id={it.id} label={it.label} className="grid h-24 w-24 place-items-center rounded-[1.5rem] bg-white p-2 shadow-pop sm:h-28 sm:w-28">
                {it.content}
              </Draggable>
            ))}
          </div>
          <div className="grid gap-3 sm:gap-5" style={{ gridTemplateColumns: `repeat(${bins.length}, minmax(0, 1fr))` }}>
            {bins.map((b) => (
              <DropZone key={b.id} id={b.id} label={`Put it in ${b.label}`}>
                <div className="flex min-h-44 flex-col items-center gap-2 rounded-[2rem] border-[5px] p-2 shadow-pop sm:min-h-56 sm:p-3" style={{ borderColor: b.color, background: `${b.color}22` }}>
                  <div className="flex items-center gap-2 text-xl font-bold sm:text-2xl">{b.header}</div>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {items
                      .filter((i) => placed[i.id] === b.id)
                      .map((i) => (
                        <motion.div key={i.id} initial={{ scale: 0 }} animate={{ scale: 1 }} className="grid h-14 w-14 place-items-center rounded-2xl bg-white p-1 shadow-pop-sm sm:h-16 sm:w-16">
                          {i.content}
                        </motion.div>
                      ))}
                  </div>
                </div>
              </DropZone>
            ))}
          </div>
        </div>
      </DndProvider>
    </ActivityShell>
  );
}
