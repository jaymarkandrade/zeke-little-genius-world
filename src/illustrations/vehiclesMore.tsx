import { line, thin, INK, type ArtProps } from "./kit";

/* ---------- local helpers (not exported, so they don't appear as art) ---------- */

const WIN = "#cdeeff";
const HUB = "#d9d4e3";

/** Dark tyre with light grey hub. */
const Wheel = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={INK} {...thin} />
    <circle cx={cx} cy={cy} r={r * 0.4} fill={HUB} />
  </g>
);

/** Short wavy water band; crest line at y. */
const Water = ({ y = 82 }: { y?: number }) => (
  <path
    d={`M6 ${y} q5.5 -4 11 0 t11 0 t11 0 t11 0 t11 0 t11 0 t11 0 t11 0 L94 ${y + 8} Q94 ${y + 11} 91 ${y + 11} L9 ${y + 11} Q6 ${y + 11} 6 ${y + 8} Z`}
    fill="#7fd3ff"
    {...thin}
  />
);

/** Small rail line: wooden sleepers + steel rail, rail top at y 86. */
const Rails = () => (
  <g>
    {[8, 18, 28, 38, 48, 58, 68, 78, 88].map((x) => (
      <rect key={x} x={x - 3} y={87} width={6} height={6} rx={1} fill="#a9744a" {...thin} />
    ))}
    <rect x="4" y="85.5" width="92" height="3.5" rx="1.5" fill="#9aa0ad" {...thin} />
  </g>
);

/** Smoke / cloud puff. */
const Puff = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => (
  <circle cx={cx} cy={cy} r={r} fill="#f1eef6" {...thin} />
);

/** Rounded square scene tile background. */
const Tile = ({ fill }: { fill: string }) => <rect x="5" y="5" width="90" height="90" rx="12" fill={fill} {...line} />;

/* ================================ AIR ================================ */

export const airplane = ({ color = "#4da3ff" }: ArtProps) => (
  <g>
    <path d="M16 44 L10 18 Q10 14 15 16 L36 42 Z" fill={color} {...line} />
    <path d="M10 48 Q10 38 22 38 L72 38 Q94 38 94 50 Q94 62 74 62 L24 62 Q10 62 10 48 Z" fill={color} {...line} />
    <ellipse cx="22" cy="54" rx="12" ry="4" fill={color} {...thin} />
    <path d="M78 42 Q88 42 91 48 L78 48 Z" fill={WIN} {...thin} />
    {[34, 46, 58].map((x) => (
      <circle key={x} cx={x} cy={48} r={3.5} fill={WIN} {...thin} />
    ))}
    <path d="M42 54 L62 54 L46 82 Q44 84 40 82 L36 56 Z" fill={color} {...line} />
    <path d="M14 56 L90 56" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.7" />
  </g>
);

export const passengerPlane = ({ color = "#f2f5fa" }: ArtProps) => (
  <g>
    <path d="M12 42 L6 14 Q6 10 11 12 L32 40 Z" fill="#ff5a5f" {...line} />
    <path d="M5 47 Q5 40 14 40 L80 40 Q96 40 96 48 Q96 56 82 56 L14 56 Q5 56 5 47 Z" fill={color} {...line} />
    <path d="M9 52 L91 52" fill="none" stroke="#4da3ff" strokeWidth="3" />
    <path d="M84 43 Q92 43 94 47 L84 47 Z" fill={WIN} {...thin} />
    {[18, 23, 28, 33, 38, 43, 48, 53, 58, 63, 68, 73].map((x) => (
      <circle key={x} cx={x} cy={46} r={1.8} fill={WIN} stroke={INK} strokeWidth="1.2" />
    ))}
    <rect x="77" y="42" width="4.5" height="9" rx="1.5" fill="none" {...thin} />
    <path d="M34 53 L58 53 L40 80 L30 80 Z" fill={color} {...line} />
    <rect x="38" y="60" width="16" height="7" rx="3.5" fill={HUB} {...thin} />
    <ellipse cx="54" cy="63.5" rx="1.5" ry="3" fill={INK} />
  </g>
);

export const cargoPlane = ({ color = "#8fa6c9" }: ArtProps) => (
  <g>
    <path d="M18 40 L12 10 Q12 6 17 8 L36 36 Z" fill={color} {...line} />
    <path d="M6 40 L4 30 L22 30 L22 40 Z" fill={color} {...thin} />
    <path d="M6 52 Q6 32 30 30 L68 30 Q95 30 95 54 Q95 78 70 78 L32 78 Q12 78 6 52 Z" fill={color} {...line} />
    <path d="M80 36 Q90 40 92 48 L80 48 Z" fill={WIN} {...thin} />
    <path d="M10 46 Q12 66 26 74 L26 46 Z" fill="none" {...thin} />
    <path d="M14 70 Q40 76 88 68" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.6" />
    <rect x="34" y="78" width="12" height="7" rx="3" fill={INK} />
    <rect x="58" y="78" width="12" height="7" rx="3" fill={INK} />
    <path d="M34 36 L62 36 L50 60 L40 60 Z" fill={color} {...line} />
    <rect x="34" y="50" width="20" height="9" rx="4.5" fill={HUB} {...thin} />
    <ellipse cx="54" cy="54.5" rx="1.5" ry="3.5" fill={INK} />
  </g>
);

export const helicopter = ({ color = "#ff5a5f" }: ArtProps) => (
  <g>
    <path d="M44 42 L12 44 L12 50 L44 56 Z" fill={color} {...line} />
    <path d="M6 34 L12 34 L16 50 L8 50 Z" fill={color} {...thin} />
    <circle cx="12" cy="46" r="7" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="3 2" />
    <path d="M42 40 Q42 30 56 30 L66 30 Q88 30 90 52 Q90 68 70 68 L50 68 Q42 68 42 58 Z" fill={color} {...line} />
    <path d="M68 34 Q84 36 86 52 L68 52 Z" fill={WIN} {...thin} />
    <rect x="50" y="36" width="12" height="13" rx="3" fill={WIN} {...thin} />
    <rect x="58" y="21" width="7" height="9" fill="#55506a" {...thin} />
    <rect x="26" y="16" width="70" height="5" rx="2.5" fill="#55506a" {...thin} />
    <circle cx="61.5" cy="18.5" r="3.5" fill={HUB} {...thin} />
    <path d="M52 68 L50 80 M76 68 L78 80" fill="none" {...line} />
    <path d="M40 80 L84 80 Q90 80 92 74" fill="none" {...line} />
  </g>
);

export const hotAirBalloon = ({ color = "#ff5a5f" }: ArtProps) => (
  <g>
    <path d="M42 70 L40 80 M58 70 L60 80" fill="none" {...thin} />
    <path d="M50 6 Q86 6 86 38 Q86 56 60 70 L40 70 Q14 56 14 38 Q14 6 50 6 Z" fill={color} {...line} />
    <path d="M50 6 Q32 30 42 70 L58 70 Q68 30 50 6 Z" fill="#ffd23f" {...thin} />
    <path d="M50 6 Q20 26 30 62 M50 6 Q80 26 70 62" fill="none" {...thin} />
    <path d="M24 26 Q28 16 38 12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
    <rect x="40" y="68" width="20" height="4" rx="2" fill="#c98a4b" {...thin} />
    <path d="M38 80 L62 80 L60 94 L40 94 Z" fill="#c98a4b" {...line} />
    <path d="M39 86 L61 86 M46 80 L46 94 M54 80 L54 94" fill="none" stroke="#8a5a2e" strokeWidth="1.5" />
  </g>
);

export const glider = ({ color = "#ffd23f" }: ArtProps) => (
  <g>
    <path d="M52 48 L92 22 Q96 22 95 27 L60 52 Z" fill={color} {...line} />
    <path d="M16 52 L10 30 Q10 26 15 28 L28 50 Z" fill={color} {...line} />
    <path d="M10 52 Q26 46 58 46 Q86 46 94 54 Q86 62 58 61 L24 58 Q10 57 10 52 Z" fill={color} {...line} />
    <path d="M58 47 Q70 38 84 50 Z" fill={WIN} {...thin} />
    <path d="M44 55 L56 55 L14 86 Q8 88 8 83 Z" fill={color} {...line} />
    <path d="M14 56 Q50 60 88 56" fill="none" stroke="#ff5a5f" strokeWidth="2.5" />
    <path d="M62 72 L80 72 M70 80 L92 80 M66 88 L80 88" fill="none" stroke="#9fd4ff" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);

export const seaplane = ({ color = "#ff8c42" }: ArtProps) => (
  <g>
    <path d="M42 58 L36 74 M64 58 L68 74" fill="none" {...line} />
    <path d="M22 44 L16 22 Q16 18 21 20 L36 42 Z" fill={color} {...line} />
    <path d="M18 48 Q18 40 28 40 L70 40 Q84 40 86 50 Q84 60 70 60 L28 60 Q18 60 18 48 Z" fill={color} {...line} />
    <path d="M58 43 L70 43 Q76 44 79 49 L58 49 Z" fill={WIN} {...thin} />
    <rect x="34" y="33" width="30" height="7" rx="3.5" fill={color} {...line} />
    <ellipse cx="91" cy="50" rx="3" ry="13" fill={HUB} {...thin} />
    <circle cx="87" cy="50" r="3.5" fill="#ffd23f" {...thin} />
    <path d="M24 72 L74 72 Q86 72 88 77 Q84 81 74 81 L28 81 Q24 81 24 77 Z" fill="#f4f4fa" {...line} />
    <Water y={84} />
  </g>
);

export const fighterJet = ({ color = "#97a6b8" }: ArtProps) => (
  <g>
    <path d="M20 46 L18 24 L24 24 L36 46 Z" fill="#7d8ba0" {...thin} />
    <path d="M12 46 L8 20 L16 20 L30 46 Z" fill={color} {...line} />
    <path d="M12 45 Q3 50 12 55 Z" fill="#ff9f1c" {...thin} />
    <path d="M12 44 L60 42 Q80 44 97 50 Q80 55 60 57 L12 57 Z" fill={color} {...line} />
    <path d="M60 43 Q68 33 84 46 Z" fill={WIN} {...thin} />
    <path d="M22 54 L64 54 L22 76 Z" fill={color} {...line} />
    <circle cx="34" cy="61" r="3.2" fill="#ff5a5f" {...thin} />
    <path d="M50 50 L58 50" fill="none" {...thin} />
  </g>
);

export const privateJet = ({ color = "#7c6cf0" }: ArtProps) => (
  <g>
    <path d="M20 44 L12 22 L22 22 L34 44 Z" fill={color} {...line} />
    <rect x="5" y="17" width="24" height="6" rx="3" fill={color} {...line} />
    <path d="M14 49 Q14 42 22 42 L66 42 Q84 42 97 50 Q84 57 68 57 L22 57 Q14 57 14 49 Z" fill={color} {...line} />
    <path d="M16 53 Q56 55 92 51" fill="none" stroke="#ffd23f" strokeWidth="2.5" />
    <ellipse cx="34" cy="38" rx="11" ry="5" fill={HUB} {...line} />
    <ellipse cx="44" cy="38" rx="1.5" ry="3" fill={INK} />
    {[52, 60, 68].map((x) => (
      <ellipse key={x} cx={x} cy={48} rx={2.5} ry={3} fill={WIN} {...thin} />
    ))}
    <path d="M76 45 Q85 45 89 49 L76 49 Z" fill={WIN} {...thin} />
    <path d="M50 54 L64 54 L52 70 L46 70 L44 64 Z" fill={color} {...line} />
  </g>
);

export const spaceShuttle = ({ color = "#f4f4fa" }: ArtProps) => (
  <g>
    {[[20, 16], [60, 14], [86, 26], [40, 86], [80, 84]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y - 4} L${x + 1.2} ${y - 1.2} L${x + 4} ${y} L${x + 1.2} ${y + 1.2} L${x} ${y + 4} L${x - 1.2} ${y + 1.2} L${x - 4} ${y} L${x - 1.2} ${y - 1.2} Z`} fill="#ffd23f" />
    ))}
    <path d="M10 44 Q2 50 10 56 Z" fill="#ff9f1c" {...thin} />
    <rect x="8" y="43" width="6" height="14" rx="2" fill="#7d8ba0" {...thin} />
    <path d="M14 42 L12 20 L20 20 L36 42 Z" fill={color} {...line} />
    <path d="M14 42 L64 40 Q86 40 96 50 Q86 60 64 60 L14 60 Z" fill={color} {...line} />
    <path d="M86 43 Q93 46 96 50 Q93 54 86 57 Q90 50 86 43 Z" fill={INK} />
    <path d="M70 43 L80 43 L83 47 L70 47 Z" fill={WIN} {...thin} />
    <path d="M18 46 L62 46" fill="none" {...thin} />
    <path d="M24 57 L66 57 L32 76 L16 76 Z" fill={color} {...line} />
    <path d="M66 57 L32 76 L26 76 L60 57 Z" fill={INK} />
  </g>
);

export const rocket = ({ color = "#ff5a5f" }: ArtProps) => (
  <g>
    <path d="M40 76 Q50 98 60 76 Z" fill="#ff9f1c" {...thin} />
    <path d="M45 76 Q50 89 55 76 Z" fill="#ffd23f" />
    <path d="M34 54 L18 72 L20 82 L36 72 Z" fill="#4da3ff" {...line} />
    <path d="M66 54 L82 72 L80 82 L64 72 Z" fill="#4da3ff" {...line} />
    <path d="M40 70 L60 70 L62 77 L38 77 Z" fill="#7d8ba0" {...thin} />
    <path d="M35 30 L65 30 Q70 50 65 72 L35 72 Q30 50 35 30 Z" fill={color} {...line} />
    <path d="M50 6 Q62 14 65 30 L35 30 Q38 14 50 6 Z" fill="#f4f4fa" {...line} />
    <circle cx="50" cy="46" r="8" fill={WIN} {...line} />
    <path d="M46 43 Q48 40 51 40" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="47" y="60" width="6" height="22" rx="3" fill="#4da3ff" {...line} />
  </g>
);

/* ================================ WATER ================================ */

export const boat = ({ color = "#ff5a5f" }: ArtProps) => (
  <g>
    <rect x="6" y="56" width="9" height="20" rx="2" fill="#55506a" {...thin} />
    <path d="M44 64 L50 48 L70 48 L74 64 Z" fill="#fff" {...line} />
    <path d="M53 52 L66 52 L68 60 L51 60 Z" fill={WIN} {...thin} />
    <path d="M12 64 L92 60 Q86 82 70 88 L22 88 Q14 82 12 64 Z" fill={color} {...line} />
    <path d="M14 70 L88 67" fill="none" stroke="#fff" strokeWidth="3" />
    <Water />
  </g>
);

export const sailboat = ({ color = "#4da3ff" }: ArtProps) => (
  <g>
    <path d="M50 66 L50 8" fill="none" {...line} />
    <path d="M50 8 L62 11 L50 15 Z" fill="#ff5a5f" {...thin} />
    <path d="M54 16 Q76 38 86 62 L54 62 Z" fill="#fff" {...line} />
    <path d="M46 20 L46 62 L18 62 Q30 40 46 20 Z" fill="#ffd23f" {...line} />
    <path d="M10 66 L90 66 Q82 86 66 88 L30 88 Q16 86 10 66 Z" fill={color} {...line} />
    <path d="M14 72 L86 72" fill="none" stroke="#fff" strokeWidth="3" />
    <Water />
  </g>
);

export const speedboat = ({ color = "#ff3b5c" }: ArtProps) => (
  <g>
    <path d="M52 58 Q56 46 68 44 L70 58 Z" fill={WIN} {...line} />
    <path d="M10 58 L68 57 Q88 57 97 50 Q92 74 72 80 L14 80 Q10 76 10 58 Z" fill={color} {...line} />
    <path d="M12 70 L86 64" fill="none" stroke="#fff" strokeWidth="4" />
    <path d="M12 66 L86 60" fill="none" stroke="#ffd23f" strokeWidth="2.5" />
    <path d="M8 76 Q2 70 6 62 M8 64 Q4 58 8 52" fill="none" stroke="#7fd3ff" strokeWidth="3" strokeLinecap="round" />
    <path d="M22 50 L34 50 M14 44 L30 44" fill="none" stroke="#9fd4ff" strokeWidth="2.5" strokeLinecap="round" />
    <Water />
  </g>
);

export const fishingBoat = ({ color = "#3ba7ff" }: ArtProps) => (
  <g>
    <path d="M28 62 L28 18" fill="none" {...line} />
    <path d="M28 20 L10 34" fill="none" {...line} />
    <path d="M10 34 Q2 52 14 60 Q24 52 10 34 Z" fill="#e8f3d0" {...thin} />
    <path d="M7 44 L19 50 M6 52 L18 44 M10 40 L12 58" fill="none" stroke={INK} strokeWidth="1.2" />
    <path d="M8 52 Q12 48 16 52 Q12 56 8 52 Z M16 52 L19 49 L19 55 Z" fill="#ff8c42" {...thin} />
    <path d="M50 62 L50 38 L76 38 L76 62 Z" fill="#fff" {...line} />
    <path d="M46 38 L80 38 L78 32 L48 32 Z" fill="#ff5a5f" {...line} />
    <rect x="55" y="42" width="16" height="9" rx="2" fill={WIN} {...thin} />
    <circle cx="40" cy="54" r="5" fill="#ff5a5f" {...thin} />
    <circle cx="40" cy="54" r="2.2" fill="#fff" />
    <path d="M8 62 L92 58 Q86 84 70 88 L22 88 Q12 84 8 62 Z" fill={color} {...line} />
    <path d="M10 68 L90 65" fill="none" stroke="#ffd23f" strokeWidth="3" />
    <Water />
  </g>
);

export const ship = ({ color = "#3d6fd1" }: ArtProps) => (
  <g>
    <Puff cx={58} cy={14} r={5} />
    <Puff cx={68} cy={10} r={4} />
    <path d="M42 44 L42 20 L58 20 L58 44 Z" fill="#ff5a5f" {...line} />
    <rect x="42" y="20" width="16" height="5" fill={INK} />
    <rect x="24" y="42" width="50" height="14" rx="2" fill="#fff" {...line} />
    {[30, 40, 50, 60].map((x) => (
      <rect key={x} x={x} y={46} width={6} height={5} rx={1} fill={WIN} {...thin} />
    ))}
    <path d="M5 56 L95 52 Q90 84 80 88 L18 88 Q10 84 5 56 Z" fill={color} {...line} />
    {[22, 36, 50, 64, 78].map((x) => (
      <circle key={x} cx={x} cy={66} r={3.5} fill={WIN} {...thin} />
    ))}
    <path d="M8 74 L91 72" fill="none" stroke="#ff5a5f" strokeWidth="3.5" />
    <Water />
  </g>
);

export const cruiseShip = ({ color = "#f4f6fb" }: ArtProps) => (
  <g>
    <path d="M44 24 L46 10 L60 10 L60 24 Z" fill="#4da3ff" {...line} />
    <rect x="45.5" y="14" width="14.5" height="3.5" fill="#ff5a5f" />
    <rect x="32" y="22" width="40" height="10" rx="2" fill={color} {...line} />
    <rect x="22" y="31" width="60" height="11" rx="2" fill={color} {...line} />
    <rect x="12" y="41" width="78" height="12" rx="2" fill={color} {...line} />
    {[36, 42, 48, 54, 60, 66].map((x) => (
      <rect key={"a" + x} x={x} y={25} width={4} height={4} rx={1} fill={WIN} />
    ))}
    {[26, 32, 38, 44, 50, 56, 62, 68, 74].map((x) => (
      <rect key={"b" + x} x={x} y={34} width={4} height={5} rx={1} fill={WIN} />
    ))}
    {[16, 22, 28, 34, 40, 46, 52, 58, 64, 70, 76, 82].map((x) => (
      <rect key={"c" + x} x={x} y={44} width={4} height={6} rx={1} fill={WIN} />
    ))}
    <path d="M4 52 L96 48 Q92 84 82 88 L14 88 Q6 84 4 52 Z" fill={color} {...line} />
    {[16, 26, 36, 46, 56, 66, 76, 86].map((x) => (
      <circle key={x} cx={x} cy={62} r={2.5} fill={WIN} {...thin} />
    ))}
    <path d="M6 72 L92 70" fill="none" stroke="#2f6fe0" strokeWidth="5" />
    <Water />
  </g>
);

export const cargoShip = ({ color = "#d94f3d" }: ArtProps) => (
  <g>
    <rect x="14" y="20" width="7" height="10" fill="#ffd23f" {...thin} />
    <rect x="8" y="28" width="20" height="30" rx="2" fill="#fff" {...line} />
    <rect x="11" y="32" width="14" height="6" rx="1" fill={WIN} {...thin} />
    <rect x="11" y="42" width="14" height="5" rx="1" fill={WIN} {...thin} />
    {[
      [32, 48, "#4da3ff"], [46, 48, "#ffd23f"], [60, 48, "#5fc24a"], [74, 48, "#ff8c42"],
      [32, 38, "#5fc24a"], [46, 38, "#ff8c42"], [60, 38, "#4da3ff"],
      [39, 28, "#ffd23f"], [53, 28, "#ff5a5f"],
    ].map(([x, y, c], i) => (
      <g key={i}>
        <rect x={x as number} y={y as number} width="14" height="10" fill={c as string} {...thin} />
        <path d={`M${(x as number) + 4.5} ${(y as number) + 2} L${(x as number) + 4.5} ${(y as number) + 8} M${(x as number) + 9.5} ${(y as number) + 2} L${(x as number) + 9.5} ${(y as number) + 8}`} stroke={INK} strokeWidth="1" opacity="0.5" />
      </g>
    ))}
    <path d="M4 58 L96 52 Q92 84 82 88 L14 88 Q6 84 4 58 Z" fill={color} {...line} />
    <path d="M6 70 L92 66" fill="none" stroke="#fff" strokeWidth="3" />
    <Water />
  </g>
);

export const ferry = ({ color = "#ffb627" }: ArtProps) => (
  <g>
    <rect x="40" y="20" width="20" height="12" rx="2" fill="#fff" {...line} />
    <rect x="43" y="23" width="14" height="5" rx="1" fill={WIN} {...thin} />
    <rect x="16" y="31" width="68" height="14" rx="3" fill="#fff" {...line} />
    {[21, 30, 39, 48, 57, 66, 75].map((x) => (
      <rect key={x} x={x} y={34} width={6} height={7} rx={1.5} fill={WIN} {...thin} />
    ))}
    <rect x="10" y="44" width="80" height="22" rx="2" fill={color} {...line} />
    <rect x="16" y="48" width="68" height="16" rx="2" fill="#55506a" {...thin} />
    <path d="M20 62 L20 56 Q21 52 26 52 L30 52 Q34 52 36 56 L38 62 Z" fill="#ff5a5f" {...thin} />
    <circle cx="24" cy="62" r="2.5" fill={INK} />
    <circle cx="34" cy="62" r="2.5" fill={INK} />
    <path d="M46 62 L46 56 Q47 52 52 52 L56 52 Q60 52 62 56 L64 62 Z" fill="#5fc24a" {...thin} />
    <circle cx="50" cy="62" r="2.5" fill={INK} />
    <circle cx="60" cy="62" r="2.5" fill={INK} />
    <path d="M68 62 L68 54 L80 54 L80 62 Z" fill="#4da3ff" {...thin} />
    <circle cx="71" cy="62" r="2.5" fill={INK} />
    <circle cx="78" cy="62" r="2.5" fill={INK} />
    <path d="M4 64 L96 64 Q92 84 80 88 L20 88 Q8 84 4 64 Z" fill={color} {...line} />
    <path d="M8 72 L92 72" fill="none" stroke="#fff" strokeWidth="3" />
    <Water />
  </g>
);

export const submarine = ({ color = "#ffd23f" }: ArtProps) => (
  <g>
    <path
      d="M6 24 q5.5 -4 11 0 t11 0 t11 0 t11 0 t11 0 t11 0 t11 0 t11 0 L94 84 Q94 94 84 94 L16 94 Q6 94 6 84 Z"
      fill="#bfe8ff"
      {...thin}
    />
    <path d="M60 32 L60 12 L70 12" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    <path d="M60 32 L60 12 L70 12" fill="none" stroke="#9aa0ad" strokeWidth="2" strokeLinecap="round" />
    <path d="M48 42 L52 30 L70 30 L72 42 Z" fill={color} {...line} />
    <path d="M16 46 L8 38 L8 70 L16 62 Z" fill={color} {...line} />
    <path d="M14 56 Q14 40 40 40 L68 40 Q92 40 92 56 Q92 72 68 72 L40 72 Q14 72 14 56 Z" fill={color} {...line} />
    {[44, 60, 76].map((x) => (
      <g key={x}>
        <circle cx={x} cy={56} r={5} fill={WIN} {...line} />
        <path d={`M${x - 2.5} ${54} Q${x - 1.5} ${51.5} ${x + 1} ${51.5}`} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    ))}
    <path d="M22 50 Q26 44 34 44" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
    <circle cx="10" cy="30" r="2.5" fill="#fff" {...thin} />
    <circle cx="16" cy="36" r="1.8" fill="#fff" {...thin} />
    <path d="M24 90 Q20 82 24 76 M30 90 Q34 84 30 78" fill="none" stroke="#5fc24a" strokeWidth="3" strokeLinecap="round" />
  </g>
);

export const yacht = ({ color = "#f7f8ff" }: ArtProps) => (
  <g>
    <path d="M34 42 L40 30 L62 30 L70 42 Z" fill={color} {...line} />
    <path d="M44 32 L52 32 L52 22" fill="none" {...thin} />
    <path d="M42 35 L62 35 L66 40 L40 40 Z" fill="#3e4f73" />
    <path d="M18 58 L26 42 L74 42 L88 58 Z" fill={color} {...line} />
    <path d="M28 46 L72 46 L80 54 L24 54 Z" fill="#3e4f73" />
    <path d="M5 58 L80 57 Q92 57 97 52 Q92 78 78 86 L16 86 Q6 82 5 58 Z" fill={color} {...line} />
    <path d="M8 66 L88 62" fill="none" stroke="#2f6fe0" strokeWidth="3.5" />
    <path d="M8 58 L8 46" fill="none" {...thin} />
    <path d="M8 46 L16 49 L8 52 Z" fill="#ff5a5f" {...thin} />
    <Water />
  </g>
);

export const canoe = ({ color = "#e0703c" }: ArtProps) => (
  <g>
    <path d="M44 58 L45 46 Q50 42 55 46 L56 58 Z" fill="#5fc24a" {...line} />
    <circle cx="50" cy="38" r="6.5" fill="#f3c9a0" {...line} />
    <path d="M43.5 37 Q44 30 50 30 Q56 30 56.5 37 Z" fill="#ffd23f" {...thin} />
    <path d="M66 30 L54 88" fill="none" stroke="#a9744a" strokeWidth="4" strokeLinecap="round" />
    <path d="M52 52 L60 54" fill="none" stroke="#f3c9a0" strokeWidth="4" strokeLinecap="round" />
    <path d="M4 46 Q10 46 14 56 L86 56 Q90 46 96 46 Q94 80 50 82 Q6 80 4 46 Z" fill={color} {...line} />
    <path d="M10 60 Q50 66 90 60" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.7" />
    <path d="M20 56 L20 64 M80 56 L80 64" fill="none" {...thin} />
    <path d="M55 82 Q48 88 52 96 Q60 94 59 84 Z" fill="#c98a4b" {...thin} />
    <Water y={84} />
  </g>
);

export const kayak = ({ color = "#ffd23f" }: ArtProps) => (
  <g>
    <path d="M44 66 L45 50 Q50 46 55 50 L56 66 Z" fill="#ff5a5f" {...line} />
    <circle cx="50" cy="42" r="6.5" fill="#f3c9a0" {...line} />
    <path d="M43.5 41 Q44 34 50 34 Q56 34 56.5 41 Z" fill="#4da3ff" {...thin} />
    <path d="M4 72 Q50 56 96 70 Q50 86 4 72 Z" fill={color} {...line} />
    <ellipse cx="50" cy="66" rx="10" ry="3" fill={INK} />
    <path d="M10 74 Q50 82 90 72" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.7" />
    <path d="M24 38 L76 70" fill="none" stroke="#a9744a" strokeWidth="3.5" strokeLinecap="round" />
    <ellipse cx="20" cy="35.5" rx="7" ry="3.5" transform="rotate(32 20 35.5)" fill="#ff8c42" {...thin} />
    <ellipse cx="80" cy="72.5" rx="7" ry="3.5" transform="rotate(32 80 72.5)" fill="#ff8c42" {...thin} />
    <Water y={82} />
  </g>
);

export const jetSki = ({ color = "#22c1a4" }: ArtProps) => (
  <g>
    <path d="M70 54 L64 38" fill="none" {...line} />
    <path d="M58 38 L72 36" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    <path d="M10 70 L22 62 L60 62 L68 52 L80 52 Q90 58 96 68 Q90 80 72 82 L16 82 Q10 80 10 70 Z" fill={color} {...line} />
    <path d="M22 62 Q24 54 40 55 Q46 56 50 62 Z" fill="#3e4f73" {...thin} />
    <path d="M14 74 L90 70" fill="none" stroke="#fff" strokeWidth="3.5" />
    <path d="M68 52 L76 52 L74 58 L66 58 Z" fill={WIN} {...thin} />
    <path d="M8 76 Q2 68 6 58 M12 68 Q8 62 12 56" fill="none" stroke="#7fd3ff" strokeWidth="3" strokeLinecap="round" />
    <Water y={82} />
  </g>
);

export const bangka = ({ color = "#2f7fe0" }: ArtProps) => (
  <g>
    <Water y={80} />
    {/* far bamboo float */}
    <rect x="14" y="30" width="72" height="7" rx="3.5" fill="#e8c46a" {...thin} />
    <path d="M26 30 L26 37 M42 30 L42 37 M58 30 L58 37 M74 30 L74 37" stroke="#a9744a" strokeWidth="1.5" />
    {/* slim hull */}
    <path d="M4 52 Q20 46 50 46 Q80 46 96 50 Q84 70 50 70 Q18 70 4 52 Z" fill={color} {...line} />
    <path d="M10 54 Q50 52 90 53" fill="none" stroke="#ffd23f" strokeWidth="3" />
    <path d="M14 60 Q50 64 86 59" fill="none" stroke="#ff5a5f" strokeWidth="2.5" />
    {/* curved crossbeams over the hull to both floats */}
    {[30, 70].map((x) => (
      <g key={x}>
        <path d={`M${x} 34 Q${x - 6} 44 ${x} 52 Q${x + 6} 62 ${x} 82`} fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d={`M${x} 34 Q${x - 6} 44 ${x} 52 Q${x + 6} 62 ${x} 82`} fill="none" stroke="#c98a4b" strokeWidth="3" strokeLinecap="round" />
      </g>
    ))}
    {/* near bamboo float */}
    <rect x="8" y="80" width="84" height="8" rx="4" fill="#e8c46a" {...thin} />
    <path d="M22 80 L22 88 M40 80 L40 88 M60 80 L60 88 M78 80 L78 88" stroke="#a9744a" strokeWidth="1.5" />
  </g>
);

/* ================================ RAIL ================================ */

export const train = ({ color = "#ff5a5f" }: ArtProps) => (
  <g>
    <Puff cx={78} cy={28} r={4} />
    <Puff cx={70} cy={20} r={5} />
    <Puff cx={60} cy={14} r={6} />
    <path d="M48 72 L54 72" fill="none" {...line} />
    <rect x="6" y="44" width="42" height="32" rx="4" fill="#ffd23f" {...line} />
    <rect x="4" y="40" width="46" height="6" rx="3" fill="#4da3ff" {...line} />
    <rect x="12" y="50" width="12" height="11" rx="2" fill={WIN} {...thin} />
    <rect x="30" y="50" width="12" height="11" rx="2" fill={WIN} {...thin} />
    <path d="M74 50 L72 34 L84 34 L82 50 Z" fill="#55506a" {...line} />
    <path d="M68 50 L88 50 Q94 50 94 56 L94 76 L68 76 Z" fill={color} {...line} />
    <rect x="52" y="34" width="18" height="42" rx="2" fill={color} {...line} />
    <rect x="49" y="30" width="24" height="6" rx="3" fill="#4da3ff" {...line} />
    <rect x="56" y="40" width="10" height="10" rx="2" fill={WIN} {...thin} />
    <circle cx="91" cy="60" r="3" fill="#ffd23f" {...thin} />
    <Rails />
    <Wheel cx={16} cy={80} r={6} />
    <Wheel cx={38} cy={80} r={6} />
    <Wheel cx={62} cy={78} r={8} />
    <Wheel cx={84} cy={78} r={8} />
  </g>
);

export const passengerTrain = ({ color = "#3cc6b5" }: ArtProps) => (
  <g>
    <path d="M4 38 L72 38 Q90 38 95 60 L95 78 L4 78 Z" fill={color} {...line} />
    <path d="M44 38 L44 78" fill="none" {...thin} />
    <rect x="4" y="64" width="91" height="5" fill="#fff" opacity="0.85" />
    {[8, 20, 48, 60].map((x) => (
      <rect key={x} x={x} y={46} width={9} height={10} rx={2} fill={WIN} {...thin} />
    ))}
    <rect x="31" y="44" width="9" height="30" rx="1.5" fill="#fff" {...thin} />
    <path d="M35.5 44 L35.5 74" fill="none" {...thin} />
    <rect x="71" y="44" width="9" height="30" rx="1.5" fill="#fff" {...thin} />
    <path d="M75.5 44 L75.5 74" fill="none" {...thin} />
    <path d="M82 44 Q89 46 92 56 L82 56 Z" fill={WIN} {...thin} />
    <circle cx="91" cy="70" r="2.5" fill="#ffd23f" {...thin} />
    <Rails />
    {[12, 22, 54, 64, 86].map((x) => (
      <Wheel key={x} cx={x} cy={81} r={5} />
    ))}
  </g>
);

export const freightTrain = ({ color = "#ff8c42" }: ArtProps) => (
  <g>
    <path d="M30 70 L34 70 M60 70 L64 70" fill="none" {...line} />
    <path d="M4 52 L31 52 L28 76 L7 76 Z" fill="#8f6a4c" {...line} />
    {[9, 15, 21, 27].map((x) => (
      <circle key={x} cx={x} cy={51} r={3.5} fill={INK} />
    ))}
    <rect x="34" y="44" width="26" height="32" rx="2" fill={color} {...line} />
    <path d="M40 48 L54 72 M54 48 L40 72" fill="none" {...thin} />
    <rect x="40" y="48" width="14" height="24" fill="none" {...thin} />
    <path d="M64 76 L64 50 L80 50 L80 38 L90 38 Q95 38 95 44 L95 76 Z" fill="#ffd23f" {...line} />
    <rect x="82" y="42" width="9" height="9" rx="1.5" fill={WIN} {...thin} />
    <path d="M66 62 L93 62" fill="none" stroke="#ff5a5f" strokeWidth="4" />
    <circle cx="92" cy="70" r="2.5" fill="#fff" {...thin} />
    <Rails />
    {[11, 24, 41, 53, 71, 88].map((x) => (
      <Wheel key={x} cx={x} cy={81} r={5} />
    ))}
  </g>
);

export const bulletTrain = ({ color = "#f4f6fb" }: ArtProps) => (
  <g>
    <path d="M4 42 L44 42 Q66 42 80 56 Q88 64 97 74 Q97 79 90 79 L4 79 Z" fill={color} {...line} />
    <path d="M4 66 L78 66 Q86 68 92 74" fill="none" stroke="#2f6fe0" strokeWidth="5" />
    <path d="M4 60 L74 60" fill="none" stroke="#2f6fe0" strokeWidth="2" />
    {[8, 18, 28, 38].map((x) => (
      <rect key={x} x={x} y={48} width={7} height={6} rx={1.5} fill={WIN} {...thin} />
    ))}
    <path d="M52 46 Q64 47 72 55 L56 55 Z" fill="#3e4f73" {...thin} />
    <path d="M8 30 L30 30 M18 22 L44 22 M30 14 L50 14" fill="none" stroke="#9fd4ff" strokeWidth="3" strokeLinecap="round" />
    <Rails />
    {[14, 24, 66, 76].map((x) => (
      <Wheel key={x} cx={x} cy={82} r={4} />
    ))}
  </g>
);

export const subway = ({ color = "#b9c6d6" }: ArtProps) => (
  <g>
    <path d="M5 95 L5 42 Q5 8 50 8 Q95 8 95 42 L95 95 Z" fill="#5b5470" {...line} />
    {[22, 50, 78].map((x) => (
      <circle key={x} cx={x} cy={x === 50 ? 16 : 22} r={3} fill="#ffd23f" />
    ))}
    <rect x="9" y="34" width="82" height="45" rx="7" fill={color} {...line} />
    <rect x="9" y="66" width="82" height="5" fill="#ff5a5f" />
    <rect x="22" y="40" width="13" height="36" rx="1.5" fill="#e9eef5" {...thin} />
    <path d="M28.5 40 L28.5 76" fill="none" {...thin} />
    <rect x="25" y="44" width="2.5" height="10" fill={WIN} />
    <rect x="29.5" y="44" width="2.5" height="10" fill={WIN} />
    <rect x="54" y="40" width="13" height="36" rx="1.5" fill="#e9eef5" {...thin} />
    <path d="M60.5 40 L60.5 76" fill="none" {...thin} />
    <rect x="57" y="44" width="2.5" height="10" fill={WIN} />
    <rect x="61.5" y="44" width="2.5" height="10" fill={WIN} />
    <rect x="38" y="42" width="13" height="12" rx="2" fill={WIN} {...thin} />
    <rect x="12" y="42" width="7" height="12" rx="2" fill={WIN} {...thin} />
    <rect x="72" y="42" width="14" height="14" rx="2" fill={WIN} {...thin} />
    <circle cx="86" cy="62" r="2.5" fill="#ffd23f" {...thin} />
    <Rails />
    {[18, 30, 70, 82].map((x) => (
      <Wheel key={x} cx={x} cy={82} r={4} />
    ))}
  </g>
);

export const tram = ({ color = "#ff5a5f" }: ArtProps) => (
  <g>
    <path d="M4 10 L96 10" fill="none" {...thin} />
    <path d="M50 30 L42 20 L50 10 L58 20 Z" fill="none" {...thin} />
    <rect x="44" y="28" width="12" height="4" rx="1" fill="#55506a" {...thin} />
    <path d="M10 76 L10 42 Q10 32 20 32 L80 32 Q90 32 90 42 L90 76 Z" fill={color} {...line} />
    <rect x="10" y="38" width="80" height="20" fill="#fff4d6" {...thin} />
    {[14, 30, 62, 76].map((x) => (
      <rect key={x} x={x} y={41} width={11} height={13} rx={2} fill={WIN} {...thin} />
    ))}
    <rect x="44" y="40" width="12" height="34" rx="1.5" fill={WIN} {...thin} />
    <path d="M50 40 L50 74" fill="none" {...thin} />
    <circle cx="87" cy="66" r="2.5" fill="#ffd23f" {...thin} />
    <rect x="4" y="84" width="92" height="10" rx="2" fill="#b8b2c4" {...thin} />
    <path d="M6 86.5 L94 86.5" fill="none" stroke="#7d7890" strokeWidth="2.5" />
    {[20, 32, 68, 80].map((x) => (
      <Wheel key={x} cx={x} cy={80} r={5} />
    ))}
  </g>
);

export const monorail = ({ color = "#4da3ff" }: ArtProps) => (
  <g>
    <rect x="40" y="76" width="16" height="18" fill={HUB} {...line} />
    <rect x="4" y="68" width="92" height="10" rx="2" fill={HUB} {...line} />
    <path d="M6 68 L6 46 Q6 32 20 32 L72 32 Q94 32 95 54 L95 68 Q95 74 88 74 L12 74 Q6 74 6 68 Z" fill={color} {...line} />
    <path d="M6 60 L95 60" fill="none" stroke="#fff" strokeWidth="4" opacity="0.85" />
    {[12, 26, 40, 54, 68].map((x) => (
      <rect key={x} x={x} y={40} width={10} height={12} rx={3} fill={WIN} {...thin} />
    ))}
    <path d="M80 38 Q91 40 93 52 L80 52 Z" fill={WIN} {...thin} />
    <path d="M12 34 Q24 30 36 31" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.6" strokeLinecap="round" />
  </g>
);

export const steamLocomotive = ({ color = "#3b4a63" }: ArtProps) => (
  <g>
    <Puff cx={80} cy={12} r={5} />
    <Puff cx={70} cy={8} r={4} />
    <path d="M74 40 L72 22 L68 18 L88 18 L84 22 L82 40 Z" fill={color} {...line} />
    <path d="M48 40 Q48 32 55 32 Q62 32 62 40 Z" fill="#ffd23f" {...thin} />
    <path d="M30 40 L84 40 Q90 40 90 46 L90 66 Q90 70 86 70 L30 70 Z" fill={color} {...line} />
    <path d="M84 40 L84 70" fill="none" {...thin} />
    <path d="M34 54 L84 54" fill="none" stroke="#ff5a5f" strokeWidth="2.5" />
    <rect x="8" y="30" width="26" height="42" rx="2" fill={color} {...line} />
    <rect x="5" y="25" width="32" height="7" rx="3" fill="#ff5a5f" {...line} />
    <rect x="13" y="37" width="15" height="13" rx="2" fill={WIN} {...thin} />
    <circle cx="88" cy="48" r="3" fill="#ffd23f" {...thin} />
    <path d="M88 70 L96 84 L84 84 L82 70 Z" fill="#ff5a5f" {...line} />
    <Rails />
    <Wheel cx={20} cy={79} r={7} />
    <circle cx="44" cy="75" r="11" fill="#e04848" {...line} />
    <circle cx="44" cy="75" r="4" fill={HUB} {...thin} />
    <circle cx="68" cy="75" r="11" fill="#e04848" {...line} />
    <circle cx="68" cy="75" r="4" fill={HUB} {...thin} />
    <path d="M44 79 L68 79" fill="none" stroke="#9aa0ad" strokeWidth="4" strokeLinecap="round" />
    <path d="M44 79 L68 79" fill="none" stroke={INK} strokeWidth="1.2" />
  </g>
);

/* ================================ PLACE TILES ================================ */

export const road = ({ color = "#7b7590" }: ArtProps) => (
  <g>
    <Tile fill="#8fd66b" />
    <rect x="5" y="34" width="90" height="34" fill={color} {...line} />
    {[10, 32, 54, 76].map((x) => (
      <rect key={x} x={x} y={49.5} width={14} height={3.5} rx={1.5} fill="#ffd23f" />
    ))}
    <circle cx="20" cy="18" r="8" fill="#5fc24a" {...thin} />
    <rect x="18.5" y="24" width="3" height="6" fill="#a9744a" />
    <circle cx="74" cy="82" r="6" fill="#5fc24a" {...thin} />
    <circle cx="84" cy="84" r="4.5" fill="#5fc24a" {...thin} />
    <circle cx="30" cy="80" r="2.5" fill="#ff8fa8" />
    <circle cx="40" cy="84" r="2.5" fill="#ffd23f" />
  </g>
);

export const sky = ({ color = "#8fd3ff" }: ArtProps) => (
  <g>
    <Tile fill={color} />
    <circle cx="74" cy="26" r="11" fill="#ffd23f" {...line} />
    <path d="M18 58 Q8 58 10 48 Q12 40 22 42 Q24 30 38 30 Q50 30 52 40 Q64 38 66 50 Q68 58 58 58 Z" fill="#fff" {...line} />
    <path d="M52 82 Q44 82 46 75 Q48 69 56 71 Q58 64 68 64 Q78 64 80 72 Q88 72 88 78 Q88 82 82 82 Z" fill="#fff" {...thin} />
    <path d="M20 76 Q24 72 28 76 Q32 72 36 76" fill="none" {...thin} />
  </g>
);

export const water = ({ color = "#4fb3f0" }: ArtProps) => (
  <g>
    <Tile fill={color} />
    {[24, 44, 64, 82].map((y, i) => (
      <path
        key={y}
        d={`M${i % 2 ? 10 : 14} ${y} q6 -6 12 0 t12 0 t12 0 t12 0 t12 0 t12 0`}
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.85"
      />
    ))}
    <path d="M70 34 L76 26 L80 34" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const railTracks = ({ color = "#c9b48f" }: ArtProps) => (
  <g>
    <Tile fill="#8fd66b" />
    <rect x="5" y="28" width="90" height="44" fill={color} {...thin} />
    {[12, 24, 36, 48, 60, 72, 84].map((x) => (
      <rect key={x} x={x - 3.5} y={30} width={7} height={40} rx={1.5} fill="#a9744a" {...thin} />
    ))}
    <rect x="5" y="36" width="90" height="5" fill="#9aa0ad" {...thin} />
    <rect x="5" y="59" width="90" height="5" fill="#9aa0ad" {...thin} />
    <circle cx="20" cy="84" r="2.5" fill="#ffd23f" />
    <circle cx="80" cy="16" r="2.5" fill="#ff8fa8" />
  </g>
);

export const busStop = ({ color = "#4da3ff" }: ArtProps) => (
  <g>
    <Tile fill="#dff3ff" />
    <rect x="5" y="76" width="90" height="19" fill="#c9c3d6" {...thin} />
    <rect x="12" y="34" width="44" height="40" rx="2" fill="#e8f7ff" {...thin} opacity="0.9" />
    <path d="M12 34 L12 76 M56 34 L56 76" fill="none" {...line} />
    <rect x="8" y="26" width="52" height="9" rx="3" fill={color} {...line} />
    <rect x="18" y="58" width="32" height="5" rx="2" fill="#a9744a" {...thin} />
    <path d="M22 63 L22 70 M46 63 L46 70" fill="none" {...thin} />
    <path d="M76 88 L76 32" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    <circle cx="76" cy="24" r="14" fill={color} {...line} />
    <rect x="67" y="16" width="18" height="14" rx="3" fill="#ffd23f" {...thin} />
    <rect x="69.5" y="18.5" width="13" height="5" rx="1" fill={WIN} />
    <circle cx="71" cy="31" r="2" fill={INK} />
    <circle cx="81" cy="31" r="2" fill={INK} />
  </g>
);

export const airport = ({ color = "#ffb627" }: ArtProps) => (
  <g>
    <Tile fill="#cfeeff" />
    <path d="M5 66 L95 66 L95 83 Q95 95 83 95 L17 95 Q5 95 5 83 Z" fill="#8fd66b" {...thin} />
    <path d="M5 74 L95 74 L95 88 L5 88 Z" fill="#7b7590" {...thin} />
    {[10, 28, 46, 64, 82].map((x) => (
      <rect key={x} x={x} y={80} width={10} height={2.5} rx={1} fill="#fff" />
    ))}
    <rect x="22" y="34" width="12" height="40" fill={color} {...line} />
    <path d="M14 34 L42 34 L38 20 L18 20 Z" fill={color} {...line} />
    <path d="M18 22 L38 22 L39 30 L17 30 Z" fill={WIN} {...thin} />
    <rect x="16" y="15" width="24" height="5" rx="2" fill="#ff5a5f" {...thin} />
    <path d="M28 15 L28 8" fill="none" {...thin} />
    <circle cx="28" cy="7" r="2" fill="#ff5a5f" />
    <path d="M52 52 Q52 48 58 48 L82 48 Q92 48 92 53 Q92 58 82 58 L58 58 Q52 58 52 52 Z" fill="#fff" {...thin} />
    <path d="M56 50 L52 40 L57 40 L64 49 Z" fill="#4da3ff" {...thin} />
    <path d="M68 55 L78 55 L70 64 L65 64 Z" fill="#4da3ff" {...thin} />
    <path d="M84 50 Q89 50 90 53 L84 53 Z" fill={WIN} />
  </g>
);

export const harbor = ({ color = "#c98a4b" }: ArtProps) => (
  <g>
    <Tile fill="#cfeeff" />
    <path d="M5 54 q5.6 -4 11.25 0 t11.25 0 t11.25 0 t11.25 0 t11.25 0 t11.25 0 t11.25 0 t11.25 0 L95 83 Q95 95 83 95 L17 95 Q5 95 5 83 Z" fill="#4fb3f0" {...thin} />
    {[20, 42, 64].map((x) => (
      <rect key={x} x={x} y={56} width={6} height={30} fill="#8a5a2e" {...thin} />
    ))}
    <rect x="5" y="46" width="72" height="10" fill={color} {...line} />
    {[17, 29, 41, 53, 65].map((x) => (
      <path key={x} d={`M${x} 46 L${x} 56`} stroke={INK} strokeWidth="1.5" />
    ))}
    {[22, 52].map((x) => (
      <g key={x}>
        <rect x={x - 3} y={36} width={6} height={10} fill="#55506a" {...thin} />
        <rect x={x - 5} y={33} width={10} height={4} rx={2} fill="#55506a" {...thin} />
      </g>
    ))}
    <path d="M22 40 Q37 50 52 40" fill="none" stroke="#e8c46a" strokeWidth="2.5" />
    <path d="M70 74 L92 74 Q90 84 84 86 L74 86 Q70 82 70 74 Z" fill="#ff5a5f" {...thin} />
    <path d="M81 74 L81 60 L90 72 Z" fill="#fff" {...thin} />
    <circle cx="80" cy="24" r="7" fill="#ffd23f" {...thin} />
  </g>
);

export const constructionSite = ({ color = "#e8c08a" }: ArtProps) => (
  <g>
    <Tile fill="#dff3ff" />
    <path d="M5 58 L95 58 L95 83 Q95 95 83 95 L17 95 Q5 95 5 83 Z" fill={color} {...thin} />
    <path d="M60 60 Q74 40 90 60 Z" fill="#c9965a" {...thin} />
    <path d="M24 54 L24 76 M68 54 L68 76" fill="none" {...line} />
    <rect x="14" y="40" width="64" height="12" rx="2" fill="#fff" {...line} />
    {[18, 30, 42, 54, 66].map((x) => (
      <path key={x} d={`M${x} 41 L${x + 6} 41 L${x + 2} 51 L${x - 4} 51 Z`} fill="#ff5a5f" />
    ))}
    <rect x="14" y="40" width="64" height="12" rx="2" fill="none" {...line} />
    {[[22, 90], [48, 90], [80, 90]].map(([x, y], i) => (
      <g key={i}>
        <path d={`M${x - 3} ${y - 22} L${x + 3} ${y - 22} L${x + 8} ${y - 2} L${x - 8} ${y - 2} Z`} fill="#ff8c42" {...thin} />
        <path d={`M${x - 5} ${y - 13} L${x + 5} ${y - 13} L${x + 6} ${y - 9} L${x - 6} ${y - 9} Z`} fill="#fff" />
        <rect x={x - 11} y={y - 3} width={22} height={4} rx={1.5} fill="#ff8c42" {...thin} />
      </g>
    ))}
    <path d="M14 30 Q14 18 26 18 Q38 18 38 30 Z" fill="#ffd23f" {...thin} />
    <rect x="10" y="28" width="32" height="4" rx="2" fill="#ffd23f" {...thin} />
  </g>
);

export const garage = ({ color = "#ff8c42" }: ArtProps) => (
  <g>
    <Tile fill="#dff3ff" />
    <rect x="5" y="80" width="90" height="15" fill="#c9c3d6" {...thin} />
    <rect x="14" y="38" width="72" height="44" fill={color} {...line} />
    <path d="M8 40 L50 12 L92 40 Z" fill="#ff5a5f" {...line} />
    <rect x="24" y="46" width="52" height="36" fill="#55506a" {...thin} />
    <path d="M30 80 L30 70 Q31 64 38 64 L58 64 Q64 64 68 70 L70 80 Z" fill="#4da3ff" {...thin} />
    <circle cx="38" cy="80" r="4" fill={INK} />
    <circle cx="62" cy="80" r="4" fill={INK} />
    <rect x="24" y="46" width="52" height="16" fill="#eee9f5" {...thin} />
    <path d="M24 50 L76 50 M24 54 L76 54 M24 58 L76 58" stroke={INK} strokeWidth="1.2" />
    <rect x="46" y="59" width="8" height="2.5" rx="1" fill={INK} />
    <circle cx="50" cy="28" r="4" fill={WIN} {...thin} />
  </g>
);
