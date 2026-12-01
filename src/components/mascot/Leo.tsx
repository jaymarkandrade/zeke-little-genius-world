"use client";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useNarration } from "@/services/audio/audio-manager";

export type LeoMood = "idle" | "wave" | "talk" | "cheer" | "think" | "encourage" | "sleep";

const INK = "#3a2e4f";
const MANE = "#f08a24";
const MANE_DARK = "#d9701a";
const FUR = "#ffc54d";
const MUZZLE = "#fff1d0";

/**
 * Leo — Zeke's baby lion friend. One consistent character used across the app.
 * Mouth moves automatically while narration is playing.
 */
export function Leo({ mood = "idle", size = 160, className = "" }: { mood?: LeoMood; size?: number; className?: string }) {
  const { speaking } = useNarration();
  const reduce = useReducedMotion();
  const [blink, setBlink] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(false);

  useEffect(() => {
    if (mood === "sleep") return;
    let t: number;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
        loop();
      }, 2200 + Math.random() * 2600);
    };
    loop();
    return () => clearTimeout(t);
  }, [mood]);

  const talking = speaking || mood === "talk";
  useEffect(() => {
    if (!talking) return setMouthOpen(false);
    const id = window.setInterval(() => setMouthOpen((o) => !o), 150);
    return () => clearInterval(id);
  }, [talking]);

  const happy = mood === "cheer" || mood === "wave";
  const bodyAnim = reduce
    ? {}
    : mood === "cheer"
      ? { y: [0, -18, 0], rotate: [0, -4, 4, 0] }
      : mood === "think"
        ? { rotate: [0, -5, 0] }
        : mood === "sleep"
          ? { scale: [1, 1.03, 1] }
          : { y: [0, -4, 0] };
  const bodyTrans = mood === "cheer" ? { duration: 0.7, repeat: Infinity, repeatDelay: 0.2 } : { duration: mood === "sleep" ? 3 : 2.6, repeat: Infinity, ease: "easeInOut" as const };

  const eyesClosed = blink || mood === "sleep";

  return (
    <motion.div
      className={`relative select-none ${className}`}
      style={{ width: size, height: size * 1.05 }}
      animate={bodyAnim}
      transition={bodyTrans}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 210" width="100%" height="100%">
        {/* tail */}
        <path d="M150 170 Q190 160 182 126" fill="none" stroke={FUR} strokeWidth="9" strokeLinecap="round" />
        <circle cx="182" cy="122" r="10" fill={MANE} stroke={INK} strokeWidth="3" />
        {/* body */}
        <ellipse cx="100" cy="168" rx="50" ry="36" fill={FUR} stroke={INK} strokeWidth="4" />
        <ellipse cx="100" cy="174" rx="30" ry="22" fill={MUZZLE} />
        {/* feet */}
        <ellipse cx="72" cy="200" rx="18" ry="9" fill={FUR} stroke={INK} strokeWidth="4" />
        <ellipse cx="128" cy="200" rx="18" ry="9" fill={FUR} stroke={INK} strokeWidth="4" />
        {/* left arm */}
        <ellipse cx="56" cy="162" rx="12" ry="20" fill={FUR} stroke={INK} strokeWidth="4" transform="rotate(20 56 162)" />
        {/* right arm (waves) */}
        <motion.g
          style={{ originX: "142px", originY: "150px" }}
          animate={reduce ? {} : mood === "wave" ? { rotate: [0, -35, 0, -35, 0] } : mood === "cheer" ? { rotate: -150 } : { rotate: 0 }}
          transition={mood === "wave" ? { duration: 1.2, repeat: Infinity, repeatDelay: 0.6 } : { duration: 0.3 }}
        >
          <ellipse cx="146" cy="162" rx="12" ry="20" fill={FUR} stroke={INK} strokeWidth="4" transform="rotate(-20 146 162)" />
        </motion.g>
        {mood === "cheer" && <ellipse cx="44" cy="130" rx="12" ry="20" fill={FUR} stroke={INK} strokeWidth="4" transform="rotate(30 44 130)" />}

        {/* mane */}
        <g>
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i / 14) * Math.PI * 2;
            return <circle key={i} cx={Math.round(100 + Math.cos(a) * 58)} cy={Math.round(82 + Math.sin(a) * 54)} r="20" fill={i % 2 ? MANE : MANE_DARK} stroke={INK} strokeWidth="4" />;
          })}
          <ellipse cx="100" cy="82" rx="60" ry="56" fill={MANE} />
        </g>
        {/* ears */}
        <circle cx="58" cy="44" r="15" fill={FUR} stroke={INK} strokeWidth="4" />
        <circle cx="142" cy="44" r="15" fill={FUR} stroke={INK} strokeWidth="4" />
        <circle cx="58" cy="44" r="7" fill="#ffb3a1" />
        <circle cx="142" cy="44" r="7" fill="#ffb3a1" />
        {/* head */}
        <ellipse cx="100" cy="86" rx="48" ry="44" fill={FUR} stroke={INK} strokeWidth="4" />
        {/* tuft */}
        <path d="M92 44 Q96 30 104 36 Q108 28 112 40" fill={MANE} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />

        {/* eyes */}
        {eyesClosed ? (
          <g fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round">
            <path d="M68 80 Q78 86 88 80" />
            <path d="M112 80 Q122 86 132 80" />
          </g>
        ) : happy ? (
          <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round">
            <path d="M68 84 Q78 70 88 84" />
            <path d="M112 84 Q122 70 132 84" />
          </g>
        ) : (
          <g>
            <ellipse cx="78" cy="80" rx="8.5" ry="10" fill={INK} />
            <ellipse cx="122" cy="80" rx="8.5" ry="10" fill={INK} />
            <circle cx="81" cy="76" r="3.5" fill="#fff" />
            <circle cx="125" cy="76" r="3.5" fill="#fff" />
            <circle cx="75" cy="84" r="1.6" fill="#fff" />
            <circle cx="119" cy="84" r="1.6" fill="#fff" />
          </g>
        )}
        {mood === "think" && (
          <g fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round">
            <path d="M66 64 Q78 58 88 64" />
            <path d="M112 62 Q122 56 134 60" />
          </g>
        )}
        {/* cheeks */}
        <ellipse cx="64" cy="100" rx="10" ry="6.5" fill="#ff8fa8" opacity="0.6" />
        <ellipse cx="136" cy="100" rx="10" ry="6.5" fill="#ff8fa8" opacity="0.6" />
        {/* muzzle */}
        <ellipse cx="100" cy="106" rx="24" ry="17" fill={MUZZLE} />
        <path d="M92 96 Q100 92 108 96 Q106 104 100 105 Q94 104 92 96 Z" fill="#8a4a2a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        {/* mouth */}
        {mood === "sleep" ? (
          <path d="M94 114 Q100 118 106 114" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        ) : mouthOpen || mood === "cheer" ? (
          <g>
            <path d="M88 110 Q100 132 112 110 Z" fill="#7a2638" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M93 120 Q100 128 107 120 Q100 116 93 120 Z" fill="#ff7e9a" />
          </g>
        ) : (
          <path d="M100 105 L100 110 M88 110 Q94 118 100 110 Q106 118 112 110" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {mood === "sleep" && (
          <text x="150" y="40" fontSize="26" fontWeight="700" fill="#7444e0" fontFamily="sans-serif">
            z z
          </text>
        )}
      </svg>
    </motion.div>
  );
}
