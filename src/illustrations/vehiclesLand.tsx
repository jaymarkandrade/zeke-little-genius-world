import { line, thin, INK, r2, type ArtProps } from "./kit";

/* ---------- shared vehicle parts (not exported) ---------- */

const GLASS = "#cdeeff";
const HUB = "#d9d4e3";
const CHROME = "#e8e6f0";
const LAMP = "#ffd23f";
const TAIL = "#ff5a5f";

/** Ink tyre with a light grey hub, resting on the ground line (y = 86). */
function Wheel({ x, r = 10, ground = 86 }: { x: number; r?: number; ground?: number }) {
  const cy = ground - r;
  return (
    <g>
      <circle cx={x} cy={cy} r={r} fill={INK} {...line} />
      <circle cx={x} cy={cy} r={r2(r * 0.4)} fill={HUB} />
    </g>
  );
}

/** Thin bicycle-style wheel: ink ring, spokes, grey hub. */
function SpokeWheel({ x, r = 14 }: { x: number; r?: number }) {
  const cy = 86 - r;
  const spokes = [0, 45, 90, 135].map((a) => {
    const t = (a * Math.PI) / 180;
    const dx = r2(Math.cos(t) * (r - 2));
    const dy = r2(Math.sin(t) * (r - 2));
    return `M${r2(x - dx)} ${r2(cy - dy)} L${r2(x + dx)} ${r2(cy + dy)}`;
  });
  return (
    <g>
      <circle cx={x} cy={cy} r={r2(r - 1.5)} fill="#fff" fillOpacity={0.5} stroke={INK} strokeWidth={4.5} />
      <path d={spokes.join(" ")} stroke={INK} strokeWidth={1.2} />
      <circle cx={x} cy={cy} r={3} fill={HUB} {...thin} />
    </g>
  );
}

/** Crawler track for diggers and dozers. */
function Track({ x1, x2 }: { x1: number; x2: number }) {
  const rollers = [];
  for (let x = x1 + 7; x <= x2 - 7; x += 9) rollers.push(x);
  return (
    <g>
      <rect x={x1} y={70} width={x2 - x1} height={16} rx={8} fill={INK} {...line} />
      {rollers.map((x) => (
        <circle key={x} cx={x} cy={78} r={3.6} fill={HUB} />
      ))}
    </g>
  );
}

const Win = ({ x, y, w, h, rx = 2 }: { x: number; y: number; w: number; h: number; rx?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={GLASS} {...thin} />
);

const Lamp = ({ x, y, w = 5, h = 5 }: { x: number; y: number; w?: number; h?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={1.5} fill={LAMP} {...thin} />
);

const Tail = ({ x, y, w = 3, h = 5 }: { x: number; y: number; w?: number; h?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={1} fill={TAIL} />
);

/** Red + blue roof light bar. */
const LightBar = ({ x, y, w = 16 }: { x: number; y: number; w?: number }) => (
  <g>
    <rect x={x} y={y + 4} width={w} height={3} rx={1} fill={INK} />
    <rect x={x} y={y} width={w / 2} height={5} rx={2} fill="#ff4d5e" {...thin} />
    <rect x={x + w / 2} y={y} width={w / 2} height={5} rx={2} fill="#3d7bff" {...thin} />
  </g>
);

/* ---------- cars ---------- */

export const sedan = ({ color = "#3d8bfd" }: ArtProps) => (
  <g>
    <path d="M6 76 L6 62 Q6 55 15 54 L27 53 L36 40 Q39 36 46 36 L62 36 Q68 36 72 42 L79 53 L88 54 Q94 55 94 62 L94 76 Z" fill={color} {...line} />
    <path d="M37 52 L43 41 L54 41 L54 52 Z M58 52 L58 41 L66 41 L73 52 Z" fill={GLASS} {...thin} />
    <path d="M56 56 L56 72" stroke={INK} strokeWidth={1.5} opacity={0.5} />
    <rect x="46" y="58" width="6" height="2.5" rx="1" fill={INK} opacity={0.6} />
    <Lamp x={88} y={58} w={6} h={5} />
    <Tail x={6} y={58} />
    <Wheel x={26} r={11} />
    <Wheel x={76} r={11} />
  </g>
);

export const suv = ({ color = "#2fb36b" }: ArtProps) => (
  <g>
    <rect x="22" y="20" width="56" height="4" rx="2" fill={INK} />
    <path d="M8 74 L8 32 Q8 26 14 26 L74 26 Q80 26 83 32 L88 46 Q94 47 94 54 L94 74 Z" fill={color} {...line} />
    <Win x={14} y={31} w={18} h={13} />
    <Win x={36} y={31} w={18} h={13} />
    <path d="M58 31 L74 31 Q77 31 78 34 L82 44 L58 44 Z" fill={GLASS} {...thin} />
    <path d="M8 56 L94 56" stroke={INK} strokeWidth={2} opacity={0.35} />
    <rect x="2" y="40" width="7" height="20" rx="3" fill={INK} {...thin} />
    <Lamp x={88} y={50} w={6} h={5} />
    <Wheel x={26} r={12} />
    <Wheel x={74} r={12} />
  </g>
);

export const van = ({ color = "#ff8a3d" }: ArtProps) => (
  <g>
    <path d="M6 76 L6 30 Q6 22 14 22 L64 22 Q72 22 77 30 L86 46 Q94 48 94 57 L94 76 Z" fill={color} {...line} />
    <Win x={11} y={28} w={17} h={14} />
    <Win x={32} y={28} w={17} h={14} />
    <path d="M53 28 L66 28 Q70 28 72 32 L78 42 L53 42 Z" fill={GLASS} {...thin} />
    <path d="M30 46 L30 72 M51 46 L51 72" stroke={INK} strokeWidth={2} opacity={0.4} />
    <rect x="42" y="52" width="6" height="2.5" rx="1" fill={INK} opacity={0.6} />
    <Lamp x={88} y={52} w={6} h={5} />
    <Tail x={6} y={50} />
    <Wheel x={24} r={11} />
    <Wheel x={76} r={11} />
  </g>
);

export const taxi = ({ color = "#ffd23f" }: ArtProps) => (
  <g>
    <rect x="42" y="25" width="18" height="9" rx="2.5" fill="#fff" {...thin} />
    <path d="M45 29.5 L57 29.5" stroke={INK} strokeWidth={2} />
    <path d="M6 76 L6 62 Q6 55 15 54 L27 53 L36 40 Q39 36 46 36 L62 36 Q68 36 72 42 L79 53 L88 54 Q94 55 94 62 L94 76 Z" fill={color} {...line} />
    <path d="M37 52 L43 41 L54 41 L54 52 Z M58 52 L58 41 L66 41 L73 52 Z" fill={GLASS} {...thin} />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
      <g key={i}>
        <rect x={10 + i * 7} y={60} width={3.5} height={3.5} fill={INK} />
        <rect x={13.5 + i * 7} y={63.5} width={3.5} height={3.5} fill={INK} />
      </g>
    ))}
    <Lamp x={88} y={57} w={6} h={5} />
    <Tail x={6} y={57} />
    <Wheel x={26} r={11} />
    <Wheel x={76} r={11} />
  </g>
);

/* ---------- Philippine road favourites ---------- */

export const jeepney = ({ color = "#3d8bfd" }: ArtProps) => (
  <g>
    {/* roof rack */}
    <path d="M10 14 L72 14 M14 14 L14 21 M30 14 L30 21 M46 14 L46 21 M62 14 L62 21" fill="none" {...thin} stroke={CHROME} strokeWidth={4} />
    <path d="M10 14 L72 14 M14 14 L14 21 M30 14 L30 21 M46 14 L46 21 M62 14 L62 21" fill="none" {...thin} strokeWidth={1.5} />
    <rect x="26" y="9" width="14" height="5" rx="1.5" fill="#ff8a3d" {...thin} />
    {/* body */}
    <path d="M6 74 L6 26 L74 26 L81 44 L89 45 Q94 46 94 52 L94 74 Z" fill={color} {...line} />
    {/* roof */}
    <rect x="3" y="20" width="76" height="7" rx="3" fill={CHROME} {...line} />
    {/* open side windows with pillars */}
    <rect x="16" y="31" width="52" height="12" rx="1.5" fill={GLASS} {...thin} />
    <path d="M26.4 31 L26.4 43 M36.8 31 L36.8 43 M47.2 31 L47.2 43 M57.6 31 L57.6 43" stroke={INK} strokeWidth={2.5} />
    <path d="M71 31 L77 43 L71 43 Z" fill={GLASS} {...thin} />
    {/* open rear entrance + step */}
    <rect x="7.5" y="30" width="6" height="40" rx="1.5" fill={INK} opacity={0.85} />
    <path d="M11 30 L11 62" stroke={CHROME} strokeWidth={1.8} />
    <rect x="1" y="68" width="14" height="4" rx="1" fill={CHROME} {...thin} />
    {/* bright stripes + side art */}
    <path d="M14 47 L90 47" stroke="#ffd23f" strokeWidth={4} />
    <path d="M14 52 L92 52" stroke="#ff4d5e" strokeWidth={3} />
    <path d="M14 56 L92 56" stroke="#2fb36b" strokeWidth={2.5} />
    <path d="M6 74 L6 26 L74 26 L81 44 L89 45 Q94 46 94 52 L94 74 Z" fill="none" {...line} />
    <path d="M20 66 Q26 60 32 66 Q38 72 44 66 Q50 60 56 66" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    <circle cx="38" cy="62" r="2" fill="#ffd23f" />
    {/* chrome horse hood ornament (big, rearing, facing forward) */}
    <g fill={CHROME} stroke={INK} strokeWidth={1.6} strokeLinejoin="round">
      <path d="M80 44.5 L81 36 Q81 32 85 31 L88 30 L90 24 Q91 20 95 21 L97.5 25 L95.5 26.5 L93 27 L92 33 L94 35 L92.5 37 L90 35 L89 38 L90 44.5 L87.5 44.5 L86.5 38 L84 38 L83 44.5 Z" />
      <path d="M91 21.5 L90 18 L93 20" />
    </g>
    <path d="M89 24 Q86 26 86 30" fill="none" stroke={INK} strokeWidth={1.4} />
    {/* chrome grille + bumper */}
    <rect x="92" y="49" width="4" height="14" rx="1.5" fill={CHROME} {...thin} />
    <rect x="86" y="66" width="11" height="4" rx="1.5" fill={CHROME} {...thin} />
    <Lamp x={88} y={47} w={4} h={4} />
    <Wheel x={22} r={11} />
    <Wheel x={78} r={11} />
  </g>
);

export const modernJeepney = ({ color = "#f4f7f2" }: ArtProps) => (
  <g>
    <rect x="16" y="13" width="56" height="5" rx="2" fill={HUB} {...thin} />
    <path d="M6 74 L6 22 Q6 18 10 18 L86 18 Q92 18 93 24 L94 40 L94 74 Z" fill={color} {...line} />
    <Win x={11} y={25} w={14} h={18} />
    <Win x={28} y={25} w={14} h={18} />
    <Win x={45} y={25} w={14} h={18} />
    <rect x="62" y="25" width="13" height="40" rx="2" fill={GLASS} {...thin} />
    <path d="M68.5 25 L68.5 65" stroke={INK} strokeWidth={1.5} />
    <path d="M79 25 L89 25 Q91 25 91.5 28 L92.5 43 L79 43 Z" fill={GLASS} {...thin} />
    <rect x="6" y="48" width="56" height="6" fill="#2fb36b" />
    <rect x="75" y="48" width="19" height="6" fill="#2fb36b" />
    <rect x="6" y="56" width="56" height="2.5" fill="#ffd23f" />
    <path d="M6 74 L6 22 Q6 18 10 18 L86 18 Q92 18 93 24 L94 40 L94 74 Z" fill="none" {...line} />
    <rect x="80" y="20" width="10" height="3" rx="1" fill="#ff8a3d" />
    <Lamp x={89} y={60} w={5} h={5} />
    <Tail x={6} y={62} />
    <Wheel x={22} r={11} />
    <Wheel x={80} r={11} />
  </g>
);

export const tricycle = ({ color = "#ff4d5e" }: ArtProps) => (
  <g>
    {/* roof over sidecar and rider */}
    <path d="M10 26 L10 34 M48 26 L48 34 M70 26 L72 50" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <path d="M4 26 Q4 18 12 18 L70 18 Q78 18 78 26 Z" fill="#ffd23f" {...line} />
    {/* motorcycle */}
    <Wheel x={64} r={10} />
    <path d="M58 66 L66 54 L82 54 L86 62 L74 68 Z" fill="#5b5e8a" {...line} />
    <path d="M54 52 Q54 48 60 48 L72 48 Q76 48 76 52 Z" fill={INK} />
    <path d="M85 76 L78 46" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <path d="M74 44 L82 42" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
    <circle cx="83" cy="50" r="3.5" fill={LAMP} {...thin} />
    <Wheel x={85} r={10} />
    {/* covered sidecar */}
    <path d="M6 74 L6 40 Q6 34 12 34 L48 34 Q54 34 54 40 L54 74 Z" fill={color} {...line} />
    <path d="M12 40 L48 40 L48 54 L12 54 Z" fill={GLASS} {...thin} />
    <path d="M30 40 L30 54" stroke={INK} strokeWidth={2} />
    <path d="M6 60 L54 60" stroke="#fff" strokeWidth={3} />
    <path d="M6 65 L54 65" stroke="#3d8bfd" strokeWidth={3} />
    <path d="M6 74 L6 40 Q6 34 12 34 L48 34 Q54 34 54 40 L54 74 Z" fill="none" {...line} />
    <Wheel x={22} r={9} />
  </g>
);

export const pedicab = ({ color = "#2fb3a0" }: ArtProps) => (
  <g>
    {/* bicycle */}
    <SpokeWheel x={76} r={14} />
    <path d="M60 72 L70 46 M70 46 L76 72 M60 72 L54 50 L70 50" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M60 72 L70 46 M70 46 L76 72 M60 72 L54 50 L70 50" fill="none" stroke="#ff8a3d" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M50 46 L58 46" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <path d="M68 40 L74 40" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
    <path d="M70 46 L70 40" stroke={INK} strokeWidth={3} />
    <circle cx="60" cy="72" r="3.5" fill={HUB} {...thin} />
    <path d="M60 72 L66 78" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
    <rect x="64" y="77" width="5" height="2.5" rx="1" fill={INK} />
    {/* sidecar with little roof */}
    <path d="M8 30 L8 40 M44 30 L44 40" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <path d="M4 30 Q4 22 12 22 L42 22 Q50 22 50 30 Z" fill="#ffd23f" {...line} />
    <path d="M6 74 L6 46 Q6 40 12 40 L42 40 Q48 40 48 46 L48 74 Z" fill={color} {...line} />
    <path d="M12 46 L42 46 L42 58 L12 58 Z" fill="#fff" opacity={0.85} {...thin} />
    <path d="M6 64 L48 64" stroke="#ff4d5e" strokeWidth={3} />
    <path d="M6 74 L6 46 Q6 40 12 40 L42 40 Q48 40 48 46 L48 74 Z" fill="none" {...line} />
    <SpokeWheel x={24} r={12} />
  </g>
);

export const uvExpress = ({ color = "#f7f7fb" }: ArtProps) => (
  <g>
    <path d="M6 76 L6 26 Q6 20 12 20 L74 20 Q80 20 83 28 L90 46 Q94 48 94 56 L94 76 Z" fill={color} {...line} />
    <Win x={11} y={27} w={15} h={14} />
    <Win x={29} y={27} w={15} h={14} />
    <Win x={47} y={27} w={15} h={14} />
    <path d="M66 27 L75 27 Q78 27 79 30 L84 43 L66 43 Z" fill={GLASS} {...thin} />
    {/* route signboard on the windshield */}
    <rect x="67" y="33" width="13" height="8" rx="1" fill="#ffd23f" {...thin} />
    <path d="M69.5 36 L77.5 36 M69.5 38.5 L75 38.5" stroke={INK} strokeWidth={1.4} />
    {/* side stripes + side route board */}
    <path d="M6 50 L94 50" stroke="#2fb36b" strokeWidth={4} />
    <path d="M6 55 L94 55" stroke="#3d8bfd" strokeWidth={2.5} />
    <rect x="14" y="60" width="26" height="8" rx="1.5" fill="#fff" {...thin} />
    <path d="M17 64 L37 64" stroke="#3d8bfd" strokeWidth={2.5} />
    <path d="M6 76 L6 26 Q6 20 12 20 L74 20 Q80 20 83 28 L90 46 Q94 48 94 56 L94 76 Z" fill="none" {...line} />
    <path d="M45 46 L45 74" stroke={INK} strokeWidth={1.5} opacity={0.4} />
    <Lamp x={88} y={58} w={6} h={5} />
    <Tail x={6} y={58} />
    <Wheel x={24} r={11} />
    <Wheel x={76} r={11} />
  </g>
);

/* ---------- two wheels ---------- */

export const motorcycle = ({ color = "#ff4d5e" }: ArtProps) => (
  <g>
    <path d="M20 72 L40 70" stroke="#a7a3b8" strokeWidth={5} strokeLinecap="round" />
    <path d="M16 54 Q22 50 30 52 L40 60" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <Wheel x={22} r={13} />
    <path d="M78 73 L68 40" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <Wheel x={78} r={13} />
    <rect x="38" y="58" width="18" height="14" rx="3" fill="#8a87a3" {...line} />
    <path d="M30 52 Q30 44 40 44 L54 44 Q58 38 66 40 L72 48 Q66 58 56 58 L36 58 Q30 58 30 52 Z" fill={color} {...line} />
    <path d="M24 46 Q24 41 30 41 L44 41 Q46 44 42 46 Z" fill={INK} {...thin} />
    <path d="M64 36 L72 33" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <circle cx="74" cy="44" r="4" fill={LAMP} {...thin} />
    <path d="M54 46 Q60 42 64 46" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
  </g>
);

export const patrolMotorcycle = ({ color = "#f7f7fb" }: ArtProps) => (
  <g>
    <path d="M18 40 L18 22" stroke={INK} strokeWidth={2.5} />
    <rect x="13" y="16" width="5" height="6" rx="2" fill="#ff4d5e" {...thin} />
    <rect x="18" y="16" width="5" height="6" rx="2" fill="#3d7bff" {...thin} />
    <Wheel x={22} r={13} />
    <path d="M78 73 L68 40" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <Wheel x={78} r={13} />
    <rect x="12" y="44" width="16" height="14" rx="3" fill="#3d7bff" {...line} />
    <rect x="38" y="58" width="18" height="14" rx="3" fill="#8a87a3" {...line} />
    <path d="M30 52 Q30 44 40 44 L54 44 Q58 36 66 38 L76 50 Q68 60 56 58 L36 58 Q30 58 30 52 Z" fill={color} {...line} />
    <path d="M34 52 L70 52" stroke="#3d7bff" strokeWidth={3.5} />
    <path d="M24 46 Q24 41 30 41 L44 41 Q46 44 42 46 Z" fill={INK} {...thin} />
    <path d="M62 38 L66 24 L72 26 L70 40 Z" fill={GLASS} {...thin} />
    <circle cx="76" cy="46" r="3.5" fill={LAMP} {...thin} />
    <path d="M68 44 L70 46 L72 44 L71 48 L69 48 Z" fill="#3d7bff" />
  </g>
);

export const bicycle = ({ color = "#2fb3a0" }: ArtProps) => {
  const frame = "M22 70 L44 72 L68 46 M22 70 L38 46 L44 72 M38 46 L68 46 M68 46 L78 70";
  return (
    <g>
      <SpokeWheel x={22} r={16} />
      <SpokeWheel x={78} r={16} />
      <path d={frame} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <path d={frame} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M38 46 L36 40" stroke={INK} strokeWidth={3} />
      <path d="M29 38 Q36 35 42 38 Q40 41 30 41 Z" fill={INK} {...thin} />
      <path d="M68 46 L66 36 L74 34" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="44" cy="72" r="4" fill={HUB} {...thin} />
      <path d="M44 72 L50 80" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
      <rect x="47" y="79" width="7" height="3" rx="1" fill={INK} />
    </g>
  );
};

export const scooter = ({ color = "#ff6fb1" }: ArtProps) => (
  <g>
    <path d="M14 70 Q16 62 26 64" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <Wheel x={22} r={8} />
    <Wheel x={80} r={8} />
    <path d="M80 78 L68 20" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d="M80 78 L68 20" stroke={color} strokeWidth={3.5} strokeLinecap="round" />
    <path d="M56 18 L78 18" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <rect x="52" y="15" width="8" height="6" rx="3" fill="#3d8bfd" {...thin} />
    <rect x="16" y="68" width="62" height="7" rx="3.5" fill={color} {...line} />
    <path d="M24 71.5 L66 71.5" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.6} />
  </g>
);

/* ---------- buses ---------- */

export const bus = ({ color = "#3d8bfd" }: ArtProps) => (
  <g>
    <path d="M5 76 L5 22 Q5 16 11 16 L88 16 Q94 16 94 22 L95 76 Z" fill={color} {...line} />
    <rect x="72" y="19" width="18" height="5" rx="1" fill={INK} />
    <path d="M75 21.5 L86 21.5" stroke="#ffb02e" strokeWidth={1.8} />
    <Win x={10} y={27} w={13} h={16} />
    <Win x={26} y={27} w={13} h={16} />
    <Win x={42} y={27} w={13} h={16} />
    <Win x={58} y={27} w={13} h={16} />
    <path d="M76 27 L90 27 Q92 27 92.5 29 L93 48 L76 48 Z" fill={GLASS} {...thin} />
    <rect x="62" y="48" width="12" height="26" rx="1" fill={GLASS} {...thin} />
    <path d="M68 48 L68 74" stroke={INK} strokeWidth={1.5} />
    <path d="M5 54 L62 54" stroke="#fff" strokeWidth={3} />
    <Lamp x={89} y={62} w={5} h={5} />
    <Tail x={5} y={62} />
    <Wheel x={22} r={11} />
    <Wheel x={82} r={11} />
  </g>
);

export const schoolBus = ({ color = "#ffc21a" }: ArtProps) => (
  <g>
    <path d="M5 76 L5 22 Q5 16 11 16 L72 16 Q76 16 76 22 L76 44 L88 46 Q94 47 94 54 L94 76 Z" fill={color} {...line} />
    <Win x={10} y={24} w={11} h={14} />
    <Win x={24} y={24} w={11} h={14} />
    <Win x={38} y={24} w={11} h={14} />
    <Win x={52} y={24} w={11} h={14} />
    <path d="M66 24 L72 24 L72 42 L66 42 Z" fill={GLASS} {...thin} />
    <path d="M5 46 L76 46 M5 56 L94 56" stroke={INK} strokeWidth={2.5} />
    <path d="M5 76 L5 22 Q5 16 11 16 L72 16 Q76 16 76 22 L76 44 L88 46 Q94 47 94 54 L94 76 Z" fill="none" {...line} />
    {/* stop sign arm */}
    <path d="M64 50 L70 50" stroke={INK} strokeWidth={2} />
    <polygon points="56,46 60,44 64,46 66,50 64,54 60,56 56,54 54,50" fill="#ff4d5e" {...thin} />
    <rect x="57" y="49.3" width="6" height="1.6" fill="#fff" />
    <rect x="9" y="17.5" width="5" height="3.5" rx="1" fill="#ff4d5e" />
    <rect x="66" y="17.5" width="5" height="3.5" rx="1" fill="#ff4d5e" />
    <Lamp x={88} y={58} w={6} h={5} />
    <rect x="88" y="66" width="8" height="4" rx="1.5" fill={INK} />
    <Wheel x={22} r={11} />
    <Wheel x={78} r={11} />
  </g>
);

export const passengerBus = ({ color = "#33b36b" }: ArtProps) => (
  <g>
    <path d="M4 76 L4 20 Q4 12 12 12 L80 12 Q90 12 92 22 L95 44 L95 76 Z" fill={color} {...line} />
    {/* swoosh */}
    <path d="M4 58 Q40 46 95 54 L95 62 Q40 54 4 66 Z" fill="#ffd23f" />
    <path d="M4 66 Q40 54 95 62" fill="none" stroke="#ff8a3d" strokeWidth={3} />
    {/* big tinted windows */}
    <path d="M9 20 L80 20 L80 42 L9 42 Z" fill={GLASS} {...thin} />
    <path d="M27 20 L27 42 M45 20 L45 42 M63 20 L63 42" stroke={INK} strokeWidth={2} />
    <path d="M84 20 Q88 20 89 24 L93 46 L84 46 Z" fill={GLASS} {...thin} />
    {/* luggage bays */}
    <rect x="32" y="66" width="12" height="9" rx="1" fill="none" {...thin} />
    <rect x="47" y="66" width="12" height="9" rx="1" fill="none" {...thin} />
    <path d="M4 76 L4 20 Q4 12 12 12 L80 12 Q90 12 92 22 L95 44 L95 76 Z" fill="none" {...line} />
    <Lamp x={89} y={64} w={6} h={5} />
    <Tail x={4} y={60} />
    <Wheel x={18} r={11} />
    <Wheel x={74} r={11} />
  </g>
);

/* ---------- trucks ---------- */

export const pickupTruck = ({ color = "#ff4d5e" }: ArtProps) => (
  <g>
    <path d="M5 76 L5 48 L50 48 L50 30 Q50 25 56 25 L68 25 Q73 25 76 31 L82 45 Q94 46 94 55 L94 76 Z" fill={color} {...line} />
    <path d="M55 30 L67 30 Q70 30 72 34 L76 45 L55 45 Z" fill={GLASS} {...thin} />
    <path d="M5 54 L50 54" stroke={INK} strokeWidth={2} opacity={0.45} />
    <path d="M50 48 L50 74" stroke={INK} strokeWidth={2} opacity={0.45} />
    <rect x="12" y="40" width="12" height="8" rx="1" fill="#c98b4a" {...thin} />
    <rect x="26" y="42" width="9" height="6" rx="1" fill="#c98b4a" {...thin} />
    <Lamp x={88} y={53} w={6} h={5} />
    <Tail x={5} y={52} />
    <Wheel x={24} r={12} />
    <Wheel x={74} r={12} />
  </g>
);

export const deliveryTruck = ({ color = "#3d8bfd" }: ArtProps) => (
  <g>
    <path d="M62 74 L62 34 L80 34 Q86 34 88 40 L93 54 Q95 56 95 60 L95 74 Z" fill="#f7f7fb" {...line} />
    <path d="M67 39 L79 39 Q82 39 84 42 L88 52 L67 52 Z" fill={GLASS} {...thin} />
    <rect x="5" y="16" width="60" height="60" rx="3" fill={color} {...line} />
    {/* parcel on the side */}
    <rect x="22" y="32" width="26" height="22" rx="2" fill="#d9a066" {...thin} />
    <path d="M35 32 L35 54" stroke="#a9733f" strokeWidth={3} />
    <path d="M30 32 L40 32 L40 38 L30 38 Z" fill="#a9733f" opacity={0.6} />
    <Lamp x={90} y={62} w={5} h={5} />
    <Tail x={5} y={64} />
    <Wheel x={22} r={11} />
    <Wheel x={80} r={11} />
  </g>
);

export const cargoTruck = ({ color = "#9b6bff" }: ArtProps) => (
  <g>
    <rect x="3" y="70" width="70" height="4" fill={INK} />
    <rect x="3" y="24" width="66" height="44" rx="2" fill={color} {...line} />
    <path d="M14 24 L14 68 M25 24 L25 68 M36 24 L36 68 M47 24 L47 68 M58 24 L58 68" stroke={INK} strokeWidth={1.5} opacity={0.3} />
    <path d="M72 74 L72 36 Q72 30 78 30 L86 30 Q91 30 92 36 L95 50 L95 74 Z" fill="#ff8a3d" {...line} />
    <path d="M78 35 L86 35 Q88 35 89 38 L91 48 L78 48 Z" fill={GLASS} {...thin} />
    <path d="M74 26 L74 34" stroke="#a7a3b8" strokeWidth={3} strokeLinecap="round" />
    <Lamp x={90} y={60} w={5} h={5} />
    <Wheel x={13} r={8} />
    <Wheel x={30} r={8} />
    <Wheel x={66} r={8} />
    <Wheel x={86} r={8} />
  </g>
);

export const dumpTruck = ({ color = "#ffb02e" }: ArtProps) => (
  <g>
    <path d="M4 34 Q20 18 36 22 Q48 14 60 28 Z" fill="#a9733f" {...thin} />
    <circle cx="22" cy="28" r="2" fill="#7a4e2d" />
    <circle cx="44" cy="25" r="2" fill="#7a4e2d" />
    <path d="M2 30 L62 30 L58 64 L12 64 Z" fill={color} {...line} />
    <path d="M14 38 L56 38 M16 48 L55 48" stroke={INK} strokeWidth={2} opacity={0.35} />
    <rect x="8" y="64" width="58" height="6" fill="#5b5e8a" {...thin} />
    <path d="M64 74 L64 34 L82 34 Q88 34 90 40 L94 52 L95 74 Z" fill={color} {...line} />
    <path d="M69 39 L81 39 Q84 39 85 42 L89 52 L69 52 Z" fill={GLASS} {...thin} />
    <Lamp x={90} y={60} w={5} h={5} />
    <Wheel x={24} r={13} />
    <Wheel x={80} r={13} />
  </g>
);

export const cementMixer = ({ color = "#ff8a3d" }: ArtProps) => (
  <g>
    <rect x="6" y="64" width="62" height="7" fill="#5b5e8a" {...thin} />
    <g transform="rotate(-12 36 44)">
      <path d="M6 44 Q6 22 30 20 L54 22 Q66 26 68 44 Q66 62 54 66 L30 68 Q6 66 6 44 Z" fill={color} {...line} />
      <path d="M22 22 L30 66 M38 21 L44 67 M54 23 L58 64" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.85} />
      <path d="M68 40 L74 40 L74 48 L68 48" fill={HUB} {...thin} />
    </g>
    <path d="M8 60 L14 52 M58 62 L60 54" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <path d="M68 74 L68 34 L84 34 Q90 34 91 40 L95 52 L95 74 Z" fill="#f7f7fb" {...line} />
    <path d="M73 39 L83 39 Q86 39 87 42 L90 52 L73 52 Z" fill={GLASS} {...thin} />
    <Lamp x={90} y={60} w={5} h={5} />
    <Wheel x={18} r={11} />
    <Wheel x={42} r={11} />
    <Wheel x={82} r={11} />
  </g>
);

export const garbageTruck = ({ color = "#2fb36b" }: ArtProps) => (
  <g>
    <path d="M14 74 L4 64 L4 24 Q4 20 8 20 L62 20 L62 74 Z" fill={color} {...line} />
    <path d="M4 44 L14 44 L14 74" fill="none" {...thin} />
    <path d="M6 48 L12 48 L12 66 L7 62 Z" fill={INK} opacity={0.75} />
    {/* rubbish bin on the side */}
    <path d="M26 34 L46 34 L44 60 L28 60 Z" fill="#8a87a3" {...thin} />
    <rect x="24" y="30" width="24" height="5" rx="2" fill="#5b5e8a" {...thin} />
    <path d="M32 38 L32 56 M36 38 L36 56 M40 38 L40 56" stroke="#fff" strokeWidth={1.8} opacity={0.7} />
    <path d="M62 74 L62 34 L80 34 Q86 34 88 40 L93 52 Q95 54 95 58 L95 74 Z" fill={color} {...line} />
    <path d="M67 39 L79 39 Q82 39 84 42 L88 52 L67 52 Z" fill={GLASS} {...thin} />
    <rect x="62" y="56" width="33" height="4" fill="#fff" opacity={0.85} />
    <rect x="70" y="27" width="6" height="7" rx="2" fill="#ffb02e" {...thin} />
    <Lamp x={90} y={63} w={5} h={4} />
    <Wheel x={24} r={11} />
    <Wheel x={80} r={11} />
  </g>
);

export const towTruck = ({ color = "#ffb02e" }: ArtProps) => (
  <g>
    {/* boom + hook */}
    <path d="M40 56 L20 24" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d="M40 56 L20 24" stroke="#8a87a3" strokeWidth={3.5} strokeLinecap="round" />
    <path d="M20 24 L12 24 L12 44" fill="none" stroke={INK} strokeWidth={2} />
    <path d="M12 44 L12 50 Q12 54 8 54 Q5 54 5 51" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <path d="M4 74 L4 58 L54 58 L54 74 Z" fill={color} {...line} />
    <path d="M54 74 L54 32 Q54 28 58 28 L76 28 Q82 28 85 34 L90 48 Q95 49 95 56 L95 74 Z" fill={color} {...line} />
    <path d="M59 33 L75 33 Q78 33 80 37 L84 48 L59 48 Z" fill={GLASS} {...thin} />
    <rect x="62" y="22" width="12" height="6" rx="2" fill="#ff8a3d" {...thin} />
    <path d="M4 64 L54 64" stroke={INK} strokeWidth={2} opacity={0.4} />
    <Lamp x={89} y={56} w={6} h={5} />
    <Wheel x={22} r={11} />
    <Wheel x={78} r={11} />
  </g>
);

export const tractor = ({ color = "#2fb36b" }: ArtProps) => (
  <g>
    <path d="M80 44 L80 24" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <path d="M78 24 L82 24" stroke={INK} strokeWidth={3} />
    <path d="M14 40 L14 18 Q14 14 18 14 L48 14 Q52 14 52 18 L52 44 Z" fill="none" {...line} />
    <path d="M18 20 L48 20 L48 40 L18 40 Z" fill={GLASS} {...thin} />
    <path d="M8 66 L8 44 Q8 40 12 40 L52 40 L52 48 L90 48 Q95 48 95 54 L95 66 Z" fill={color} {...line} />
    <path d="M14 14 L52 14" stroke={color} strokeWidth={5} strokeLinecap="round" />
    <path d="M58 54 L88 54 M58 59 L88 59" stroke={INK} strokeWidth={1.8} opacity={0.4} />
    <Lamp x={89} y={51} w={5} h={4} />
    <Wheel x={28} r={22} />
    <circle cx="28" cy="64" r="13" fill="none" stroke="#5b5e8a" strokeWidth={2} strokeDasharray="3 4" />
    <Wheel x={80} r={12} />
  </g>
);

/* ---------- construction ---------- */

export const forklift = ({ color = "#ffb02e" }: ArtProps) => (
  <g>
    {/* mast + forks + crate */}
    <path d="M72 82 L72 12 M80 82 L80 12" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <path d="M72 30 L80 30 M72 56 L80 56" stroke={INK} strokeWidth={2} />
    <path d="M78 50 L96 50" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <rect x="80" y="30" width="16" height="18" rx="1" fill="#d9a066" {...thin} />
    <path d="M80 39 L96 39 M88 30 L88 48" stroke="#a9733f" strokeWidth={2} />
    {/* overhead guard */}
    <path d="M30 46 L36 18 L62 18 L64 46" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
    <rect x="44" y="40" width="10" height="6" rx="2" fill={INK} />
    <path d="M58 32 L54 42" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    {/* body */}
    <path d="M8 76 L8 52 Q8 46 16 46 L68 46 L70 76 Z" fill={color} {...line} />
    <path d="M8 56 Q8 50 14 50 L26 50 L26 76 L8 76 Z" fill="#5b5e8a" {...thin} />
    <Lamp x={62} y={50} w={4} h={4} />
    <Wheel x={22} r={10} />
    <Wheel x={58} r={10} />
  </g>
);

export const excavator = ({ color = "#ffc21a" }: ArtProps) => (
  <g>
    {/* boom + stick + bucket */}
    <path d="M44 50 L66 16 L86 50" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M44 50 L66 16 L86 50" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M54 40 L62 26" stroke={INK} strokeWidth={2} />
    <circle cx="66" cy="16" r="2.5" fill={HUB} {...thin} />
    <path d="M80 50 L94 50 L94 60 Q94 72 82 74 L78 74 L82 68 L78 66 Z" fill="#8a87a3" {...line} />
    <path d="M80 74 L78 79 M86 74 L85 79 M91 70 L92 76" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
    {/* house + cab */}
    <rect x="8" y="52" width="50" height="16" rx="3" fill={color} {...line} />
    <path d="M26 52 L26 30 Q26 26 30 26 L44 26 Q48 26 49 30 L52 52 Z" fill={color} {...line} />
    <path d="M30 31 L44 31 L47 48 L30 48 Z" fill={GLASS} {...thin} />
    <path d="M14 52 L14 44" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
    <Track x1={6} x2={62} />
  </g>
);

export const backhoe = ({ color = "#ffc21a" }: ArtProps) => (
  <g>
    {/* rear digging arm (left) */}
    <path d="M18 50 L6 22 L14 10" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 50 L6 22 L14 10" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 8 L22 6 L24 14 Q20 20 14 16 Z" fill="#8a87a3" {...thin} />
    {/* front loader arm + bucket (right) */}
    <path d="M64 50 L84 62" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M64 50 L84 62" stroke={color} strokeWidth={4} strokeLinecap="round" />
    <path d="M80 52 Q92 50 96 56 L96 82 L80 82 Q84 74 86 66 Q86 58 80 52 Z" fill="#8a87a3" {...line} />
    <path d="M90 58 Q92 68 90 78" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.5} />
    {/* cab */}
    <path d="M26 46 L28 18 L56 18 L58 46" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M30 22 L54 22 L55 44 L30 44 Z" fill={GLASS} {...thin} />
    <rect x="24" y="14" width="36" height="6" rx="2" fill={color} {...line} />
    {/* body */}
    <path d="M12 70 L12 50 Q12 44 18 44 L60 44 L60 52 L76 52 Q80 52 80 56 L80 70 Z" fill={color} {...line} />
    <path d="M72 36 L72 52" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
    <Wheel x={30} r={17} />
    <Wheel x={70} r={11} />
  </g>
);

export const bulldozer = ({ color = "#ffc21a" }: ArtProps) => (
  <g>
    {/* push arm + big blade */}
    <path d="M50 62 L80 66" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path d="M78 38 Q90 40 92 52 Q94 70 88 86 L80 86 Q84 66 78 38 Z" fill="#8a87a3" {...line} />
    <path d="M84 46 Q88 60 85 80" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.5} />
    {/* cab with cage */}
    <path d="M18 48 L20 18 L48 18 L50 48" fill={color} {...line} />
    <path d="M24 22 L44 22 L46 44 L24 44 Z" fill={GLASS} {...thin} />
    <rect x="14" y="14" width="40" height="6" rx="2" fill={color} {...line} />
    {/* body */}
    <path d="M6 70 L6 52 Q6 46 12 46 L70 46 Q76 46 76 52 L76 70 Z" fill={color} {...line} />
    <path d="M62 46 L62 34" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <path d="M54 54 L70 54 M54 59 L70 59" stroke={INK} strokeWidth={1.8} opacity={0.4} />
    <Track x1={4} x2={76} />
  </g>
);

export const roadRoller = ({ color = "#ffc21a" }: ArtProps) => (
  <g>
    {/* canopy */}
    <path d="M18 50 L18 22 M44 50 L44 22" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <rect x="12" y="16" width="38" height="7" rx="3" fill={color} {...line} />
    <path d="M24 42 L30 32 L38 32" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <rect x="22" y="40" width="12" height="5" rx="2" fill={INK} />
    {/* body */}
    <path d="M6 72 L6 52 Q6 46 12 46 L52 46 L58 40 L80 40 Q86 40 86 46 L86 54 L60 60 L56 72 Z" fill={color} {...line} />
    {/* big front drum */}
    <path d="M60 50 L84 50 L84 56" fill="none" stroke={INK} strokeWidth={3} />
    <circle cx="74" cy="68" r="18" fill="#a7a3b8" {...line} />
    <circle cx="74" cy="68" r="11" fill="none" stroke="#fff" strokeWidth={2} opacity={0.5} />
    <circle cx="74" cy="68" r="4" fill={INK} />
    <Wheel x={20} r={11} />
    <path d="M2 86.5 L98 86.5" stroke="#8a87a3" strokeWidth={2} strokeLinecap="round" opacity={0.6} />
  </g>
);

export const crane = ({ color = "#ffb02e" }: ArtProps) => {
  const rungs = [];
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    const ax = r2(34 + (84 - 34) * t);
    const ay = r2(52 + (6 - 52) * t);
    rungs.push(`M${ax} ${ay} L${r2(ax + 5)} ${r2(ay + 4)}`);
  }
  return (
    <g>
      {/* tall lattice boom */}
      <path d="M34 52 L84 6 L89 10 L40 56 Z" fill={color} {...line} />
      <path d={rungs.join(" ")} stroke={INK} strokeWidth={1.6} />
      <path d="M87 9 L87 32" stroke={INK} strokeWidth={1.8} />
      <path d="M84 32 L90 32 L90 36 Q90 42 86 42 Q83 42 83 39" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      {/* turntable cab */}
      <rect x="22" y="46" width="28" height="16" rx="3" fill={color} {...line} />
      <Win x={38} y={49} w={9} h={9} />
      {/* outrigger */}
      <path d="M8 66 L4 82 M60 66 L64 82" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <path d="M0 83 L8 83 M60 83 L68 83" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      {/* carrier truck */}
      <rect x="4" y="62" width="70" height="10" rx="2" fill="#5b5e8a" {...line} />
      <path d="M72 74 L72 40 Q72 36 76 36 L86 36 Q91 36 92 42 L95 54 L95 74 Z" fill={color} {...line} />
      <path d="M77 41 L86 41 Q88 41 89 44 L91 52 L77 52 Z" fill={GLASS} {...thin} />
      <Lamp x={90} y={60} w={5} h={5} />
      <Wheel x={14} r={9} />
      <Wheel x={34} r={9} />
      <Wheel x={56} r={9} />
      <Wheel x={84} r={9} />
    </g>
  );
};

export const concretePump = ({ color = "#ff4d5e" }: ArtProps) => (
  <g>
    {/* folded zig-zag boom with pipe */}
    <path d="M60 46 L14 30 L66 22 L20 14" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M60 46 L14 30 L66 22 L20 14" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="14" cy="30" r="2.5" fill={HUB} {...thin} />
    <circle cx="66" cy="22" r="2.5" fill={HUB} {...thin} />
    <path d="M20 14 Q10 14 10 22" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    {/* pump tower */}
    <rect x="54" y="42" width="12" height="16" rx="2" fill={color} {...line} />
    {/* hopper at back */}
    <path d="M2 52 L14 52 L12 62 L4 62 Z" fill="#8a87a3" {...thin} />
    {/* chassis + outriggers */}
    <rect x="4" y="58" width="68" height="12" rx="2" fill="#f7f7fb" {...line} />
    <path d="M18 64 L48 64" stroke={color} strokeWidth={3} />
    <path d="M26 70 L22 82 M48 70 L52 82" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <path d="M18 83 L26 83 M48 83 L56 83" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <path d="M72 74 L72 40 Q72 36 76 36 L86 36 Q91 36 92 42 L95 54 L95 74 Z" fill="#f7f7fb" {...line} />
    <path d="M77 41 L86 41 Q88 41 89 44 L91 52 L77 52 Z" fill={GLASS} {...thin} />
    <Lamp x={90} y={60} w={5} h={5} />
    <Wheel x={12} r={9} />
    <Wheel x={36} r={9} />
    <Wheel x={84} r={9} />
  </g>
);

/* ---------- emergency ---------- */

export const policeCar = ({ color = "#2f6fe0" }: ArtProps) => (
  <g>
    <LightBar x={42} y={28} w={18} />
    <path d="M6 76 L6 62 Q6 55 15 54 L27 53 L36 40 Q39 36 46 36 L62 36 Q68 36 72 42 L79 53 L88 54 Q94 55 94 62 L94 76 Z" fill={color} {...line} />
    <path d="M30 54 L80 54 L80 72 L30 72 Z" fill="#fff" />
    <path d="M37 52 L43 41 L54 41 L54 52 Z M58 52 L58 41 L66 41 L73 52 Z" fill={GLASS} {...thin} />
    <path d="M6 76 L6 62 Q6 55 15 54 L27 53 L36 40 Q39 36 46 36 L62 36 Q68 36 72 42 L79 53 L88 54 Q94 55 94 62 L94 76 Z" fill="none" {...line} />
    <path d="M55 54 L55 72" stroke={INK} strokeWidth={1.5} opacity={0.5} />
    <polygon points="44,56 45.6,60.2 50,60.4 46.6,63.2 47.8,67.6 44,65 40.2,67.6 41.4,63.2 38,60.4 42.4,60.2" fill="#ffd23f" {...thin} strokeWidth={1.2} />
    <Lamp x={88} y={57} w={6} h={5} />
    <Tail x={6} y={57} />
    <Wheel x={26} r={11} />
    <Wheel x={76} r={11} />
  </g>
);

export const ambulance = ({ color = "#f7f7fb" }: ArtProps) => (
  <g>
    <LightBar x={64} y={22} w={16} />
    <rect x="6" y="18" width="6" height="5" rx="2" fill="#ff4d5e" {...thin} />
    <path d="M5 76 L5 26 Q5 22 9 22 L60 22 L60 28 L80 28 Q86 28 88 34 L93 50 Q95 52 95 58 L95 76 Z" fill={color} {...line} />
    <path d="M64 33 L79 33 Q82 33 84 36 L88 48 L64 48 Z" fill={GLASS} {...thin} />
    <path d="M60 28 L60 74" stroke={INK} strokeWidth={2} opacity={0.4} />
    <rect x="5" y="56" width="90" height="5" fill="#ff4d5e" />
    <path d="M5 76 L5 26 Q5 22 9 22 L60 22 L60 28 L80 28 Q86 28 88 34 L93 50 Q95 52 95 58 L95 76 Z" fill="none" {...line} />
    {/* red cross */}
    <path d="M26 30 L36 30 L36 37 L43 37 L43 47 L36 47 L36 54 L26 54 L26 47 L19 47 L19 37 L26 37 Z" fill="#ff4d5e" {...thin} />
    <Lamp x={89} y={63} w={6} h={5} />
    <Wheel x={22} r={11} />
    <Wheel x={78} r={11} />
  </g>
);

export const fireTruck = ({ color = "#ff3b3b" }: ArtProps) => {
  const rungs = [];
  for (let x = 10; x <= 66; x += 7) rungs.push(`M${x} 15 L${x} 23`);
  return (
    <g>
      <path d="M6 74 L6 32 L68 32 L68 26 Q68 22 72 22 L84 22 Q90 22 91 28 L95 46 L95 74 Z" fill={color} {...line} />
      {/* ladder on top */}
      <path d="M16 32 L16 24 M58 32 L58 24" stroke={INK} strokeWidth={3} />
      <rect x="4" y="14" width="70" height="10" rx="1" fill="#e8e6f0" {...line} />
      <path d={rungs.join(" ")} stroke={INK} strokeWidth={2.5} />
      <rect x="74" y="16" width="10" height="6" rx="2" fill="#3d7bff" {...thin} />
      <path d="M73 27 L84 27 Q87 27 88 30 L91 44 L73 44 Z" fill={GLASS} {...thin} />
      {/* lockers + hose reel */}
      <rect x="10" y="38" width="16" height="18" rx="2" fill="none" {...thin} />
      <rect x="30" y="38" width="16" height="18" rx="2" fill="none" {...thin} />
      <circle cx="58" cy="47" r="7" fill="#ffd23f" {...thin} />
      <circle cx="58" cy="47" r="3" fill={INK} />
      <rect x="6" y="60" width="89" height="4" fill="#fff" opacity={0.9} />
      <Lamp x={90} y={66} w={5} h={4} />
      <Wheel x={22} r={11} />
      <Wheel x={80} r={11} />
    </g>
  );
};

export const rescueVehicle = ({ color = "#ff8a1f" }: ArtProps) => (
  <g>
    <LightBar x={8} y={14} w={56} />
    <path d="M4 76 L4 24 Q4 20 8 20 L66 20 L66 28 L80 28 Q86 28 88 34 L93 50 Q95 52 95 58 L95 76 Z" fill={color} {...line} />
    <path d="M70 33 L80 33 Q83 33 84 36 L88 48 L70 48 Z" fill={GLASS} {...thin} />
    {/* roll-up compartment shutters */}
    {[8, 28, 48].map((x) => (
      <g key={x}>
        <rect x={x} y={26} width={16} height={26} rx={1.5} fill="#e8e6f0" {...thin} />
        <path d={`M${x} 31 L${x + 16} 31 M${x} 36 L${x + 16} 36 M${x} 41 L${x + 16} 41 M${x} 46 L${x + 16} 46`} stroke={INK} strokeWidth={1.2} opacity={0.5} />
      </g>
    ))}
    {/* reflective checker band */}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
      <rect key={i} x={4 + i * 8.2} y={57} width={4.1} height={5} fill={i % 2 ? "#ffd23f" : "#3d7bff"} />
    ))}
    <path d="M4 76 L4 24 Q4 20 8 20 L66 20 L66 28 L80 28 Q86 28 88 34 L93 50 Q95 52 95 58 L95 76 Z" fill="none" {...line} />
    <rect x="88" y="66" width="9" height="7" rx="2" fill="#5b5e8a" {...thin} />
    <Lamp x={89} y={52} w={5} h={4} />
    <Wheel x={22} r={13} />
    <Wheel x={76} r={13} />
  </g>
);

/* ---------- fun & special ---------- */

export const racingCar = ({ color = "#ff3b3b" }: ArtProps) => (
  <g>
    {/* rear wing */}
    <path d="M10 50 L10 38" stroke={INK} strokeWidth={3} />
    <rect x="4" y="32" width="16" height="7" rx="2" fill={color} {...line} />
    {/* body */}
    <path d="M8 74 L8 54 Q8 50 14 50 L36 50 Q42 42 52 44 L60 52 L92 62 Q96 64 94 70 L92 74 Z" fill={color} {...line} />
    <path d="M84 72 L98 72" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    {/* driver helmet */}
    <circle cx="46" cy="42" r="7" fill="#ffd23f" {...line} />
    <path d="M47 39 L53 39 L53 44 L48 44 Z" fill={GLASS} {...thin} />
    <circle cx="70" cy="62" r="5" fill="#fff" {...thin} />
    <path d="M70 59.5 L70 64.5" stroke={INK} strokeWidth={2} />
    <path d="M14 60 L60 60" stroke="#fff" strokeWidth={3} />
    <Wheel x={24} r={13} />
    <Wheel x={78} r={12} />
  </g>
);

export const goKart = ({ color = "#2fb36b" }: ArtProps) => (
  <g>
    {/* driver */}
    <path d="M38 62 L40 46 Q42 40 50 42 L56 60" fill="#3d8bfd" {...line} />
    <circle cx="46" cy="32" r="11" fill="#ff4d5e" {...line} />
    <path d="M47 28 L57 28 Q58 34 56 36 L48 36 Z" fill={GLASS} {...thin} />
    <path d="M52 50 L62 46" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <path d="M62 54 L64 42" stroke={INK} strokeWidth={3} />
    <ellipse cx="64" cy="42" rx="2" ry="5" fill={INK} />
    {/* low kart frame */}
    <path d="M10 64 L30 60 L80 62 L92 68 L90 74 L8 74 Z" fill={color} {...line} />
    <rect x="4" y="60" width="10" height="12" rx="3" fill="#8a87a3" {...thin} />
    <path d="M22 50 L22 60 M16 50 L28 50" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
    <Wheel x={22} r={10} />
    <Wheel x={78} r={9} />
  </g>
);

export const monsterTruck = ({ color = "#9b6bff" }: ArtProps) => (
  <g>
    <path d="M24 50 L34 40 M76 50 L66 40" stroke="#8a87a3" strokeWidth={5} strokeLinecap="round" />
    <path d="M4 46 L4 30 L42 30 L46 16 Q48 12 54 12 L66 12 Q72 12 74 18 L78 28 Q96 29 96 38 L96 46 Z" fill={color} {...line} />
    <path d="M51 17 L64 17 Q68 17 69 20 L72 28 L51 28 Z" fill={GLASS} {...thin} />
    <path d="M8 38 L36 38" stroke="#ffd23f" strokeWidth={4} strokeLinecap="round" />
    <path d="M50 36 Q60 32 64 40 Q68 32 80 36" fill="none" stroke="#ffd23f" strokeWidth={3} strokeLinecap="round" />
    <Lamp x={90} y={33} w={5} h={4} />
    <Wheel x={24} r={22} />
    <Wheel x={76} r={22} />
    {[0, 1].map((k) => {
      const cx = k ? 76 : 24;
      const d = [0, 45, 90, 135, 180, 225, 270, 315]
        .map((a) => {
          const t = (a * Math.PI) / 180;
          return `M${r2(cx + Math.cos(t) * 17)} ${r2(64 + Math.sin(t) * 17)} L${r2(cx + Math.cos(t) * 22)} ${r2(64 + Math.sin(t) * 22)}`;
        })
        .join(" ");
      return <path key={k} d={d} stroke="#5b5e8a" strokeWidth={3} />;
    })}
  </g>
);

export const snowplow = ({ color = "#3d8bfd" }: ArtProps) => (
  <g>
    {/* snow */}
    <path d="M70 86 Q74 70 84 72 Q90 62 98 70 L98 86 Z" fill="#fff" {...thin} />
    <path d="M2 86 Q10 80 20 84" fill="none" stroke={HUB} strokeWidth={2} />
    {/* truck */}
    <path d="M4 74 L4 40 L44 40 L44 26 Q44 22 48 22 L62 22 Q68 22 70 28 L74 42 Q78 44 78 50 L78 74 Z" fill={color} {...line} />
    <path d="M4 40 Q6 34 14 36 Q22 32 30 36 Q38 34 44 38" fill="#fff" {...thin} />
    <path d="M49 27 L61 27 Q64 27 65 30 L68 40 L49 40 Z" fill={GLASS} {...thin} />
    <rect x="50" y="16" width="10" height="6" rx="2" fill="#ffb02e" {...thin} />
    {/* angled plow blade */}
    <path d="M78 60 L84 60" stroke={INK} strokeWidth={5} />
    <path d="M80 46 Q94 44 96 54 L94 86 L82 86 Q88 66 80 46 Z" fill="#ffb02e" {...line} />
    <path d="M86 52 L92 58 M86 64 L92 70" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
    <Wheel x={20} r={12} />
    <Wheel x={62} r={12} />
  </g>
);

export const golfCart = ({ color = "#f7f7fb" }: ArtProps) => (
  <g>
    {/* roof on posts */}
    <path d="M20 22 L18 56 M70 22 L76 52" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <rect x="12" y="16" width="64" height="7" rx="3" fill="#2fb36b" {...line} />
    <path d="M70 24 L76 50" stroke={GLASS} strokeWidth={4} opacity={0.9} />
    {/* golf bag */}
    <rect x="4" y="34" width="10" height="26" rx="3" fill="#ff4d5e" {...thin} />
    <path d="M6 34 L4 26 M9 34 L9 24 M12 34 L15 27" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    <circle cx="4" cy="25" r="1.8" fill={HUB} />
    <circle cx="9" cy="23" r="1.8" fill={HUB} />
    <circle cx="15" cy="26" r="1.8" fill={HUB} />
    {/* seat */}
    <path d="M26 56 L26 40 Q26 36 30 36 L36 36 L36 56 Z" fill="#2fb36b" {...thin} />
    <path d="M60 52 L66 40" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <ellipse cx="66" cy="40" rx="4.5" ry="1.8" fill={INK} />
    {/* body */}
    <path d="M10 76 L10 58 Q10 54 14 54 L52 54 Q56 54 60 50 L80 50 Q92 52 92 62 L92 76 Z" fill={color} {...line} />
    <Lamp x={86} y={56} w={5} h={4} />
    <Wheel x={26} r={10} />
    <Wheel x={76} r={10} />
  </g>
);

export const electricCar = ({ color = "#2fd0b8" }: ArtProps) => (
  <g>
    {/* charging cable + plug */}
    <path d="M14 62 Q4 66 6 76 Q8 84 2 86" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <path d="M10 56 L20 56 L20 66 L10 66 Z" fill="#8a87a3" {...thin} />
    <path d="M14 56 L14 52 M18 56 L18 52" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    {/* bubbly little car */}
    <path d="M18 76 L18 54 Q18 30 46 28 L56 28 Q76 30 82 50 Q92 52 92 62 L92 76 Z" fill={color} {...line} />
    <path d="M28 50 Q30 36 46 34 L48 34 L48 50 Z M53 34 L56 34 Q70 36 74 50 L53 50 Z" fill={GLASS} {...thin} />
    {/* lightning bolt */}
    <path d="M56 54 L46 66 L53 66 L49 76 L62 62 L55 62 L60 54 Z" fill="#ffd23f" {...thin} />
    <Lamp x={86} y={58} w={6} h={5} />
    <Wheel x={34} r={11} />
    <Wheel x={76} r={11} />
  </g>
);
