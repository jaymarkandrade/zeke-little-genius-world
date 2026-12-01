"use client";
import { AnimatePresence, motion } from "motion/react";
import { createStore, useStore } from "@/utils/store";

/** Small "+1 star" burst that flies up from where Zeke tapped. */
interface Burst { id: number; x: number; y: number }
const bursts = createStore<Burst[]>([]);
let n = 0;

export function starBurst(x?: number, y?: number) {
  const id = ++n;
  const bx = x ?? window.innerWidth / 2;
  const by = y ?? window.innerHeight / 2;
  bursts.set((b) => [...b, { id, x: bx, y: by }]);
  setTimeout(() => bursts.set((b) => b.filter((q) => q.id !== id)), 1100);
}

export function StarBursts() {
  const list = useStore(bursts, undefined, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-[55]" aria-hidden>
      <AnimatePresence>
        {list.map((b) => (
          <motion.div
            key={b.id}
            className="absolute"
            style={{ left: b.x - 28, top: b.y - 28 }}
            initial={{ scale: 0.3, opacity: 0, y: 0 }}
            animate={{ scale: [0.3, 1.3, 1], opacity: [0, 1, 1, 0], y: -110, rotate: 40 }}
            transition={{ duration: 1 }}
          >
            <svg viewBox="0 0 100 100" width="56" height="56">
              <path d="M50 6 L61 37 L94 38 L68 58 L77 90 L50 71 L23 90 L32 58 L6 38 L39 37 Z" fill="#ffc727" stroke="#3a2e4f" strokeWidth="5" strokeLinejoin="round" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
