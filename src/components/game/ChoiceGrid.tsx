"use client";
import { motion } from "motion/react";
import { useState, type ReactNode, type MouseEvent } from "react";

export interface Choice<T = string> {
  id: T;
  label: string; // accessible label (also what a parent sees)
  content: ReactNode;
  bg?: string;
}

/**
 * Big tappable answer tiles. Wrong taps wiggle gently; after two misses the
 * right answer glows (hint). Arrow keys move between tiles.
 */
export function ChoiceGrid<T extends string | number>({
  choices,
  answer,
  onCorrect,
  onMiss,
  hint,
  disabled,
  cols,
  tileClass = "",
}: {
  choices: Choice<T>[];
  answer: T | ((id: T) => boolean);
  onCorrect: (at: { x: number; y: number }) => void;
  onMiss: (id: T) => void;
  hint?: boolean;
  disabled?: boolean;
  cols?: number;
  tileClass?: string;
}) {
  const [wrong, setWrong] = useState<T | null>(null);
  const [right, setRight] = useState<T | null>(null);
  const isAnswer = (id: T) => (typeof answer === "function" ? (answer as (id: T) => boolean)(id) : id === answer);
  const n = cols ?? (choices.length <= 2 ? 2 : choices.length === 4 ? 2 : 3);

  const tap = (c: Choice<T>, e: MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const r = e.currentTarget.getBoundingClientRect();
    if (isAnswer(c.id)) {
      setRight(c.id);
      onCorrect({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    } else {
      setWrong(c.id);
      setTimeout(() => setWrong(null), 600);
      onMiss(c.id);
    }
  };

  return (
    <div
      className="grid w-full max-w-3xl gap-3 sm:gap-5"
      style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, minWidth: 0 }}
      role="group"
      onKeyDown={(e) => {
        const btns = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
        const i = btns.indexOf(document.activeElement as HTMLButtonElement);
        if (i < 0) return;
        const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: n, ArrowUp: -n }[e.key];
        if (d) {
          e.preventDefault();
          btns[(i + d + btns.length) % btns.length]?.focus();
        }
      }}
    >
      {choices.map((c) => {
        const glow = hint && isAnswer(c.id);
        return (
          <motion.button
            key={String(c.id)}
            type="button"
            aria-label={c.label}
            data-choice={String(c.id)}
            data-answer={isAnswer(c.id) ? "yes" : undefined}
            onClick={(e) => tap(c, e)}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={
              wrong === c.id
                ? { x: [0, -10, 10, -6, 6, 0], scale: 1, opacity: 1 }
                : right === c.id
                  ? { scale: [1, 1.12, 1], opacity: 1 }
                  : glow
                    ? { scale: [1, 1.06, 1], opacity: 1 }
                    : { scale: 1, opacity: 1 }
            }
            transition={glow ? { duration: 1, repeat: Infinity } : { type: "spring", stiffness: 300, damping: 18 }}
            whileTap={{ scale: 0.94 }}
            className={`relative grid aspect-square min-h-24 min-w-0 w-full place-items-center overflow-hidden rounded-[1.75rem] p-2 shadow-pop transition-shadow sm:p-4 ${glow ? "ring-[6px] ring-sun" : ""} ${right === c.id ? "ring-[6px] ring-mint" : ""} ${tileClass}`}
            style={{ background: c.bg ?? "#ffffff" }}
          >
            {c.content}
          </motion.button>
        );
      })}
    </div>
  );
}
