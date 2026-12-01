"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Art } from "@/illustrations";
import type { Category } from "@/data/categories";
import { say, sfx } from "@/services/audio/audio-manager";
import { useProgress } from "@/services/progress";

export function CategoryCard({ c, i }: { c: Category; i: number }) {
  const explored = useProgress((p) => p.explored[c.id]?.length ?? 0);
  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: Math.min(i * 0.03, 0.5), type: "spring", stiffness: 240, damping: 20 }}
      whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }}
      whileTap={{ scale: 0.95 }}
      className="relative flex h-full flex-col items-center justify-between gap-1 overflow-hidden rounded-[var(--radius-card)] p-3 text-center shadow-pop sm:p-4"
      style={{ background: c.bg }}
    >
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-40" style={{ background: c.accent }} aria-hidden />
      <div className="relative aspect-square w-[72%] max-w-36">
        <Art id={c.art} color={c.artColor} className="h-full w-full drop-shadow-[0_4px_0_rgba(58,46,79,0.12)]" />
      </div>
      <div className="relative text-lg font-bold leading-tight sm:text-xl" style={{ color: "#3a2e4f" }}>
        {c.title}
      </div>
      {c.ready ? (
        explored > 0 && (
          <div className="relative rounded-full bg-white/80 px-2 text-xs font-bold text-ink-soft">
            ★ {explored}
          </div>
        )
      ) : (
        <div className="relative rounded-full bg-white/80 px-3 py-0.5 text-xs font-bold text-ink-soft">Coming soon</div>
      )}
    </motion.div>
  );
  if (!c.ready)
    return (
      <button
        type="button"
        className="h-full text-left opacity-80"
        aria-label={`${c.title}, coming soon`}
        onClick={() => {
          sfx("boing");
          void say(`${c.title} is coming soon, Zeke!`);
        }}
      >
        {inner}
      </button>
    );
  return (
    <Link href={`/learn/${c.id}/`} className="block h-full rounded-[var(--radius-card)]" aria-label={c.title} onClick={() => sfx("whoosh")} data-category={c.id}>
      {inner}
    </Link>
  );
}
