"use client";
import { useCallback, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ActivityShell } from "../ActivityShell";
import { useRounds } from "@/engine/useRounds";
import { say, sfx } from "@/services/audio/audio-manager";
import { starBurst } from "@/components/rewards/StarBurst";

export interface Hotspot {
  id: string;
  x: number; // % of scene width (centre)
  y: number; // % of scene height (centre)
  size: number; // % of scene width
  label: string;
  content: ReactNode;
  rotate?: number;
}

interface Round {
  prompt: string;
  speak?: string | string[];
  targets: string[]; // ids to find
  spots: Hotspot[];
  found?: (id: string) => string;
}

/** A busy picture; find the hidden things Leo asks for. */
export function SceneHunt({
  activityKey,
  title,
  total = 3,
  make,
  background,
}: {
  activityKey: string;
  title: string;
  total?: number;
  make: (level: number, index: number) => Round;
  background: ReactNode;
}) {
  const mk = useCallback(make, []); // eslint-disable-line react-hooks/exhaustive-deps
  const g = useRounds<Round>({ activityKey, total, makeRound: mk, maxLevel: 2 });
  const [found, setFound] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [rk, setRk] = useState(g.roundKey);
  if (rk !== g.roundKey) {
    setRk(g.roundKey);
    setFound([]);
  }
  const r = g.round;

  const tap = (h: Hotspot, e: React.MouseEvent) => {
    if (g.locked || found.includes(h.id)) return;
    if (r.targets.includes(h.id)) {
      const next = [...found, h.id];
      setFound(next);
      if (next.length >= r.targets.length) void g.correct({ at: { x: e.clientX, y: e.clientY } });
      else {
        sfx("pop");
        starBurst(e.clientX, e.clientY);
        void say(r.found?.(h.id) ?? `You found one! ${r.targets.length - next.length} more!`);
      }
    } else {
      setWrong(h.id);
      setTimeout(() => setWrong(null), 600);
      void g.miss(`That's ${h.label}. Keep looking!`);
    }
  };

  return (
    <ActivityShell activityKey={activityKey} title={title} prompt={r.prompt} speak={r.speak} index={g.index} total={g.total} done={g.done} onAgain={g.restart}>
      <div className="flex w-full flex-col items-center gap-3">
        <div className="flex gap-2" aria-label={`${found.length} of ${r.targets.length} found`}>
          {r.targets.map((t, i) => (
            <span key={t} className={`grid h-10 w-10 place-items-center rounded-full text-xl font-bold shadow-pop-sm ${i < found.length ? "bg-sun" : "bg-white text-ink/30"}`}>
              ★
            </span>
          ))}
        </div>
        <div className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-[2rem] shadow-pop" style={{ maxHeight: "68dvh" }}>
          <div className="absolute inset-0">{background}</div>
          {r.spots.map((h) => {
            const isFound = found.includes(h.id);
            const glow = g.showHint && r.targets.includes(h.id) && !isFound;
            return (
              <motion.button
                key={h.id}
                type="button"
                aria-label={h.label}
                data-spot={h.id}
                data-target={r.targets.includes(h.id) ? "yes" : undefined}
                onClick={(e) => tap(h, e)}
                className={`absolute grid place-items-center rounded-full ${isFound ? "bg-sun/50 ring-4 ring-sun" : ""} ${glow ? "ring-[5px] ring-sun" : ""}`}
                style={{ left: `${h.x - h.size / 2}%`, top: `calc(${h.y}% - ${(h.size / 2) * (4 / 3)}%)`, width: `${h.size}%`, aspectRatio: "1", rotate: `${h.rotate ?? 0}deg` }}
                animate={wrong === h.id ? { x: [0, -8, 8, 0] } : isFound ? { scale: [1, 1.25, 1.1] } : glow ? { scale: [1, 1.12, 1] } : {}}
                transition={glow ? { repeat: Infinity, duration: 1 } : undefined}
              >
                {h.content}
              </motion.button>
            );
          })}
        </div>
      </div>
    </ActivityShell>
  );
}

/** A friendly park scene used as a hunt background. */
export function ParkScene() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <rect width="400" height="300" fill="#cdeeff" />
      <circle cx="340" cy="50" r="28" fill="#ffd23f" />
      <path d="M40 60 q15 -20 35 -5 q20 -10 30 8 q10 15 -10 18 h-50 q-20 -5 -5 -21 Z" fill="#fff" />
      <path d="M200 40 q12 -16 28 -4 q16 -8 24 6 q8 12 -8 14 h-40 q-16 -4 -4 -16 Z" fill="#fff" />
      <path d="M0 170 Q100 130 200 165 T400 150 V300 H0 Z" fill="#9be27a" />
      <path d="M0 210 Q120 180 240 205 T400 195 V300 H0 Z" fill="#7ccf3f" />
      <rect x="40" y="110" width="14" height="80" rx="4" fill="#a8754a" />
      <circle cx="47" cy="105" r="36" fill="#5fc24a" />
      <rect x="330" y="120" width="12" height="70" rx="4" fill="#a8754a" />
      <circle cx="336" cy="112" r="30" fill="#5fc24a" />
      <path d="M150 300 Q190 240 230 300 Z" fill="#c9b8a0" opacity="0.6" />
    </svg>
  );
}
