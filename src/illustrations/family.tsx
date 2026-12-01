import { line, thin, INK, Eyes, Cheeks, Smile, type ArtProps } from "./kit";

// Original cartoon portraits of the family (head and shoulders, 100×100).
// Same look as the child in "My Amazing Body". Parents can replace any portrait
// with a real photo in the family album; photos stay on the device.

const SKIN = "#f2c9a0";
const HAIR = "#3b2a26";

export const zekeFace = ({ color = "#3fb8f5" }: ArtProps) => (
  <g>
    <path d="M16 100 Q16 78 50 75 Q84 78 84 100 Z" fill={color} {...line} />
    <path d="M42 76 Q50 82 58 76" fill="none" {...thin} />
    <rect x="44" y="62" width="12" height="14" fill={SKIN} {...line} />
    <ellipse cx="24" cy="47" rx="5" ry="7" fill={SKIN} {...line} />
    <ellipse cx="76" cy="47" rx="5" ry="7" fill={SKIN} {...line} />
    <ellipse cx="50" cy="44" rx="26" ry="27" fill={SKIN} {...line} />
    <path d="M24 40 Q20 12 50 12 Q80 12 76 40 Q72 26 61 28 Q53 19 45 26 Q33 23 24 40 Z" fill={HAIR} {...line} />
    <path d="M37 38 q5 -3 9 0 M54 38 q5 -3 9 0" fill="none" stroke={HAIR} strokeWidth="2.5" strokeLinecap="round" />
    <Eyes x1={41} x2={59} y={46} r={3.6} />
    <Cheeks x1={33} x2={67} y={54} />
    <path d="M42 57 Q50 66 58 57 Z" fill="#8a2a3a" {...thin} />
    <rect x="45" y="57" width="10" height="2.5" rx="1" fill="#fff" />
  </g>
);

export const mamaFace = ({ color = "#ff7eb6" }: ArtProps) => (
  <g>
    {/* long hair behind */}
    <path d="M20 46 Q14 10 50 10 Q86 10 80 46 L84 84 Q70 90 64 74 L36 74 Q30 90 16 84 Z" fill={HAIR} {...line} />
    <path d="M16 100 Q16 80 50 77 Q84 80 84 100 Z" fill={color} {...line} />
    <path d="M40 78 Q50 88 60 78" fill="none" {...thin} />
    <rect x="44" y="62" width="12" height="15" fill={SKIN} {...line} />
    <ellipse cx="50" cy="44" rx="24" ry="27" fill={SKIN} {...line} />
    <path d="M26 42 Q26 16 50 16 Q74 16 74 42 Q68 26 54 27 Q46 22 38 28 Q30 30 26 42 Z" fill={HAIR} {...line} />
    <circle cx="27" cy="58" r="3" fill="#ffc727" {...thin} />
    <circle cx="73" cy="58" r="3" fill="#ffc727" {...thin} />
    <Eyes x1={41} x2={59} y={46} r={3.4} />
    <path d="M36 42 l-2 -3 M39 40.5 l-1 -3.5 M64 42 l2 -3 M61 40.5 l1 -3.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    <Cheeks x1={33} x2={67} y={54} />
    <path d="M43 58 Q50 65 57 58" fill="#ff7e9a" {...thin} />
  </g>
);

export const papaFace = ({ color = "#2fc99a" }: ArtProps) => (
  <g>
    <path d="M12 100 Q12 76 50 73 Q88 76 88 100 Z" fill={color} {...line} />
    <path d="M40 74 L50 86 L60 74" fill="#fff" {...thin} />
    <rect x="43" y="61" width="14" height="15" fill={SKIN} {...line} />
    <ellipse cx="23" cy="46" rx="5" ry="7" fill={SKIN} {...line} />
    <ellipse cx="77" cy="46" rx="5" ry="7" fill={SKIN} {...line} />
    <ellipse cx="50" cy="43" rx="27" ry="28" fill={SKIN} {...line} />
    <path d="M23 38 Q22 12 50 12 Q78 12 77 38 Q74 25 64 24 L36 24 Q26 25 23 38 Z" fill={HAIR} {...line} />
    <path d="M35 36 q6 -4 11 0 M54 36 q6 -4 11 0" fill="none" stroke={HAIR} strokeWidth="3.5" strokeLinecap="round" />
    <Eyes x1={41} x2={59} y={45} r={3.4} />
    <Cheeks x1={32} x2={68} y={54} />
    <Smile cx={50} y={58} w={14} />
  </g>
);

/** The three of them together with a heart. */
export const familyTogether = () => (
  <g>
    <path d="M50 30 Q40 18 32 26 Q26 34 50 50 Q74 34 68 26 Q60 18 50 30 Z" fill="#ff4d6d" {...thin} opacity="0.9" />
    <g transform="translate(-4 34) scale(0.58)">{mamaFace({})}</g>
    <g transform="translate(46 32) scale(0.6)">{papaFace({})}</g>
    <g transform="translate(26 50) scale(0.5)">{zekeFace({})}</g>
  </g>
);
