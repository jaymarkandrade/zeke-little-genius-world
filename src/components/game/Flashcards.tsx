"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Volume2 } from "lucide-react";
import { sfx } from "@/services/audio/audio-manager";

/**
 * Swipeable flashcards with big Previous / Next buttons, arrow keys, and a
 * replay button. Also shows a strip of all items so Zeke can jump anywhere.
 */
export function Flashcards<T>({
  items,
  render,
  onShow,
  onReplay,
  strip,
  stripLabel,
  index: controlled,
  onIndex,
}: {
  items: T[];
  render: (item: T, i: number) => ReactNode;
  onShow: (item: T, i: number) => void;
  onReplay: (item: T, i: number) => void;
  strip?: (item: T, i: number, active: boolean) => ReactNode;
  stripLabel?: (item: T, i: number) => string;
  index?: number;
  onIndex?: (i: number) => void;
}) {
  const [own, setOwn] = useState(0);
  const index = controlled ?? own;
  const [dir, setDir] = useState(1);
  const go = (i: number) => {
    const n = (i + items.length) % items.length;
    setDir(i > index ? 1 : -1);
    sfx("whoosh");
    setOwn(n);
    onIndex?.(n);
  };

  useEffect(() => {
    onShow(items[index], index);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea,select")) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex w-full items-center justify-center gap-2 sm:gap-6">
        <NavBtn label="Previous" onClick={() => go(index - 1)}>
          <ChevronLeft className="h-9 w-9" />
        </NavBtn>
        <div className="relative w-full max-w-xl">
          <AnimatePresence mode="popLayout" custom={dir} initial={false}>
            <motion.div
              key={index}
              custom={dir}
              initial={{ x: dir * 120, opacity: 0, rotate: dir * 4 }}
              animate={{ x: 0, opacity: 1, rotate: 0 }}
              exit={{ x: -dir * 120, opacity: 0, rotate: -dir * 4 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) go(index + 1);
                else if (info.offset.x > 70) go(index - 1);
              }}
              className="touch-pan-y"
            >
              {render(items[index], index)}
            </motion.div>
          </AnimatePresence>
          <button
            type="button"
            aria-label="Hear it again"
            onClick={() => onReplay(items[index], index)}
            className="absolute -bottom-4 left-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-grape-deep text-white shadow-pop-sm active:translate-y-0.5"
          >
            <Volume2 className="h-7 w-7" />
          </button>
        </div>
        <NavBtn label="Next" onClick={() => go(index + 1)}>
          <ChevronRight className="h-9 w-9" />
        </NavBtn>
      </div>
      {strip && (
        <div className="mt-4 flex w-full max-w-5xl flex-wrap justify-center gap-1.5 sm:gap-2">
          {items.map((it, i) => (
            <button key={i} type="button" onClick={() => go(i)} aria-label={stripLabel ? stripLabel(it, i) : `Card ${i + 1}`} aria-current={i === index}>
              {strip(it, i, i === index)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function NavBtn({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-ink shadow-pop-sm active:translate-y-0.5 sm:h-20 sm:w-20"
    >
      {children}
    </button>
  );
}
