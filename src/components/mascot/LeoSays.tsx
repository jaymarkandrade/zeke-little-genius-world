"use client";
import { AnimatePresence, motion } from "motion/react";
import { Volume2 } from "lucide-react";
import { Leo, type LeoMood } from "./Leo";
import { say, useNarration } from "@/services/audio/audio-manager";

/**
 * Leo with a speech bubble. Tapping Leo or the bubble repeats the line —
 * the main way a non-reader replays an instruction.
 */
export function LeoSays({
  text,
  speak,
  mood = "idle",
  size = 110,
  compact = false,
}: {
  text: string;
  /** What to actually speak on replay (defaults to text). */
  speak?: string | string[];
  mood?: LeoMood;
  size?: number;
  compact?: boolean;
}) {
  const { speaking } = useNarration();
  const replay = () => void say(speak ?? text);
  return (
    <div className="flex items-end gap-2 sm:gap-3">
      <button type="button" onClick={replay} aria-label={`Leo says: ${text}. Tap to hear again.`} className="shrink-0 rounded-full">
        <Leo mood={speaking ? "talk" : mood} size={size} />
      </button>
      <AnimatePresence mode="wait">
        <motion.button
          type="button"
          key={text}
          onClick={replay}
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className={`relative mb-4 flex items-center gap-2 rounded-3xl bg-white text-left font-semibold text-ink shadow-pop-sm ${compact ? "px-3 py-2 text-base sm:text-lg" : "px-4 py-3 text-lg sm:text-2xl"}`}
        >
          <span className="absolute -left-2 bottom-4 h-5 w-5 rotate-45 bg-white" aria-hidden />
          <span className="relative">{text}</span>
          <Volume2 className="relative h-5 w-5 shrink-0 text-grape-deep" aria-hidden />
        </motion.button>
      </AnimatePresence>
    </div>
  );
}
