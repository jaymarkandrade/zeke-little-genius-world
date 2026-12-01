"use client";
import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ActivityShell } from "@/components/game/ActivityShell";
import { PALETTE } from "@/engine/PaintCanvas";
import { BigButton } from "@/components/ui/Button";
import { say, sfx } from "@/services/audio/audio-manager";
import { recordComplete } from "@/services/progress";
import { playVehicle } from "@/services/audio/sounds";
import { Confetti } from "@/components/rewards/Confetti";
import { Rocket, Shuffle } from "lucide-react";
import { pick } from "@/utils/store";

const INK = "#3a2e4f";
const s = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

type Body = "car" | "bus" | "truck" | "rocket" | "boat";
type Wheels = "none" | "small" | "big" | "monster";
type Extra = "wings" | "propeller" | "lights" | "windows" | "doors" | "spoiler";

interface Build {
  body: Body;
  wheels: Wheels;
  extras: Extra[];
  color: string;
  accent: string;
}

const BODIES: { id: Body; name: string }[] = [
  { id: "car", name: "Car" },
  { id: "bus", name: "Bus" },
  { id: "truck", name: "Truck" },
  { id: "rocket", name: "Rocket" },
  { id: "boat", name: "Boat" },
];
const WHEELS: { id: Wheels; name: string }[] = [
  { id: "none", name: "No wheels" },
  { id: "small", name: "Small" },
  { id: "big", name: "Big" },
  { id: "monster", name: "Monster" },
];
const EXTRAS: { id: Extra; name: string }[] = [
  { id: "windows", name: "Windows" },
  { id: "doors", name: "Doors" },
  { id: "lights", name: "Lights" },
  { id: "wings", name: "Wings" },
  { id: "propeller", name: "Propeller" },
  { id: "spoiler", name: "Spoiler" },
];

function BodyShape({ b, color, accent }: { b: Body; color: string; accent: string }) {
  switch (b) {
    case "bus":
      return (
        <g>
          <rect x="22" y="44" width="156" height="66" rx="14" fill={color} {...s} />
          <rect x="22" y="88" width="156" height="8" fill={accent} />
        </g>
      );
    case "truck":
      return (
        <g>
          <rect x="22" y="40" width="100" height="70" rx="6" fill={color} {...s} />
          <path d="M122 110 V60 Q122 54 130 54 H152 Q170 66 178 84 V110 Z" fill={accent} {...s} />
        </g>
      );
    case "rocket":
      return (
        <g>
          <path d="M24 78 Q60 40 150 54 Q186 64 190 78 Q186 92 150 102 Q60 116 24 78 Z" fill={color} {...s} />
          <path d="M150 54 Q186 64 190 78 Q186 92 150 102 Q160 78 150 54 Z" fill={accent} {...s} />
          <path d="M24 78 L8 64 M24 78 L8 92" {...s} />
          <path d="M20 70 Q4 78 20 86" fill="#ff9a1f" stroke="#ff9a1f" strokeWidth="6" />
        </g>
      );
    case "boat":
      return (
        <g>
          <path d="M14 88 H186 L164 118 H40 Z" fill={color} {...s} />
          <rect x="60" y="58" width="80" height="30" rx="6" fill={accent} {...s} />
        </g>
      );
    case "car":
    default:
      return (
        <g>
          <path d="M18 108 V82 Q20 70 36 68 L54 46 Q60 38 72 38 H126 Q138 38 146 48 L160 68 Q180 70 182 86 V108 Z" fill={color} {...s} />
          <rect x="18" y="94" width="164" height="6" fill={accent} />
        </g>
      );
  }
}

function Window({ b }: { b: Body }) {
  const w = "#cdeeff";
  if (b === "bus") return <g>{[32, 64, 96, 128].map((x) => <rect key={x} x={x} y="52" width="24" height="26" rx="4" fill={w} {...s} strokeWidth={2.5} />)}</g>;
  if (b === "truck") return <path d="M130 60 H150 Q162 68 168 80 H130 Z" fill={w} {...s} strokeWidth={2.5} />;
  if (b === "rocket") return <g>{[80, 110].map((x) => <circle key={x} cx={x} cy="76" r="10" fill={w} {...s} strokeWidth={2.5} />)}</g>;
  if (b === "boat") return <g>{[72, 100, 124].map((x) => <circle key={x} cx={x} cy="73" r="7" fill={w} {...s} strokeWidth={2.5} />)}</g>;
  return (
    <g>
      <path d="M62 66 L74 46 H98 V66 Z" fill={w} {...s} strokeWidth={2.5} />
      <path d="M106 66 V46 H124 Q132 46 138 54 L146 66 Z" fill={w} {...s} strokeWidth={2.5} />
    </g>
  );
}

function Doors({ b }: { b: Body }) {
  if (b === "bus") return <rect x="156" y="52" width="16" height="54" rx="3" fill="#fff" fillOpacity="0.5" {...s} strokeWidth={2.5} />;
  if (b === "boat" || b === "rocket") return <rect x="92" y={b === "boat" ? 60 : 84} width="16" height="22" rx="3" fill="#fff" fillOpacity="0.5" {...s} strokeWidth={2.5} />;
  return <path d="M100 70 V104 M64 72 V104" {...s} strokeWidth={2.5} />;
}

function WheelSet({ kind, b }: { kind: Wheels; b: Body }) {
  if (kind === "none") return null;
  const r = kind === "small" ? 13 : kind === "big" ? 18 : 30;
  const y = kind === "monster" ? 118 : 110;
  const xs = b === "bus" || b === "truck" ? [50, 150] : b === "rocket" ? [60, 150] : b === "boat" ? [50, 150] : [52, 150];
  return (
    <g>
      {kind === "monster" && <path d="M40 104 V112 M160 104 V112" stroke={INK} strokeWidth="8" />}
      {xs.map((x) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r} fill={INK} />
          {kind === "monster" && Array.from({ length: 10 }).map((_, i) => <rect key={i} x={x - 3} y={y - r - 3} width="6" height="8" fill={INK} transform={`rotate(${i * 36} ${x} ${y})`} />)}
          <circle cx={x} cy={y} r={r * 0.42} fill="#d9d4e3" />
        </g>
      ))}
    </g>
  );
}

function ExtraPart({ e, b, accent }: { e: Extra; b: Body; accent: string }) {
  switch (e) {
    case "wings":
      return (
        <g>
          <path d="M80 80 L118 80 L86 136 L66 136 Z" fill={accent} {...s} />
          <path d="M86 56 L114 56 L92 18 L76 18 Z" fill={accent} {...s} opacity="0.85" />
        </g>
      );
    case "propeller":
      return (
        <motion.g animate={{ rotate: 360 }} transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }} style={{ originX: "100px", originY: b === "boat" ? "50px" : "30px" }}>
          <rect x="66" y={b === "boat" ? 46 : 26} width="68" height="8" rx="4" fill={INK} />
          <circle cx="100" cy={b === "boat" ? 50 : 30} r="6" fill={accent} {...s} />
        </motion.g>
      );
    case "lights":
      return (
        <g>
          <circle cx={b === "rocket" ? 186 : 180} cy="84" r="6" fill="#ffd23f" {...s} strokeWidth={2.5} />
          <path d="M190 78 L200 72 M192 86 H202 M190 92 L200 98" stroke="#ffd23f" strokeWidth="3.5" strokeLinecap="round" />
          <rect x={b === "bus" ? 90 : 96} y={b === "boat" ? 52 : b === "truck" ? 32 : 30} width="14" height="9" rx="3" fill="#ff4d5e" {...s} strokeWidth={2.5} />
        </g>
      );
    case "spoiler":
      return <path d="M14 70 H40 M20 70 V84 M34 70 V84" stroke={INK} strokeWidth="6" strokeLinecap="round" />;
    default:
      return null;
  }
}

export function VehicleDrawing({ build, className = "" }: { build: Build; className?: string }) {
  const { body, wheels, extras, color, accent } = build;
  return (
    <svg viewBox="0 0 210 160" className={className} aria-label="Your vehicle" role="img" data-testid="built-vehicle">
      {body === "boat" && <path d="M0 116 Q25 108 50 116 T100 116 T150 116 T210 116 V160 H0 Z" fill="#9fd8ff" />}
      {extras.includes("wings") && <ExtraPart e="wings" b={body} accent={accent} />}
      <BodyShape b={body} color={color} accent={accent} />
      {extras.includes("windows") && <Window b={body} />}
      {extras.includes("doors") && <Doors b={body} />}
      {extras.includes("spoiler") && <ExtraPart e="spoiler" b={body} accent={accent} />}
      {extras.includes("lights") && <ExtraPart e="lights" b={body} accent={accent} />}
      {extras.includes("propeller") && <ExtraPart e="propeller" b={body} accent={accent} />}
      <WheelSet kind={wheels} b={body} />
    </svg>
  );
}

const nameIt = (b: Build) => {
  const fly = b.extras.includes("wings") || b.extras.includes("propeller");
  const base = BODIES.find((x) => x.id === b.body)!.name.toLowerCase();
  if (b.wheels === "monster") return `monster ${base}`;
  if (fly && (b.body === "car" || b.body === "bus" || b.body === "truck")) return `flying ${base}`;
  if (b.body === "boat" && b.wheels !== "none") return "boat-car";
  if (b.body === "rocket" && b.wheels !== "none") return "rocket car";
  return `super ${base}`;
};

export function BuildVehicle() {
  const [b, setB] = useState<Build>({ body: "car", wheels: "small", extras: ["windows"], color: "#ff3b4a", accent: "#ffd21f" });
  const [go, setGo] = useState(0);
  const [fire, setFire] = useState(0);
  const set = (patch: Partial<Build>, line?: string) => {
    sfx("pop");
    setB((x) => ({ ...x, ...patch }));
    if (line) void say(line);
  };
  const toggle = (e: Extra) => {
    const has = b.extras.includes(e);
    set({ extras: has ? b.extras.filter((x) => x !== e) : [...b.extras, e] }, has ? undefined : `${EXTRAS.find((x) => x.id === e)!.name}!`);
  };
  const launch = async () => {
    setGo((g) => g + 1);
    setFire((f) => f + 1);
    sfx("fanfare");
    recordComplete("vehicles/build", 3);
    const fly = b.extras.includes("wings") || b.extras.includes("propeller") || b.body === "rocket";
    void playVehicle(b.body === "rocket" ? "rocket" : fly ? "airplane" : b.body === "boat" ? "boat" : b.body === "bus" ? "bus" : b.wheels === "monster" ? "truck" : "car");
    await say([`Wow, Zeke! You built a ${nameIt(b)}!`, "What an amazing vehicle! Let's go!"]);
  };
  const random = () => {
    set({
      body: pick(BODIES).id,
      wheels: pick(WHEELS).id,
      extras: EXTRAS.filter(() => Math.random() < 0.45).map((e) => e.id),
      color: pick(PALETTE),
      accent: pick(PALETTE),
    });
  };
  const flies = b.extras.includes("wings") || b.extras.includes("propeller") || b.body === "rocket";

  return (
    <ActivityShell activityKey="vehicles/build" title="Build a Vehicle" prompt="Pick the parts and build your own vehicle!">
      <Confetti fire={fire} />
      <div className="flex w-full max-w-6xl flex-col gap-4 lg:flex-row lg:items-start">
        <div className="flex flex-1 flex-col items-center gap-3">
          <div className="w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-sky-soft to-white shadow-pop">
            <motion.div key={go} animate={go ? (flies ? { x: [0, 60, 300, -300, 0], y: [0, -40, -80, -40, 0] } : { x: [0, 40, 400, -400, 0] }) : {}} transition={{ duration: 2.4, ease: "easeInOut" }}>
              <VehicleDrawing build={b} className="mx-auto aspect-[21/16] w-full max-w-xl" />
            </motion.div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <BigButton tone="mint" size="lg" icon={<Rocket className="h-7 w-7" />} onClick={() => void launch()} data-testid="build-go">
              Let&apos;s go!
            </BigButton>
            <BigButton tone="white" icon={<Shuffle className="h-6 w-6" />} onClick={random}>
              Surprise me
            </BigButton>
          </div>
        </div>
        <div className="flex w-full flex-col gap-3 lg:w-[26rem]">
          <Picker label="Body">
            {BODIES.map((x) => (
              <Chip key={x.id} on={b.body === x.id} onClick={() => set({ body: x.id }, `${x.name}!`)}>
                <VehicleDrawing build={{ ...b, body: x.id, extras: [], wheels: x.id === "boat" || x.id === "rocket" ? "none" : "small" }} className="h-10 w-14" />
                {x.name}
              </Chip>
            ))}
          </Picker>
          <Picker label="Wheels">
            {WHEELS.map((x) => (
              <Chip key={x.id} on={b.wheels === x.id} onClick={() => set({ wheels: x.id }, x.id === "monster" ? "Monster wheels! Vroom!" : x.name)}>
                {x.name}
              </Chip>
            ))}
          </Picker>
          <Picker label="Add parts">
            {EXTRAS.map((x) => (
              <Chip key={x.id} on={b.extras.includes(x.id)} onClick={() => toggle(x.id)}>
                {b.extras.includes(x.id) ? "✓ " : "+ "}
                {x.name}
              </Chip>
            ))}
          </Picker>
          <Picker label="Paint">
            {PALETTE.slice(0, 12).map((c) => (
              <button key={c} type="button" aria-label={`Paint ${c}`} aria-pressed={b.color === c} onClick={() => set({ color: c })} className={`h-11 w-11 rounded-full border-4 shadow-pop-sm ${b.color === c ? "border-ink" : "border-white"}`} style={{ background: c }} />
            ))}
          </Picker>
          <Picker label="Stripes">
            {PALETTE.slice(0, 12).map((c) => (
              <button key={c} type="button" aria-label={`Stripes ${c}`} aria-pressed={b.accent === c} onClick={() => set({ accent: c })} className={`h-11 w-11 rounded-full border-4 shadow-pop-sm ${b.accent === c ? "border-ink" : "border-white"}`} style={{ background: c }} />
            ))}
          </Picker>
        </div>
      </div>
    </ActivityShell>
  );
}

function Picker({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset className="rounded-3xl bg-white p-3 shadow-pop-sm">
      <legend className="sr-only">{label}</legend>
      <div className="mb-1 text-sm font-bold uppercase tracking-wide text-ink-soft" aria-hidden>
        {label}
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`flex h-12 items-center gap-1 rounded-2xl px-3 text-base font-bold shadow-pop-sm ${on ? "bg-grape-deep text-white" : "bg-cream"}`}>
      {children}
    </button>
  );
}
