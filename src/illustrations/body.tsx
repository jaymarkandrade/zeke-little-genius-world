import { line, thin, INK, Eyes, Cheeks, Smile, r2, type ArtProps } from "./kit";

/* ---------- sense icons ---------- */

export const eyeIcon = ({ color = "#f2c9a0" }: ArtProps) => (
  <g>
    <path d="M6 52 Q50 4 94 52 Q50 96 6 52 Z" fill={color} {...line} />
    <path d="M14 52 Q50 14 86 52 Q50 88 14 52 Z" fill="#fff" {...thin} />
    <circle cx="50" cy="52" r="20" fill="#5aa9e6" {...line} />
    <circle cx="50" cy="52" r="10" fill={INK} />
    <circle cx="56" cy="45" r="5" fill="#fff" />
    <circle cx="44" cy="58" r="2.2" fill="#fff" opacity="0.8" />
    {[[22, 26, 16, 16], [36, 18, 32, 8], [50, 16, 50, 5], [64, 18, 68, 8], [78, 26, 84, 16]].map(([x1, y1, x2, y2], i) => (
      <path key={i} d={`M${x1} ${y1} L${x2} ${y2}`} stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
    ))}
  </g>
);

export const earIcon = ({ color = "#f2c9a0" }: ArtProps) => (
  <g>
    <path d="M30 40 Q30 8 56 8 Q82 8 82 38 Q82 54 70 62 Q62 68 62 78 Q62 94 46 94 Q34 94 32 82" fill={color} {...line} />
    <path d="M42 40 Q42 20 56 20 Q70 20 70 36 Q70 46 62 50 Q54 54 54 62" fill="none" stroke="#d99b74" strokeWidth="5" strokeLinecap="round" />
    <path d="M50 42 Q52 34 58 36" fill="none" stroke="#d99b74" strokeWidth="4" strokeLinecap="round" />
    <path d="M36 26 Q40 16 50 14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
    <path d="M16 40 Q8 52 16 64 M8 32 Q-2 52 8 72" fill="none" stroke="#9468f5" strokeWidth="3" strokeLinecap="round" />
  </g>
);

export const noseIcon = ({ color = "#f2c9a0" }: ArtProps) => (
  <g>
    <path d="M50 8 Q46 30 36 50 Q22 62 26 76 Q30 88 42 84 Q46 90 50 90 Q54 90 58 84 Q70 88 74 76 Q78 62 64 50 Q54 30 50 8 Z" fill={color} {...line} />
    <ellipse cx="41" cy="76" rx="5" ry="3.5" fill="#8a5a45" />
    <ellipse cx="59" cy="76" rx="5" ry="3.5" fill="#8a5a45" />
    <path d="M44 40 Q42 50 38 56" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
    <Cheeks x1={34} x2={66} y={66} r={4} />
    <path d="M84 30 Q78 36 84 42 Q90 48 84 54 M14 30 Q20 36 14 42 Q8 48 14 54" fill="none" stroke="#7ccf3f" strokeWidth="3" strokeLinecap="round" />
  </g>
);

export const tongueIcon = ({ color = "#f2c9a0" }: ArtProps) => (
  <g>
    <circle cx="50" cy="50" r="44" fill={color} {...line} />
    <Eyes x1={36} x2={64} y={32} r={4} />
    <Cheeks x1={24} x2={76} y={48} r={5} />
    <path d="M26 52 Q50 50 74 52 Q70 70 50 70 Q30 70 26 52 Z" fill="#8a2f3c" {...line} />
    <path d="M36 60 Q36 90 50 90 Q64 90 64 60 Z" fill="#ff7e9a" {...line} />
    <path d="M50 64 L50 80" stroke="#e0566f" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M42 68 Q42 74 44 78" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const handIcon = ({ color = "#f2c9a0" }: ArtProps) => (
  <g>
    <path
      d="M30 94 L30 60 L20 44 Q16 36 22 34 Q28 32 32 40 L36 48
         L36 18 Q36 12 41 12 Q46 12 46 18 L46 44
         L46 12 Q46 6 51 6 Q56 6 56 12 L56 44
         L56 16 Q56 10 61 10 Q66 10 66 16 L66 46
         L66 26 Q66 20 71 20 Q76 20 76 26 L76 64 Q76 82 66 94 Z"
      fill={color}
      {...line}
    />
    <path d="M46 44 L46 30 M56 44 L56 30 M66 46 L66 32" stroke="#d99b74" strokeWidth="2" strokeLinecap="round" />
    <path d="M40 66 Q52 74 64 66" fill="none" stroke="#d99b74" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M40 22 L40 36" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
  </g>
);

/* ---------- textures ---------- */

export const feather = ({ color = "#7fd3ff" }: ArtProps) => (
  <g transform="rotate(30 50 50)">
    <path
      d="M50 8 Q66 16 68 32 Q74 36 70 44 Q76 50 70 58 Q74 66 64 72 Q58 80 52 82 L48 82 Q42 80 36 72 Q26 66 30 58 Q24 50 30 44 Q26 36 32 32 Q34 16 50 8 Z"
      fill={color}
      {...line}
    />
    <path d="M38 30 L46 38 M34 44 L46 50 M34 58 L46 62 M62 30 L54 38 M66 44 L54 50 M66 58 L54 62" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
    <path d="M50 14 L50 96" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M50 82 L50 96" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    <path d="M30 22 Q24 28 28 34 M72 20 Q78 26 74 32" fill="none" stroke="#cfe9ff" strokeWidth="2" strokeLinecap="round" />
  </g>
);

export const sandpaper = ({ color = "#d8a85a" }: ArtProps) => (
  <g>
    <path d="M14 30 L72 30 L88 46 L88 84 L30 84 L14 68 Z" fill="#a06a3e" {...line} />
    <rect x="14" y="20" width="62" height="48" rx="3" fill={color} {...line} />
    {[
      [20, 26], [28, 32], [36, 25], [44, 30], [52, 26], [60, 33], [68, 27], [22, 40], [32, 44], [40, 38], [48, 46], [56, 40], [66, 44],
      [24, 54], [34, 58], [42, 52], [50, 60], [58, 54], [68, 58], [70, 36], [28, 62], [46, 64], [62, 64], [20, 48],
    ].map(([x, y], i) => (
      <path key={i} d={`M${x - 2.4} ${y + 2} L${x} ${y - 2.4} L${x + 2.4} ${y + 2} Z`} fill="#7a4e2d" />
    ))}
    {[[26, 36], [38, 50], [54, 34], [64, 50], [30, 50], [50, 52]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.4" fill="#fff4d0" />
    ))}
    <path d="M76 20 L92 36 L92 74 M76 68 L92 84" fill="none" {...thin} />
    <path d="M76 20 L92 36 L92 84 L76 68 Z" fill="#b8843f" {...thin} />
    <path d="M14 68 L30 84 L92 84 L76 68 Z" fill="#9b6a43" {...thin} />
  </g>
);

export const glassMarble = ({ color = "#3fb8f5" }: ArtProps) => (
  <g>
    <ellipse cx="50" cy="90" rx="26" ry="4" fill={INK} opacity="0.15" />
    <circle cx="50" cy="50" r="38" fill={color} {...line} />
    <path d="M22 60 Q36 40 50 50 Q64 60 78 40" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.5" />
    <path d="M26 44 Q40 64 56 56 Q70 50 76 60" fill="none" stroke="#ffd23f" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
    <ellipse cx="36" cy="30" rx="10" ry="6" transform="rotate(-35 36 30)" fill="#fff" opacity="0.85" />
    <circle cx="28" cy="42" r="3" fill="#fff" opacity="0.8" />
    <path d="M68 74 Q76 66 80 56" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
  </g>
);

export const rock = ({ color = "#9a96a8" }: ArtProps) => (
  <g>
    <path d="M10 86 L16 54 L32 32 L56 24 L78 36 L90 60 L90 86 Z" fill={color} {...line} />
    <path d="M32 32 L40 52 L16 54 M40 52 L62 50 L56 24 M62 50 L78 36 M62 50 L70 86 M40 52 L34 86" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" opacity="0.45" />
    <path d="M36 36 L52 30" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    {[[24, 70], [80, 70], [70, 44], [28, 46]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.8" fill="#6d6a7c" />
    ))}
    <path d="M6 86 L94 86" {...line} />
  </g>
);

export const pillow = ({ color = "#c7b8ff" }: ArtProps) => (
  <g>
    <path d="M10 22 Q30 32 50 26 Q70 32 90 22 Q80 50 90 80 Q70 70 50 76 Q30 70 10 80 Q20 50 10 22 Z" fill={color} {...line} />
    <path d="M20 32 Q34 38 50 34 Q66 38 80 32 Q74 52 80 70 Q66 64 50 68 Q34 64 20 70 Q26 52 20 32 Z" fill="#fff" opacity="0.28" />
    <path d="M10 22 Q22 30 30 40 M90 22 Q78 30 70 40 M10 80 Q22 72 30 62 M90 80 Q78 72 70 62" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
    <circle cx="50" cy="51" r="4" fill="#9a86f0" {...thin} />
    <path d="M42 46 Q46 50 46 51 M58 46 Q54 50 54 51 M42 56 Q46 52 46 51 M58 56 Q54 52 54 51" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.4" />
    <path d="M24 34 Q32 30 40 33" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
    <path d="M66 6 L76 6 L66 14 L76 14 M80 0 L86 0 L80 6 L86 6" fill="none" stroke="#9468f5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 4)" />
    <ellipse cx="50" cy="90" rx="34" ry="3.5" fill={INK} opacity="0.12" />
  </g>
);

export const icecube = ({ color = "#bfeaff" }: ArtProps) => (
  <g>
    <path d="M20 34 L50 22 L82 34 L82 74 L50 88 L20 74 Z" fill={color} {...line} />
    <path d="M20 34 L50 46 L82 34 M50 46 L50 88" fill="none" {...thin} />
    <path d="M20 34 L50 22 L82 34 L50 46 Z" fill="#e8f8ff" {...thin} />
    <path d="M28 46 L28 64 M34 44 L40 48" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />
    {/* snowflake = cold */}
    <g stroke="#3fb8f5" strokeWidth="2.5" strokeLinecap="round">
      <path d="M80 6 L80 22 M73 10 L87 18 M73 18 L87 10" />
    </g>
    <g stroke="#3fb8f5" strokeWidth="2" strokeLinecap="round">
      <path d="M12 8 L12 20 M7 11 L17 17 M7 17 L17 11" />
    </g>
    <path d="M62 60 Q64 56 68 58" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);

export const cocoa = ({ color = "#ff6b6b" }: ArtProps) => (
  <g>
    <path d="M30 26 Q22 18 30 10 Q38 2 32 -2 M50 26 Q42 18 50 10 Q58 2 52 -2 M70 26 Q62 18 70 10" fill="none" stroke="#b9b2c9" strokeWidth="4" strokeLinecap="round" transform="translate(0 6)" />
    <path d="M74 44 Q92 44 92 60 Q92 76 72 76" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
    <path d="M74 44 Q92 44 92 60 Q92 76 72 76" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <path d="M14 38 L80 38 L74 84 Q72 92 62 92 L32 92 Q22 92 20 84 Z" fill={color} {...line} />
    <ellipse cx="47" cy="38" rx="33" ry="7" fill="#7a4e2d" {...line} />
    <rect x="34" y="31" width="10" height="9" rx="2.5" fill="#fff" {...thin} transform="rotate(-12 39 35)" />
    <path d="M47 70 Q38 62 42 57 Q46 54 47 59 Q48 54 52 57 Q56 62 47 70 Z" fill="#fff" opacity="0.85" />
    <path d="M26 50 L30 80" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const lemonSour = ({ color = "#ffe14d" }: ArtProps) => (
  <g>
    <circle cx="50" cy="52" r="40" fill={color} {...line} />
    <circle cx="50" cy="52" r="32" fill="#fff6b8" {...thin} />
    {Array.from({ length: 8 }).map((_, i) => {
      const a1 = (i / 8) * Math.PI * 2 + 0.12;
      const a2 = ((i + 1) / 8) * Math.PI * 2 - 0.12;
      return (
        <path
          key={i}
          d={`M${r2(50 + Math.cos(a1) * 5)} ${r2(52 + Math.sin(a1) * 5)} L${r2(50 + Math.cos(a1) * 28)} ${r2(52 + Math.sin(a1) * 28)} Q${r2(50 + Math.cos((a1 + a2) / 2) * 31)} ${r2(52 + Math.sin((a1 + a2) / 2) * 31)} ${r2(50 + Math.cos(a2) * 28)} ${r2(52 + Math.sin(a2) * 28)} Z`}
          fill="#ffd21f"
          stroke="#f0b400"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      );
    })}
    {[[40, 40], [62, 44], [56, 64], [38, 60]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx="1.6" ry="2.6" fill="#fff" opacity="0.8" />
    ))}
    <circle cx="50" cy="52" r="40" fill="none" {...line} />
  </g>
);

export const candySweet = ({ color = "#ff5fa2" }: ArtProps) => (
  <g>
    <rect x="46" y="58" width="8" height="38" rx="4" fill="#fff" {...line} />
    <circle cx="50" cy="38" r="32" fill={color} {...line} />
    <path
      d="M50 38 Q50 30 58 32 Q66 36 62 46 Q56 56 44 52 Q32 46 36 32 Q42 18 58 20 Q74 24 76 40"
      fill="none"
      stroke="#fff"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path d="M28 26 Q32 18 40 14" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
    <path d="M40 64 Q50 72 60 64 L62 70 Q50 78 38 70 Z" fill="#7fd3ff" {...thin} />
  </g>
);

export const saltShaker = ({ color = "#7fd3ff" }: ArtProps) => (
  <g>
    <path d="M30 32 Q30 12 50 12 Q70 12 70 32 Z" fill="#c9ced9" {...line} />
    {[[42, 20], [50, 18], [58, 20], [46, 26], [54, 26]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.8" fill={INK} />
    ))}
    <path d="M28 32 L72 32 L76 86 Q76 92 70 92 L30 92 Q24 92 24 86 Z" fill="#f4f8ff" {...line} />
    <path d="M28 54 L72 54 L74 86 Q74 90 70 90 L30 90 Q26 90 26 86 Z" fill="#fff" />
    <rect x="34" y="46" width="32" height="22" rx="5" fill={color} {...thin} />
    <path d="M38 52 L62 52 M38 57 L62 57 M38 62 L62 62" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M28 32 L72 32 L76 86 Q76 92 70 92 L30 92 Q24 92 24 86 Z" fill="none" {...line} />
    <path d="M32 40 L32 82" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
    {[[80, 8], [86, 16], [76, 18], [88, 4], [92, 24]].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width="3" height="3" fill="#fff" stroke={INK} strokeWidth="1" />
    ))}
  </g>
);

export const perfume = ({ color = "#ff9ec7" }: ArtProps) => (
  <g>
    <rect x="44" y="30" width="12" height="10" fill="#e0a800" {...thin} />
    <path d="M56 34 L64 30" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="68" cy="28" r="6" fill="#ff7eb6" {...thin} />
    <rect x="46" y="22" width="8" height="10" rx="2" fill="#ffd23f" {...thin} />
    <path d="M30 40 L70 40 Q80 40 80 52 L80 82 Q80 92 70 92 L30 92 Q20 92 20 82 L20 52 Q20 40 30 40 Z" fill={color} {...line} />
    <path d="M28 50 L28 80" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
    {Array.from({ length: 5 }).map((_, i) => {
      const a = (i / 5) * Math.PI * 2;
      return <circle key={i} cx={r2(52 + Math.cos(a) * 7)} cy={r2(66 + Math.sin(a) * 7)} r="5" fill="#fff" {...thin} />;
    })}
    <circle cx="52" cy="66" r="4" fill="#ffd23f" {...thin} />
    {/* sweet smell drifting out */}
    <path d="M76 22 Q84 18 82 10 M84 30 Q92 28 92 20" fill="none" stroke="#ff7eb6" strokeWidth="2.5" strokeLinecap="round" />
    <path d={"M18 18 Q14 12 18 10 Q22 10 22 14 Q22 10 26 10 Q30 12 26 18 L22 22 Z"} fill="#ff7eb6" {...thin} />
    <path d={"M30 8 Q28 4 30 3 Q32 3 32 5 Q32 3 34 3 Q36 4 34 8 L32 10 Z"} fill="#ff7eb6" />
  </g>
);

export const garbageSmell = ({ color = "#7ccf3f" }: ArtProps) => (
  <g>
    <path d="M24 40 L76 40 L70 92 L30 92 Z" fill={color} {...line} />
    <path d="M38 50 L40 84 M50 50 L50 84 M62 50 L60 84" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    <path d="M30 40 Q26 32 34 30 L42 34 Q46 28 54 32 L62 30 Q72 30 70 40 Z" fill="#b8a06a" {...thin} />
    <path d="M52 30 Q56 22 62 26" fill="none" stroke="#ffd23f" strokeWidth="3" strokeLinecap="round" />
    <rect x="18" y="36" width="64" height="8" rx="3" fill="#5aa832" {...line} />
    <rect x="44" y="30" width="12" height="6" rx="2" fill="#5aa832" {...thin} />
    {/* stink lines */}
    <path d="M28 26 Q22 20 28 14 Q34 8 28 2" fill="none" stroke="#8fa04a" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M50 22 Q44 16 50 10 Q56 4 50 -2" fill="none" stroke="#8fa04a" strokeWidth="3.5" strokeLinecap="round" transform="translate(0 4)" />
    <path d="M74 26 Q68 20 74 14 Q80 8 74 2" fill="none" stroke="#8fa04a" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="86" cy="22" r="3" fill="none" stroke="#8fa04a" strokeWidth="2" />
    <circle cx="14" cy="30" r="2.5" fill="none" stroke="#8fa04a" strokeWidth="2" />
  </g>
);

export const bellSound = ({ color = "#ffc727" }: ArtProps) => (
  <g>
    <g transform="rotate(-15 50 50)">
      <path d="M45 18 Q45 11 50 11 Q55 11 55 18" fill="none" {...line} />
      <path d="M50 18 Q30 18 30 44 Q30 62 20 70 L80 70 Q70 62 70 44 Q70 18 50 18 Z" fill={color} {...line} />
      <rect x="16" y="68" width="68" height="7" rx="3.5" fill={color} {...line} />
      <circle cx="50" cy="81" r="6" fill="#e0a800" {...line} />
      <path d="M39 32 Q37 44 39 56" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
    </g>
    <path d="M84 30 Q90 40 86 52 M90 20 Q100 38 94 60" fill="none" stroke="#9468f5" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M14 46 Q8 56 12 68 M7 38 Q-2 58 6 78" fill="none" stroke="#9468f5" strokeWidth="3.5" strokeLinecap="round" />
  </g>
);

/* ---------- friendly organs ---------- */

export const brain = ({ color = "#ffb3c7" }: ArtProps) => (
  <g>
    <path
      d="M50 16 Q40 8 30 14 Q16 14 16 28 Q6 36 10 50 Q6 64 18 72 Q22 86 38 84 Q46 90 50 84 Q54 90 62 84 Q78 86 82 72 Q94 64 90 50 Q94 36 84 28 Q84 14 70 14 Q60 8 50 16 Z"
      fill={color}
      {...line}
    />
    <path d="M50 16 L50 84" stroke={INK} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
    <path d="M24 28 Q34 30 34 40 M18 52 Q28 48 36 54 M30 70 Q34 62 42 64 M76 28 Q66 30 66 40 M82 52 Q72 48 64 54 M70 70 Q66 62 58 64" fill="none" stroke="#e57f9e" strokeWidth="3" strokeLinecap="round" />
    <path d="M28 22 Q34 18 40 20" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    <Eyes x1={40} x2={60} y={46} r={3.2} />
    <Cheeks x1={32} x2={68} y={56} r={3.8} />
    <Smile cx={50} y={56} w={8} />
  </g>
);

export const heartOrgan = ({ color = "#ff6b81" }: ArtProps) => (
  <g>
    <path d="M38 22 L36 8 M50 20 L52 6 M62 22 L68 10" stroke="#ff9eb0" strokeWidth="7" strokeLinecap="round" />
    <path d="M50 92 Q14 70 14 42 Q14 22 32 20 Q44 20 50 30 Q56 20 68 20 Q86 22 86 42 Q86 70 50 92 Z" fill={color} {...line} />
    <path d="M24 38 Q26 28 34 28" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
    <Eyes x1={40} x2={60} y={48} r={3.4} />
    <Cheeks x1={30} x2={70} y={58} r={4} />
    <Smile cx={50} y={59} w={9} />
    <path d="M8 22 L12 28 M4 34 L10 34 M92 22 L88 28 M96 34 L90 34" stroke="#ff6b81" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);

export const lungs = ({ color = "#ff9eb5" }: ArtProps) => (
  <g>
    <path d="M50 8 L50 36 M50 36 Q44 40 40 46 M50 36 Q56 40 60 46" fill="none" stroke="#bfe4ff" strokeWidth="8" strokeLinecap="round" />
    <path d="M50 8 L50 36 M50 36 Q44 40 40 46 M50 36 Q56 40 60 46" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
    <path d="M42 30 Q22 22 14 46 Q8 70 14 84 Q22 92 34 88 Q44 84 44 72 L44 46 Q44 36 42 30 Z" fill={color} {...line} />
    <path d="M58 30 Q78 22 86 46 Q92 70 86 84 Q78 92 66 88 Q56 84 56 72 L56 46 Q56 36 58 30 Z" fill={color} {...line} />
    <path d="M20 50 Q22 40 28 36 M80 50 Q78 40 72 36" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
    <Eyes x1={26} x2={36} y={60} r={2.4} />
    <Eyes x1={64} x2={74} y={60} r={2.4} />
    <Smile cx={31} y={68} w={6} />
    <Smile cx={69} y={68} w={6} />
    <Cheeks x1={22} x2={78} y={68} r={3} />
  </g>
);

export const stomach = ({ color = "#ffb38a" }: ArtProps) => (
  <g>
    <path d="M30 8 L30 22 Q30 28 36 32" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
    <path d="M30 8 L30 22 Q30 28 36 32" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <path d="M76 76 Q80 88 70 92" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
    <path d="M76 76 Q80 88 70 92" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <path d="M34 26 Q50 24 56 34 Q62 44 76 40 Q92 40 90 60 Q88 84 64 84 Q40 84 26 70 Q12 56 18 40 Q22 28 34 26 Z" fill={color} {...line} />
    <path d="M26 42 Q28 34 36 32" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
    <Eyes x1={46} x2={64} y={56} r={3.2} />
    <Cheeks x1={38} x2={72} y={65} r={3.8} />
    <Smile cx={55} y={66} w={9} />
  </g>
);

export const bone = ({ color = "#fff6e0" }: ArtProps) => (
  <g transform="rotate(-30 50 50)">
    <path
      d="M24 40 Q14 28 8 38 Q2 44 10 50 Q2 56 8 62 Q14 72 24 60 L76 60 Q86 72 92 62 Q98 56 90 50 Q98 44 92 38 Q86 28 76 40 Z"
      fill={color}
      {...line}
    />
    <path d="M28 46 L70 46" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    <Eyes x1={43} x2={57} y={50} r={2.6} />
    <Smile cx={50} y={54} w={6} />
    <Cheeks x1={37} x2={63} y={55} r={3} />
  </g>
);

export const muscle = ({ color = "#f2c9a0" }: ArtProps) => (
  <g>
    {/* flexing arm: upper arm along the bottom, forearm up, fist on top, big bicep bump */}
    <path
      d="M6 92 L6 62 Q6 54 16 52 Q20 28 42 28 Q60 28 64 46 L64 34 Q56 32 56 22 Q56 8 72 8 Q90 8 92 22 Q94 32 90 40 L90 74 Q90 92 70 92 Z"
      fill={color}
      {...line}
    />
    <path d="M18 54 Q40 60 64 50" fill="none" stroke="#d99b74" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M64 34 Q76 38 90 38" fill="none" {...thin} />
    <path d="M66 14 Q68 22 66 28 M76 12 Q78 20 76 28" fill="none" stroke="#d99b74" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M24 44 Q30 34 42 34" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" opacity="0.75" />
    {/* strength sparkles */}
    <path d="M26 10 L26 24 M19 17 L33 17" stroke="#ffc727" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M44 16 L44 24 M40 20 L48 20" stroke="#ffc727" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M10 30 L14 36 M4 42 L10 42" stroke="#ffc727" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);
