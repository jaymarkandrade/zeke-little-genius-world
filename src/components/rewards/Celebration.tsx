"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { RotateCcw, ArrowRight, Home } from "lucide-react";
import { Leo } from "@/components/mascot/Leo";
import { BigButton } from "@/components/ui/Button";
import { Confetti } from "./Confetti";
import { say, sfx } from "@/services/audio/audio-manager";
import { badgeToastStore, BADGES } from "@/services/progress";
import { useStore } from "@/utils/store";

/** Full-screen "YOU DID IT, ZEKE!" moment at the end of an activity. */
export function Celebration({
  open,
  title = "YOU DID IT, ZEKE!",
  stars = 3,
  onAgain,
  onNext,
  onHome,
}: {
  open: boolean;
  title?: string;
  stars?: number;
  onAgain?: () => void;
  onNext?: () => void;
  onHome?: () => void;
}) {
  const [fire, setFire] = useState(0);
  useEffect(() => {
    if (!open) return;
    setFire((f) => f + 1);
    sfx("fanfare");
    const t = setTimeout(() => void say([title.charAt(0) + title.slice(1).toLowerCase(), "Super job, Zeke!"]), 500);
    return () => clearTimeout(t);
  }, [open, title]);

  return (
    <>
      <Confetti fire={fire} />
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <motion.div
              initial={{ scale: 0.6, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="flex w-full max-w-lg flex-col items-center gap-3 rounded-[2.5rem] bg-cream p-6 text-center shadow-pop sm:p-8"
            >
              <Leo mood="cheer" size={150} />
              <h2 className="text-3xl font-bold text-grape-deep sm:text-4xl">{title}</h2>
              <div className="flex gap-2" aria-label={`${stars} stars`}>
                {Array.from({ length: stars }).map((_, i) => (
                  <motion.svg
                    key={i}
                    viewBox="0 0 100 100"
                    className="h-14 w-14 sm:h-16 sm:w-16"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.3 + i * 0.25, type: "spring" }}
                    onAnimationStart={() => setTimeout(() => sfx("star"), 300 + i * 250)}
                  >
                    <path d="M50 6 L61 37 L94 38 L68 58 L77 90 L50 71 L23 90 L32 58 L6 38 L39 37 Z" fill="#ffc727" stroke="#3a2e4f" strokeWidth="5" strokeLinejoin="round" />
                  </motion.svg>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                {onAgain && (
                  <BigButton tone="sky" icon={<RotateCcw className="h-6 w-6" />} onClick={onAgain}>
                    Again
                  </BigButton>
                )}
                {onNext && (
                  <BigButton tone="mint" icon={<ArrowRight className="h-6 w-6" />} onClick={onNext}>
                    Next
                  </BigButton>
                )}
                {onHome && (
                  <BigButton tone="white" icon={<Home className="h-6 w-6" />} onClick={onHome}>
                    Menu
                  </BigButton>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Pops up whenever a new badge is earned anywhere in the app. */
export function BadgeToast() {
  const id = useStore(badgeToastStore, undefined, null);
  const badge = BADGES.find((b) => b.id === id);
  useEffect(() => {
    if (!badge) return;
    sfx("chime");
    const t = setTimeout(() => badgeToastStore.set(null), 3500);
    return () => clearTimeout(t);
  }, [badge]);
  return (
    <AnimatePresence>
      {badge && (
        <motion.div
          initial={{ y: -120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -120, opacity: 0 }}
          className="fixed left-1/2 top-3 z-[70] flex -translate-x-1/2 items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 shadow-pop"
          role="status"
        >
          <BadgeMedal color={badge.emojiColor} size={52} />
          <div>
            <div className="text-sm font-semibold text-ink-soft">New badge!</div>
            <div className="text-xl font-bold">{badge.name}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function BadgeMedal({ color, size = 64, locked = false }: { color: string; size?: number; locked?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
      <path d="M30 6 L44 40 L56 40 L42 6 Z" fill={locked ? "#d6d1de" : "#ff6b6b"} />
      <path d="M70 6 L56 40 L44 40 L58 6 Z" fill={locked ? "#c6c0d0" : "#3fb8f5"} />
      <circle cx="50" cy="62" r="32" fill={locked ? "#e7e3ec" : color} stroke="#3a2e4f" strokeWidth="4" />
      <circle cx="50" cy="62" r="22" fill="none" stroke="#fff" strokeWidth="3" opacity="0.6" />
      <path d="M50 46 L55 57 L67 58 L58 66 L61 78 L50 71 L39 78 L42 66 L33 58 L45 57 Z" fill={locked ? "#c6c0d0" : "#fff"} />
    </svg>
  );
}
