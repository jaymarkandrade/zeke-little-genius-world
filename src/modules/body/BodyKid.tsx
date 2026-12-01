"use client";
import { motion, useReducedMotion } from "motion/react";
import type { BodyPart } from "@/data/body";

const INK = "#3a2e4f";
const SKIN = "#f2c9a0";
const SKIN_D = "#e0a878";
const HAIR = "#3b2a26";
const SHIRT = "#3fb8f5";
const SHORTS = "#ffb627";

export type KidMove = BodyPart["anim"] | "head" | "shoulders" | "knees" | "toes" | "turn" | null;

/**
 * The friendly cartoon child used by "My Amazing Body". viewBox 0 0 200 400.
 * Body-part hotspots in data/body.ts use the same coordinates.
 * `move` plays a little animation (clap, jump, wave…); `inside` shows organs.
 */
export function BodyKid({
  highlight,
  move,
  moveKey = 0,
  inside = false,
  onTap,
  hotspots,
  showSpots,
  className = "",
  viewBox = "0 0 200 400",
}: {
  highlight?: BodyPart | null;
  move?: KidMove;
  moveKey?: number;
  inside?: boolean;
  onTap?: (p: BodyPart, e: React.MouseEvent) => void;
  hotspots?: BodyPart[];
  showSpots?: string[]; // ids to glow (hint)
  className?: string;
  viewBox?: string;
}) {
  const reduce = useReducedMotion();
  const m = reduce ? null : move;
  const body =
    m === "jump" || m === "stomp"
      ? { y: m === "jump" ? [0, -40, 0, -40, 0] : [0, -6, 0, -6, 0] }
      : m === "turn"
        ? { scaleX: [1, -1, 1] }
        : m === "breathe"
          ? { scale: [1, 1.04, 1, 1.04, 1] }
          : m === "nod" || m === "head"
            ? { rotate: [0, 3, -3, 0] }
            : m === "knees" || m === "toes"
              ? { scaleY: [1, 0.88, 1], originY: 1 }
              : {};
  const armL = m === "clap" ? { rotate: [0, 50, 0, 50, 0] } : m === "wave" ? { rotate: [0, 120, 90, 120, 0] } : m === "shoulders" ? { y: [0, -8, 0, -8, 0] } : m === "flex" ? { rotate: [0, 100, 100, 0] } : m === "head" ? { rotate: [0, 150, 150, 0] } : m === "toes" || m === "knees" ? { rotate: [0, 30, 30, 0] } : {};
  const armR = m === "clap" ? { rotate: [0, -50, 0, -50, 0] } : m === "wave" ? {} : m === "shoulders" ? { y: [0, -8, 0, -8, 0] } : m === "flex" ? { rotate: [0, -100, -100, 0] } : m === "head" ? { rotate: [0, -150, -150, 0] } : m === "toes" || m === "knees" ? { rotate: [0, -30, -30, 0] } : {};
  const t = { duration: 1.4, ease: "easeInOut" as const };
  const blink = m === "blink";

  return (
    <svg viewBox={viewBox} className={`select-none ${className}`} role="img" aria-label="A friendly child">
      <motion.g key={`b${moveKey}`} animate={body} transition={t} style={{ originX: "100px", originY: "380px" }}>
        {/* legs */}
        <g>
          <rect x="70" y="232" width="24" height="112" rx="12" fill={SKIN} stroke={INK} strokeWidth="3" />
          <rect x="106" y="232" width="24" height="112" rx="12" fill={SKIN} stroke={INK} strokeWidth="3" />
          <path d="M76 290 q6 4 12 0 M112 290 q6 4 12 0" fill="none" stroke={SKIN_D} strokeWidth="2.5" strokeLinecap="round" />
          {/* feet */}
          <motion.g key={`f${moveKey}`} animate={m === "stomp" ? { rotate: [0, -10, 0, -10, 0] } : m === "wiggle" ? { rotate: [0, 6, -6, 0] } : {}} transition={t} style={{ originX: "100px", originY: "350px" }}>
            <path d="M56 348 Q56 340 70 340 L94 340 L94 366 L62 366 Q54 366 56 356 Z" fill={SKIN} stroke={INK} strokeWidth="3" />
            <path d="M144 348 Q144 340 130 340 L106 340 L106 366 L138 366 Q146 366 144 356 Z" fill={SKIN} stroke={INK} strokeWidth="3" />
            {[60, 65, 70].map((x) => <circle key={x} cx={x} cy={361} r="2.6" fill={SKIN_D} />)}
            {[140, 135, 130].map((x) => <circle key={x} cx={x} cy={361} r="2.6" fill={SKIN_D} />)}
          </motion.g>
        </g>
        {/* shorts */}
        <path d="M64 214 H136 L138 262 L104 262 L100 246 L96 262 L62 262 Z" fill={SHORTS} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        {/* torso / shirt */}
        <path d="M60 140 Q60 126 76 126 H124 Q140 126 140 140 L138 220 H62 Z" fill={SHIRT} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="100" cy="196" r="3.5" fill="#2a8fc4" />
        {/* arms */}
        <motion.g key={`al${moveKey}`} animate={armL} transition={t} style={{ originX: "64px", originY: "136px" }}>
          <path d="M62 132 Q44 138 42 176 L40 210" fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" />
          <path d="M62 132 Q44 138 42 176 L40 210" fill="none" stroke={SKIN} strokeWidth="15" strokeLinecap="round" />
          <path d="M58 132 Q46 138 44 156" fill="none" stroke={INK} strokeWidth="25" strokeLinecap="round" />
          <path d="M58 132 Q46 138 44 156" fill="none" stroke={SHIRT} strokeWidth="19" strokeLinecap="round" />
          <Hand x={40} flip={false} wiggle={m === "wiggle"} k={moveKey} />
        </motion.g>
        <motion.g key={`ar${moveKey}`} animate={armR} transition={m === "wave" ? t : t} style={{ originX: "136px", originY: "136px" }}>
          <motion.g animate={m === "wave" ? { rotate: [0, -130, -100, -130, 0] } : {}} transition={t} style={{ originX: "136px", originY: "136px" }}>
            <path d="M138 132 Q156 138 158 176 L160 210" fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" />
            <path d="M138 132 Q156 138 158 176 L160 210" fill="none" stroke={SKIN} strokeWidth="15" strokeLinecap="round" />
            <path d="M142 132 Q154 138 156 156" fill="none" stroke={INK} strokeWidth="25" strokeLinecap="round" />
            <path d="M142 132 Q154 138 156 156" fill="none" stroke={SHIRT} strokeWidth="19" strokeLinecap="round" />
            <Hand x={160} flip wiggle={m === "wiggle"} k={moveKey} />
          </motion.g>
        </motion.g>
        {/* neck */}
        <rect x="88" y="108" width="24" height="22" fill={SKIN} stroke={INK} strokeWidth="3" />
        {/* head */}
        <motion.g key={`h${moveKey}`} animate={m === "nod" ? { rotate: [0, 8, -4, 8, 0] } : m === "listen" ? { rotate: [0, -10, 0] } : {}} transition={t} style={{ originX: "100px", originY: "110px" }}>
          <ellipse cx="52" cy="68" rx="9" ry="13" fill={SKIN} stroke={INK} strokeWidth="3" />
          <ellipse cx="148" cy="68" rx="9" ry="13" fill={SKIN} stroke={INK} strokeWidth="3" />
          <ellipse cx="100" cy="66" rx="48" ry="48" fill={SKIN} stroke={INK} strokeWidth="3" />
          {/* hair */}
          <path d="M54 58 Q50 14 100 14 Q150 14 146 58 Q138 34 120 38 Q110 26 96 34 Q78 28 70 42 Q60 44 54 58 Z" fill={HAIR} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          {/* brows */}
          <path d="M74 52 q8 -5 16 0 M110 52 q8 -5 16 0" fill="none" stroke={HAIR} strokeWidth="3.5" strokeLinecap="round" />
          {/* eyes */}
          {blink ? (
            <motion.g key={`e${moveKey}`} animate={{ scaleY: [1, 0.1, 1, 0.1, 1] }} transition={{ duration: 1 }} style={{ originY: "62px" }}>
              <Eye x={82} />
              <Eye x={118} />
            </motion.g>
          ) : (
            <g>
              <Eye x={82} />
              <Eye x={118} />
            </g>
          )}
          {/* nose */}
          <motion.path key={`n${moveKey}`} d="M96 72 Q100 84 104 72" fill="none" stroke={SKIN_D} strokeWidth="3.5" strokeLinecap="round" animate={m === "sniff" ? { scale: [1, 1.2, 1, 1.2, 1] } : {}} transition={t} style={{ originX: "100px", originY: "78px" }} />
          <circle cx="97" cy="81" r="1.6" fill={SKIN_D} />
          <circle cx="103" cy="81" r="1.6" fill={SKIN_D} />
          {/* cheeks */}
          <ellipse cx="72" cy="82" rx="9" ry="6" fill="#ff8fa8" opacity="0.5" />
          <ellipse cx="128" cy="82" rx="9" ry="6" fill="#ff8fa8" opacity="0.5" />
          {/* mouth */}
          {m === "chew" || m === "tongue" ? (
            <motion.g key={`m${moveKey}`} animate={{ scaleY: [1, 0.5, 1, 0.5, 1] }} transition={t} style={{ originX: "100px", originY: "94px" }}>
              <path d="M86 90 Q100 108 114 90 Z" fill="#8a2a3a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <rect x="92" y="90" width="16" height="4" rx="1.5" fill="#fff" />
              <ellipse cx="100" cy={m === "tongue" ? 103 : 99} rx="6" ry={m === "tongue" ? 6 : 3.5} fill="#ff7e9a" />
            </motion.g>
          ) : (
            <g>
              <path d="M86 90 Q100 106 114 90 Z" fill="#8a2a3a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <rect x="92" y="90" width="16" height="4" rx="1.5" fill="#fff" />
              <ellipse cx="100" cy="98" rx="6" ry="3" fill="#ff7e9a" />
            </g>
          )}
        </motion.g>

        {inside && <Organs move={m} moveKey={moveKey} />}
      </motion.g>

      {/* highlight + hotspots on top */}
      {highlight &&
        highlight.spots.map(([cx, cy, rx, ry], i) => (
          <motion.ellipse key={`${highlight.id}${i}${moveKey}`} cx={cx} cy={cy} rx={rx + 5} ry={ry + 5} fill="#ffc727" fillOpacity="0.3" stroke="#ffb627" strokeWidth="4" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: [1, 1.12, 1], opacity: 1 }} transition={{ duration: 0.8, repeat: 2 }} style={{ originX: `${cx}px`, originY: `${cy}px` }} pointerEvents="none" />
        ))}
      {hotspots
        ?.flatMap((p) => p.spots.map((sp) => ({ p, sp })))
        .sort((a, b) => b.sp[2] * b.sp[3] - a.sp[2] * a.sp[3])
        .map(({ p, sp }, i) => [p, [sp], i] as const)
        .map(([p, spots, n]) =>
        spots.map(([cx, cy, rx, ry], i) => (
          <ellipse
            key={`${p.id}-${n}-${i}`}
            cx={cx}
            cy={cy}
            rx={Math.max(rx, 9) + 3}
            ry={Math.max(ry, 9) + 3}
            fill={showSpots?.includes(p.id) ? "#ffc727" : "transparent"}
            fillOpacity={showSpots?.includes(p.id) ? 0.35 : 0}
            stroke={showSpots?.includes(p.id) ? "#ffb627" : "none"}
            strokeWidth="3"
            style={{ cursor: "pointer" }}
            onClick={(e) => onTap?.(p, e)}
            data-part={p.id}
            role="button"
            aria-label={p.name}
          />
        )),
      )}
    </svg>
  );
}

function Hand({ x, flip, wiggle, k }: { x: number; flip: boolean; wiggle: boolean; k: number }) {
  const d = flip ? -1 : 1;
  return (
    <g>
      {[-7, -2.5, 2.5, 7].map((o, i) => (
        <motion.rect key={`${k}-${i}`} x={x + o - 2.6} y={224} width="5.2" height="13" rx="2.6" fill={SKIN} stroke={INK} strokeWidth="2.2" animate={wiggle ? { rotate: [0, i % 2 ? 14 : -14, 0, i % 2 ? 14 : -14, 0] } : {}} transition={{ duration: 1.2 }} style={{ originX: `${x + o}px`, originY: "226px" }} />
      ))}
      <rect x={x + d * 9 - 3} y={212} width="6" height="12" rx="3" fill={SKIN} stroke={INK} strokeWidth="2.2" transform={`rotate(${d * 35} ${x + d * 9} 218)`} />
      <ellipse cx={x} cy={221} rx="11" ry="10" fill={SKIN} stroke={INK} strokeWidth="2.6" />
    </g>
  );
}

function Eye({ x }: { x: number }) {
  return (
    <g>
      <ellipse cx={x} cy={62} rx="7" ry="8" fill={INK} />
      <circle cx={x + 2.5} cy={59} r="2.6" fill="#fff" />
      <path d={`M${x - 8} 55 l-3 -3 M${x - 4} 53 l-1 -4 M${x + 1} 52.5 l1 -4`} stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Organs({ move, moveKey }: { move: KidMove; moveKey: number }) {
  return (
    <g>
      {/* see-through panels */}
      <ellipse cx="100" cy="46" rx="34" ry="24" fill="#fff" fillOpacity="0.75" />
      <rect x="66" y="132" width="68" height="84" rx="20" fill="#fff" fillOpacity="0.75" />
      {/* brain */}
      <path d="M72 50 Q70 30 88 28 Q96 20 108 26 Q126 24 128 42 Q134 56 120 62 Q104 70 86 64 Q70 64 72 50 Z" fill="#ffb3c7" stroke={INK} strokeWidth="2.5" />
      <path d="M86 34 q6 8 0 16 M100 28 q-4 10 4 20 M114 34 q-6 8 2 18" fill="none" stroke="#e07a9a" strokeWidth="2.5" strokeLinecap="round" />
      {/* lungs */}
      <motion.g key={`l${moveKey}`} animate={move === "breathe" ? { scale: [1, 1.12, 1, 1.12, 1] } : {}} transition={{ duration: 1.6 }} style={{ originX: "100px", originY: "152px" }}>
        <path d="M96 138 Q74 134 72 162 Q72 174 92 172 Q96 160 96 138 Z" fill="#ff9eb5" stroke={INK} strokeWidth="2.5" />
        <path d="M104 138 Q126 134 128 162 Q128 174 108 172 Q104 160 104 138 Z" fill="#ff9eb5" stroke={INK} strokeWidth="2.5" />
      </motion.g>
      {/* heart */}
      <motion.path key={`h${moveKey}`} d="M110 164 Q98 156 100 148 Q102 142 110 146 Q118 142 120 148 Q122 156 110 164 Z" fill="#ff4d6d" stroke={INK} strokeWidth="2.5" animate={{ scale: move === "beat" ? [1, 1.3, 1, 1.3, 1, 1.3, 1] : [1, 1.08, 1] }} transition={{ duration: move === "beat" ? 1.6 : 1, repeat: move === "beat" ? 0 : Infinity }} style={{ originX: "110px", originY: "154px" }} />
      {/* stomach */}
      <path d="M96 178 Q120 172 122 188 Q122 202 104 200 Q92 200 94 190 Z" fill="#ffc78a" stroke={INK} strokeWidth="2.5" />
      {/* bones in legs */}
      {[82, 118].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="252" width="6" height="78" rx="3" fill="#fffaf0" stroke={INK} strokeWidth="2" />
          <circle cx={x - 3} cy="252" r="4" fill="#fffaf0" stroke={INK} strokeWidth="2" />
          <circle cx={x + 3} cy="252" r="4" fill="#fffaf0" stroke={INK} strokeWidth="2" />
          <circle cx={x - 3} cy="330" r="4" fill="#fffaf0" stroke={INK} strokeWidth="2" />
          <circle cx={x + 3} cy="330" r="4" fill="#fffaf0" stroke={INK} strokeWidth="2" />
        </g>
      ))}
    </g>
  );
}
