"use client";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Leo } from "@/components/mascot/Leo";
import { BadgeMedal } from "@/components/rewards/Celebration";
import { BADGES, useProgress } from "@/services/progress";
import { say, sfx } from "@/services/audio/audio-manager";

export default function Rewards() {
  const stars = useProgress((p) => p.stars);
  const earned = useProgress((p) => p.badges);
  useEffect(() => {
    const t = setTimeout(() => void say([`Wow, Zeke! You have ${stars} stars!`, earned.length ? `And ${earned.length} badges!` : "Let's play and earn badges!"]), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-3 sm:px-6">
      <div className="flex w-full flex-col items-center gap-3 rounded-[2.5rem] bg-gradient-to-br from-sun-soft to-bubble-soft p-6 shadow-pop sm:flex-row sm:justify-center sm:gap-8">
        <Leo mood="cheer" size={140} />
        <div className="text-center sm:text-left">
          <h1 className="text-4xl font-bold sm:text-5xl">My Stars</h1>
          <div className="mt-2 flex items-center justify-center gap-2 sm:justify-start">
            <svg viewBox="0 0 100 100" className="h-16 w-16" aria-hidden>
              <path d="M50 6 L61 37 L94 38 L68 58 L77 90 L50 71 L23 90 L32 58 L6 38 L39 37 Z" fill="#ffc727" stroke="#3a2e4f" strokeWidth="5" strokeLinejoin="round" />
            </svg>
            <span className="text-6xl font-bold">{stars}</span>
          </div>
        </div>
      </div>
      <h2 className="text-3xl font-bold">My Badges</h2>
      <div className="grid w-full grid-cols-2 gap-3 xs:grid-cols-3 sm:gap-4 md:grid-cols-4">
        {BADGES.map((b, i) => {
          const has = earned.includes(b.id);
          return (
            <motion.button
              key={b.id}
              type="button"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => {
                sfx(has ? "chime" : "boing");
                void say(has ? `${b.name}! Great job, Zeke!` : "Keep playing to earn this badge!");
              }}
              className={`flex flex-col items-center gap-1 rounded-3xl bg-white p-3 shadow-pop-sm ${has ? "" : "opacity-60"}`}
              aria-label={`${b.name}${has ? "" : ", not earned yet"}`}
            >
              <BadgeMedal color={b.emojiColor} locked={!has} size={80} />
              <span className="text-center text-lg font-bold leading-tight">{b.name}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
