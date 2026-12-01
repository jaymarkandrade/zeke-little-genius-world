import { line, thin, INK, Eyes, Cheeks, Smile, r2, type ArtProps } from "./kit";

export const cat = ({ color = "#ffa94d" }: ArtProps) => (
  <g>
    <path d="M24 40 L22 14 L42 28 Z" fill={color} {...line} />
    <path d="M76 40 L78 14 L58 28 Z" fill={color} {...line} />
    <path d="M27 34 L26 22 L36 29 Z" fill="#ffc9d6" />
    <path d="M73 34 L74 22 L64 29 Z" fill="#ffc9d6" />
    <ellipse cx="50" cy="55" rx="34" ry="30" fill={color} {...line} />
    <Eyes x1={38} x2={62} y={50} r={3.8} />
    <Cheeks x1={30} x2={70} y={61} />
    <path d="M47 58 L53 58 L50 62 Z" fill="#ff7e9a" {...thin} />
    <path d="M50 62 Q46 68 42 65 M50 62 Q54 68 58 65" fill="none" {...thin} />
    <path d="M18 58 L34 60 M18 66 L34 64 M82 58 L66 60 M82 66 L66 64" {...thin} />
  </g>
);

export const dog = ({ color = "#c98b5b" }: ArtProps) => (
  <g>
    <ellipse cx="50" cy="54" rx="31" ry="29" fill={color} {...line} />
    <path d="M22 30 Q8 36 12 62 Q20 70 27 56 Z" fill="#7a4e2d" {...line} />
    <path d="M78 30 Q92 36 88 62 Q80 70 73 56 Z" fill="#7a4e2d" {...line} />
    <ellipse cx="50" cy="66" rx="16" ry="12" fill="#f4dcc4" {...line} />
    <Eyes x1={39} x2={61} y={48} r={3.8} />
    <ellipse cx="50" cy="60" rx="5.5" ry="4" fill={INK} />
    <path d="M50 64 L50 68 M44 69 Q50 73 56 69" fill="none" {...thin} />
    <path d="M47 72 Q50 82 53 72 Z" fill="#ff7e9a" {...thin} />
  </g>
);

export const lion = ({ color = "#ffb627" }: ArtProps) => (
  <g>
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <circle key={i} cx={r2(50 + Math.cos(a) * 32)} cy={r2(52 + Math.sin(a) * 32)} r="12" fill="#e0782b" {...line} />;
    })}
    <circle cx="50" cy="52" r="30" fill="#e0782b" />
    <circle cx="27" cy="32" r="7" fill={color} {...line} />
    <circle cx="73" cy="32" r="7" fill={color} {...line} />
    <circle cx="50" cy="54" r="26" fill={color} {...line} />
    <Eyes x1={40} x2={60} y={49} r={3.4} />
    <Cheeks x1={33} x2={67} y={60} />
    <ellipse cx="50" cy="63" rx="10" ry="7" fill="#fff1d0" />
    <path d="M46 58 L54 58 L50 62 Z" fill="#7a3e1a" {...thin} />
    <path d="M50 62 Q46 68 43 65 M50 62 Q54 68 57 65" fill="none" {...thin} />
  </g>
);

export const monkey = ({ color = "#9b6a43" }: ArtProps) => (
  <g>
    <circle cx="17" cy="50" r="11" fill="#f2c9a0" {...line} />
    <circle cx="83" cy="50" r="11" fill="#f2c9a0" {...line} />
    <circle cx="50" cy="50" r="32" fill={color} {...line} />
    <path d="M26 56 Q26 32 42 36 Q50 30 58 36 Q74 32 74 56 Q74 82 50 82 Q26 82 26 56 Z" fill="#f2c9a0" {...line} />
    <Eyes x1={41} x2={59} y={48} r={3.4} />
    <circle cx="46" cy="60" r="1.6" fill={INK} />
    <circle cx="54" cy="60" r="1.6" fill={INK} />
    <path d="M40 67 Q50 76 60 67" fill="none" {...line} strokeWidth={2.5} />
  </g>
);

export const rabbit = ({ color = "#f4f0ff" }: ArtProps) => (
  <g>
    <ellipse cx="38" cy="24" rx="8" ry="20" fill={color} {...line} />
    <ellipse cx="62" cy="24" rx="8" ry="20" fill={color} {...line} />
    <ellipse cx="38" cy="25" rx="3.5" ry="13" fill="#ffc9d6" />
    <ellipse cx="62" cy="25" rx="3.5" ry="13" fill="#ffc9d6" />
    <ellipse cx="50" cy="62" rx="29" ry="26" fill={color} {...line} />
    <Eyes x1={40} x2={60} y={58} r={3.6} />
    <Cheeks x1={32} x2={68} y={68} />
    <path d="M47 65 L53 65 L50 68 Z" fill="#ff7e9a" {...thin} />
    <path d="M50 68 L50 72 M46 72 L46 77 L50 77 M54 72 L54 77 L50 77" fill="#fff" {...thin} />
  </g>
);

export const tiger = ({ color = "#ff9a3c" }: ArtProps) => (
  <g>
    <circle cx="25" cy="28" r="9" fill={color} {...line} />
    <circle cx="75" cy="28" r="9" fill={color} {...line} />
    <circle cx="25" cy="28" r="4" fill="#ffe0c2" />
    <circle cx="75" cy="28" r="4" fill="#ffe0c2" />
    <ellipse cx="50" cy="54" rx="33" ry="30" fill={color} {...line} />
    <path d="M50 24 L46 34 M50 24 L54 34 M40 26 L42 34 M60 26 L58 34 M18 50 L28 52 M18 58 L28 58 M82 50 L72 52 M82 58 L72 58" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
    <ellipse cx="50" cy="66" rx="17" ry="12" fill="#fff6ea" />
    <Eyes x1={39} x2={61} y={49} r={3.6} />
    <path d="M45 60 L55 60 L50 65 Z" fill="#ff7e9a" {...thin} />
    <path d="M50 65 Q46 71 42 68 M50 65 Q54 71 58 68" fill="none" {...thin} />
  </g>
);

export const zebra = ({ color = "#ffffff" }: ArtProps) => (
  <g>
    <path d="M32 26 L28 8 L42 20 Z M68 26 L72 8 L58 20 Z" fill={color} {...line} />
    <path d="M40 18 Q50 6 60 18 L58 26 L42 26 Z" fill={INK} />
    <path d="M30 30 Q50 18 70 30 Q78 58 66 80 Q50 92 34 80 Q22 58 30 30 Z" fill={color} {...line} />
    <path d="M33 38 Q42 40 46 34 M67 38 Q58 40 54 34 M29 50 Q38 50 42 46 M71 50 Q62 50 58 46 M32 62 Q38 60 40 56 M68 62 Q62 60 60 56" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="50" cy="76" rx="15" ry="11" fill="#9d8fae" {...line} />
    <Eyes x1={40} x2={60} y={46} r={3.4} />
    <circle cx="45" cy="76" r="2" fill={INK} />
    <circle cx="55" cy="76" r="2" fill={INK} />
  </g>
);

export const elephant = ({ color = "#a7b6d6" }: ArtProps) => (
  <g>
    <ellipse cx="20" cy="46" rx="17" ry="22" fill={color} {...line} />
    <ellipse cx="80" cy="46" rx="17" ry="22" fill={color} {...line} />
    <ellipse cx="20" cy="46" rx="10" ry="14" fill="#f5c6d6" />
    <ellipse cx="80" cy="46" rx="10" ry="14" fill="#f5c6d6" />
    <circle cx="50" cy="46" r="26" fill={color} {...line} />
    <path d="M42 58 Q40 80 50 90 Q58 94 62 88 Q54 84 56 62 Z" fill={color} {...line} />
    <Eyes x1={40} x2={60} y={42} r={3.4} />
    <Cheeks x1={33} x2={67} y={54} />
  </g>
);

export const fish = ({ color = "#3fb8f5" }: ArtProps) => (
  <g>
    <path d="M70 50 L92 32 L90 68 Z" fill="#ffb627" {...line} />
    <ellipse cx="46" cy="50" rx="32" ry="24" fill={color} {...line} />
    <path d="M40 27 Q52 14 62 30" fill="#ffb627" {...line} />
    <path d="M46 34 Q38 50 46 66 M56 36 Q50 50 56 64" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    <Eyes x1={26} x2={26} y={45} r={4.5} />
    <path d="M18 58 Q24 62 28 58" fill="none" {...line} strokeWidth={2.5} />
  </g>
);

export const jellyfish = ({ color = "#ff7eb6" }: ArtProps) => (
  <g>
    {[30, 40, 50, 60, 70].map((x, i) => (
      <path key={x} d={`M${x} 52 q${i % 2 ? 6 : -6} 10 0 20 q${i % 2 ? -6 : 6} 10 0 20`} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
    ))}
    <path d="M18 54 Q18 14 50 14 Q82 14 82 54 Q74 50 66 55 Q58 50 50 55 Q42 50 34 55 Q26 50 18 54 Z" fill={color} {...line} />
    <Eyes x1={40} x2={60} y={36} r={3.4} />
    <Cheeks x1={32} x2={68} y={44} />
    <Smile cx={50} y={42} />
  </g>
);

export const penguin = ({ color = "#3b4a6b" }: ArtProps) => (
  <g>
    <path d="M30 86 L22 92 L40 92 Z M70 86 L78 92 L60 92 Z" fill="#ffb627" {...line} />
    <ellipse cx="50" cy="54" rx="30" ry="38" fill={color} {...line} />
    <path d="M22 50 Q8 64 20 76" fill={color} {...line} />
    <path d="M78 50 Q92 64 80 76" fill={color} {...line} />
    <path d="M50 30 Q26 32 30 60 Q32 86 50 86 Q68 86 70 60 Q74 32 50 30 Z" fill="#fff" />
    <Eyes x1={41} x2={59} y={42} r={3.4} />
    <path d="M44 50 L56 50 L50 58 Z" fill="#ffb627" {...thin} />
    <Cheeks x1={34} x2={66} y={52} />
  </g>
);

export const whale = ({ color = "#4f8ef7" }: ArtProps) => (
  <g>
    <path d="M50 22 Q46 10 40 14 M50 22 Q54 10 60 14 M50 22 L50 12" fill="none" stroke="#3fb8f5" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M10 56 Q10 28 46 28 Q76 28 80 52 L92 38 L94 70 L80 62 Q72 82 44 82 Q10 82 10 56 Z" fill={color} {...line} />
    <path d="M16 64 Q40 80 72 66 Q64 78 44 78 Q24 78 16 64 Z" fill="#d5e6ff" />
    <Eyes x1={30} x2={30} y={50} r={4} />
    <path d="M20 62 Q28 66 36 62" fill="none" {...line} strokeWidth={2.5} />
  </g>
);

export const cow = ({ color = "#ffffff" }: ArtProps) => (
  <g>
    <path d="M24 30 Q10 22 14 38 Q20 42 28 38 Z M76 30 Q90 22 86 38 Q80 42 72 38 Z" fill={color} {...line} />
    <path d="M32 24 Q30 12 38 14 M68 24 Q70 12 62 14" fill="none" stroke="#c9b59b" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="50" cy="48" rx="26" ry="26" fill={color} {...line} />
    <path d="M30 36 Q36 28 44 34 Q40 44 30 42 Z" fill={INK} />
    <ellipse cx="50" cy="70" rx="21" ry="14" fill="#ffc9d6" {...line} />
    <ellipse cx="43" cy="70" rx="3" ry="4" fill={INK} />
    <ellipse cx="57" cy="70" rx="3" ry="4" fill={INK} />
    <Eyes x1={41} x2={59} y={46} r={3.4} />
  </g>
);

export const duck = ({ color = "#ffd23f" }: ArtProps) => (
  <g>
    <ellipse cx="54" cy="66" rx="34" ry="22" fill={color} {...line} />
    <path d="M60 60 Q74 58 78 70 Q66 72 60 60 Z" fill="#f2b705" {...thin} />
    <circle cx="38" cy="38" r="20" fill={color} {...line} />
    <path d="M14 40 Q8 44 14 48 L28 46 L28 40 Z" fill="#ff9a3c" {...line} />
    <Eyes x1={36} x2={36} y={34} r={3.6} />
    <Cheeks x1={44} x2={44} y={44} r={3.5} />
  </g>
);

export const bird = ({ color = "#ff6b6b" }: ArtProps) => (
  <g>
    <path d="M76 54 L94 46 L90 64 Z" fill={color} {...line} />
    <circle cx="50" cy="54" r="28" fill={color} {...line} />
    <path d="M42 58 Q56 50 66 62 Q56 74 42 58 Z" fill="#ff9e9e" {...thin} />
    <path d="M20 46 L8 50 L20 54 Z" fill="#ffb627" {...line} />
    <Eyes x1={34} x2={34} y={46} r={3.6} />
    <path d="M44 82 L42 92 M56 82 L58 92" {...line} />
  </g>
);

export const nest = ({ color = "#b07a46" }: ArtProps) => (
  <g>
    <ellipse cx="38" cy="50" rx="10" ry="13" fill="#bfe3ff" {...line} />
    <ellipse cx="54" cy="46" rx="10" ry="13" fill="#fff4d6" {...line} />
    <ellipse cx="66" cy="52" rx="9" ry="12" fill="#ffd9ea" {...line} />
    <path d="M12 54 Q50 64 88 54 Q86 86 50 86 Q14 86 12 54 Z" fill={color} {...line} />
    <path d="M18 62 Q50 72 82 62 M22 72 Q50 80 78 72 M30 58 L40 80 M50 62 L48 84 M70 58 L60 80" fill="none" stroke="#7a4e2d" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);

export const queen = ({ color = "#9468f5" }: ArtProps) => (
  <g>
    <path d="M30 30 L34 12 L42 24 L50 8 L58 24 L66 12 L70 30 Z" fill="#ffd23f" {...line} />
    <circle cx="50" cy="20" r="3" fill="#ff6b6b" />
    <path d="M22 92 Q22 66 50 66 Q78 66 78 92 Z" fill={color} {...line} />
    <path d="M28 40 Q24 70 34 74 L66 74 Q76 70 72 40 Z" fill="#7a4e2d" {...line} />
    <circle cx="50" cy="46" r="20" fill="#f7c8a2" {...line} />
    <Eyes x1={43} x2={57} y={46} r={2.8} />
    <Cheeks x1={38} x2={62} y={53} r={3.2} />
    <Smile cx={50} y={54} w={7} />
  </g>
);

export const sheep = ({ color = "#ffffff" }: ArtProps) => (
  <g>
    {[[30, 40], [50, 32], [70, 40], [78, 58], [66, 74], [44, 76], [24, 62]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="15" fill={color} {...line} />
    ))}
    <circle cx="50" cy="56" r="26" fill={color} />
    <ellipse cx="50" cy="58" rx="15" ry="18" fill="#5c4a6e" {...line} />
    <Eyes x1={44} x2={56} y={54} r={2.8} />
    <path d="M46 66 Q50 70 54 66" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);

export const pig = ({ color = "#ffb3c7" }: ArtProps) => (
  <g>
    <path d="M24 34 L20 16 L38 26 Z M76 34 L80 16 L62 26 Z" fill={color} {...line} />
    <circle cx="50" cy="54" r="32" fill={color} {...line} />
    <ellipse cx="50" cy="62" rx="13" ry="9" fill="#ff8fab" {...line} />
    <ellipse cx="45.5" cy="62" rx="2.5" ry="3.5" fill={INK} />
    <ellipse cx="54.5" cy="62" rx="2.5" ry="3.5" fill={INK} />
    <Eyes x1={38} x2={62} y={46} r={3.6} />
    <Cheeks x1={28} x2={72} y={62} />
  </g>
);

export const frog = ({ color = "#7ccf3f" }: ArtProps) => (
  <g>
    <circle cx="32" cy="32" r="14" fill={color} {...line} />
    <circle cx="68" cy="32" r="14" fill={color} {...line} />
    <ellipse cx="50" cy="60" rx="38" ry="28" fill={color} {...line} />
    <circle cx="32" cy="32" r="8" fill="#fff" {...thin} />
    <circle cx="68" cy="32" r="8" fill="#fff" {...thin} />
    <circle cx="33" cy="33" r="4" fill={INK} />
    <circle cx="69" cy="33" r="4" fill={INK} />
    <Cheeks x1={26} x2={74} y={62} r={5} />
    <path d="M30 64 Q50 80 70 64" fill="none" {...line} />
  </g>
);

export const horse = ({ color = "#b8814f" }: ArtProps) => (
  <g>
    <path d="M36 22 L34 8 L44 18 Z M62 22 L66 8 L56 18 Z" fill={color} {...line} />
    <path d="M30 26 Q50 12 70 26 Q74 60 66 82 Q50 92 34 82 Q26 60 30 26 Z" fill={color} {...line} />
    <path d="M42 14 Q60 10 64 30 Q56 26 50 30 Q46 22 42 14 Z" fill="#5a3a22" {...line} />
    <ellipse cx="50" cy="78" rx="16" ry="11" fill="#e3b98f" {...line} />
    <circle cx="44" cy="78" r="2.4" fill={INK} />
    <circle cx="56" cy="78" r="2.4" fill={INK} />
    <Eyes x1={39} x2={61} y={46} r={3.4} />
  </g>
);

export const chicken = ({ color = "#ffffff" }: ArtProps) => (
  <g>
    <path d="M40 22 Q42 10 48 18 Q52 8 56 18 Q62 12 60 24 Z" fill="#ff4d4d" {...line} />
    <path d="M70 50 Q92 36 86 64 Q80 74 70 70 Z" fill={color} {...line} />
    <ellipse cx="50" cy="58" rx="28" ry="30" fill={color} {...line} />
    <path d="M40 46 L32 50 L40 54 Z" fill="#ffb627" {...line} />
    <path d="M42 56 Q38 66 44 66 Q48 62 42 56 Z" fill="#ff4d4d" />
    <Eyes x1={48} x2={48} y={42} r={3.4} />
    <path d="M44 88 L42 96 M56 88 L58 96" {...line} />
  </g>
);

export const bear = ({ color = "#a8754a" }: ArtProps) => (
  <g>
    <circle cx="24" cy="28" r="12" fill={color} {...line} />
    <circle cx="76" cy="28" r="12" fill={color} {...line} />
    <circle cx="24" cy="28" r="6" fill="#e9c39d" />
    <circle cx="76" cy="28" r="6" fill="#e9c39d" />
    <circle cx="50" cy="54" r="32" fill={color} {...line} />
    <ellipse cx="50" cy="66" rx="14" ry="11" fill="#e9c39d" {...line} />
    <ellipse cx="50" cy="61" rx="5" ry="3.5" fill={INK} />
    <path d="M50 65 L50 69 M45 70 Q50 74 55 70" fill="none" {...thin} />
    <Eyes x1={39} x2={61} y={48} r={3.6} />
  </g>
);

export const giraffe = ({ color = "#ffc94d" }: ArtProps) => (
  <g>
    <path d="M38 18 L38 8 M62 18 L62 8" {...line} />
    <circle cx="38" cy="8" r="4" fill="#a8754a" {...thin} />
    <circle cx="62" cy="8" r="4" fill="#a8754a" {...thin} />
    <path d="M28 26 Q50 12 72 26 Q76 48 66 58 L64 96 L36 96 L34 58 Q24 48 28 26 Z" fill={color} {...line} />
    <circle cx="42" cy="74" r="5" fill="#c9883a" />
    <circle cx="56" cy="84" r="4" fill="#c9883a" />
    <circle cx="56" cy="68" r="3.5" fill="#c9883a" />
    <ellipse cx="50" cy="50" rx="15" ry="9" fill="#ffe2a8" {...thin} />
    <circle cx="45" cy="50" r="1.8" fill={INK} />
    <circle cx="55" cy="50" r="1.8" fill={INK} />
    <Eyes x1={40} x2={60} y={32} r={3.2} />
  </g>
);

export const dolphin = ({ color = "#6fa8dc" }: ArtProps) => (
  <g>
    <path d="M10 66 Q20 30 58 30 Q78 30 88 46 Q96 48 94 54 Q84 56 80 52 Q72 70 50 72 L56 88 L40 74 Q24 74 10 66 Z" fill={color} {...line} />
    <path d="M52 30 L60 14 L66 32 Z" fill={color} {...line} />
    <path d="M24 66 Q46 70 70 60 Q60 70 40 72 Q30 72 24 66 Z" fill="#dbeafe" />
    <Eyes x1={74} x2={74} y={44} r={3.2} />
  </g>
);
