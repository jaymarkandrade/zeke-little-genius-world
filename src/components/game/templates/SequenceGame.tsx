"use client";
import { useCallback, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ActivityShell } from "../ActivityShell";
import { DndProvider, Draggable, DropZone } from "@/engine/dragdrop";
import { useRounds } from "@/engine/useRounds";
import { say, sfx } from "@/services/audio/audio-manager";
import { shuffle } from "@/utils/store";

export interface SeqItem {
  id: string;
  label: string;
  content: ReactNode;
  speak?: string;
}

interface Round {
  items: SeqItem[]; // in correct order
  /** Slots that are pre-filled (given as hints). */
  given: number[];
  pool: string[];
  closing?: string | string[];
}

/** Put things in order: drag/tap pieces into train carriages, left to right. */
export function SequenceGame({
  activityKey,
  title,
  prompt,
  total = 4,
  make,
  engine,
}: {
  activityKey: string;
  title: string;
  prompt: string;
  total?: number;
  make: (level: number, index: number) => { items: SeqItem[]; given: number[]; closing?: string | string[] };
  engine?: ReactNode;
}) {
  const mk = useCallback((lvl: number, i: number): Round => {
    const r = make(lvl, i);
    return { ...r, pool: shuffle(r.items.filter((_, k) => !r.given.includes(k)).map((x) => x.id)) };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const g = useRounds<Round>({ activityKey, total, makeRound: mk, maxLevel: 2 });
  const [filled, setFilled] = useState<string[]>([]);
  const [rk, setRk] = useState(g.roundKey);
  if (rk !== g.roundKey) {
    setRk(g.roundKey);
    setFilled([]);
  }
  const { items, given, pool } = g.round;
  const isFilled = (k: number) => given.includes(k) || filled.includes(items[k].id);
  const nextSlot = items.findIndex((_, k) => !isFilled(k));

  const onDrop = (itemId: string, zoneId: string) => {
    const k = Number(zoneId.replace("slot-", ""));
    if (items[k]?.id !== itemId) {
      void g.miss();
      return false;
    }
    const next = [...filled, itemId];
    setFilled(next);
    sfx("drop");
    const remaining = items.filter((_, kk) => !given.includes(kk) && !next.includes(items[kk].id));
    if (!remaining.length) void g.correct({ praise: g.round.closing });
    else if (items[k].speak) void say(items[k].speak!);
    return true;
  };

  return (
    <ActivityShell activityKey={activityKey} title={title} prompt={prompt} index={g.index} total={g.total} done={g.done} onAgain={g.restart}>
      <DndProvider key={g.roundKey} onDrop={onDrop}>
        <div className="flex w-full max-w-6xl flex-col items-center gap-6">
          <div className="flex w-full items-end justify-center gap-1.5 overflow-x-auto px-1 pb-3 sm:gap-3">
            {engine}
            {items.map((it, k) => (
              <DropZone key={it.id} id={`slot-${k}`} label={`Place ${k + 1}`} className="shrink-0">
                <div className="flex flex-col items-center">
                  <motion.div
                    animate={isFilled(k) && !given.includes(k) ? { y: [0, -10, 0] } : {}}
                    className={`grid h-20 w-16 place-items-center rounded-2xl text-3xl font-bold shadow-pop-sm xs:w-[4.5rem] sm:h-28 sm:w-24 ${isFilled(k) ? "bg-white" : k === nextSlot ? "border-4 border-dashed border-grape bg-grape-soft/60" : "border-4 border-dashed border-ink/20 bg-white/50"}`}
                  >
                    {isFilled(k) ? it.content : <span className="text-ink/30">?</span>}
                  </motion.div>
                  <div className="mt-1 flex gap-4" aria-hidden>
                    <span className="h-4 w-4 rounded-full bg-ink sm:h-5 sm:w-5" />
                    <span className="h-4 w-4 rounded-full bg-ink sm:h-5 sm:w-5" />
                  </div>
                </div>
              </DropZone>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {pool
              .filter((id) => !filled.includes(id))
              .map((id) => {
                const it = items.find((x) => x.id === id)!;
                return (
                  <Draggable key={id} id={id} label={it.label} className="grid h-20 w-20 place-items-center rounded-2xl bg-white text-3xl font-bold shadow-pop sm:h-24 sm:w-24">
                    {it.content}
                  </Draggable>
                );
              })}
          </div>
        </div>
      </DndProvider>
    </ActivityShell>
  );
}

export function TrainEngine({ color = "#ff4d5e" }: { color?: string }) {
  return (
    <svg viewBox="0 0 100 90" className="hidden h-24 w-24 shrink-0 xs:block sm:h-32 sm:w-32" aria-hidden>
      <rect x="44" y="6" width="14" height="22" rx="3" fill="#3a2e4f" />
      <path d="M40 2 Q51 -2 62 2 L60 8 L42 8 Z" fill="#9aa3b2" />
      <rect x="8" y="22" width="40" height="42" rx="6" fill={color} stroke="#3a2e4f" strokeWidth="3" />
      <rect x="14" y="28" width="26" height="18" rx="4" fill="#cdeeff" stroke="#3a2e4f" strokeWidth="2.5" />
      <path d="M48 36 L86 36 Q94 36 94 46 L94 64 L48 64 Z" fill={color} stroke="#3a2e4f" strokeWidth="3" />
      <path d="M92 64 L100 72 L86 72 Z" fill="#ffd23f" stroke="#3a2e4f" strokeWidth="2" />
      <circle cx="90" cy="46" r="4" fill="#ffd23f" stroke="#3a2e4f" strokeWidth="2" />
      {[22, 46, 74].map((x) => (
        <circle key={x} cx={x} cy="72" r="10" fill="#3a2e4f" stroke="#3a2e4f" strokeWidth="2" />
      ))}
      {[22, 46, 74].map((x) => (
        <circle key={`h${x}`} cx={x} cy="72" r="4" fill="#d9d4e3" />
      ))}
    </svg>
  );
}
