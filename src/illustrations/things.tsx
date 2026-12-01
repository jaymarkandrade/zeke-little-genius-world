import { line, thin, INK, Eyes, Cheeks, Smile, r2, type ArtProps } from "./kit";

/* ---------- small private helpers (not exported, so they never appear as art) ---------- */

const starPath = (cx: number, cy: number, R: number, r: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? R : r;
    pts.push(`${r2(cx + Math.cos(a) * rad)} ${r2(cy + Math.sin(a) * rad)}`);
  }
  return "M" + pts.join(" L") + " Z";
};

const Tile = ({ fill }: { fill: string }) => <rect x="6" y="6" width="88" height="88" rx="12" fill={fill} {...line} />;
const TileBorder = () => <rect x="6" y="6" width="88" height="88" rx="12" fill="none" {...line} />;

/* ---------- everyday objects ---------- */

export const chair = ({ color = "#ff9a1f" }: ArtProps) => (
  <g>
    <rect x="28" y="60" width="7" height="32" rx="2" fill="#b07a46" {...line} />
    <rect x="65" y="60" width="7" height="32" rx="2" fill="#b07a46" {...line} />
    <rect x="28" y="8" width="44" height="46" rx="8" fill={color} {...line} />
    <path d="M38 18 L38 46 M50 18 L50 46 M62 18 L62 46" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    <rect x="20" y="52" width="60" height="12" rx="5" fill={color} {...line} />
    <path d="M26 56 L72 56" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const table = ({ color = "#c98b5b" }: ArtProps) => (
  <g>
    <rect x="18" y="40" width="8" height="50" rx="2" fill={color} {...line} />
    <rect x="74" y="40" width="8" height="50" rx="2" fill={color} {...line} />
    <rect x="30" y="40" width="6" height="40" rx="2" fill="#a06a3e" {...thin} />
    <rect x="64" y="40" width="6" height="40" rx="2" fill="#a06a3e" {...thin} />
    <rect x="8" y="30" width="84" height="12" rx="4" fill={color} {...line} />
    <path d="M14 34 L86 34" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
    {/* a little cup on top so it reads as a table */}
    <rect x="44" y="16" width="12" height="14" rx="3" fill="#3fb8f5" {...thin} />
    <path d="M56 20 Q62 20 62 24 Q62 28 56 28" fill="none" {...thin} />
  </g>
);

export const bed = ({ color = "#3fb8f5" }: ArtProps) => (
  <g>
    <rect x="8" y="26" width="12" height="64" rx="4" fill="#b07a46" {...line} />
    <rect x="80" y="48" width="12" height="42" rx="4" fill="#b07a46" {...line} />
    <rect x="18" y="56" width="64" height="20" rx="4" fill="#fff8ec" {...line} />
    <path d="M18 74 L18 52 Q34 48 48 50 L82 50 L82 76 Z" fill={color} {...line} />
    <path d="M42 58 L42 76 M62 58 L62 76" stroke="#fff" strokeWidth="2" opacity="0.6" />
    <ellipse cx="32" cy="46" rx="12" ry="7" fill="#fff" {...line} />
    <rect x="18" y="76" width="64" height="6" rx="2" fill="#b07a46" {...thin} />
  </g>
);

export const cup = ({ color = "#ff6b6b" }: ArtProps) => (
  <g>
    <path d="M70 38 Q90 38 90 54 Q90 70 68 70" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
    <path d="M70 38 Q90 38 90 54 Q90 70 68 70" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <path d="M18 28 L74 28 L70 80 Q68 88 60 88 L32 88 Q24 88 22 80 Z" fill={color} {...line} />
    <ellipse cx="46" cy="28" rx="28" ry="6" fill="#7a4e2d" {...line} />
    <path d="M28 40 L30 72" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
    <circle cx="50" cy="58" r="7" fill="#fff" opacity="0.8" />
  </g>
);

export const spoon = ({ color = "#c9ced9" }: ArtProps) => (
  <g transform="rotate(35 50 50)">
    <rect x="45" y="44" width="10" height="52" rx="5" fill={color} {...line} />
    <ellipse cx="50" cy="26" rx="17" ry="22" fill={color} {...line} />
    <ellipse cx="50" cy="28" rx="11" ry="15" fill="#e9ecf2" />
    <path d="M43 18 Q45 12 50 11" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />
  </g>
);

export const plate = ({ color = "#7fd3ff" }: ArtProps) => (
  <g>
    <path d="M10 22 L10 40 Q10 46 14 48 L14 86" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
    <path d="M10 22 L10 40 Q10 46 14 48 L14 86" fill="none" stroke="#c9ced9" strokeWidth="4" strokeLinecap="round" />
    <path d="M6 22 L6 38 M14 22 L14 38" stroke="#c9ced9" strokeWidth="3" strokeLinecap="round" />
    <path d="M6 22 L6 38 M14 22 L14 38" stroke={INK} strokeWidth="1" strokeLinecap="round" opacity="0.5" />
    <ellipse cx="88" cy="32" rx="6" ry="10" fill="#c9ced9" {...thin} />
    <path d="M88 42 L88 86" stroke={INK} strokeWidth="9" strokeLinecap="round" />
    <path d="M88 42 L88 86" stroke="#c9ced9" strokeWidth="4" strokeLinecap="round" />
    <circle cx="51" cy="54" r="33" fill={color} {...line} />
    <circle cx="51" cy="54" r="22" fill="#fff" {...thin} />
    <path d="M28 38 Q34 28 46 25" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
    <circle cx="51" cy="54" r="27.5" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="2 5" opacity="0.8" />
  </g>
);

const Shoe = ({ color, dx, dy }: { color: string; dx: number; dy: number }) => (
  <g transform={`translate(${dx} ${dy})`}>
    <path d="M6 30 L6 10 Q6 4 12 4 L22 4 Q26 4 28 10 Q34 18 46 20 Q54 22 54 30 Z" fill={color} {...line} />
    <rect x="4" y="28" width="52" height="7" rx="3" fill="#fff" {...line} />
    <path d="M18 10 L24 14 M16 15 L26 18 M20 20 L30 21" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);

export const shoes = ({ color = "#ff4d5e" }: ArtProps) => (
  <g>
    <Shoe color={color} dx={36} dy={20} />
    <Shoe color={color} dx={6} dy={54} />
  </g>
);

export const door = ({ color = "#c56a2d" }: ArtProps) => (
  <g>
    <rect x="20" y="6" width="60" height="88" rx="4" fill="#e9dcc8" {...line} />
    <rect x="26" y="12" width="48" height="82" rx="3" fill={color} {...line} />
    <rect x="33" y="20" width="34" height="26" rx="3" fill="none" stroke={INK} strokeWidth="2" opacity="0.5" />
    <rect x="33" y="54" width="34" height="30" rx="3" fill="none" stroke={INK} strokeWidth="2" opacity="0.5" />
    <circle cx="66" cy="52" r="4.5" fill="#ffd23f" {...thin} />
    <rect x="8" y="90" width="84" height="5" rx="2" fill="#9a8fb0" />
  </g>
);

export const window = ({ color = "#ff7eb6" }: ArtProps) => (
  <g>
    <rect x="18" y="14" width="64" height="66" rx="4" fill="#cdeeff" {...line} />
    <circle cx="66" cy="32" r="7" fill="#ffd23f" />
    <path d="M24 62 Q32 54 40 60 Q46 54 52 60" fill="#fff" opacity="0.9" />
    <path d="M50 14 L50 80 M18 47 L82 47" stroke="#fff" strokeWidth="7" />
    <path d="M50 14 L50 80 M18 47 L82 47" stroke={INK} strokeWidth="2" opacity="0.4" />
    <rect x="18" y="14" width="64" height="66" rx="4" fill="none" {...line} />
    <path d="M10 8 L34 8 Q26 40 34 84 L10 84 Z" fill={color} {...line} />
    <path d="M90 8 L66 8 Q74 40 66 84 L90 84 Z" fill={color} {...line} />
    <rect x="6" y="4" width="88" height="7" rx="3" fill="#b07a46" {...line} />
    <rect x="12" y="82" width="76" height="8" rx="3" fill="#fff" {...line} />
  </g>
);

export const clock = ({ color = "#3fb8f5" }: ArtProps) => (
  <g>
    <path d="M30 84 L24 94 M70 84 L76 94" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    <circle cx="24" cy="18" r="11" fill="#ffd23f" {...line} />
    <circle cx="76" cy="18" r="11" fill="#ffd23f" {...line} />
    <circle cx="50" cy="54" r="38" fill={color} {...line} />
    <circle cx="50" cy="54" r="29" fill="#fff" {...thin} />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <circle key={i} cx={r2(50 + Math.cos(a) * 23)} cy={r2(54 + Math.sin(a) * 23)} r={i % 3 === 0 ? 2.6 : 1.4} fill={INK} />;
    })}
    <path d="M50 54 L50 36 M50 54 L63 60" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    <circle cx="50" cy="54" r="3.5" fill="#ff4d5e" />
  </g>
);

export const toothbrush = ({ color = "#3fb8f5" }: ArtProps) => (
  <g transform="rotate(-35 50 50)">
    <rect x="4" y="52" width="68" height="12" rx="6" fill={color} {...line} />
    <path d="M12 56 L50 56" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
    <rect x="70" y="54" width="24" height="9" rx="3" fill={color} {...line} />
    {[72, 77, 82, 87, 92].map((x) => (
      <rect key={x} x={x - 1.5} y="40" width="4" height="14" rx="1.5" fill="#fff" {...thin} />
    ))}
    <path d="M70 40 Q70 32 78 34 Q80 26 88 30 Q96 30 94 38 L94 40 L70 40 Z" fill="#7fe0c0" {...thin} />
    <path d="M76 36 Q80 34 84 36" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
  </g>
);

export const soap = ({ color = "#ff9ec7" }: ArtProps) => (
  <g>
    <rect x="14" y="48" width="64" height="38" rx="14" fill={color} {...line} />
    <rect x="24" y="56" width="44" height="20" rx="8" fill="#fff" opacity="0.35" />
    <path d="M22 56 Q26 52 32 52" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
    {[[40, 32, 12], [64, 24, 9], [78, 42, 7], [24, 30, 6], [54, 10, 5]].map(([x, y, r], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={r} fill="#dff4ff" opacity="0.8" {...thin} />
        <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.28} fill="#fff" />
      </g>
    ))}
  </g>
);

export const bag = ({ color = "#9468f5" }: ArtProps) => (
  <g>
    <path d="M36 22 Q36 8 50 8 Q64 8 64 22" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    <rect x="18" y="20" width="64" height="72" rx="18" fill={color} {...line} />
    <path d="M18 44 Q50 52 82 44" fill="none" {...thin} />
    <rect x="30" y="58" width="40" height="26" rx="8" fill="#ffd23f" {...line} />
    <path d="M30 66 L70 66" {...thin} />
    <circle cx="50" cy="66" r="3" fill="#ff4d5e" {...thin} />
    <path d="M26 30 Q28 26 34 25" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const book = ({ color = "#ff4d5e" }: ArtProps) => (
  <g>
    <path d="M6 30 L6 82 Q28 76 50 86 Q72 76 94 82 L94 30 Z" fill={color} {...line} />
    <path d="M10 24 Q30 18 50 28 L50 80 Q30 70 10 76 Z" fill="#fff" {...line} />
    <path d="M90 24 Q70 18 50 28 L50 80 Q70 70 90 76 Z" fill="#fff" {...line} />
    <path d="M17 36 Q30 32 43 38 M17 46 Q30 42 43 48 M17 56 Q30 52 43 58" fill="none" stroke="#b9b2c9" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="70" cy="42" r="8" fill="#ffd23f" {...thin} />
    <path d="M58 64 Q66 52 72 58 Q78 52 84 62 Q72 62 58 64 Z" fill="#7ccf3f" {...thin} />
  </g>
);

export const toy = ({ color = "#ff6b6b" }: ArtProps) => (
  <g>
    <rect x="10" y="62" width="28" height="28" rx="4" fill={color} {...line} />
    <rect x="38" y="62" width="28" height="28" rx="4" fill="#3fb8f5" {...line} />
    <rect x="66" y="62" width="26" height="28" rx="4" fill="#7ccf3f" {...line} />
    <rect x="24" y="34" width="28" height="28" rx="4" fill="#ffd23f" {...line} />
    <rect x="52" y="34" width="28" height="28" rx="4" fill="#9468f5" {...line} />
    <rect x="37" y="6" width="28" height="28" rx="4" fill={color} {...line} />
    {/* simple shapes on the blocks */}
    <circle cx="24" cy="76" r="6" fill="#fff" opacity="0.85" />
    <path d="M52 70 L60 84 L44 84 Z" fill="#fff" opacity="0.85" />
    <rect x="73" y="70" width="12" height="12" rx="1" fill="#fff" opacity="0.85" />
    <path d={starPath(38, 48, 8, 3.6)} fill="#fff" opacity="0.85" />
    <path d="M60 42 L72 54 M72 42 L60 54" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
    <path d="M51 13 Q58 12 58 19 Q58 26 51 27 Q44 26 44 19 Q44 13 51 13 Z" fill="#fff" opacity="0.85" />
  </g>
);

export const bottle = ({ color = "#7fd3ff" }: ArtProps) => (
  <g>
    <path d="M42 22 Q42 6 50 6 Q58 6 58 22 Z" fill="#ffc26b" {...line} />
    <rect x="34" y="20" width="32" height="10" rx="3" fill={color} {...line} />
    <path d="M32 30 L68 30 L70 40 L70 86 Q70 94 62 94 L38 94 Q30 94 30 86 L30 40 Z" fill="#f2fbff" {...line} />
    <path d="M31 52 L69 52 L69 86 Q69 93 62 93 L38 93 Q31 93 31 86 Z" fill="#fffdf4" />
    <path d="M30 52 L70 52" stroke="#e7ddc4" strokeWidth="2" />
    <path d="M32 30 L68 30 L70 40 L70 86 Q70 94 62 94 L38 94 Q30 94 30 86 L30 40 Z" fill="none" {...line} />
    <path d="M58 42 L66 42 M60 58 L66 58 M60 70 L66 70 M60 82 L66 82" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M37 40 L37 82" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
    <path d={starPath(48, 70, 7, 3)} fill={color} />
  </g>
);

/* ---------- nature ---------- */

export const moon = ({ color = "#ffd23f" }: ArtProps) => (
  <g>
    <path d="M58 8 Q22 12 20 50 Q22 88 60 92 Q82 90 92 74 Q60 82 46 60 Q34 34 58 8 Z" fill={color} {...line} />
    <path d="M30 40 Q32 26 42 18" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
    <circle cx="36" cy="54" r="2.8" fill={INK} />
    <path d="M32 66 Q38 72 46 68" fill="none" {...thin} strokeWidth={2.5} />
    <Cheeks x1={42} x2={42} y={60} r={3.5} />
    <path d="M70 26 L72 32 L78 34 L72 36 L70 42 L68 36 L62 34 L68 32 Z" fill="#fff4b8" {...thin} />
  </g>
);

export const stars = ({ color = "#ffc727" }: ArtProps) => (
  <g>
    <path d={starPath(34, 40, 26, 11)} fill={color} {...line} />
    <path d={starPath(74, 26, 15, 6.5)} fill={color} {...line} />
    <path d={starPath(72, 72, 18, 8)} fill={color} {...line} />
    <path d={starPath(26, 82, 9, 4)} fill={color} {...thin} />
    <Eyes x1={29} x2={39} y={40} r={2.4} />
    <Smile cx={34} y={46} w={6} />
    <path d="M52 8 L52 16 M48 12 L56 12 M90 48 L90 56 M86 52 L94 52 M46 64 L46 70 M43 67 L49 67" stroke="#ffb000" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);

const CloudShape = ({ fill, dy = 0 }: { fill: string; dy?: number }) => (
  <path
    transform={`translate(0 ${dy})`}
    d="M24 60 Q8 60 10 46 Q12 34 26 36 Q28 18 46 18 Q60 18 64 30 Q80 26 86 40 Q92 58 74 60 Z"
    fill={fill}
    {...line}
  />
);

export const rain = ({ color = "#9fb4cc" }: ArtProps) => (
  <g>
    {[[24, 70], [42, 78], [60, 70], [78, 78], [33, 88], [69, 90]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y - 9} Q${x + 6} ${y} ${x} ${y + 4} Q${x - 6} ${y} ${x} ${y - 9} Z`} fill="#3fb8f5" {...thin} />
    ))}
    <CloudShape fill={color} dy={-4} />
    <path d="M24 38 Q28 30 36 30" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const rainbow = ({ color = "#ff4d5e" }: ArtProps) => (
  <g>
    {[color, "#ff9a1f", "#ffd23f", "#7ccf3f", "#3fb8f5", "#9468f5"].map((c, i) => {
      const R = 42 - i * 6;
      return <path key={i} d={`M${50 - R} 74 A${R} ${R} 0 0 1 ${50 + R} 74`} fill="none" stroke={c} strokeWidth="6" />;
    })}
    <path d="M5 74 A45 45 0 0 1 95 74 L83 74 A33 33 0 0 0 17 74 Z" fill="none" {...thin} />
    <path d="M4 82 Q4 70 14 70 Q16 62 24 66 Q32 64 32 74 Q34 82 26 84 L10 84 Q4 84 4 82 Z" fill="#fff" {...line} />
    <path d="M96 82 Q96 70 86 70 Q84 62 76 66 Q68 64 68 74 Q66 82 74 84 L90 84 Q96 84 96 82 Z" fill="#fff" {...line} />
  </g>
);

export const mountain = ({ color = "#8f7fd1" }: ArtProps) => (
  <g>
    <path d="M44 88 L70 34 L96 88 Z" fill="#b3a8e2" {...line} />
    <path d="M4 88 L40 14 L76 88 Z" fill={color} {...line} />
    <path d="M29 36 L40 14 L51 36 Q46 32 42 38 Q38 32 34 38 Q31 34 29 36 Z" fill="#fff" {...thin} />
    <path d="M63 48 L70 34 L77 48 Q73 45 70 49 Q67 45 63 48 Z" fill="#fff" {...thin} />
    <path d="M4 88 L96 88" {...line} />
    <path d="M8 88 Q20 80 32 88 Q44 80 56 88 Q70 80 84 88 Q90 84 96 88" fill="#7ccf3f" {...thin} />
  </g>
);

export const tree = ({ color = "#5fc24a" }: ArtProps) => (
  <g>
    <path d="M42 92 L44 58 L56 58 L58 92 Z" fill="#9b6a43" {...line} />
    <path d="M44 70 L36 62 M56 66 L64 58" stroke="#9b6a43" strokeWidth="5" strokeLinecap="round" />
    <path d="M30 66 Q8 66 10 48 Q8 32 24 30 Q24 10 46 10 Q60 6 70 18 Q90 18 90 38 Q96 54 82 62 Q74 70 62 64 Q50 72 30 66 Z" fill={color} {...line} />
    <path d="M24 38 Q28 26 40 22" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
    {[[34, 46], [60, 34], [70, 52], [48, 54]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="4.5" fill="#ff4d5e" {...thin} />
    ))}
    <path d="M20 92 L80 92" {...line} />
  </g>
);

export const grass = ({ color = "#5fc24a" }: ArtProps) => (
  <g>
    <path
      d="M6 90 L6 60 L12 76 L16 40 L22 72 L28 50 L32 74 L40 30 L44 70 L50 46 L54 72 L62 34 L64 70 L72 48 L76 74 L84 40 L86 72 L94 54 L94 90 Z"
      fill={color}
      {...line}
    />
    <path d="M16 50 L18 70 M40 40 L42 66 M62 44 L62 66 M84 50 L84 68" stroke="#9be07a" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="26" cy="26" r="5" fill="#ffd23f" {...thin} />
    {[0, 1, 2, 3, 4].map((i) => {
      const a = (i / 5) * Math.PI * 2;
      return <circle key={i} cx={r2(26 + Math.cos(a) * 7)} cy={r2(26 + Math.sin(a) * 7)} r="3.6" fill="#fff" {...thin} />;
    })}
    <circle cx="26" cy="26" r="3.5" fill="#ffd23f" />
    <path d="M26 33 L28 50" stroke="#3a9a2e" strokeWidth="2.5" />
    <path d="M6 90 L94 90" {...line} />
  </g>
);

export const river = ({ color = "#3fb8f5" }: ArtProps) => (
  <g>
    <Tile fill="#8fd96a" />
    <path d="M6 30 Q6 6 30 6 L70 6 Q94 6 94 30 Z" fill="#cdeeff" opacity="0.9" />
    <path d="M40 22 Q30 34 38 46 Q48 60 30 72 Q18 82 16 94 L60 94 Q62 80 72 70 Q86 56 70 42 Q60 32 62 22 Z" fill={color} {...line} />
    <path d="M42 34 Q48 36 50 32 M46 52 Q52 56 56 52 M40 72 Q46 76 50 72 M58 80 Q64 82 66 78" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M6 22 L28 12 L42 22 Z M54 22 L72 10 L94 22 Z" fill="#a99ee0" {...thin} />
    <path d="M6 22 L94 22" {...thin} />
    <circle cx="20" cy="60" r="6" fill="#4aa83a" {...thin} />
    <circle cx="84" cy="80" r="6" fill="#4aa83a" {...thin} />
    <TileBorder />
  </g>
);

export const ocean = ({ color = "#2f8fe0" }: ArtProps) => (
  <g>
    <Tile fill="#cdeeff" />
    <circle cx="74" cy="26" r="9" fill="#ffd23f" {...thin} />
    <path d="M6 46 Q16 34 26 46 Q36 34 46 46 Q56 34 66 46 Q76 34 86 46 Q90 42 94 44 L94 82 Q94 94 82 94 L18 94 Q6 94 6 82 Z" fill={color} {...line} />
    <path d="M6 64 Q16 54 26 64 Q36 54 46 64 Q56 54 66 64 Q76 54 86 64 Q90 60 94 62" fill="none" stroke="#7fd3ff" strokeWidth="4" strokeLinecap="round" />
    <path d="M6 80 Q16 70 26 80 Q36 70 46 80 Q56 70 66 80 Q76 70 86 80 Q90 76 94 78" fill="none" stroke="#7fd3ff" strokeWidth="4" strokeLinecap="round" />
    <path d="M18 40 Q22 36 26 40 M58 40 Q62 36 66 40" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    <path d="M24 22 Q28 18 32 22 Q36 18 40 22" fill="none" {...thin} />
    <TileBorder />
  </g>
);

/* ---------- weather tiles (square sky scenes) ---------- */

export const sunny = ({ color = "#7fd3ff" }: ArtProps) => (
  <g>
    <Tile fill={color} />
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return (
        <path
          key={i}
          d={`M${r2(50 + Math.cos(a) * 26)} ${r2(46 + Math.sin(a) * 26)} L${r2(50 + Math.cos(a) * 37)} ${r2(46 + Math.sin(a) * 37)}`}
          stroke="#ff9a1f"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
      );
    })}
    <circle cx="50" cy="46" r="20" fill="#ffd23f" {...line} />
    <Eyes x1={43} x2={57} y={43} r={2.6} />
    <Cheeks x1={38} x2={62} y={50} r={3.2} />
    <Smile cx={50} y={51} w={8} />
    <path d="M6 84 Q28 74 50 82 Q72 74 94 82 L94 82 Q94 94 82 94 L18 94 Q6 94 6 82 Z" fill="#7ccf3f" {...thin} />
    <TileBorder />
  </g>
);

export const cloudy = ({ color = "#a9c4dc" }: ArtProps) => (
  <g>
    <Tile fill={color} />
    <circle cx="70" cy="28" r="12" fill="#ffd23f" {...thin} />
    <path transform="translate(-6 6) scale(0.7)" d="M24 60 Q8 60 10 46 Q12 34 26 36 Q28 18 46 18 Q60 18 64 30 Q80 26 86 40 Q92 58 74 60 Z" fill="#eef3f8" {...thin} />
    <path transform="translate(30 4) scale(0.65)" d="M24 60 Q8 60 10 46 Q12 34 26 36 Q28 18 46 18 Q60 18 64 30 Q80 26 86 40 Q92 58 74 60 Z" fill="#fff" {...thin} />
    <path transform="translate(2 28)" d="M24 60 Q8 60 10 46 Q12 34 26 36 Q28 18 46 18 Q60 18 64 30 Q80 26 86 40 Q92 58 74 60 Z" fill="#fff" {...line} />
    <path d="M26 66 Q30 58 38 58" fill="none" stroke="#dce6f0" strokeWidth="3.5" strokeLinecap="round" />
    <TileBorder />
  </g>
);

export const windy = ({ color = "#9fe0ff" }: ArtProps) => (
  <g>
    <Tile fill={color} />
    <path d="M10 30 L58 30 Q70 30 70 20 Q70 12 62 12 Q56 12 56 18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    <path d="M10 50 L72 50 Q86 50 86 62 Q86 72 76 72 Q68 72 68 64" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    <path d="M14 70 L44 70 Q54 70 54 78 Q54 86 46 86" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <path d="M10 30 L58 30 Q70 30 70 20 Q70 12 62 12 Q56 12 56 18 M10 50 L72 50 Q86 50 86 62 Q86 72 76 72 Q68 72 68 64 M14 70 L44 70 Q54 70 54 78 Q54 86 46 86" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
    <g transform="rotate(-30 74 34)">
      <path d="M62 34 Q74 22 88 34 Q74 46 62 34 Z" fill="#ff9a1f" {...thin} />
      <path d="M58 34 L84 34" {...thin} />
    </g>
    <g transform="rotate(20 30 60)">
      <path d="M22 60 Q30 52 40 60 Q30 68 22 60 Z" fill="#7ccf3f" {...thin} />
      <path d="M18 60 L36 60" {...thin} />
    </g>
    <TileBorder />
  </g>
);

export const stormy = ({ color = "#5b5f7a" }: ArtProps) => (
  <g>
    <Tile fill={color} />
    {[[20, 72], [32, 84], [70, 74], [82, 86], [24, 90]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y} L${x - 3} ${y + 6}`} stroke="#7fd3ff" strokeWidth="3" strokeLinecap="round" />
    ))}
    <path d="M52 52 L38 74 L50 74 L42 94 L66 66 L54 66 L62 52 Z" fill="#ffd23f" {...line} />
    <path transform="translate(0 -6)" d="M24 60 Q8 60 10 46 Q12 34 26 36 Q28 18 46 18 Q60 18 64 30 Q80 26 86 40 Q92 58 74 60 Z" fill="#8a8ea8" {...line} />
    <path d="M28 40 Q32 32 40 32" fill="none" stroke="#b9bdd2" strokeWidth="3.5" strokeLinecap="round" />
    <TileBorder />
  </g>
);

/* ---------- plant parts: same plant, one part strong, rest pale ---------- */

type Part = "roots" | "stem" | "leaves" | "flower" | "fruit";
const PALE = "#e3eadc";
const PALE_LINE = "#b5c2aa";

function Plant({ hl, color }: { hl: Part; color: string }) {
  const on = (p: Part) => hl === p;
  const shape = (p: Part) =>
    on(p) ? { fill: color, stroke: INK, strokeWidth: 3.5, strokeLinejoin: "round" as const } : { fill: PALE, stroke: PALE_LINE, strokeWidth: 2, strokeLinejoin: "round" as const };
  const rootD = "M50 66 L50 86 M50 70 Q40 76 30 88 M50 70 Q60 76 70 88 M50 78 Q44 84 42 93 M50 78 Q57 84 59 93 M38 81 L30 80 M63 81 L71 80";
  const stemD = "M50 66 L50 26";
  return (
    <g>
      {/* soil */}
      <rect x="6" y="64" width="88" height="32" rx="6" fill="#f3ebe0" stroke="#d9c8b2" strokeWidth="2" />
      <path d="M6 65 L94 65" stroke="#a88a68" strokeWidth="3" strokeLinecap="round" />
      {/* roots */}
      {on("roots") ? (
        <g>
          <path d={rootD} fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <path d={rootD} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
        </g>
      ) : (
        <path d={rootD} fill="none" stroke="#cfd8c4" strokeWidth="4" strokeLinecap="round" />
      )}
      {/* stem + fruit twig */}
      {on("stem") ? (
        <g>
          <path d={stemD + " M50 36 Q38 32 32 36"} fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
          <path d={stemD + " M50 36 Q38 32 32 36"} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d={stemD + " M50 36 Q38 32 32 36"} fill="none" stroke={PALE_LINE} strokeWidth="8" strokeLinecap="round" />
          <path d={stemD + " M50 36 Q38 32 32 36"} fill="none" stroke={PALE} strokeWidth="5" strokeLinecap="round" />
        </g>
      )}
      {/* leaves */}
      <path d="M50 58 Q36 44 14 52 Q30 66 50 58 Z" {...shape("leaves")} />
      <path d="M50 48 Q66 32 88 40 Q70 56 50 48 Z" {...shape("leaves")} />
      {on("leaves") && <path d="M48 57 Q32 54 20 53 M52 47 Q68 42 82 41" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.6" />}
      {/* fruit hanging from the twig */}
      <circle cx="29" cy="45" r="10" {...shape("fruit")} />
      {on("fruit") && <path d="M24 41 Q25 38 28 37" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />}
      {/* flower on top */}
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return <circle key={i} cx={r2(50 + Math.cos(a) * 10)} cy={r2(18 + Math.sin(a) * 10)} r="7.5" {...shape("flower")} />;
      })}
      <circle cx="50" cy="18" r="6.5" fill={on("flower") ? "#ffd23f" : PALE} stroke={on("flower") ? INK : PALE_LINE} strokeWidth={on("flower") ? 3 : 2} />
    </g>
  );
}

export const plantRoots = ({ color = "#d9822b" }: ArtProps) => <Plant hl="roots" color={color} />;
export const plantStem = ({ color = "#3fae3a" }: ArtProps) => <Plant hl="stem" color={color} />;
export const plantLeaves = ({ color = "#4cc23a" }: ArtProps) => <Plant hl="leaves" color={color} />;
export const plantFlower = ({ color = "#ff5fa2" }: ArtProps) => <Plant hl="flower" color={color} />;
export const plantFruit = ({ color = "#ff3b3b" }: ArtProps) => <Plant hl="fruit" color={color} />;

/* ---------- music ---------- */

export const drum = ({ color = "#ff4d5e" }: ArtProps) => (
  <g>
    <path d="M16 40 L16 78 Q50 96 84 78 L84 40 Z" fill={color} {...line} />
    <path d="M16 44 L30 82 L44 46 L58 86 L72 46 L84 76" fill="none" stroke="#ffd23f" strokeWidth="3" strokeLinejoin="round" />
    <path d="M16 78 Q50 96 84 78" fill="none" stroke="#fff" strokeWidth="5" />
    <path d="M16 78 Q50 96 84 78 L84 40 M16 40 L16 78" fill="none" {...line} />
    <ellipse cx="50" cy="40" rx="34" ry="11" fill="#fff8ec" {...line} />
    <path d="M60 28 L86 6" stroke="#b07a46" strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="86" cy="6" r="4.5" fill="#ffd23f" {...thin} />
    <path d="M42 30 L18 8" stroke="#b07a46" strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="17" cy="7" r="4.5" fill="#ffd23f" {...thin} />
  </g>
);

export const guitar = ({ color = "#ff9a1f" }: ArtProps) => (
  <g transform="rotate(35 50 50)">
    <rect x="45" y="2" width="10" height="16" rx="3" fill="#7a4e2d" {...thin} />
    {[6, 11, 16].map((y) => (
      <g key={y}>
        <circle cx="42" cy={y} r="1.8" fill={INK} />
        <circle cx="58" cy={y} r="1.8" fill={INK} />
      </g>
    ))}
    <rect x="46" y="16" width="8" height="40" fill="#a06a3e" {...thin} />
    <path d="M50 46 Q30 44 30 60 Q30 66 34 70 Q24 76 26 86 Q30 98 50 98 Q70 98 74 86 Q76 76 66 70 Q70 66 70 60 Q70 44 50 46 Z" fill={color} {...line} />
    <circle cx="50" cy="72" r="7" fill={INK} />
    <rect x="42" y="86" width="16" height="4" rx="1.5" fill="#7a4e2d" />
    <path d="M48 16 L48 88 M50 16 L50 88 M52 16 L52 88" stroke="#fff" strokeWidth="0.8" />
    <path d="M36 54 Q38 50 42 49" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const piano = ({ color = "#9468f5" }: ArtProps) => (
  <g>
    <rect x="6" y="26" width="88" height="56" rx="6" fill={color} {...line} />
    <circle cx="16" cy="34" r="2.5" fill="#ffd23f" />
    <circle cx="24" cy="34" r="2.5" fill="#ff7eb6" />
    <rect x="30" y="31" width="40" height="6" rx="3" fill="#cdeeff" {...thin} />
    <rect x="12" y="42" width="76" height="34" rx="2" fill="#fff" {...thin} />
    {[1, 2, 3, 4, 5, 6, 7].map((i) => (
      <path key={i} d={`M${12 + i * 9.5} 42 L${12 + i * 9.5} 76`} stroke={INK} strokeWidth="1.8" />
    ))}
    {[1, 2, 4, 5, 6].map((i) => (
      <rect key={i} x={12 + i * 9.5 - 3} y="42" width="6" height="20" rx="1.5" fill={INK} />
    ))}
    <rect x="14" y="82" width="6" height="10" rx="2" fill={color} {...thin} />
    <rect x="80" y="82" width="6" height="10" rx="2" fill={color} {...thin} />
  </g>
);

export const trumpet = ({ color = "#ffc727" }: ArtProps) => (
  <g>
    <path d="M30 40 Q30 28 42 28 L58 28 Q70 28 70 40 Q70 52 58 52 L42 52 Q30 52 30 40 Z" fill="none" stroke={INK} strokeWidth="9" />
    <path d="M30 40 Q30 28 42 28 L58 28 Q70 28 70 40 Q70 52 58 52 L42 52 Q30 52 30 40 Z" fill="none" stroke={color} strokeWidth="4" />
    <rect x="8" y="44" width="60" height="10" rx="4" fill={color} {...line} />
    <path d="M66 44 L92 26 L92 72 L66 54 Z" fill={color} {...line} />
    <ellipse cx="92" cy="49" rx="4" ry="23" fill="#ffe28a" {...line} />
    <rect x="4" y="43" width="8" height="12" rx="2" fill="#e0a800" {...thin} />
    {[38, 48, 58].map((x) => (
      <g key={x}>
        <rect x={x - 3} y="30" width="6" height="15" fill="#e0a800" {...thin} />
        <circle cx={x} cy="28" r="4" fill="#fff4b8" {...thin} />
      </g>
    ))}
    <path d="M18 47 L60 47" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
  </g>
);

const Maraca = ({ color, rot, dots }: { color: string; rot: number; dots: string }) => (
  <g transform={`rotate(${rot} 50 90)`}>
    <rect x="46" y="54" width="8" height="38" rx="4" fill="#b07a46" {...line} />
    <ellipse cx="50" cy="34" rx="18" ry="24" fill={color} {...line} />
    <path d="M34 34 Q50 42 66 34" fill="none" stroke={dots} strokeWidth="4" />
    {[[44, 22], [56, 22], [50, 48], [42, 46], [58, 46]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="2.5" fill={dots} />
    ))}
    <path d="M40 22 Q42 16 48 14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const maraca = ({ color = "#2fc99a" }: ArtProps) => (
  <g>
    <Maraca color="#ff7eb6" rot={-22} dots="#ffd23f" />
    <Maraca color={color} rot={20} dots="#ffd23f" />
    <path d="M14 12 Q10 18 14 24 M86 10 Q90 16 86 22 M8 30 Q4 36 8 42" fill="none" {...thin} />
  </g>
);

export const tambourine = ({ color = "#ff6b6b" }: ArtProps) => (
  <g>
    <circle cx="50" cy="50" r="40" fill={color} {...line} />
    <circle cx="50" cy="50" r="30" fill="#fff4dc" {...thin} />
    {Array.from({ length: 6 }).map((_, i) => {
      const a = (i / 6) * Math.PI * 2 + 0.5;
      const x = r2(50 + Math.cos(a) * 35);
      const y = r2(50 + Math.sin(a) * 35);
      return (
        <g key={i}>
          <rect x={x - 6} y={y - 3.5} width="12" height="7" rx="2" fill="#7a4e2d" opacity="0.5" />
          <circle cx={r2(x - 3)} cy={y} r="4.5" fill="#ffd23f" {...thin} />
          <circle cx={r2(x + 3)} cy={y} r="4.5" fill="#ffd23f" {...thin} />
        </g>
      );
    })}
    <path d={starPath(50, 50, 13, 6)} fill="#ff9ec7" {...thin} />
    <path d="M90 26 Q96 32 94 40 M8 66 Q4 72 8 78" fill="none" {...thin} />
  </g>
);

export const bell = ({ color = "#ffc727" }: ArtProps) => (
  <g>
    <path d="M44 14 Q44 6 50 6 Q56 6 56 14" fill="none" {...line} />
    <path d="M50 14 Q26 14 26 44 Q26 64 14 74 L86 74 Q74 64 74 44 Q74 14 50 14 Z" fill={color} {...line} />
    <rect x="10" y="72" width="80" height="8" rx="4" fill={color} {...line} />
    <circle cx="50" cy="86" r="7" fill="#e0a800" {...line} />
    <path d="M36 30 Q34 44 36 58" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
    <path d="M10 30 Q4 40 10 50 M90 30 Q96 40 90 50" fill="none" {...thin} />
  </g>
);

export const musicNote = ({ color = "#9468f5" }: ArtProps) => (
  <g>
    <path d="M34 22 L82 10 L82 22 L34 34 Z" fill={color} {...line} />
    <path d="M34 22 L34 76 M82 10 L82 66" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="25" cy="76" rx="12" ry="9" transform="rotate(-20 25 76)" fill={color} {...line} />
    <ellipse cx="73" cy="66" rx="12" ry="9" transform="rotate(-20 73 66)" fill={color} {...line} />
    <path d="M18 72 Q20 68 24 68 M66 62 Q68 58 72 58" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    <path d={starPath(14, 30, 6, 2.6)} fill="#ffd23f" {...thin} />
    <path d={starPath(88, 86, 6, 2.6)} fill="#ffd23f" {...thin} />
  </g>
);
