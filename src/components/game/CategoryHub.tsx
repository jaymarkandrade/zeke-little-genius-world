"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect } from "react";
import { categoryBy } from "@/data/categories";
import { Art } from "@/illustrations";
import { LeoSays } from "@/components/mascot/LeoSays";
import { say, sfx } from "@/services/audio/audio-manager";
import { useProgress } from "@/services/progress";

/** A category's menu of activities, introduced by Leo. */
export function CategoryHub({ id }: { id: string }) {
  const c = categoryBy(id);
  const acts = useProgress((p) => p.activities);
  useEffect(() => {
    if (!c) return;
    const t = setTimeout(() => void say([c.intro, "Pick a game!"]), 300);
    return () => clearTimeout(t);
  }, [c]);
  if (!c) return null;
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-3 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-2 rounded-[2.5rem] p-4 shadow-pop sm:flex-row sm:items-center sm:justify-between sm:p-6" style={{ background: c.bg }}>
        <div className="flex items-center gap-3">
          <div className="h-16 w-16 shrink-0 sm:h-24 sm:w-24">
            <Art id={c.art} color={c.artColor} className="h-full w-full" />
          </div>
          <h1 className="text-3xl font-bold sm:text-5xl">{c.title}</h1>
        </div>
        <LeoSays text={c.intro} speak={[c.intro, "Pick a game!"]} size={80} compact />
      </motion.div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {c.activities.map((a, i) => {
          const stat = acts[`${c.id}/${a.id}`];
          return (
            <motion.div key={a.id} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
              <Link
                href={`/learn/${c.id}/${a.id}/`}
                onClick={() => sfx("whoosh")}
                className="flex h-full flex-col items-center gap-2 rounded-[var(--radius-card)] bg-white p-3 text-center shadow-pop transition-transform hover:-translate-y-1 active:scale-95 sm:p-4"
                data-activity={a.id}
              >
                <div className="grid aspect-square w-3/4 max-w-32 place-items-center rounded-full" style={{ background: c.bg }}>
                  <Art id={a.art} className="h-4/5 w-4/5" />
                </div>
                <div className="text-lg font-bold leading-tight sm:text-xl">{a.title}</div>
                {stat?.completions ? (
                  <div className="flex gap-0.5 text-sun" aria-label={`Played ${stat.completions} times`}>
                    {"★".repeat(Math.min(3, stat.completions))}
                  </div>
                ) : null}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
