import type { ReactNode } from "react";
import { line, thin, INK, r2, type ArtProps } from "./kit";

/* ---------- small deterministic drawing helpers ---------- */

/** Parallel hatch lines (angle in degrees) clipped to an ellipse — for pineapple / melon skin. */
function hatch(cx: number, cy: number, a: number, b: number, angDeg: number, step: number) {
  const th = (angDeg * Math.PI) / 180;
  const dx = Math.cos(th);
  const dy = Math.sin(th);
  const nx = -dy;
  const ny = dx;
  const max = Math.max(a, b);
  let d = "";
  for (let c = -max + step / 2; c < max; c += step) {
    const ox = c * nx;
    const oy = c * ny;
    const A = (dx / a) ** 2 + (dy / b) ** 2;
    const B = 2 * ((ox * dx) / (a * a) + (oy * dy) / (b * b));
    const C = (ox / a) ** 2 + (oy / b) ** 2 - 1;
    const disc = B * B - 4 * A * C;
    if (disc <= 0) continue;
    const t1 = (-B - Math.sqrt(disc)) / (2 * A);
    const t2 = (-B + Math.sqrt(disc)) / (2 * A);
    d += `M${r2(cx + ox + t1 * dx)} ${r2(cy + oy + t1 * dy)}L${r2(cx + ox + t2 * dx)} ${r2(cy + oy + t2 * dy)}`;
  }
  return d;
}

/** Closed wavy ("frilly") outline around an ellipse. */
function scallop(cx: number, cy: number, rx: number, ry: number, n: number, amp: number, startDeg = -90) {
  const pt = (deg: number, k: number) => {
    const t = (deg * Math.PI) / 180;
    return `${r2(cx + Math.cos(t) * (rx + k))} ${r2(cy + Math.sin(t) * (ry + k))}`;
  };
  let d = `M${pt(startDeg, 0)}`;
  for (let i = 0; i < n; i++) {
    const a0 = startDeg + (i * 360) / n;
    const a1 = startDeg + ((i + 1) * 360) / n;
    d += `Q${pt((a0 + a1) / 2, amp * 2)} ${pt(a1, 0)}`;
  }
  return d + "Z";
}

/** A drinking glass; `fill` is the drink colour, filled from y=`level` down. */
function Glass({ fill, level, children }: { fill: string; level: number; children?: ReactNode }) {
  const lx = (y: number) => r2(22 + ((y - 12) * 7) / 80);
  const rx = (y: number) => r2(78 - ((y - 12) * 7) / 80);
  const outline = `M22 12 L78 12 L71.5 88 Q71 92 67 92 L33 92 Q29 92 28.5 88 Z`;
  return (
    <g>
      <path d={outline} fill="#eef8ff" {...line} />
      <path d={`M${lx(level)} ${level} Q50 ${level + 5} ${rx(level)} ${level} L71.5 88 Q71 92 67 92 L33 92 Q29 92 28.5 88 Z`} fill={fill} />
      {children}
      <path d="M31 20 L35 82" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      <path d={outline} fill="none" {...line} />
      <ellipse cx="50" cy="12" rx="28" ry="3" fill="none" {...thin} />
    </g>
  );
}

/* ---------- fruit ---------- */

export const mango = ({ color = "#ffb627" }: ArtProps) => (
  <g>
    <path d="M52 24 Q50 14 55 7" fill="none" stroke="#7a4e2d" strokeWidth="4" strokeLinecap="round" />
    <path d="M54 14 Q68 2 82 12 Q68 22 54 14 Z" fill="#5fc24a" {...thin} />
    <path d="M44 24 Q66 16 80 32 Q94 50 86 70 Q76 92 50 90 Q22 90 15 68 Q10 50 24 40 Q36 34 44 24 Z" fill={color} {...line} />
    <ellipse cx="68" cy="40" rx="13" ry="10" fill="#ff5a3c" opacity="0.4" transform="rotate(30 68 40)" />
    <path d="M24 56 Q26 48 32 44" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const watermelon = ({ color = "#ff4d6d" }: ArtProps) => (
  <g>
    <path d="M4 32 L96 32 A46 46 0 0 1 4 32 Z" fill="#3fae4a" {...line} />
    <path d="M10 32 L90 32 A40 40 0 0 1 10 32 Z" fill="#e6f8c8" />
    <path d="M15 32 L85 32 A35 35 0 0 1 15 32 Z" fill={color} />
    {[[30, 44], [42, 52], [58, 52], [70, 44], [36, 63], [50, 66], [64, 63], [50, 42]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx="2.2" ry="3.4" fill={INK} />
    ))}
    <path d="M4 32 L96 32 A46 46 0 0 1 4 32 Z" fill="none" {...line} />
    <path d="M20 37 Q24 34 30 36" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
  </g>
);

export const pineapple = ({ color = "#ffc727" }: ArtProps) => (
  <g>
    <path d="M38 44 Q20 40 12 26 Q30 26 46 40 Z" fill="#3f9a3a" {...thin} />
    <path d="M62 44 Q80 40 88 26 Q70 26 54 40 Z" fill="#3f9a3a" {...thin} />
    <path d="M42 42 Q26 30 24 10 Q40 20 50 38 Z" fill="#5fc24a" {...thin} />
    <path d="M58 42 Q74 30 76 10 Q60 20 50 38 Z" fill="#5fc24a" {...thin} />
    <path d="M44 42 Q40 22 50 4 Q60 22 56 42 Z" fill="#7ed957" {...thin} />
    <ellipse cx="50" cy="65" rx="26" ry="28" fill={color} {...line} />
    <path d={hatch(50, 65, 24.5, 26.5, 45, 9) + hatch(50, 65, 24.5, 26.5, -45, 9)} fill="none" stroke="#c98a12" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="50" cy="65" rx="26" ry="28" fill="none" {...line} />
    <path d="M32 54 Q34 46 40 43" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const papaya = ({ color = "#ff8a3d" }: ArtProps) => (
  <g transform="rotate(-25 50 50)">
    <path d="M50 8 Q70 10 74 34 Q82 70 64 86 Q50 96 36 86 Q18 70 26 34 Q30 10 50 8 Z" fill="#a8cf4a" {...line} />
    <path d="M50 14 Q65 16 68 36 Q75 68 60 81 Q50 89 40 81 Q25 68 32 36 Q35 16 50 14 Z" fill={color} />
    <ellipse cx="50" cy="60" rx="11" ry="19" fill="#e2582a" {...thin} />
    {[[46, 48], [54, 48], [50, 54], [45, 60], [55, 60], [50, 66], [46, 72], [54, 72], [50, 44]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="2.8" fill={INK} />
    ))}
    <path d="M50 8 Q70 10 74 34 Q82 70 64 86 Q50 96 36 86 Q18 70 26 34 Q30 10 50 8 Z" fill="none" {...line} />
  </g>
);

export const avocado = ({ color = "#d6ee8c" }: ArtProps) => (
  <g transform="rotate(-12 50 50)">
    <path d="M50 6 Q65 6 68 28 Q71 42 80 56 Q90 84 50 93 Q10 84 20 56 Q29 42 32 28 Q35 6 50 6 Z" fill="#3d7a2a" {...line} />
    <path d="M50 12 Q61 12 63 30 Q66 44 74 57 Q82 80 50 87 Q18 80 26 57 Q34 44 37 30 Q39 12 50 12 Z" fill={color} />
    <path d="M50 22 Q56 22 58 36 Q60 48 66 58 Q72 76 50 80 Q28 76 34 58 Q40 48 42 36 Q44 22 50 22 Z" fill="#f3f7a6" opacity="0.8" />
    <circle cx="50" cy="63" r="14" fill="#9a5a2e" {...line} />
    <path d="M42 58 Q44 52 50 51" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const coconut = ({ color = "#8b5a35" }: ArtProps) => (
  <g>
    <circle cx="62" cy="40" r="30" fill={color} {...line} />
    <path d="M44 24 l4 3 M52 16 l3 4 M74 18 l-2 4 M82 30 l-4 2 M84 46 l-4 0 M76 62 l-3 -3 M40 40 l4 1" stroke="#c48a58" strokeWidth="2" strokeLinecap="round" />
    {[[56, 30], [68, 30], [62, 40]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx="3" ry="3.6" fill="#4a2e1a" />
    ))}
    <path d="M8 62 Q10 94 38 94 Q66 94 68 62 Z" fill={color} {...line} />
    <path d="M18 76 l4 3 M30 84 l3 2 M48 84 l-3 3 M58 74 l-3 3" stroke="#c48a58" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="38" cy="62" rx="30" ry="10" fill="#fffaf0" {...line} />
    <ellipse cx="38" cy="63" rx="22" ry="6" fill="#efe6d2" {...thin} />
  </g>
);

export const guava = ({ color = "#9bd35a" }: ArtProps) => (
  <g>
    <path d="M62 18 Q62 10 66 6" fill="none" stroke="#7a4e2d" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M64 10 Q78 2 88 12 Q76 20 64 10 Z" fill="#3f9a3a" {...thin} />
    <circle cx="62" cy="44" r="27" fill={color} {...line} />
    <path d="M74 30 Q80 34 82 42" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
    <circle cx="38" cy="64" r="27" fill={color} {...line} />
    <circle cx="38" cy="64" r="21.5" fill="#ff8fa3" />
    <circle cx="38" cy="64" r="11" fill="#ffb8c5" />
    {Array.from({ length: 10 }, (_, i) => {
      const t = (i * Math.PI) / 5;
      return <circle key={i} cx={r2(38 + Math.cos(t) * 15.5)} cy={r2(64 + Math.sin(t) * 15.5)} r="1.8" fill="#fff4cc" />;
    })}
  </g>
);

export const melon = ({ color = "#e3c27a" }: ArtProps) => (
  <g>
    <circle cx="62" cy="36" r="30" fill={color} {...line} />
    <path d={hatch(62, 36, 28.5, 28.5, 60, 8) + hatch(62, 36, 28.5, 28.5, -60, 8)} fill="none" stroke="#fbefc8" strokeWidth="2" strokeLinecap="round" />
    <circle cx="62" cy="36" r="30" fill="none" {...line} />
    <path d="M6 64 Q8 94 42 94 Q76 94 78 64 Z" fill={color} {...line} />
    <path d="M14 74 l6 8 M26 80 l6 -8 M40 84 l6 -10 M54 82 l6 -8 M64 76 l4 -6 M20 72 l-4 6 M34 76 l4 6 M48 78 l4 6 M60 72 l3 5" stroke="#fbefc8" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="42" cy="64" rx="36" ry="13" fill="#9bc85a" {...line} />
    <ellipse cx="42" cy="64" rx="31" ry="10" fill="#ffa24f" />
    <ellipse cx="42" cy="64" rx="15" ry="5" fill="#ffd9a0" />
    {[30, 36, 42, 48, 54].map((x, i) => (
      <ellipse key={i} cx={x} cy={i % 2 ? 65 : 63} rx="2" ry="1.2" fill="#fff6dc" stroke="#e0a030" strokeWidth="0.8" />
    ))}
  </g>
);

export const lemon = ({ color = "#ffe03a" }: ArtProps) => (
  <g>
    <path d="M60 26 Q64 14 74 10 Q76 22 60 26 Z" fill="#5fc24a" {...thin} />
    <path d="M10 54 Q8 47 17 43 Q30 22 54 22 Q76 22 85 42 Q94 46 92 54 Q94 62 85 66 Q74 86 50 86 Q26 86 16 66 Q8 61 10 54 Z" fill={color} {...line} />
    {[[34, 40], [52, 34], [68, 42], [40, 66], [60, 70], [74, 58], [28, 56]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.4" fill="#e0b100" />
    ))}
    <path d="M26 44 Q32 34 42 31" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
  </g>
);

/* ---------- vegetables ---------- */

export const carrot = ({ color = "#ff8a1f" }: ArtProps) => (
  <g transform="rotate(25 50 50)">
    <path d="M47 32 Q32 22 30 6 Q46 12 51 30 Z" fill="#3f9a3a" {...thin} />
    <path d="M53 32 Q68 22 74 10 Q62 14 49 30 Z" fill="#3f9a3a" {...thin} />
    <path d="M50 32 Q44 16 52 2 Q60 16 54 32 Z" fill="#5fc24a" {...thin} />
    <path d="M32 34 Q50 24 68 34 Q70 42 66 50 L53 92 Q50 98 47 92 L34 50 Q30 42 32 34 Z" fill={color} {...line} />
    <path d="M37 46 L45 46 M57 56 L63 56 M41 64 L48 64 M54 76 L58 76" stroke="#d9640b" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M38 40 Q40 36 46 34" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const broccoli = ({ color = "#3fa34d" }: ArtProps) => (
  <g>
    <path d="M38 94 Q44 76 41 54 L59 54 Q56 76 62 94 Z" fill="#b8e08a" {...line} />
    <path d="M50 70 L50 56 M46 66 L38 56 M54 66 L62 56" stroke="#7fb24f" strokeWidth="2.5" strokeLinecap="round" />
    {[[26, 44, 16], [74, 44, 16], [50, 28, 20], [38, 58, 13], [62, 58, 13], [50, 52, 14]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill={color} {...line} />
    ))}
    {[[20, 40], [30, 48], [70, 40], [78, 50], [44, 22], [56, 30], [50, 50], [36, 60], [64, 60], [48, 36]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="2" fill="#2a7d36" />
    ))}
    <path d="M38 20 Q42 14 48 13" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
  </g>
);

export const potato = ({ color = "#c9965a" }: ArtProps) => (
  <g>
    <path d="M12 50 Q14 26 42 24 Q66 20 82 34 Q96 48 88 68 Q78 86 52 84 Q26 86 16 72 Q10 62 12 50 Z" fill={color} {...line} />
    <path d="M32 40 q3 -2 5 0 M58 34 q3 -2 5 0 M72 56 q3 -2 5 0 M40 66 q3 -2 5 0 M24 56 q2 -2 4 0" fill="none" stroke="#7a4e2d" strokeWidth="2.5" strokeLinecap="round" />
    {[[48, 48], [64, 70], [76, 42], [30, 70]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.6" fill="#8a5a2e" />
    ))}
    <path d="M22 44 Q26 34 36 31" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
  </g>
);

export const cucumber = ({ color = "#3f9a3a" }: ArtProps) => (
  <g>
    <g transform="rotate(-35 46 46)">
      <rect x="8" y="33" width="76" height="26" rx="13" fill={color} {...line} />
      <path d="M18 41 L74 41 M22 51 L70 51" stroke="#7ed957" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      {[[26, 46], [40, 38], [54, 47], [66, 38], [34, 54], [60, 55]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.4" fill="#dff7b8" />
      ))}
      <path d="M84 40 Q88 46 84 52" fill="none" stroke="#a8541f" strokeWidth="3" strokeLinecap="round" />
    </g>
    <circle cx="72" cy="74" r="18" fill={color} {...line} />
    <circle cx="72" cy="74" r="14" fill="#d8f2a8" />
    <ellipse cx="72" cy="74" rx="7" ry="7" fill="#c2e58c" />
    {Array.from({ length: 6 }, (_, i) => {
      const t = (i * Math.PI) / 3;
      return <ellipse key={i} cx={r2(72 + Math.cos(t) * 5)} cy={r2(74 + Math.sin(t) * 5)} rx="1.4" ry="2.2" fill="#fffbe0" transform={`rotate(${r2((i * 60) + 90)} ${r2(72 + Math.cos(t) * 5)} ${r2(74 + Math.sin(t) * 5)})`} />;
    })}
  </g>
);

export const corn = ({ color = "#ffd23f" }: ArtProps) => (
  <g>
    <path d="M50 94 Q16 82 20 40 Q30 64 50 74 Z" fill="#3f9a3a" {...line} />
    <path d="M50 94 Q84 82 80 40 Q70 64 50 74 Z" fill="#3f9a3a" {...line} />
    <ellipse cx="50" cy="46" rx="19" ry="40" fill={color} {...line} />
    {Array.from({ length: 10 }, (_, row) =>
      [-10.5, -3.5, 3.5, 10.5].map((dx, c) => {
        const y = 14 + row * 7;
        const x = 50 + dx;
        if (((dx + Math.sign(dx) * 3) / 18) ** 2 + ((y - 46) / 37) ** 2 > 1) return null;
        return <rect key={`${row}-${c}`} x={x - 3} y={y - 3} width="6" height="6" rx="2.4" fill="#ffe680" stroke="#e0a800" strokeWidth="1.2" />;
      })
    )}
    <path d="M50 96 Q22 88 26 54 Q36 74 54 80 Z" fill="#5fc24a" {...line} />
    <path d="M50 96 Q78 88 74 54 Q64 74 46 80 Z" fill="#7ed957" {...line} />
    <path d="M46 8 Q44 2 40 2 M50 6 L50 1 M54 8 Q56 2 60 2" fill="none" stroke="#c98b3e" strokeWidth="2" strokeLinecap="round" />
  </g>
);

export const lettuce = ({ color = "#5fbf3f" }: ArtProps) => (
  <g>
    <path d={scallop(50, 54, 40, 37, 16, 3.5)} fill={color} {...line} />
    <path d="M50 90 L50 22 M50 80 L24 40 M50 80 L76 40 M50 86 L16 64 M50 86 L84 64" stroke="#c8f0a0" strokeWidth="2.5" strokeLinecap="round" />
    <path d={scallop(50, 60, 27, 24, 12, 3)} fill="#93dc6a" {...line} />
    <path d="M50 84 L50 40 M50 76 L34 52 M50 76 L66 52" stroke="#e6ffcc" strokeWidth="2" strokeLinecap="round" />
    <path d={scallop(50, 64, 13, 12, 8, 2.5)} fill="#c9f29a" {...thin} />
  </g>
);

export const cabbage = ({ color = "#b5dc8a" }: ArtProps) => (
  <g>
    <circle cx="50" cy="52" r="38" fill={color} {...line} />
    <path d="M14 60 Q16 22 54 14 Q32 34 34 82 Q20 76 14 60 Z" fill="#cdeba8" {...thin} />
    <path d="M86 60 Q84 22 46 14 Q68 34 66 82 Q80 76 86 60 Z" fill="#cdeba8" {...thin} />
    <path d="M50 88 L50 20 M50 52 L40 40 M50 52 L60 40 M50 70 L38 60 M50 70 L62 60" stroke="#f4ffe4" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M28 72 Q24 58 30 42 M72 72 Q76 58 70 42" fill="none" stroke="#f4ffe4" strokeWidth="2" strokeLinecap="round" />
    <circle cx="50" cy="52" r="38" fill="none" {...line} />
  </g>
);

export const eggplant = ({ color = "#7b4bb8" }: ArtProps) => (
  <g>
    <path d="M62 18 Q80 18 78 36 Q74 52 66 66 Q54 92 30 90 Q10 86 12 64 Q14 42 40 36 Q54 32 62 18 Z" fill={color} {...line} />
    <path d="M24 56 Q28 46 38 44" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
    <path d="M56 20 Q66 10 80 16 Q86 24 82 30 L76 28 L76 38 L70 30 L62 36 L64 28 L54 28 Z" fill="#5fc24a" {...thin} />
    <path d="M72 16 Q74 8 82 5" fill="none" stroke="#3f9a3a" strokeWidth="5" strokeLinecap="round" />
  </g>
);

export const onion = ({ color = "#e9a35b" }: ArtProps) => (
  <g>
    <path d="M46 14 L50 4 L54 14" fill="#c98b3e" {...thin} />
    <path d="M50 12 Q54 24 68 30 Q90 44 86 66 Q80 88 50 88 Q20 88 14 66 Q10 44 32 30 Q46 24 50 12 Z" fill={color} {...line} />
    <path d="M48 22 Q28 44 36 84 M52 22 Q72 44 64 84 M50 20 L50 86" fill="none" stroke="#c4752e" strokeWidth="2" strokeLinecap="round" />
    <path d="M42 88 L38 95 M48 88 L47 96 M54 88 L56 96 M60 88 L64 94" stroke="#a87a4a" strokeWidth="2" strokeLinecap="round" />
    <path d="M22 54 Q24 44 32 38" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
  </g>
);

export const garlic = ({ color = "#f6efe2" }: ArtProps) => (
  <g>
    <path d="M45 30 Q46 16 44 6 L56 6 Q54 16 55 30 Z" fill={color} {...line} />
    <path d="M44 28 Q30 34 20 46 Q10 62 18 76 Q28 90 50 90 Q72 90 82 76 Q90 62 80 46 Q70 34 56 28 Z" fill={color} {...line} />
    <path d="M47 30 Q28 48 36 88 M53 30 Q72 48 64 88 M44 30 Q16 46 24 82 M56 30 Q84 46 76 82" fill="none" {...thin} />
    <path d="M40 40 Q34 58 40 82 M60 40 Q66 58 60 82" fill="none" stroke="#d9a7d0" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
    <path d="M42 90 L40 96 M48 90 L48 97 M54 90 L56 96" stroke="#a87a4a" strokeWidth="2" strokeLinecap="round" />
  </g>
);

/* ---------- meals ---------- */

export const rice = ({ color = "#4fa3e8" }: ArtProps) => (
  <g>
    <path d="M56 40 L94 10" stroke={INK} strokeWidth="7" strokeLinecap="round" />
    <path d="M56 40 L94 10" stroke="#d9a35b" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M62 44 L96 20" stroke={INK} strokeWidth="7" strokeLinecap="round" />
    <path d="M62 44 L96 20" stroke="#d9a35b" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M14 54 Q14 32 32 30 Q40 18 52 22 Q64 16 70 28 Q86 30 86 54 Z" fill="#ffffff" {...line} />
    {[[28, 42, 20], [38, 34, -30], [50, 30, 10], [60, 36, 40], [72, 42, -20], [44, 46, -10], [58, 48, 30], [32, 50, 0], [68, 52, 10]].map(([x, y, a], i) => (
      <ellipse key={i} cx={x} cy={y} rx="3" ry="1.6" fill="#ece8dc" transform={`rotate(${a} ${x} ${y})`} />
    ))}
    <rect x="37" y="84" width="26" height="8" rx="3" fill={color} {...line} />
    <path d="M10 52 L90 52 Q88 86 60 88 L40 88 Q12 86 10 52 Z" fill={color} {...line} />
    <path d="M16 62 Q50 70 84 62" fill="none" stroke="#fff" strokeWidth="3" opacity="0.7" />
    {[24, 38, 50, 62, 76].map((x, i) => (
      <circle key={i} cx={x} cy={i % 2 ? 76 : 74} r="2.4" fill="#fff" opacity="0.8" />
    ))}
  </g>
);

export const bread = ({ color = "#d48a3c" }: ArtProps) => (
  <g>
    <path d="M18 86 L18 46 Q6 40 10 26 Q16 8 50 8 Q84 8 90 26 Q94 40 82 46 L82 86 Q82 92 76 92 L24 92 Q18 92 18 86 Z" fill={color} {...line} />
    <path d="M25 85 L25 42 Q14 38 16 28 Q20 15 50 15 Q80 15 84 28 Q86 38 75 42 L75 85 Z" fill="#ffe3a8" />
    {[[36, 34], [52, 28], [64, 40], [42, 52], [58, 58], [36, 70], [62, 74], [48, 80], [30, 50]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx="1.8" ry="1.3" fill="#e8bf74" />
    ))}
  </g>
);

export const egg = ({ color = "#ffffff" }: ArtProps) => (
  <g>
    <path d="M48 12 Q72 10 84 26 Q96 42 86 62 Q80 82 58 86 Q34 92 20 78 Q6 64 12 44 Q18 14 48 12 Z" fill={color} {...line} />
    <path d="M24 70 Q30 80 42 82" fill="none" stroke="#e4e4ee" strokeWidth="3" strokeLinecap="round" />
    <circle cx="52" cy="48" r="17" fill="#ffb81f" {...line} />
    <path d="M43 42 Q46 36 52 35" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
  </g>
);

export const milk = ({ color = "#ffffff" }: ArtProps) => (
  <g>
    <g transform="translate(46 8)">
      <path d="M4 24 L14 8 L38 8 L48 24 Z" fill="#cfe6ff" {...line} />
      <path d="M14 8 L22 24 M30 0 L30 8" {...thin} />
      <rect x="23" y="0" width="14" height="8" rx="2" fill="#3f8de0" {...thin} />
      <rect x="4" y="24" width="44" height="58" rx="3" fill="#ffffff" {...line} />
      <path d="M5.5 50 Q16 44 26 50 Q36 56 46.5 50 L46.5 72 L5.5 72 Z" fill="#3f8de0" />
      <path d="M26 30 Q31 38 31 41 A5 5 0 0 1 21 41 Q21 38 26 30 Z" fill="#cfe6ff" {...thin} />
      <rect x="4" y="24" width="44" height="58" rx="3" fill="none" {...line} />
    </g>
    <g transform="translate(4 32) scale(0.68)">
      <Glass fill={color} level={26}>
        <path d="M23.2 26 Q50 31 76.8 26" fill="none" stroke="#c9d6e6" strokeWidth="2.5" />
        <path d="M62 40 L58 84" stroke="#e3ecf5" strokeWidth="4" strokeLinecap="round" />
      </Glass>
    </g>
  </g>
);

export const waterGlass = ({ color = "#7cc8f5" }: ArtProps) => (
  <g>
    <Glass fill={color} level={30}>
      <rect x="44" y="30" width="16" height="15" rx="3" fill="#e8f8ff" opacity="0.9" transform="rotate(12 52 38)" {...thin} />
      <circle cx="40" cy="66" r="2.5" fill="#fff" opacity="0.8" />
      <circle cx="56" cy="76" r="3" fill="#fff" opacity="0.8" />
      <circle cx="62" cy="58" r="2" fill="#fff" opacity="0.8" />
      <circle cx="48" cy="54" r="1.8" fill="#fff" opacity="0.8" />
      <path d="M24 32 Q34 28 42 32 Q50 36 58 32 Q66 28 76 32" fill="none" stroke="#3f9ad8" strokeWidth="2" strokeLinecap="round" />
    </Glass>
  </g>
);

export const cheese = ({ color = "#ffc727" }: ArtProps) => (
  <g>
    <path d="M8 50 L68 20 L92 50 Z" fill="#ffe27a" {...line} />
    <path d="M8 50 L92 50 L92 84 Q92 88 88 88 L12 88 Q8 88 8 84 Z" fill={color} {...line} />
    {[[26, 66, 7, 6], [54, 74, 5, 5], [76, 62, 6, 5], [42, 58, 3.5, 3], [70, 80, 3, 3], [18, 80, 3, 2.5]].map(([x, y, rx, ry], i) => (
      <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#e89a0a" />
    ))}
    <ellipse cx="54" cy="38" rx="6" ry="3" fill="#f0b52a" />
    <ellipse cx="72" cy="44" rx="4" ry="2" fill="#f0b52a" />
    <ellipse cx="36" cy="44" rx="3.5" ry="1.8" fill="#f0b52a" />
  </g>
);

export const fishDish = ({ color = "#f2a24e" }: ArtProps) => (
  <g>
    <ellipse cx="50" cy="62" rx="46" ry="28" fill="#ffffff" {...line} />
    <ellipse cx="50" cy="62" rx="35" ry="19" fill="#eaf1f8" {...thin} />
    <path d="M68 54 L88 40 Q84 54 88 68 Z" fill={color} {...line} />
    <path d="M38 44 Q46 34 58 44 Z" fill={color} {...thin} />
    <ellipse cx="44" cy="54" rx="28" ry="14" fill={color} {...line} />
    <path d="M32 48 L38 62 M42 44 L50 64 M52 44 L60 62 M62 47 L66 58" stroke="#a8541f" strokeWidth="3" strokeLinecap="round" />
    <path d="M26 46 Q24 54 26 62" fill="none" {...thin} />
    <circle cx="21" cy="51" r="2.2" fill={INK} />
    <path d="M70 76 A9 9 0 0 1 88 76 Z" fill="#ffe03a" {...thin} />
    <path d="M73 76 A6 6 0 0 1 85 76" fill="none" stroke="#fff3a8" strokeWidth="2" />
    {[[22, 74], [28, 78], [34, 74]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="4" fill="#5fc24a" {...thin} />
    ))}
  </g>
);

export const drumstick = ({ color = "#d9822b" }: ArtProps) => (
  <g transform="rotate(-35 50 50) translate(0 6)">
    <circle cx="86" cy="43" r="7" fill="#fff7ea" {...line} />
    <circle cx="86" cy="57" r="7" fill="#fff7ea" {...line} />
    <rect x="60" y="44" width="27" height="12" fill="#fff7ea" />
    <path d="M60 44 L84 44 M60 56 L84 56" {...line} />
    <path d="M10 50 Q10 22 38 22 Q58 22 66 42 L68 50 L66 58 Q58 78 38 78 Q10 78 10 50 Z" fill={color} {...line} />
    <path d="M22 38 Q28 30 38 29" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
    {[[30, 50], [44, 40], [48, 62], [24, 62], [56, 52]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.8" fill="#a8541f" />
    ))}
  </g>
);

/* ---------- treats ---------- */

export const candy = ({ color = "#ff4d8d" }: ArtProps) => (
  <g>
    <path d="M30 50 L6 30 Q12 50 6 70 Z" fill="#ffd23f" {...line} />
    <path d="M70 50 L94 30 Q88 50 94 70 Z" fill="#ffd23f" {...line} />
    <path d="M14 40 L26 48 M14 60 L26 52 M86 40 L74 48 M86 60 L74 52" stroke="#e0a800" strokeWidth="2" strokeLinecap="round" />
    <circle cx="50" cy="50" r="24" fill={color} {...line} />
    <path d="M50 50 Q50 42 58 44 Q66 50 58 60 Q48 68 38 58 Q30 46 42 34 Q54 26 66 34" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" opacity="0.9" />
    <path d="M34 40 Q36 34 42 31" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const soda = ({ color = "#ff3b3b" }: ArtProps) => (
  <g>
    {[[40, 10, 3], [52, 6, 2.5], [60, 13, 3.5], [46, 16, 2]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill="#cdeeff" {...thin} />
    ))}
    <path d="M28 26 Q28 20 34 20 L66 20 Q72 20 72 26 L72 88 Q72 94 66 94 L34 94 Q28 94 28 88 Z" fill={color} {...line} />
    <path d="M28 26 L72 26" {...thin} />
    <rect x="30" y="20" width="40" height="6" rx="2" fill="#d7dde6" {...thin} />
    <rect x="30" y="88" width="40" height="6" rx="2" fill="#d7dde6" {...thin} />
    <path d="M28 52 Q39 44 50 52 Q61 60 72 52 L72 64 Q61 72 50 64 Q39 56 28 64 Z" fill="#fff" />
    <circle cx="50" cy="40" r="5" fill="#ffd23f" {...thin} />
    <path d="M34 32 L34 82" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
    <path d="M28 26 Q28 20 34 20 L66 20 Q72 20 72 26 L72 88 Q72 94 66 94 L34 94 Q28 94 28 88 Z" fill="none" {...line} />
  </g>
);

const chip = (x: number, y: number, a: number) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d="M-11 0 Q-9 -9 0 -9 Q11 -8 11 0 Q9 9 0 9 Q-10 8 -11 0 Z" fill="#ffd86b" {...thin} />
    <path d="M-6 -3 Q0 -6 6 -3 M-6 3 Q0 0 6 3" fill="none" stroke="#e0a030" strokeWidth="1.5" strokeLinecap="round" />
  </g>
);

export const chips = ({ color = "#ff9a1f" }: ArtProps) => (
  <g>
    <path d="M20 16 L80 16 Q74 52 82 88 L18 88 Q26 52 20 16 Z" fill={color} {...line} />
    <rect x="16" y="8" width="68" height="11" rx="2" fill={color} {...line} />
    <rect x="15" y="85" width="70" height="10" rx="2" fill={color} {...line} />
    <path d="M24 10 L24 17 M32 10 L32 17 M40 10 L40 17 M48 10 L48 17 M56 10 L56 17 M64 10 L64 17 M72 10 L72 17 M24 87 L24 93 M32 87 L32 93 M40 87 L40 93 M48 87 L48 93 M56 87 L56 93 M64 87 L64 93 M72 87 L72 93 M80 87 L80 93" stroke="#c8650a" strokeWidth="1.5" />
    <path d="M24 28 L76 28 M23 76 L77 76" stroke="#ff4d4d" strokeWidth="5" />
    <g transform="translate(50 52) scale(1.6)">
      {chip(-6, -4, -20)}
      {chip(7, 1, 25)}
      {chip(-2, 8, 5)}
    </g>
    <path d="M28 34 L31 70" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
  </g>
);

export const cake = ({ color = "#ff8fb8" }: ArtProps) => (
  <g>
    <ellipse cx="50" cy="88" rx="46" ry="7" fill="#ffffff" {...line} />
    <path d="M10 46 L64 24 Q82 24 90 38 L90 46 Z" fill={color} {...line} />
    <path d="M10 46 L90 46 L90 82 Q90 86 86 86 L14 86 Q10 86 10 82 Z" fill="#ffe0a3" {...line} />
    <rect x="11.5" y="60" width="77" height="6" fill={color} />
    <rect x="11.5" y="74" width="77" height="5" fill={color} opacity="0.8" />
    <path d="M10 46 L90 46 L90 54 Q86 60 82 54 Q78 48 74 56 Q70 64 66 54 Q62 48 56 54 Q50 60 46 52 Q42 48 36 56 Q30 62 26 52 Q22 48 18 54 Q14 58 10 52 Z" fill={color} {...thin} />
    <path d="M60 26 Q62 16 70 12" fill="none" stroke="#3f9a3a" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="58" cy="32" r="7" fill="#e8213a" {...thin} />
    <circle cx="55.5" cy="29.5" r="2" fill="#fff" opacity="0.8" />
    {[[30, 40], [40, 36], [72, 36], [80, 40], [46, 42]].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width="4" height="1.8" rx="0.9" fill={["#3fb8f5", "#ffd23f", "#5fc24a", "#9468f5", "#fff"][i]} transform={`rotate(${i * 40} ${x} ${y})`} />
    ))}
  </g>
);

export const cookie = ({ color = "#e0a85a" }: ArtProps) => (
  <g>
    <path d="M84.37 35.79 A38 38 0 1 1 68.39 18.75 A14 14 0 0 0 84.37 35.79 Z" fill={color} {...line} />
    {[[32, 40], [50, 34], [30, 62], [46, 54], [64, 50], [56, 72], [38, 78], [74, 66], [22, 50]].map(([x, y], i) => (
      <path key={i} d={`M${x - 4} ${y + 1} Q${x - 3} ${y - 4} ${x + 1} ${y - 4} Q${x + 5} ${y - 2} ${x + 4} ${y + 2} Q${x + 1} ${y + 5} ${x - 4} ${y + 1} Z`} fill="#6b3e1f" />
    ))}
    <circle cx="88" cy="46" r="2" fill={color} {...thin} />
    <circle cx="92" cy="38" r="1.6" fill={color} {...thin} />
    <path d="M24 34 Q28 26 36 22" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
  </g>
);

export const burger = ({ color = "#f0a04b" }: ArtProps) => (
  <g>
    <path d="M12 72 L88 72 Q88 90 72 90 L28 90 Q12 90 12 72 Z" fill={color} {...line} />
    <rect x="8" y="58" width="84" height="16" rx="8" fill="#7a4425" {...line} />
    <path d="M12 56 L88 56 L84 62 L76 72 L70 62 L42 62 L34 72 L28 62 Z" fill="#ffd23f" {...thin} />
    <path d={"M8 52 " + Array.from({ length: 7 }, (_, i) => `Q${14 + i * 12} 62 ${20 + i * 12} 54`).join(" ") + " L92 54 L92 50 L8 50 Z"} fill="#5fc24a" {...thin} />
    <path d="M10 52 Q10 12 50 12 Q90 12 90 52 Z" fill={color} {...line} />
    {[[32, 28, -20], [46, 22, 0], [60, 26, 20], [70, 36, 30], [38, 38, -10], [54, 36, 10], [26, 42, -30]].map(([x, y, a], i) => (
      <ellipse key={i} cx={x} cy={y} rx="3" ry="1.6" fill="#fff8e0" transform={`rotate(${a} ${x} ${y})`} />
    ))}
    <path d="M20 34 Q24 24 34 20" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
  </g>
);

export const fries = ({ color = "#ff3b3b" }: ArtProps) => (
  <g>
    {[[28, 18, -12], [38, 10, -6], [48, 6, 0], [58, 9, 6], [68, 16, 12], [33, 22, -4], [44, 16, 3], [54, 18, -3], [63, 22, 8]].map(([x, y, a], i) => (
      <rect key={i} x={x - 4} y={y} width="8" height="40" rx="1.5" fill="#ffd23f" stroke={INK} strokeWidth="2" transform={`rotate(${a} ${x} ${y + 40})`} />
    ))}
    <path d="M16 40 Q50 54 84 40 L74 90 Q74 94 70 94 L30 94 Q26 94 26 90 Z" fill={color} {...line} />
    <path d="M36 66 Q50 58 64 66 Q58 80 50 82 Q42 80 36 66 Z" fill="#ffd23f" {...thin} />
    <path d="M24 50 L31 86" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
  </g>
);
