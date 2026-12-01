"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Leo } from "@/components/mascot/Leo";
import { BigButton } from "@/components/ui/Button";
import { say, sfx, useAudioUnlocked } from "@/services/audio/audio-manager";
import { useSettings } from "@/services/settings";

/** Gentle screen-time reminder: after N minutes of play Leo yawns and suggests a break. */
export function BreakReminder() {
  const minutes = useSettings((s) => s.breakReminderMinutes);
  const unlocked = useAudioUnlocked();
  const [open, setOpen] = useState(false);
  const started = useRef<number | null>(null);

  useEffect(() => {
    if (!unlocked || !minutes) return;
    started.current ??= Date.now();
    const id = setInterval(() => {
      if (document.visibilityState !== "visible" || open) return;
      if (Date.now() - (started.current ?? Date.now()) >= minutes * 60_000) {
        setOpen(true);
        sfx("yawn");
        void say(["Wow, Zeke, we played a lot!", "Time for a little break.", "Let's stretch, drink some water, and go find Mama or Papa!"]);
      }
    }, 15_000);
    return () => clearInterval(id);
  }, [unlocked, minutes, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[75] grid place-items-center bg-grape/40 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Break time">
          <div className="flex max-w-md flex-col items-center gap-3 rounded-[2.5rem] bg-cream p-6 text-center shadow-pop">
            <Leo mood="sleep" size={150} />
            <h2 className="text-3xl font-bold text-grape-deep">Break time, Zeke!</h2>
            <p className="text-xl font-semibold text-ink-soft">Let&apos;s stretch and drink some water.</p>
            <BigButton
              tone="mint"
              onClick={() => {
                started.current = Date.now();
                setOpen(false);
              }}
            >
              OK!
            </BigButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
