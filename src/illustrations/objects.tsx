import { line, thin, INK, Eyes, Cheeks, Smile, r2, type ArtProps } from "./kit";

export const apple = ({ color = "#ff4d5e" }: ArtProps) => (
  <g>
    <path d="M50 28 Q48 16 56 8" fill="none" stroke="#7a4e2d" strokeWidth="4" strokeLinecap="round" />
    <path d="M54 18 Q66 8 76 16 Q66 26 54 18 Z" fill="#5fc24a" {...thin} />
    <path d="M50 30 Q34 20 22 32 Q10 48 20 70 Q30 92 44 88 Q50 85 56 88 Q70 92 80 70 Q90 48 78 32 Q66 20 50 30 Z" fill={color} {...line} />
    <path d="M28 44 Q30 36 38 34" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
  </g>
);

export const ball = ({ color = "#ff6b6b" }: ArtProps) => (
  <g>
    <circle cx="50" cy="52" r="36" fill={color} {...line} />
    <path d="M16 46 Q50 60 84 46" fill="none" stroke="#fff" strokeWidth="8" />
    <path d="M50 16 Q36 52 50 88" fill="none" stroke="#ffd23f" strokeWidth="8" />
    <circle cx="50" cy="52" r="36" fill="none" {...line} />
    <path d="M30 32 Q34 26 40 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
  </g>
);

export const grapes = ({ color = "#9468f5" }: ArtProps) => (
  <g>
    <path d="M50 22 L52 8" stroke="#7a4e2d" strokeWidth="4" strokeLinecap="round" />
    <path d="M52 14 Q66 4 76 14 Q64 22 52 14 Z" fill="#5fc24a" {...thin} />
    {[[38, 30], [52, 28], [66, 32], [32, 46], [46, 44], [60, 46], [72, 48], [40, 60], [54, 60], [66, 62], [46, 74], [58, 76], [52, 88]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="9" fill={color} {...thin} />
    ))}
    {[[36, 28], [50, 26], [30, 44], [44, 42], [38, 58]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="2.2" fill="#fff" opacity="0.7" />
    ))}
  </g>
);

export const house = ({ color = "#ff9a8b" }: ArtProps) => (
  <g>
    <rect x="66" y="14" width="10" height="20" fill="#b07a46" {...line} />
    <path d="M10 50 L50 14 L90 50 Z" fill="#e8574f" {...line} />
    <rect x="20" y="48" width="60" height="42" fill={color} {...line} />
    <rect x="42" y="62" width="16" height="28" rx="3" fill="#7a4e2d" {...line} />
    <circle cx="54" cy="77" r="1.8" fill="#ffd23f" />
    <rect x="26" y="56" width="12" height="12" rx="2" fill="#cdeeff" {...thin} />
    <rect x="62" y="56" width="12" height="12" rx="2" fill="#cdeeff" {...thin} />
  </g>
);

export const iceCream = ({ color = "#ffb3d1" }: ArtProps) => (
  <g>
    <path d="M30 48 L50 94 L70 48 Z" fill="#f2b56b" {...line} />
    <path d="M36 56 L62 52 M40 66 L60 62 M44 76 L56 74 M38 50 L56 86 M62 50 L46 84" stroke="#c98b3e" strokeWidth="2" />
    <circle cx="50" cy="34" r="20" fill={color} {...line} />
    <path d="M28 46 Q34 40 40 48 Q46 42 52 48 Q58 42 64 48 Q70 40 74 46" fill={color} {...line} />
    <circle cx="50" cy="12" r="6" fill="#ff4d5e" {...thin} />
    <path d="M50 6 Q52 0 58 2" fill="none" stroke="#5fc24a" strokeWidth="2.5" strokeLinecap="round" />
    <Eyes x1={43} x2={57} y={32} r={2.6} />
    <Smile cx={50} y={38} w={6} />
  </g>
);

export const kite = ({ color = "#3fb8f5" }: ArtProps) => (
  <g>
    <path d="M58 64 Q48 74 54 82 Q60 90 50 96" fill="none" stroke={INK} strokeWidth="2" />
    <path d="M52 76 L46 72 L48 80 Z M54 88 L60 84 L58 92 Z" fill="#ff7eb6" />
    <path d="M58 6 L86 34 L58 64 L30 34 Z" fill={color} {...line} />
    <path d="M58 6 L58 64 M30 34 L86 34" stroke={INK} strokeWidth="2" />
    <path d="M58 6 L86 34 L58 34 Z M30 34 L58 64 L58 34 Z" fill="#ffd23f" opacity="0.85" />
  </g>
);

export const orange = ({ color = "#ff9a1f" }: ArtProps) => (
  <g>
    <path d="M50 20 Q62 8 74 14 Q66 26 50 20 Z" fill="#5fc24a" {...thin} />
    <circle cx="50" cy="56" r="34" fill={color} {...line} />
    {[[40, 44], [58, 40], [66, 58], [44, 66], [56, 74], [32, 58]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.4" fill="#d9700b" />
    ))}
    <path d="M30 40 Q34 32 42 30" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const sun = ({ color = "#ffc727" }: ArtProps) => (
  <g>
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return (
        <path
          key={i}
          d={`M${r2(50 + Math.cos(a) * 32)} ${r2(50 + Math.sin(a) * 32)} L${r2(50 + Math.cos(a) * 46)} ${r2(50 + Math.sin(a) * 46)}`}
          stroke="#ff9a1f"
          strokeWidth="6"
          strokeLinecap="round"
        />
      );
    })}
    <circle cx="50" cy="50" r="26" fill={color} {...line} />
    <Eyes x1={42} x2={58} y={46} r={3} />
    <Cheeks x1={36} x2={64} y={55} />
    <Smile cx={50} y={56} w={10} />
  </g>
);

export const umbrella = ({ color = "#ff6b6b" }: ArtProps) => (
  <g>
    <path d="M50 46 L50 84 Q50 92 42 92 Q36 92 36 86" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
    <path d="M8 50 Q10 14 50 12 Q90 14 92 50 Q84 44 78 50 Q72 44 64 50 Q58 44 50 50 Q42 44 36 50 Q28 44 22 50 Q16 44 8 50 Z" fill={color} {...line} />
    <path d="M36 50 Q36 22 50 12 M64 50 Q64 22 50 12" fill="none" stroke={INK} strokeWidth="2" />
    <path d="M22 50 Q24 24 50 12 L36 50 Z" fill="#ffd23f" opacity="0.7" />
    <path d="M78 50 Q76 24 50 12 L64 50 Z" fill="#ffd23f" opacity="0.7" />
  </g>
);

export const violin = ({ color = "#c56a2d" }: ArtProps) => (
  <g transform="rotate(25 50 50)">
    <rect x="46" y="4" width="8" height="30" rx="2" fill="#3a2e4f" />
    <path d="M50 30 Q32 30 34 46 Q38 52 34 58 Q30 74 40 84 Q50 90 60 84 Q70 74 66 58 Q62 52 66 46 Q68 30 50 30 Z" fill={color} {...line} />
    <path d="M44 52 Q42 56 44 60 M56 52 Q58 56 56 60" fill="none" stroke={INK} strokeWidth="2.5" />
    <rect x="44" y="70" width="12" height="4" rx="1" fill="#3a2e4f" />
    <path d="M48 8 L48 72 M52 8 L52 72" stroke="#ffe7a8" strokeWidth="0.9" />
    <path d="M82 10 L18 86" stroke="#7a4e2d" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);

export const xylophone = ({ color = "#9468f5" }: ArtProps) => (
  <g>
    <path d="M14 34 L86 40 M14 74 L86 66" stroke="#b07a46" strokeWidth="5" strokeLinecap="round" />
    {["#ff6b6b", "#ff9a1f", "#ffd23f", "#7ccf3f", "#3fb8f5", color].map((c, i) => {
      const x = 18 + i * 12;
      const h = 48 - i * 4;
      return <rect key={i} x={x} y={54 - h / 2} width="9" height={h} rx="3" fill={c} {...thin} />;
    })}
    <path d="M70 18 L88 6" stroke="#7a4e2d" strokeWidth="3" strokeLinecap="round" />
    <circle cx="68" cy="20" r="5" fill="#ff7eb6" {...thin} />
  </g>
);

export const yoyo = ({ color = "#2fc99a" }: ArtProps) => (
  <g>
    <path d="M50 4 L50 40" stroke={INK} strokeWidth="2.5" />
    <circle cx="50" cy="4" r="3" fill="none" stroke={INK} strokeWidth="2.5" />
    <circle cx="50" cy="62" r="30" fill={color} {...line} />
    <circle cx="50" cy="62" r="20" fill="#ffd23f" {...thin} />
    <circle cx="50" cy="62" r="8" fill="#fff" {...thin} />
    <path d="M30 48 Q34 40 42 38" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
  </g>
);

export const star = ({ color = "#ffc727" }: ArtProps) => (
  <g>
    <path
      d="M50 8 L61 36 L91 38 L68 57 L76 87 L50 70 L24 87 L32 57 L9 38 L39 36 Z"
      fill={color}
      {...line}
    />
    <Eyes x1={43} x2={57} y={48} r={2.8} />
    <Smile cx={50} y={56} w={7} />
  </g>
);

export const balloon = ({ color = "#ff7eb6" }: ArtProps) => (
  <g>
    <path d="M50 74 Q44 84 52 90 Q58 96 50 100" fill="none" stroke={INK} strokeWidth="2" />
    <path d="M46 74 L54 74 L50 68 Z" fill={color} {...thin} />
    <ellipse cx="50" cy="40" rx="27" ry="32" fill={color} {...line} />
    <path d="M34 26 Q38 16 48 14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
  </g>
);

export const flower = ({ color = "#ff7eb6" }: ArtProps) => (
  <g>
    <path d="M50 58 L50 96" stroke="#5fc24a" strokeWidth="5" strokeLinecap="round" />
    <path d="M50 82 Q66 70 76 78 Q64 90 50 82 Z" fill="#7ccf3f" {...thin} />
    {Array.from({ length: 6 }).map((_, i) => {
      const a = (i / 6) * Math.PI * 2;
      return <circle key={i} cx={r2(50 + Math.cos(a) * 18)} cy={r2(38 + Math.sin(a) * 18)} r="13" fill={color} {...line} />;
    })}
    <circle cx="50" cy="38" r="12" fill="#ffd23f" {...line} />
    <Eyes x1={46} x2={54} y={36} r={1.8} />
  </g>
);

export const car = ({ color = "#ff4d5e" }: ArtProps) => (
  <g>
    <path d="M10 70 L10 54 Q12 46 22 44 L30 28 Q34 22 42 22 L64 22 Q72 22 76 30 L82 44 Q92 46 92 56 L92 70 Z" fill={color} {...line} />
    <path d="M34 42 L40 30 L52 30 L52 42 Z M58 42 L58 30 L68 30 L74 42 Z" fill="#cdeeff" {...thin} />
    <rect x="84" y="52" width="8" height="6" rx="2" fill="#ffd23f" />
    <circle cx="28" cy="72" r="11" fill="#3a2e4f" {...line} />
    <circle cx="74" cy="72" r="11" fill="#3a2e4f" {...line} />
    <circle cx="28" cy="72" r="4" fill="#d9d4e3" />
    <circle cx="74" cy="72" r="4" fill="#d9d4e3" />
  </g>
);

export const banana = ({ color = "#ffd23f" }: ArtProps) => (
  <g>
    <path d="M78 14 L84 10 L86 18 Z" fill="#7a4e2d" {...thin} />
    <path d="M80 16 Q90 60 54 82 Q30 94 14 82 Q40 80 56 64 Q74 44 76 16 Z" fill={color} {...line} />
    <path d="M74 28 Q74 56 50 74" fill="none" stroke="#e0b100" strokeWidth="2.5" />
  </g>
);

export const leaf = ({ color = "#5fc24a" }: ArtProps) => (
  <g>
    <path d="M20 84 Q14 30 80 14 Q86 74 20 84 Z" fill={color} {...line} />
    <path d="M20 84 Q46 52 72 24" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
  </g>
);


export const heart = ({ color = "#ff4d6d" }: ArtProps) => (
  <path d="M50 86 Q10 60 12 36 Q14 16 32 16 Q44 16 50 28 Q56 16 68 16 Q86 16 88 36 Q90 60 50 86 Z" fill={color} {...line} />
);

export const cloud = ({ color = "#ffffff" }: ArtProps) => (
  <path d="M24 72 Q8 72 10 58 Q12 46 26 48 Q28 30 46 30 Q60 30 64 42 Q80 38 86 52 Q92 70 74 72 Z" fill={color} {...line} />
);

export const strawberry = ({ color = "#ff3b5c" }: ArtProps) => (
  <g>
    <path d="M50 26 Q20 24 20 46 Q22 70 50 92 Q78 70 80 46 Q80 24 50 26 Z" fill={color} {...line} />
    <path d="M32 22 L42 30 L50 18 L58 30 L68 22 L62 34 L38 34 Z" fill="#5fc24a" {...thin} />
    {[[36, 46], [50, 44], [64, 46], [42, 60], [58, 60], [50, 74], [32, 58], [68, 58]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx="1.6" ry="2.4" fill="#ffe7a8" />
    ))}
  </g>
);


export const crayon = ({ color = "#3fb8f5" }: ArtProps) => (
  <g transform="rotate(-35 50 50)">
    <rect x="38" y="24" width="24" height="62" rx="4" fill={color} {...line} />
    <path d="M38 24 L50 4 L62 24 Z" fill={color} {...line} />
    <rect x="38" y="40" width="24" height="8" fill="#fff" opacity="0.5" />
    <rect x="38" y="66" width="24" height="8" fill="#fff" opacity="0.5" />
  </g>
);

export const tomato = ({ color = "#ff4d3d" }: ArtProps) => (
  <g>
    <circle cx="50" cy="56" r="34" fill={color} {...line} />
    <path d="M34 26 L44 30 L50 20 L56 30 L66 26 L60 36 L40 36 Z" fill="#5fc24a" {...thin} />
    <path d="M30 44 Q34 36 42 34" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
  </g>
);

export const shirt = ({ color = "#3fb8f5" }: ArtProps) => (
  <path d="M34 12 Q50 22 66 12 L90 26 L80 44 L70 38 L70 90 L30 90 L30 38 L20 44 L10 26 Z" fill={color} {...line} />
);

export const blueberry = ({ color = "#4a63d8" }: ArtProps) => (
  <g>
    {[[34, 58], [64, 58], [50, 38]].map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r="20" fill={color} {...line} />
        <path d={`M${x - 5} ${y - 14} L${x} ${y - 10} L${x + 5} ${y - 14}`} fill="none" stroke={INK} strokeWidth="2" />
      </g>
    ))}
  </g>
);

export const chocolate = ({ color = "#8b5a35" }: ArtProps) => (
  <g>
    <rect x="18" y="18" width="64" height="64" rx="6" fill={color} {...line} />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={24 + c * 19} y={24 + r * 19} width="14" height="14" rx="2" fill="#a8754a" />))}
  </g>
);

export const teddy = ({ color = "#a8754a" }: ArtProps) => (
  <g>
    <circle cx="28" cy="20" r="9" fill={color} {...line} />
    <circle cx="72" cy="20" r="9" fill={color} {...line} />
    <circle cx="50" cy="34" r="24" fill={color} {...line} />
    <ellipse cx="50" cy="74" rx="26" ry="22" fill={color} {...line} />
    <ellipse cx="50" cy="42" rx="9" ry="7" fill="#e9c39d" />
    <circle cx="50" cy="39" r="3" fill={INK} />
    <Eyes x1={42} x2={58} y={30} r={2.8} />
    <ellipse cx="50" cy="76" rx="13" ry="11" fill="#e9c39d" />
  </g>
);

export const snowman = ({ color = "#ffffff" }: ArtProps) => (
  <g>
    <circle cx="50" cy="70" r="24" fill={color} {...line} />
    <circle cx="50" cy="32" r="17" fill={color} {...line} />
    <Eyes x1={44} x2={56} y={28} r={2.4} />
    <path d="M50 33 L62 36 L50 37 Z" fill="#ff9a1f" />
    <circle cx="50" cy="62" r="2.5" fill={INK} />
    <circle cx="50" cy="72" r="2.5" fill={INK} />
  </g>
);

export const pumpkin = ({ color = "#ff8a1f" }: ArtProps) => (
  <g>
    <path d="M50 26 Q50 14 58 10" fill="none" stroke="#5a8a2a" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="34" cy="58" rx="20" ry="28" fill={color} {...line} />
    <ellipse cx="66" cy="58" rx="20" ry="28" fill={color} {...line} />
    <ellipse cx="50" cy="58" rx="18" ry="30" fill={color} {...line} />
  </g>
);

export const coal = ({ color = "#3a3a44" }: ArtProps) => (
  <g>
    <path d="M18 70 Q14 50 30 40 Q40 22 60 30 Q82 32 84 54 Q90 74 70 80 Q44 90 18 70 Z" fill={color} {...line} />
    <path d="M36 46 L44 50 M60 42 L64 50 M50 66 L58 64" stroke="#6b6b78" strokeWidth="3" strokeLinecap="round" />
  </g>
);

export const pandaFace = ({ color = "#ffffff" }: ArtProps) => (
  <g>
    <circle cx="24" cy="26" r="12" fill={INK} />
    <circle cx="76" cy="26" r="12" fill={INK} />
    <circle cx="50" cy="54" r="34" fill={color} {...line} />
    <ellipse cx="38" cy="50" rx="8" ry="10" fill={INK} transform="rotate(-20 38 50)" />
    <ellipse cx="62" cy="50" rx="8" ry="10" fill={INK} transform="rotate(20 62 50)" />
    <circle cx="39" cy="49" r="2.6" fill="#fff" />
    <circle cx="61" cy="49" r="2.6" fill="#fff" />
    <ellipse cx="50" cy="64" rx="5" ry="3.5" fill={INK} />
    <Smile cx={50} y={70} w={8} />
  </g>
);

export const elephantGray = ({ color = "#9aa3b2" }: ArtProps) => (
  <g>
    <ellipse cx="22" cy="46" rx="16" ry="20" fill={color} {...line} />
    <ellipse cx="78" cy="46" rx="16" ry="20" fill={color} {...line} />
    <circle cx="50" cy="46" r="25" fill={color} {...line} />
    <path d="M42 58 Q40 80 50 90 Q58 94 62 88 Q54 84 56 62 Z" fill={color} {...line} />
    <Eyes x1={40} x2={60} y={42} r={3.2} />
  </g>
);

export const mouseToy = ({ color = "#b8b8c8" }: ArtProps) => (
  <g>
    <path d="M84 70 Q96 60 90 46" fill="none" stroke="#ff9eb5" strokeWidth="3" strokeLinecap="round" />
    <circle cx="32" cy="32" r="13" fill={color} {...line} />
    <circle cx="32" cy="32" r="6" fill="#ffc9d6" />
    <ellipse cx="54" cy="64" rx="32" ry="22" fill={color} {...line} />
    <circle cx="26" cy="62" r="3" fill={INK} />
    <circle cx="18" cy="70" r="3" fill="#ff7e9a" />
  </g>
);
