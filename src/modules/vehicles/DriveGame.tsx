"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { motion } from "motion/react";
import { ActivityShell } from "@/components/game/ActivityShell";
import { Art } from "@/illustrations";
import { say, sfx } from "@/services/audio/audio-manager";
import { playVehicle } from "@/services/audio/sounds";
import { recordComplete } from "@/services/progress";
import { Confetti } from "@/components/rewards/Confetti";
import { BigButton } from "@/components/ui/Button";
import { ArrowRight, RotateCcw } from "lucide-react";

/**
 * Coordination games: drag the vehicle along a winding path to its destination.
 * Forgiving: the vehicle snaps to the nearest point on the path, only moves
 * forward, and can also be driven with a big "Go!" button (hold) or arrow keys.
 */
interface Mission {
  id: string;
  vehicle: string;
  sound: string;
  goal: string;
  goalName: string;
  intro: string;
  done: string;
  scene: "road" | "sky" | "water" | "rail" | "city";
}

export const MISSIONS: Mission[] = [
  { id: "car", vehicle: "car", sound: "car", goal: "garage", goalName: "garage", intro: "Help the car drive along the road to the garage!", done: "The car is home in the garage!", scene: "road" },
  { id: "bus", vehicle: "schoolBus", sound: "bus", goal: "busStop", goalName: "bus stop", intro: "Guide the bus to the bus stop!", done: "The bus is at the bus stop! Everybody on!", scene: "city" },
  { id: "plane", vehicle: "airplane", sound: "airplane", goal: "airport", goalName: "airport", intro: "Help the airplane fly to the airport!", done: "The airplane landed at the airport!", scene: "sky" },
  { id: "boat", vehicle: "boat", sound: "boat", goal: "harbor", goalName: "harbor", intro: "Move the boat to the harbor!", done: "The boat is safe in the harbor!", scene: "water" },
  { id: "train", vehicle: "train", sound: "train", goal: "house", goalName: "station", intro: "Guide the train along the railway!", done: "Choo choo! The train is at the station!", scene: "rail" },
  { id: "digger", vehicle: "dumpTruck", sound: "truck", goal: "constructionSite", goalName: "construction site", intro: "Help the dump truck get to the construction site!", done: "The dump truck made it to the construction site!", scene: "road" },
  { id: "jeepney", vehicle: "jeepney", sound: "carHorn", goal: "busStop", goalName: "jeepney stop", intro: "Drive the jeepney to the stop. Para po!", done: "Para po! The jeepney stopped for the passengers!", scene: "city" },
];

const W = 400;
const H = 260;
// smooth winding path from left to right, sampled into points
function makePath(seed: number) {
  const pts: [number, number][] = [];
  const amp = 50 + (seed % 3) * 12;
  for (let i = 0; i <= 120; i++) {
    const t = i / 120;
    const x = 40 + t * 300;
    const y = 140 + Math.sin(t * Math.PI * (1.5 + (seed % 2))) * amp * (seed % 2 ? -1 : 1);
    pts.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
  }
  return pts;
}

const BG: Record<Mission["scene"], { sky: string; ground: string; track: string; width: number; dash?: string }> = {
  road: { sky: "#cdeeff", ground: "#9be27a", track: "#7d7590", width: 34, dash: "#fff" },
  city: { sky: "#e4d9ff", ground: "#c9f5e6", track: "#7d7590", width: 34, dash: "#ffd23f" },
  sky: { sky: "#9fd8ff", ground: "#9fd8ff", track: "#ffffff", width: 30 },
  water: { sky: "#cdeeff", ground: "#4f9ef7", track: "#8cc8ff", width: 34 },
  rail: { sky: "#fff1c9", ground: "#c9e8a8", track: "#a8754a", width: 24 },
};

export function DriveGame({ only, activityKey = "vehicles/drive" }: { only?: string; activityKey?: string }) {
  const list = only ? MISSIONS.filter((m) => m.id === only) : MISSIONS.filter((m) => m.id !== "jeepney");
  const [mi, setMi] = useState(0);
  const m = list[mi % list.length];
  const pts = useMemo(() => makePath(mi + (only ? 1 : 0)), [mi, only]);
  const [pos, setPos] = useState(0);
  const [done, setDone] = useState(false);
  const [fire, setFire] = useState(0);
  const svg = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);
  const lastSound = useRef(0);
  const holdTimer = useRef<number | null>(null);

  useEffect(() => {
    setPos(0);
    setDone(false);
  }, [mi]);

  const finish = useCallback(async () => {
    setDone(true);
    setFire((f) => f + 1);
    sfx("fanfare");
    recordComplete(activityKey, 3);
    void playVehicle(m.sound);
    await say([m.done, "Great driving, Zeke!"]);
  }, [activityKey, m]);

  const advanceTo = (n: number) => {
    if (done) return;
    const target = Math.min(pts.length - 1, n);
    setPos((p) => {
      // only forward, at most a few steps at a time (stay on the path)
      const next = target > p ? Math.min(target, p + 8) : p;
      const now = performance.now();
      if (next > p && now - lastSound.current > 1600) {
        lastSound.current = now;
        void playVehicle(m.sound);
      }
      if (next >= pts.length - 1 && p < pts.length - 1) void finish();
      return next;
    });
  };

  const nearest = (e: RPointerEvent) => {
    const ctm = svg.current?.getScreenCTM();
    if (!ctm) return -1;
    const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    let best = -1;
    let bd = Infinity;
    pts.forEach(([x, y], i) => {
      const d = (x - q.x) ** 2 + (y - q.y) ** 2;
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    return bd < 70 ** 2 ? best : -1;
  };

  const down = (e: RPointerEvent<SVGSVGElement>) => {
    const i = nearest(e);
    if (i < 0 || i > pos + 14) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
  };
  const move = (e: RPointerEvent<SVGSVGElement>) => {
    if (!dragging.current) return;
    const i = nearest(e);
    if (i >= 0) advanceTo(i);
  };
  const up = () => (dragging.current = false);

  const holdGo = () => {
    stopGo();
    holdTimer.current = window.setInterval(() => advanceTo(Number.MAX_SAFE_INTEGER), 60);
  };
  const stopGo = () => {
    if (holdTimer.current) clearInterval(holdTimer.current);
    holdTimer.current = null;
  };
  useEffect(() => stopGo, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        setPos((p) => {
          const n = Math.min(pts.length - 1, p + 4);
          if (n >= pts.length - 1 && p < pts.length - 1) void finish();
          return n;
        });
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [pts, finish]);

  const bg = BG[m.scene];
  const [x, y] = pts[pos];
  const [nx, ny] = pts[Math.min(pts.length - 1, pos + 2)];
  const ang = (Math.atan2(ny - y, nx - x) * 180) / Math.PI;
  const d = "M" + pts.map((p) => p.join(" ")).join(" L");
  const done_d = "M" + pts.slice(0, pos + 1).map((p) => p.join(" ")).join(" L");
  const [gx, gy] = pts[pts.length - 1];

  return (
    <ActivityShell activityKey={activityKey} title={m.vehicle === "jeepney" ? "Jeepney Ride" : "Drive to the Place"} prompt={m.intro} index={mi}>
      <Confetti fire={fire} />
      <div className="flex w-full flex-col items-center gap-3">
        <div className="w-full max-w-4xl overflow-hidden rounded-[2rem] shadow-pop">
          <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="play-surface block w-full touch-none" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} data-testid="drive-board" role="img" aria-label={m.intro}>
            <rect width={W} height={H} fill={bg.sky} />
            {m.scene !== "sky" && <rect y={m.scene === "water" ? 60 : 90} width={W} height={H} fill={bg.ground} />}
            {m.scene === "sky" &&
              [[60, 50], [200, 30], [320, 70], [120, 220], [280, 210]].map(([cx, cy], i) => (
                <ellipse key={i} cx={cx} cy={cy} rx="28" ry="12" fill="#fff" opacity="0.9" />
              ))}
            <path d={d} fill="none" stroke={bg.track} strokeWidth={bg.width} strokeLinecap="round" strokeLinejoin="round" opacity={m.scene === "sky" ? 0.6 : 1} />
            {m.scene === "rail" && <path d={d} fill="none" stroke="#5a3a22" strokeWidth={bg.width + 10} strokeDasharray="4 10" strokeLinecap="butt" opacity="0.7" />}
            {bg.dash && <path d={d} fill="none" stroke={bg.dash} strokeWidth="3" strokeDasharray="10 10" />}
            <path d={done_d} fill="none" stroke="#2fc99a" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
            {/* start + goal */}
            <g transform={`translate(${gx - 30} ${gy - 66})`}>
              <svg width="60" height="60" viewBox="0 0 100 100">
                <Art id={m.goal} />
              </svg>
            </g>
            <motion.g animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.2 }} style={{ originX: `${gx}px`, originY: `${gy}px` }}>
              <circle cx={gx} cy={gy} r="14" fill="#ffc727" stroke="#3a2e4f" strokeWidth="3" />
              <path d={`M${gx - 6} ${gy} l4 5 l8 -10`} fill="none" stroke="#3a2e4f" strokeWidth="3" strokeLinecap="round" />
            </motion.g>
            {/* vehicle */}
            <g transform={`translate(${x} ${y}) rotate(${Math.max(-30, Math.min(30, ang))})`} data-testid="drive-vehicle" style={{ cursor: "grab" }}>
              <circle r="38" fill="transparent" />
              {pos === 0 && <circle r="36" fill="none" stroke="#ffc727" strokeWidth="4" strokeDasharray="8 6" style={{ animation: "dash-march 1s linear infinite" }} />}
              <svg x="-32" y="-44" width="64" height="64" viewBox="0 0 100 100">
                <Art id={m.vehicle} />
              </svg>
            </g>
          </svg>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {!done ? (
            <button
              type="button"
              onPointerDown={holdGo}
              onPointerUp={stopGo}
              onPointerLeave={stopGo}
              onPointerCancel={stopGo}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && advanceTo(pos + 6)}
              onContextMenu={(e) => e.preventDefault()}
              className="flex h-16 touch-none items-center gap-2 rounded-[2rem] bg-mint-deep px-8 text-2xl font-bold text-white shadow-pop active:translate-y-1"
              data-testid="drive-go"
            >
              Hold to go! <ArrowRight className="h-7 w-7" />
            </button>
          ) : (
            <BigButton tone="mint" size="lg" icon={<ArrowRight className="h-7 w-7" />} onClick={() => setMi((i) => i + 1)}>
              Next ride
            </BigButton>
          )}
          <BigButton tone="white" icon={<RotateCcw className="h-6 w-6" />} onClick={() => { setPos(0); setDone(false); }}>
            Start again
          </BigButton>
        </div>
        <p className="text-center text-lg font-semibold text-ink-soft">Drag the {m.vehicle === "jeepney" ? "jeepney" : "vehicle"} along the path to the {m.goalName}!</p>
      </div>
    </ActivityShell>
  );
}
