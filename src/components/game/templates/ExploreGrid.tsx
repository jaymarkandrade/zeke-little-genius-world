"use client";
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Volume2 } from "lucide-react";
import { ActivityShell } from "../ActivityShell";
import { Art } from "@/illustrations";
import { say, sfx } from "@/services/audio/audio-manager";
import { markExplored, recordComplete } from "@/services/progress";

export interface ExploreItem {
  id: string;
  name: string;
  art: string;
  color?: string;
  /** Lines Leo says when tapped. */
  lines: string[];
  /** Extra sound played with the speech (e.g. animal sound). */
  sound?: () => Promise<void> | void;
  /** Optional little label under the name (category etc.). */
  tag?: string;
  /** Motion when tapped. */
  motion?: "bounce" | "drive" | "fly" | "float" | "up" | "wiggle";
}

const MOTIONS = {
  bounce: { y: [0, -24, 0, -10, 0] },
  wiggle: { rotate: [0, -12, 12, -8, 0] },
  drive: { x: [0, 60, -60, 0], transition: { duration: 1.4 } },
  fly: { x: [0, 50, -40, 0], y: [0, -30, -10, 0], rotate: [0, -8, 4, 0], transition: { duration: 1.6 } },
  float: { y: [0, -8, 4, -6, 0], rotate: [0, 4, -4, 2, 0], transition: { duration: 1.6 } },
  up: { y: [0, -80, 0], transition: { duration: 1.6 } },
};

/**
 * Tap-to-discover grid: tap an item → it animates, Leo says its name and a
 * fact, and a featured card shows it big with a replay button. Optional
 * filter chips (e.g. vehicle groups). Counts as "complete" after exploring N items.
 */
export function ExploreGrid({
  activityKey,
  title,
  prompt,
  items,
  filters,
  completeAfter = 6,
  cols = "grid-cols-3 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6",
  big,
}: {
  activityKey: string;
  title: string;
  prompt: string;
  items: ExploreItem[];
  filters?: { id: string; name: string; match: (i: ExploreItem) => boolean; art?: string }[];
  completeAfter?: number;
  cols?: string;
  big?: (i: ExploreItem) => ReactNode;
}) {
  const [cat] = activityKey.split("/");
  const [sel, setSel] = useState<ExploreItem | null>(null);
  const [tick, setTick] = useState(0);
  const [filter, setFilter] = useState(filters?.[0]?.id ?? null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const shown = filters && filter ? items.filter(filters.find((f) => f.id === filter)!.match) : items;

  const tap = async (it: ExploreItem) => {
    setSel(it);
    setTick((t) => t + 1);
    sfx("pop");
    markExplored(cat, it.id);
    const next = new Set(seen).add(it.id);
    setSeen(next);
    if (next.size === completeAfter && seen.size < completeAfter) recordComplete(activityKey, 3);
    await say(it.lines[0]);
    if (it.sound) await it.sound();
    if (it.lines.length > 1) await say(it.lines.slice(1));
  };

  return (
    <ActivityShell activityKey={activityKey} title={title} prompt={sel ? sel.lines[0] : prompt}>
      <div className="flex w-full flex-col items-center gap-4">
        {filters && (
          <div className="flex w-full gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center" role="radiogroup" aria-label="Groups">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={filter === f.id}
                onClick={() => {
                  sfx("whoosh");
                  setFilter(f.id);
                  void say(f.name);
                }}
                className={`flex h-12 shrink-0 items-center gap-1.5 rounded-full px-3 text-base font-bold shadow-pop-sm sm:text-lg ${filter === f.id ? "bg-ink text-white" : "bg-white"}`}
              >
                {f.art && <Art id={f.art} className="h-8 w-8" />}
                {f.name}
              </button>
            ))}
          </div>
        )}
        <AnimatePresence mode="wait">
          {sel && (
            <motion.div key={sel.id + tick} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex w-full max-w-3xl items-center gap-3 overflow-hidden rounded-[2rem] bg-white p-3 shadow-pop sm:gap-6 sm:p-5" data-testid="explore-featured">
              <motion.div className="h-28 w-28 shrink-0 sm:h-40 sm:w-40" animate={MOTIONS[sel.motion ?? "bounce"]} transition={{ duration: 0.9 }}>
                {big ? big(sel) : <Art id={sel.art} color={sel.color} className="h-full w-full" />}
              </motion.div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-3xl font-bold leading-tight sm:text-5xl">{sel.name}</span>
                {sel.tag && <span className="text-sm font-bold uppercase tracking-wide text-ink-soft">{sel.tag}</span>}
                <span className="text-base font-semibold text-ink-soft sm:text-xl">{sel.lines.slice(1).join(" ")}</span>
              </div>
              <button type="button" aria-label="Hear it again" onClick={() => void tap(sel)} className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-grape-deep text-white shadow-pop-sm">
                <Volume2 className="h-7 w-7" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <div className={`grid w-full max-w-6xl gap-2.5 sm:gap-4 ${cols}`}>
          {shown.map((it, i) => (
            <motion.button
              key={it.id}
              type="button"
              onClick={() => void tap(it)}
              aria-label={it.name}
              data-item={it.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.02, 0.4) }}
              whileTap={{ scale: 0.92 }}
              className={`relative flex flex-col items-center rounded-3xl bg-white p-1.5 shadow-pop-sm sm:p-2 ${sel?.id === it.id ? "ring-[5px] ring-grape" : ""}`}
            >
              <Art id={it.art} color={it.color} className="aspect-square w-full" />
              <span className="line-clamp-2 text-center text-sm font-bold leading-tight sm:text-base">{it.name}</span>
              {seen.has(it.id) && <span className="absolute right-1 top-1 text-sm text-sun" aria-hidden>★</span>}
            </motion.button>
          ))}
        </div>
      </div>
    </ActivityShell>
  );
}
