"use client";
import { AnimatePresence, motion } from "motion/react";
import { Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Leo } from "@/components/mascot/Leo";
import { audio, say, sfx, useAudioUnlocked } from "@/services/audio/audio-manager";

/**
 * Browsers only allow sound after a tap. Instead of a silent first screen,
 * Zeke gets a big friendly "tap to start" card; that tap unlocks audio and
 * Leo says hello. Nothing ever plays before this.
 */
export function StartGate() {
  const unlocked = useAudioUnlocked();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  const start = () => {
    audio.unlock();
    sfx("fanfare");
    void say(["Hello, Zeke!", "Welcome to your Little Genius World!", "Are you ready for an adventure?"]);
  };
  return (
    <AnimatePresence>
      {!unlocked && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-gradient-to-b from-sky-soft via-cream to-sun-soft p-4"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.4 }}
        >
          <button
            type="button"
            onClick={start}
            className="flex flex-col items-center gap-4 rounded-[2.5rem] p-4 text-center"
            aria-label="Start Zeke's Little Genius World"
            data-testid="start-gate"
            data-ready="yes"
          >
            <Leo mood="wave" size={200} />
            <h1 className="text-4xl font-bold leading-tight text-ink sm:text-6xl">
              Hello, <span className="text-coral-deep">Zeke!</span>
            </h1>
            <p className="text-xl font-semibold text-ink-soft sm:text-2xl">Welcome to your Little Genius World!</p>
            <span className="relative mt-2 inline-flex h-24 w-24 items-center justify-center rounded-full bg-mint-deep text-white shadow-pop sm:h-28 sm:w-28">
              <span className="absolute inset-0 rounded-full bg-mint" style={{ animation: "pulse-ring 1.6s ease-out infinite" }} />
              <Play className="relative h-12 w-12 translate-x-1 fill-white" />
            </span>
            <span className="text-lg font-bold text-mint-deep">Tap to start!</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
