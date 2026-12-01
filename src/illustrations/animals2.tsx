import { line, thin, INK, Eyes, Cheeks, Smile, r2, type ArtProps } from "./kit";

/** Thick outlined "tube" (tentacles, snake body, legs): ink stroke under a coloured stroke. */
function Tube({ d, fill, w = 9 }: { d: string; fill: string; w?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={w + 6} />
      <path d={d} stroke={fill} strokeWidth={w} />
    </g>
  );
}

/* ------------------------------------------------------------------ farm */

export const goat = ({ color = "#f4efe6" }: ArtProps) => (
  <g>
    <path d="M38 26 Q32 6 16 8 Q28 14 32 30 Z" fill="#b8a48c" {...line} />
    <path d="M62 26 Q68 6 84 8 Q72 14 68 30 Z" fill="#b8a48c" {...line} />
    <path d="M32 36 Q14 32 6 42 Q18 50 34 44 Z" fill={color} {...line} />
    <path d="M68 36 Q86 32 94 42 Q82 50 66 44 Z" fill={color} {...line} />
    <path d="M42 74 Q50 98 58 74 Z" fill={color} {...line} />
    <path d="M30 30 Q50 18 70 30 Q74 52 64 72 Q50 82 36 72 Q26 52 30 30 Z" fill={color} {...line} />
    <ellipse cx="50" cy="66" rx="13" ry="9" fill="#ffd9cf" {...line} />
    <ellipse cx="46" cy="65" rx="1.8" ry="2.6" fill={INK} />
    <ellipse cx="54" cy="65" rx="1.8" ry="2.6" fill={INK} />
    <Eyes x1={40} x2={60} y={46} r={3.4} />
    <Cheeks x1={34} x2={66} y={56} r={3.5} />
  </g>
);

export const duckling = ({ color = "#ffd23f" }: ArtProps) => (
  <g>
    <path d="M44 86 L38 93 L50 93 Z M62 86 L56 93 L68 93 Z" fill="#ff9a3c" {...line} />
    <path d="M80 62 Q94 52 92 66 Q88 70 82 70 Z" fill={color} {...line} />
    <ellipse cx="58" cy="70" rx="28" ry="19" fill={color} {...line} />
    <path d="M58 66 Q70 62 76 72 Q64 76 58 66 Z" fill="#f2b705" {...thin} />
    <path d="M38 24 Q36 12 43 16 Q46 8 49 22" fill={color} {...line} />
    <circle cx="40" cy="44" r="22" fill={color} {...line} />
    <path d="M20 44 Q10 48 18 54 L28 52 L28 45 Z" fill="#ff9a3c" {...line} />
    <Eyes x1={37} x2={37} y={39} r={4.4} />
    <Cheeks x1={46} x2={46} y={51} r={3.6} />
  </g>
);

export const chick = ({ color = "#ffe066" }: ArtProps) => (
  <g>
    <path d="M45 24 Q45 14 50 20 Q53 13 56 23" fill="#ff4d4d" {...thin} />
    <path d="M24 48 Q12 56 22 66 Z" fill={color} {...line} />
    <path d="M76 48 Q88 56 78 66 Z" fill={color} {...line} />
    <circle cx="50" cy="50" r="28" fill={color} {...line} />
    <Eyes x1={40} x2={60} y={44} r={4.4} />
    <Cheeks x1={33} x2={67} y={54} r={3.8} />
    <path d="M44 52 L56 52 L50 60 Z" fill="#ff9a3c" {...thin} />
    <path d="M16 62 L25 71 L33 60 L42 71 L50 60 L58 71 L67 60 L75 71 L84 62 Q86 94 50 94 Q14 94 16 62 Z" fill="#fff8ea" {...line} />
    <path d="M28 82 Q34 84 38 80" fill="none" stroke="#e8dcc4" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);

export const rooster = ({ color = "#e8743b" }: ArtProps) => (
  <g>
    <path d="M60 58 Q66 18 90 18 Q80 32 76 62 Z" fill="#2f8f6f" {...line} />
    <path d="M64 62 Q84 32 96 42 Q84 52 78 70 Z" fill="#3b4a6b" {...line} />
    <path d="M64 68 Q86 56 94 70 Q80 72 72 78 Z" fill="#2f8f6f" {...line} />
    <path d="M46 86 L44 96 M60 86 L62 96" {...line} />
    <ellipse cx="54" cy="66" rx="26" ry="21" fill={color} {...line} />
    <path d="M48 62 Q64 56 72 72 Q58 80 48 62 Z" fill="#c95a2a" {...thin} />
    <path d="M26 28 Q22 10 33 16 Q35 4 44 14 Q52 6 52 24 Z" fill="#ff4d4d" {...line} />
    <circle cx="38" cy="40" r="17" fill={color} {...line} />
    <path d="M22 37 L9 42 L22 47 Z" fill="#ffb627" {...line} />
    <path d="M24 49 Q18 62 27 60 Q31 54 27 48 Z" fill="#ff4d4d" {...thin} />
    <Eyes x1={34} x2={34} y={35} r={3.4} />
    <Cheeks x1={42} x2={42} y={45} r={3.2} />
  </g>
);

export const turkey = ({ color = "#9b6a43" }: ArtProps) => {
  const cols = ["#e0782b", "#ffb627", "#c0392b", "#7a4e2d", "#c0392b", "#ffb627", "#e0782b"];
  return (
    <g>
      {cols.map((c, i) => {
        const a = Math.PI * (1.05 + (i * 0.9) / 6);
        const cx = r2(50 + Math.cos(a) * 26);
        const cy = r2(60 + Math.sin(a) * 26);
        const deg = r2((a * 180) / Math.PI + 90);
        return <ellipse key={i} cx={cx} cy={cy} rx="10" ry="19" fill={c} {...line} transform={`rotate(${deg} ${cx} ${cy})`} />;
      })}
      <path d="M44 86 L42 94 M56 86 L58 94" {...line} stroke="#e0782b" />
      <ellipse cx="50" cy="66" rx="23" ry="22" fill={color} {...line} />
      <path d="M40 66 Q50 74 60 66 M42 74 Q50 80 58 74" fill="none" stroke="#7a4e2d" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="40" r="14" fill={color} {...line} />
      <Eyes x1={45} x2={55} y={37} r={3} />
      <path d="M46 44 L54 44 L50 50 Z" fill="#ffb627" {...thin} />
      <path d="M52 46 Q60 54 54 60 Q50 56 51 48 Z" fill="#ff4d4d" {...thin} />
    </g>
  );
};

/* ------------------------------------------------------------- small ones */

export const mouse = ({ color = "#b9b3c9" }: ArtProps) => (
  <g>
    <path d="M70 76 Q94 76 90 88 Q86 96 78 92" fill="none" stroke="#e8a0b4" strokeWidth="4" strokeLinecap="round" />
    <circle cx="24" cy="30" r="17" fill={color} {...line} />
    <circle cx="76" cy="30" r="17" fill={color} {...line} />
    <circle cx="24" cy="31" r="10" fill="#ffc9d6" />
    <circle cx="76" cy="31" r="10" fill="#ffc9d6" />
    <path d="M22 54 Q22 30 50 30 Q78 30 78 54 Q78 80 50 82 Q22 80 22 54 Z" fill={color} {...line} />
    <Eyes x1={39} x2={61} y={52} r={3.8} />
    <Cheeks x1={31} x2={69} y={64} />
    <circle cx="50" cy="63" r="4.5" fill="#ff7e9a" {...thin} />
    <path d="M45 71 Q50 75 55 71" fill="none" {...thin} />
    <path d="M42 64 L22 60 M42 67 L22 70 M58 64 L78 60 M58 67 L78 70" {...thin} />
  </g>
);

export const owl = ({ color = "#9b6a43" }: ArtProps) => (
  <g>
    <rect x="6" y="82" width="88" height="9" rx="4.5" fill="#8a5a35" {...line} />
    <path d="M24 42 Q22 20 32 14 L40 26 Q50 22 60 26 L68 14 Q78 20 76 42 Q80 78 50 85 Q20 78 24 42 Z" fill={color} {...line} />
    <path d="M27 46 Q12 62 28 78 Z" fill={color} {...line} />
    <path d="M73 46 Q88 62 72 78 Z" fill={color} {...line} />
    <ellipse cx="50" cy="66" rx="16" ry="15" fill="#f2d7b0" />
    <path d="M44 62 l3 3 l3 -3 M50 62 l3 3 l3 -3 M47 70 l3 3 l3 -3" fill="none" stroke="#c49a6c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="38" cy="42" r="12" fill="#fff4d6" {...line} />
    <circle cx="62" cy="42" r="12" fill="#fff4d6" {...line} />
    <Eyes x1={38} x2={62} y={42} r={5.5} />
    <path d="M45 50 L55 50 L50 58 Z" fill="#ffb627" {...thin} />
    <path d="M40 82 l0 5 M44 82 l0 5 M56 82 l0 5 M60 82 l0 5" stroke="#ffb627" strokeWidth="3" strokeLinecap="round" />
  </g>
);

export const butterfly = ({ color = "#ff9a3c" }: ArtProps) => (
  <g>
    <path d="M48 46 Q30 8 12 18 Q2 38 18 50 Q34 56 48 50 Z" fill={color} {...line} />
    <path d="M52 46 Q70 8 88 18 Q98 38 82 50 Q66 56 52 50 Z" fill={color} {...line} />
    <path d="M48 52 Q22 52 18 72 Q22 92 38 84 Q48 74 48 56 Z" fill={color} {...line} />
    <path d="M52 52 Q78 52 82 72 Q78 92 62 84 Q52 74 52 56 Z" fill={color} {...line} />
    <circle cx="26" cy="32" r="7" fill="#ffe066" {...thin} />
    <circle cx="74" cy="32" r="7" fill="#ffe066" {...thin} />
    <circle cx="32" cy="72" r="5" fill="#fff" {...thin} />
    <circle cx="68" cy="72" r="5" fill="#fff" {...thin} />
    <path d="M47 24 Q42 10 34 8 M53 24 Q58 10 66 8" fill="none" {...thin} />
    <circle cx="34" cy="8" r="3" fill={INK} />
    <circle cx="66" cy="8" r="3" fill={INK} />
    <circle cx="50" cy="78" r="5" fill="#7ccf3f" {...thin} />
    <circle cx="50" cy="68" r="6" fill="#7ccf3f" {...thin} />
    <circle cx="50" cy="57" r="6" fill="#7ccf3f" {...thin} />
    <circle cx="50" cy="46" r="6" fill="#7ccf3f" {...thin} />
    <circle cx="50" cy="32" r="9" fill="#7ccf3f" {...line} />
    <Eyes x1={46.5} x2={53.5} y={31} r={2} />
  </g>
);

export const bee = ({ color = "#ffd23f" }: ArtProps) => (
  <g>
    <ellipse cx="46" cy="28" rx="11" ry="17" fill="#e6f6ff" {...line} transform="rotate(-20 46 28)" />
    <ellipse cx="66" cy="30" rx="11" ry="17" fill="#e6f6ff" {...line} transform="rotate(20 66 30)" />
    <path d="M84 56 L96 60 L84 65 Z" fill={INK} {...thin} />
    <ellipse cx="56" cy="60" rx="31" ry="24" fill={color} />
    <path d="M58 37 L58 83 M74 42 L74 78" stroke={INK} strokeWidth="8" />
    <ellipse cx="56" cy="60" rx="31" ry="24" fill="none" {...line} />
    <path d="M20 44 Q14 30 8 30 M30 42 Q32 28 38 24" fill="none" {...thin} />
    <circle cx="8" cy="30" r="3" fill={INK} />
    <circle cx="38" cy="24" r="3" fill={INK} />
    <circle cx="26" cy="57" r="17" fill={color} {...line} />
    <Eyes x1={20} x2={32} y={53} r={3.2} />
    <Cheeks x1={15} x2={37} y={62} r={3} />
    <Smile cx={26} y={62} w={7} />
  </g>
);

export const ladybug = ({ color = "#ff4d4d" }: ArtProps) => (
  <g>
    <path d="M22 50 L8 44 M20 64 L6 66 M24 78 L12 88 M78 50 L92 44 M80 64 L94 66 M76 78 L88 88" {...line} />
    <path d="M44 16 Q38 6 32 8 M56 16 Q62 6 68 8" fill="none" {...thin} />
    <circle cx="32" cy="8" r="3" fill={INK} />
    <circle cx="68" cy="8" r="3" fill={INK} />
    <circle cx="50" cy="27" r="16" fill={INK} {...line} />
    <circle cx="43" cy="22" r="4.5" fill="#fff" />
    <circle cx="57" cy="22" r="4.5" fill="#fff" />
    <circle cx="44" cy="23" r="2.4" fill={INK} />
    <circle cx="58" cy="23" r="2.4" fill={INK} />
    <circle cx="50" cy="60" r="32" fill={color} {...line} />
    <path d="M50 29 L50 92" {...thin} />
    <circle cx="36" cy="48" r="6.5" fill={INK} />
    <circle cx="64" cy="48" r="6.5" fill={INK} />
    <circle cx="29" cy="66" r="5.5" fill={INK} />
    <circle cx="71" cy="66" r="5.5" fill={INK} />
    <circle cx="41" cy="80" r="5.5" fill={INK} />
    <circle cx="59" cy="80" r="5.5" fill={INK} />
    <ellipse cx="34" cy="38" rx="6" ry="3.5" fill="#fff" opacity="0.6" transform="rotate(-30 34 38)" />
  </g>
);

const spiral = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 44; i++) {
    const t = (i / 44) * Math.PI * 4.6;
    const rr = 2 + t * 1.45;
    pts.push(`${i ? "L" : "M"}${r2(62 + Math.cos(t) * rr)} ${r2(54 + Math.sin(t) * rr)}`);
  }
  return pts.join(" ");
})();

export const snail = ({ color = "#f59e5b" }: ArtProps) => (
  <g>
    <path d="M26 46 L18 24 M34 44 L38 22" {...line} />
    <path d="M8 88 Q8 66 20 54 Q24 40 34 42 Q42 48 40 64 L84 74 Q96 80 92 88 Z" fill="#cde8a0" {...line} />
    <circle cx="18" cy="22" r="5" fill="#cde8a0" {...line} />
    <circle cx="38" cy="20" r="5" fill="#cde8a0" {...line} />
    <circle cx="17.5" cy="22" r="2.4" fill={INK} />
    <circle cx="37.5" cy="20" r="2.4" fill={INK} />
    <circle cx="62" cy="54" r="27" fill={color} {...line} />
    <path d={spiral} fill="none" stroke="#b85c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="50" cy="38" rx="6" ry="3.5" fill="#fff" opacity="0.6" transform="rotate(-30 50 38)" />
    <Cheeks x1={23} x2={23} y={64} r={3.2} />
    <Smile cx={28} y={57} w={7} />
  </g>
);

/* ------------------------------------------------------------- reptiles */

export const turtle = ({ color = "#5fb85a" }: ArtProps) => (
  <g>
    <ellipse cx="32" cy="80" rx="8" ry="10" fill="#b6e07a" {...line} />
    <ellipse cx="72" cy="80" rx="8" ry="10" fill="#b6e07a" {...line} />
    <path d="M86 70 L96 74 L86 78 Z" fill="#b6e07a" {...line} />
    <path d="M16 72 Q16 26 54 26 Q92 26 92 72 Z" fill={color} {...line} />
    <path d="M44 40 L64 40 L70 54 L64 68 L44 68 L38 54 Z" fill="#3f8f3e" />
    <path d="M30 44 L38 54 L34 68 L22 68 Q22 54 30 44 Z M78 44 L70 54 L74 68 L86 68 Q86 54 78 44 Z" fill="#3f8f3e" />
    <path d="M12 72 L96 72 Q96 79 89 79 L19 79 Q12 79 12 72 Z" fill="#e8c86a" {...line} />
    <path d="M22 64 Q16 62 16 54" fill="none" {...line} />
    <circle cx="16" cy="54" r="13" fill="#b6e07a" {...line} />
    <Eyes x1={13} x2={13} y={50} r={3.6} />
    <Cheeks x1={21} x2={21} y={58} r={3} />
    <path d="M6 58 Q10 62 15 59" fill="none" {...thin} />
  </g>
);

export const crocodile = ({ color = "#5fae4e" }: ArtProps) => (
  <g>
    <path d="M40 66 L38 84 L50 84 L50 66 Z M64 66 L64 84 L76 84 L74 66 Z" fill={color} {...line} />
    <path d="M30 52 Q52 38 76 48 Q88 54 96 46 Q94 66 76 70 L34 72 Z" fill={color} {...line} />
    <path d="M46 45 l4 -7 l4 5 M58 43 l4 -7 l4 6 M70 46 l4 -6 l4 6" fill={color} {...thin} />
    <path d="M44 58 Q60 64 76 58" fill="none" stroke="#3f8f3e" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M8 64 L44 62 Q46 74 34 74 L14 72 Q6 70 8 64 Z" fill="#b6e07a" {...line} />
    <path d="M4 56 Q4 46 14 46 L28 42 Q34 32 44 38 Q48 48 46 60 L8 62 Q4 62 4 56 Z" fill={color} {...line} />
    <path d="M12 61 l2.5 4 l2.5 -4 Z M21 61 l2.5 4 l2.5 -4 Z M30 61 l2.5 4 l2.5 -4 Z" fill="#fff" {...thin} strokeWidth={1.5} />
    <circle cx="36" cy="38" r="8" fill={color} {...line} />
    <Eyes x1={36} x2={36} y={38} r={3.6} />
    <circle cx="9" cy="49" r="1.8" fill={INK} />
    <Cheeks x1={30} x2={30} y={53} r={3} />
  </g>
);

export const snake = ({ color = "#8fd14f" }: ArtProps) => {
  const d = "M88 84 L30 84 Q14 84 14 72 Q14 62 30 62 L66 62 Q80 62 80 51 Q80 40 66 40 L52 40";
  return (
    <g>
      <path d="M86 78 L97 84 L86 90 Z" fill={color} {...line} />
      <Tube d={d} fill={color} w={14} />
      <path d={d} fill="none" stroke="#ffd23f" strokeWidth="5" strokeDasharray="3 9" strokeLinecap="round" />
      <path d="M30 40 L20 42 L15 38 M20 42 L16 47" fill="none" stroke="#ff4d4d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="44" cy="35" rx="15" ry="12" fill={color} {...line} />
      <Eyes x1={38} x2={50} y={32} r={3.4} />
      <Cheeks x1={34} x2={54} y={40} r={3} />
      <Smile cx={44} y={40} w={6} />
    </g>
  );
};

/* ------------------------------------------------------------- big ones */

export const hippo = ({ color = "#b79ac9" }: ArtProps) => (
  <g>
    <circle cx="28" cy="22" r="7" fill={color} {...line} />
    <circle cx="72" cy="22" r="7" fill={color} {...line} />
    <circle cx="28" cy="22" r="3.2" fill="#f5c6d6" />
    <circle cx="72" cy="22" r="3.2" fill="#f5c6d6" />
    <ellipse cx="50" cy="40" rx="25" ry="20" fill={color} {...line} />
    <ellipse cx="50" cy="68" rx="40" ry="24" fill={color} {...line} />
    <circle cx="40" cy="32" r="8" fill={color} {...line} />
    <circle cx="60" cy="32" r="8" fill={color} {...line} />
    <Eyes x1={40} x2={60} y={32} r={3.4} />
    <ellipse cx="37" cy="60" rx="4" ry="5.5" fill="#6e5a85" />
    <ellipse cx="63" cy="60" rx="4" ry="5.5" fill="#6e5a85" />
    <path d="M24 74 Q50 88 76 74" fill="none" {...line} />
    <path d="M35 78 L36 84 L40 82 Z M65 78 L64 84 L60 82 Z" fill="#fff" {...thin} strokeWidth={1.5} />
    <Cheeks x1={20} x2={80} y={68} r={4.5} />
  </g>
);

export const rhino = ({ color = "#a9b0ba" }: ArtProps) => (
  <g>
    <path d="M42 70 h11 v18 h-11 Z M74 70 h11 v18 h-11 Z" fill={color} {...line} />
    <path d="M91 54 Q99 60 94 68" fill="none" {...line} />
    <ellipse cx="62" cy="58" rx="31" ry="22" fill={color} {...line} />
    <ellipse cx="44" cy="38" rx="4.5" ry="8" fill={color} {...line} transform="rotate(25 44 38)" />
    <path d="M44 42 Q30 38 18 48 Q6 56 8 66 Q12 76 26 74 L48 70 Z" fill={color} {...line} />
    <path d="M10 56 Q2 36 8 22 Q14 40 26 48 Z" fill="#f2ead8" {...line} />
    <path d="M26 48 L28 36 L35 46 Z" fill="#f2ead8" {...line} />
    <Eyes x1={34} x2={34} y={54} r={3.4} />
    <circle cx="12" cy="62" r="1.8" fill={INK} />
    <path d="M12 69 Q17 72 22 69" fill="none" {...thin} />
    <Cheeks x1={28} x2={28} y={64} r={3.4} />
  </g>
);

export const kangaroo = ({ color = "#c98a55" }: ArtProps) => (
  <g>
    <path d="M62 74 Q88 76 96 92 Q80 94 58 86 Z" fill={color} {...line} />
    <path d="M42 84 L20 90 Q16 95 22 95 L52 95 L52 84 Z" fill={color} {...line} />
    <path d="M42 36 Q64 34 68 62 Q72 88 54 90 Q36 92 34 70 Q32 52 42 36 Z" fill={color} {...line} />
    <ellipse cx="52" cy="68" rx="11" ry="15" fill="#f2d7b0" />
    <path d="M42 72 Q52 78 62 72" fill="none" {...thin} />
    <path d="M40 52 Q30 56 32 62" fill="none" {...line} />
    <ellipse cx="38" cy="12" rx="5" ry="11" fill={color} {...line} transform="rotate(-10 38 12)" />
    <ellipse cx="48" cy="13" rx="5" ry="11" fill={color} {...line} transform="rotate(15 48 13)" />
    <path d="M50 28 Q48 16 36 17 Q22 19 12 31 Q10 38 17 39 Q32 42 48 38 Z" fill={color} {...line} />
    <Eyes x1={32} x2={32} y={27} r={3.2} />
    <circle cx="13" cy="32" r="2.4" fill={INK} />
    <Cheeks x1={30} x2={30} y={35} r={3} />
  </g>
);

export const koala = ({ color = "#9aa3ad" }: ArtProps) => (
  <g>
    <circle cx="20" cy="34" r="17" fill={color} {...line} />
    <circle cx="80" cy="34" r="17" fill={color} {...line} />
    <circle cx="21" cy="36" r="10" fill="#f4f0f4" />
    <circle cx="79" cy="36" r="10" fill="#f4f0f4" />
    <ellipse cx="50" cy="56" rx="30" ry="28" fill={color} {...line} />
    <Eyes x1={36} x2={64} y={50} r={3.4} />
    <ellipse cx="50" cy="61" rx="8" ry="11" fill={INK} />
    <ellipse cx="47.5" cy="56" rx="2" ry="3" fill="#fff" opacity="0.5" />
    <Cheeks x1={29} x2={71} y={64} />
    <Smile cx={50} y={76} w={6} />
  </g>
);

export const panda = ({ color = "#ffffff" }: ArtProps) => (
  <g>
    <circle cx="24" cy="28" r="12" fill={INK} {...line} />
    <circle cx="76" cy="28" r="12" fill={INK} {...line} />
    <ellipse cx="50" cy="56" rx="32" ry="29" fill={color} {...line} />
    <ellipse cx="37" cy="52" rx="8" ry="11" fill={INK} transform="rotate(35 37 52)" />
    <ellipse cx="63" cy="52" rx="8" ry="11" fill={INK} transform="rotate(-35 63 52)" />
    <circle cx="38" cy="50" r="3.6" fill="#fff" />
    <circle cx="62" cy="50" r="3.6" fill="#fff" />
    <circle cx="38.5" cy="50.5" r="2" fill={INK} />
    <circle cx="62.5" cy="50.5" r="2" fill={INK} />
    <ellipse cx="50" cy="64" rx="5" ry="3.5" fill={INK} />
    <path d="M50 67 L50 70 M45 71 Q50 75 55 71" fill="none" {...thin} />
    <Cheeks x1={29} x2={71} y={66} />
  </g>
);

export const polarBear = ({ color = "#f7f9fc" }: ArtProps) => (
  <g>
    <path d="M6 80 L94 80 L88 94 L12 94 Z" fill="#cdeeff" {...line} />
    <path d="M20 86 L34 86 M60 88 L76 88" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="26" cy="26" r="9" fill={color} {...line} />
    <circle cx="74" cy="26" r="9" fill={color} {...line} />
    <circle cx="26" cy="26" r="4" fill="#dfe3ec" />
    <circle cx="74" cy="26" r="4" fill="#dfe3ec" />
    <ellipse cx="50" cy="50" rx="30" ry="27" fill={color} {...line} />
    <ellipse cx="50" cy="62" rx="14" ry="11" fill="#e9eef5" {...thin} />
    <ellipse cx="50" cy="57" rx="5" ry="3.5" fill={INK} />
    <path d="M50 60 L50 64 M45 65 Q50 69 55 65" fill="none" {...thin} />
    <Eyes x1={39} x2={61} y={45} r={3.4} />
    <Cheeks x1={30} x2={70} y={57} />
    <ellipse cx="32" cy="80" rx="10" ry="7" fill={color} {...line} />
    <ellipse cx="68" cy="80" rx="10" ry="7" fill={color} {...line} />
  </g>
);

/* -------------------------------------------------------------- sea */

export const octopus = ({ color = "#9b7bf0" }: ArtProps) => {
  const arms = [
    "M34 60 Q24 82 10 80 Q4 76 10 71",
    "M40 64 Q36 84 26 90",
    "M47 66 Q46 84 40 93",
    "M53 66 Q54 84 60 93",
    "M60 64 Q64 84 74 90",
    "M66 60 Q76 82 90 80 Q96 76 90 71",
  ];
  return (
    <g>
      {arms.map((d) => (
        <Tube key={d} d={d} fill={color} w={9} />
      ))}
      <ellipse cx="50" cy="40" rx="29" ry="29" fill={color} {...line} />
      <circle cx="36" cy="24" r="4" fill="#fff" opacity="0.5" />
      <circle cx="62" cy="22" r="3" fill="#fff" opacity="0.35" />
      <Eyes x1={40} x2={60} y={44} r={4} />
      <Cheeks x1={32} x2={68} y={54} />
      <Smile cx={50} y={54} w={9} />
    </g>
  );
};

export const crab = ({ color = "#ff6b4a" }: ArtProps) => (
  <g>
    <Tube d="M26 66 L10 70 L8 80 M28 72 L16 80 L16 88 M74 66 L90 70 L92 80 M72 72 L84 80 L84 88" fill={color} w={5} />
    <Tube d="M32 54 Q24 50 22 40 M68 54 Q76 50 78 40" fill={color} w={6} />
    <path d="M16 40 Q4 30 10 14 Q16 21 20 21 Q20 12 27 10 Q37 22 29 38 Q22 44 16 40 Z" fill={color} {...line} />
    <path d="M84 40 Q96 30 90 14 Q84 21 80 21 Q80 12 73 10 Q63 22 71 38 Q78 44 84 40 Z" fill={color} {...line} />
    <path d="M43 46 L40 32 M57 46 L60 32" {...line} />
    <ellipse cx="50" cy="62" rx="31" ry="20" fill={color} {...line} />
    <circle cx="40" cy="29" r="6.5" fill="#fff" {...thin} />
    <circle cx="60" cy="29" r="6.5" fill="#fff" {...thin} />
    <Eyes x1={40} x2={60} y={29} r={3.2} />
    <Cheeks x1={33} x2={67} y={66} />
    <Smile cx={50} y={64} w={10} />
  </g>
);

export const shark = ({ color = "#8aa4bf" }: ArtProps) => (
  <g>
    <path d="M80 50 L96 26 L91 50 L96 74 Z" fill={color} {...line} />
    <path d="M44 32 L58 8 L66 33 Z" fill={color} {...line} />
    <path d="M4 54 Q14 30 50 30 Q76 30 88 50 Q76 70 50 70 Q14 70 4 54 Z" fill={color} {...line} />
    <path d="M9 59 Q40 72 82 56 Q70 69 50 69 Q22 69 9 59 Z" fill="#eef4fb" />
    <path d="M44 42 Q41 50 44 56 M50 42 Q47 50 50 56 M56 43 Q53 50 56 55" fill="none" {...thin} />
    <path d="M42 64 L36 82 L56 66 Z" fill={color} {...line} />
    <Eyes x1={22} x2={22} y={45} r={3.8} />
    <path d="M9 56 Q22 64 34 58" fill="none" {...thin} />
    <path d="M13 58.5 L15.5 62.5 L18 60.5 Z M20 61 L22.5 64.5 L25 61.5 Z M27 61 L29.5 63.5 L31.5 59.5 Z" fill="#fff" {...thin} strokeWidth={1.2} />
    <Cheeks x1={30} x2={30} y={52} r={3} />
  </g>
);

export const carabao = ({ color = "#7d8592" }: ArtProps) => (
  <g>
    <path d="M40 32 Q6 38 4 8 Q14 26 40 22 Z" fill="#e8dcc4" {...line} />
    <path d="M60 32 Q94 38 96 8 Q86 26 60 22 Z" fill="#e8dcc4" {...line} />
    <path d="M32 40 Q14 40 10 48 Q22 54 34 48 Z" fill={color} {...line} />
    <path d="M68 40 Q86 40 90 48 Q78 54 66 48 Z" fill={color} {...line} />
    <path d="M30 28 Q50 16 70 28 Q76 52 66 74 Q50 84 34 74 Q24 52 30 28 Z" fill={color} {...line} />
    <path d="M42 24 Q50 30 58 24" fill="none" stroke="#5c6470" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="50" cy="72" rx="16" ry="11" fill="#a2a9b4" {...line} />
    <ellipse cx="45" cy="71" rx="2.2" ry="3" fill={INK} />
    <ellipse cx="55" cy="71" rx="2.2" ry="3" fill={INK} />
    <Eyes x1={40} x2={60} y={48} r={3.4} />
    <Cheeks x1={33} x2={67} y={59} r={3.5} />
  </g>
);

/* ---------------------------------------------- babies (match animals.tsx parents) */

export const puppy = ({ color = "#c98b5b" }: ArtProps) => (
  <g>
    <path d="M70 80 Q86 76 84 64" fill="none" {...line} />
    <ellipse cx="50" cy="80" rx="22" ry="15" fill={color} {...line} />
    <ellipse cx="40" cy="91" rx="7" ry="4.5" fill={color} {...line} />
    <ellipse cx="60" cy="91" rx="7" ry="4.5" fill={color} {...line} />
    <circle cx="50" cy="44" r="26" fill={color} {...line} />
    <path d="M30 24 Q14 30 17 54 Q25 62 32 46 Z" fill="#7a4e2d" {...line} />
    <path d="M70 24 Q86 30 83 54 Q75 62 68 46 Z" fill="#7a4e2d" {...line} />
    <ellipse cx="50" cy="56" rx="12" ry="9" fill="#f4dcc4" {...line} />
    <Eyes x1={40} x2={60} y={41} r={4.6} />
    <Cheeks x1={33} x2={67} y={52} r={3.5} />
    <ellipse cx="50" cy="52" rx="4.5" ry="3.2" fill={INK} />
    <path d="M47 61 Q50 69 53 61 Z" fill="#ff7e9a" {...thin} />
  </g>
);

export const kitten = ({ color = "#ffa94d" }: ArtProps) => (
  <g>
    <path d="M70 84 Q90 84 88 68 Q87 62 82 64" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
    <path d="M70 84 Q90 84 88 68 Q87 62 82 64" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="50" cy="80" rx="21" ry="14" fill={color} {...line} />
    <ellipse cx="41" cy="91" rx="6.5" ry="4.5" fill={color} {...line} />
    <ellipse cx="59" cy="91" rx="6.5" ry="4.5" fill={color} {...line} />
    <path d="M30 36 L27 12 L46 25 Z" fill={color} {...line} />
    <path d="M70 36 L73 12 L54 25 Z" fill={color} {...line} />
    <path d="M32 30 L31 19 L40 25 Z" fill="#ffc9d6" />
    <path d="M68 30 L69 19 L60 25 Z" fill="#ffc9d6" />
    <circle cx="50" cy="46" r="25" fill={color} {...line} />
    <Eyes x1={40} x2={60} y={43} r={4.6} />
    <Cheeks x1={33} x2={67} y={53} r={3.5} />
    <path d="M47 51 L53 51 L50 54.5 Z" fill="#ff7e9a" {...thin} />
    <path d="M50 54.5 Q47 59 44 57 M50 54.5 Q53 59 56 57" fill="none" {...thin} />
    <path d="M20 50 L34 52 M20 57 L34 56 M80 50 L66 52 M80 57 L66 56" {...thin} />
  </g>
);

export const calf = ({ color = "#ffffff" }: ArtProps) => (
  <g>
    <ellipse cx="50" cy="80" rx="23" ry="14" fill={color} {...line} />
    <path d="M58 70 Q68 68 70 78 Q62 84 56 78 Z" fill={INK} />
    <path d="M38 86 L38 95 M62 86 L62 95" {...line} strokeWidth={5} />
    <path d="M28 36 Q12 28 14 44 Q22 48 31 43 Z M72 36 Q88 28 86 44 Q78 48 69 43 Z" fill={color} {...line} />
    <circle cx="40" cy="21" r="3.5" fill="#c9b59b" {...thin} />
    <circle cx="60" cy="21" r="3.5" fill="#c9b59b" {...thin} />
    <circle cx="50" cy="44" r="24" fill={color} {...line} />
    <path d="M32 34 Q38 25 46 31 Q42 40 32 39 Z" fill={INK} />
    <ellipse cx="50" cy="60" rx="15" ry="10" fill="#ffc9d6" {...line} />
    <ellipse cx="44.5" cy="60" rx="2.5" ry="3.2" fill={INK} />
    <ellipse cx="55.5" cy="60" rx="2.5" ry="3.2" fill={INK} />
    <Eyes x1={41} x2={59} y={42} r={4.4} />
  </g>
);

export const lamb = ({ color = "#ffffff" }: ArtProps) => (
  <g>
    <path d="M38 78 L38 93 M62 78 L62 93" stroke="#5c4a6e" strokeWidth="7" strokeLinecap="round" />
    {[[32, 40], [50, 33], [68, 40], [74, 56], [64, 72], [36, 72], [26, 56]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="12" fill={color} {...line} />
    ))}
    <circle cx="50" cy="54" r="21" fill={color} />
    <ellipse cx="25" cy="50" rx="8" ry="4.5" fill="#5c4a6e" {...thin} transform="rotate(25 25 50)" />
    <ellipse cx="75" cy="50" rx="8" ry="4.5" fill="#5c4a6e" {...thin} transform="rotate(-25 75 50)" />
    <ellipse cx="50" cy="56" rx="13" ry="15" fill="#5c4a6e" {...line} />
    <Eyes x1={44.5} x2={55.5} y={53} r={3.4} />
    <path d="M46 63 Q50 67 54 63" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
  </g>
);

export const piglet = ({ color = "#ffb3c7" }: ArtProps) => (
  <g>
    <path d="M73 76 Q83 72 82 66 Q78 62 75 67 Q74 72 80 72" fill="none" {...thin} />
    <ellipse cx="52" cy="79" rx="23" ry="14" fill={color} {...line} />
    <path d="M40 88 L40 95 M64 88 L64 95" {...line} strokeWidth={5} />
    <path d="M30 32 L26 14 L44 24 Z M70 32 L74 14 L56 24 Z" fill={color} {...line} />
    <circle cx="50" cy="45" r="25" fill={color} {...line} />
    <ellipse cx="50" cy="53" rx="11" ry="7.5" fill="#ff8fab" {...line} />
    <ellipse cx="46" cy="53" rx="2.2" ry="3" fill={INK} />
    <ellipse cx="54" cy="53" rx="2.2" ry="3" fill={INK} />
    <Eyes x1={40} x2={60} y={39} r={4.4} />
    <Cheeks x1={32} x2={68} y={52} r={3.6} />
  </g>
);

export const foal = ({ color = "#b8814f" }: ArtProps) => (
  <g>
    <path d="M38 80 L36 94 M46 82 L46 95 M56 82 L56 95 M64 80 L66 94" stroke={INK} strokeWidth="7" strokeLinecap="round" />
    <path d="M38 80 L36 94 M46 82 L46 95 M56 82 L56 95 M64 80 L66 94" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M70 74 Q84 74 84 88" fill="none" stroke="#5a3a22" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="51" cy="77" rx="20" ry="10" fill={color} {...line} />
    <path d="M36 24 L34 9 L45 19 Z M64 24 L66 9 L55 19 Z" fill={color} {...line} />
    <path d="M32 26 Q50 14 68 26 Q72 50 64 64 Q50 72 36 64 Q28 50 32 26 Z" fill={color} {...line} />
    <path d="M42 15 Q58 12 62 30 Q56 25 50 28 Q46 21 42 15 Z" fill="#5a3a22" {...line} />
    <ellipse cx="50" cy="61" rx="13" ry="9" fill="#e3b98f" {...line} />
    <circle cx="45" cy="61" r="2" fill={INK} />
    <circle cx="55" cy="61" r="2" fill={INK} />
    <Eyes x1={41} x2={59} y={42} r={4.2} />
    <Cheeks x1={35} x2={65} y={52} r={3.2} />
  </g>
);

export const cub = ({ color = "#ffb627" }: ArtProps) => (
  <g>
    <ellipse cx="50" cy="82" rx="20" ry="12" fill={color} {...line} />
    <circle cx="40" cy="91" r="5" fill={color} {...line} />
    <circle cx="60" cy="91" r="5" fill={color} {...line} />
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return <circle key={i} cx={r2(50 + Math.cos(a) * 24)} cy={r2(46 + Math.sin(a) * 24)} r="8" fill="#e0782b" {...line} />;
    })}
    <circle cx="50" cy="46" r="24" fill="#e0782b" />
    <circle cx="31" cy="28" r="6.5" fill={color} {...line} />
    <circle cx="69" cy="28" r="6.5" fill={color} {...line} />
    <circle cx="50" cy="48" r="21" fill={color} {...line} />
    <Eyes x1={41} x2={59} y={44} r={4.2} />
    <Cheeks x1={35} x2={65} y={54} r={3.4} />
    <ellipse cx="50" cy="56" rx="8.5" ry="6" fill="#fff1d0" />
    <path d="M47 52 L53 52 L50 55 Z" fill="#7a3e1a" {...thin} />
    <path d="M50 55 Q47 60 44 58 M50 55 Q53 60 56 58" fill="none" {...thin} />
  </g>
);

export const joey = ({ color = "#c98a55" }: ArtProps) => (
  <g>
    <ellipse cx="50" cy="62" rx="38" ry="8" fill="#7a4e2d" />
    <ellipse cx="38" cy="18" rx="5.5" ry="13" fill={color} {...line} transform="rotate(-20 38 18)" />
    <ellipse cx="62" cy="18" rx="5.5" ry="13" fill={color} {...line} transform="rotate(20 62 18)" />
    <ellipse cx="38" cy="19" rx="2.5" ry="8" fill="#f2b6b0" transform="rotate(-20 38 19)" />
    <ellipse cx="62" cy="19" rx="2.5" ry="8" fill="#f2b6b0" transform="rotate(20 62 19)" />
    <circle cx="50" cy="44" r="21" fill={color} {...line} />
    <ellipse cx="50" cy="52" rx="9" ry="6.5" fill="#f2d7b0" />
    <ellipse cx="50" cy="49" rx="3.5" ry="2.5" fill={INK} />
    <path d="M50 51 L50 54 M46 55 Q50 58 54 55" fill="none" {...thin} />
    <Eyes x1={42} x2={58} y={40} r={4.4} />
    <Cheeks x1={35} x2={65} y={50} r={3.4} />
    <path d="M10 62 Q50 54 90 62 Q92 96 50 96 Q8 96 10 62 Z" fill={color} {...line} />
    <path d="M24 70 Q50 92 76 70 Q72 90 50 92 Q28 90 24 70 Z" fill="#f2d7b0" />
    <ellipse cx="38" cy="61" rx="6" ry="4.5" fill={color} {...line} />
    <ellipse cx="62" cy="61" rx="6" ry="4.5" fill={color} {...line} />
  </g>
);

export const tadpole = ({ color = "#7ccf3f" }: ArtProps) => (
  <g>
    <circle cx="80" cy="22" r="5" fill="#cdeeff" {...thin} />
    <circle cx="90" cy="34" r="3" fill="#cdeeff" {...thin} />
    <path d="M56 42 Q70 30 80 42 Q88 56 96 48 Q94 68 80 62 Q70 56 56 62 Z" fill={color} {...line} />
    <path d="M64 48 Q74 44 80 52" fill="none" stroke="#a8e27a" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="36" cy="54" rx="28" ry="24" fill={color} {...line} />
    <circle cx="26" cy="42" r="8" fill="#fff" {...thin} />
    <circle cx="46" cy="42" r="8" fill="#fff" {...thin} />
    <circle cx="27" cy="43" r="4" fill={INK} />
    <circle cx="47" cy="43" r="4" fill={INK} />
    <circle cx="28.5" cy="41.5" r="1.4" fill="#fff" />
    <circle cx="48.5" cy="41.5" r="1.4" fill="#fff" />
    <Cheeks x1={20} x2={52} y={58} r={4} />
    <path d="M28 62 Q36 70 44 62" fill="none" {...line} strokeWidth={2.5} />
  </g>
);

export const caterpillar = ({ color = "#7ccf3f" }: ArtProps) => (
  <g>
    <path d="M84 80 l0 6 M71 78 l0 6 M57 80 l0 6 M44 77 l0 6" {...line} />
    {[[86, 70, 10], [72, 66, 12], [57, 68, 12], [43, 64, 13]].map(([x, y, rr], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={rr} fill={color} {...line} />
        <circle cx={x} cy={y - rr * 0.35} r={rr * 0.28} fill="#ffe066" />
      </g>
    ))}
    <path d="M22 38 Q16 24 10 22 M34 36 Q38 22 44 20" fill="none" {...thin} />
    <circle cx="10" cy="22" r="3.5" fill="#ffd23f" {...thin} />
    <circle cx="44" cy="20" r="3.5" fill="#ffd23f" {...thin} />
    <circle cx="27" cy="54" r="19" fill={color} {...line} />
    <Eyes x1={20} x2={34} y={50} r={3.8} />
    <Cheeks x1={15} x2={39} y={60} r={3.4} />
    <Smile cx={27} y={60} w={8} />
  </g>
);

/* ---------------------------------------------------------- birds */

export const eagle = ({ color = "#7a4e2d" }: ArtProps) => (
  <g>
    <path d="M42 78 L39 94 L50 89 L61 94 L58 78 Z" fill="#f4f0ff" {...line} />
    <path d="M38 50 Q22 28 4 28 Q8 36 10 40 Q3 42 7 50 Q13 50 15 54 Q10 60 18 63 Q30 64 40 66 Z" fill={color} {...line} />
    <path d="M62 50 Q78 28 96 28 Q92 36 90 40 Q97 42 93 50 Q87 50 85 54 Q90 60 82 63 Q70 64 60 66 Z" fill={color} {...line} />
    <ellipse cx="50" cy="62" rx="16" ry="22" fill={color} {...line} />
    <path d="M44 84 l-2 6 M48 84 l0 6 M56 84 l2 6 M52 84 l0 6" stroke="#ffc531" strokeWidth="3" strokeLinecap="round" />
    <circle cx="50" cy="32" r="16" fill="#ffffff" {...line} />
    <Eyes x1={43} x2={57} y={28} r={3} />
    <path d="M43 36 L57 36 Q58 46 50 50 Q50 44 43 40 Z" fill="#ffc531" {...line} />
  </g>
);

export const parrot = ({ color = "#ff4d4d" }: ArtProps) => (
  <g>
    <path d="M58 66 L72 96 L80 93 L66 64 Z" fill="#3fa0f5" {...line} />
    <path d="M52 68 L58 97 L66 96 L60 66 Z" fill={color} {...line} />
    <rect x="6" y="72" width="88" height="8" rx="4" fill="#8a5a35" {...line} />
    <path d="M42 28 Q66 24 72 50 Q74 72 58 74 Q42 74 38 56 Z" fill={color} {...line} />
    <path d="M56 42 Q78 44 74 66 Q62 70 54 56 Z" fill="#3fa0f5" {...line} />
    <path d="M56 44 Q70 44 72 54 Q62 56 56 48 Z" fill="#ffd23f" />
    <path d="M48 74 l-2 5 M53 74 l-1 5 M60 74 l1 5" stroke="#9d8fae" strokeWidth="3" strokeLinecap="round" />
    <circle cx="42" cy="30" r="16" fill={color} {...line} />
    <ellipse cx="41" cy="29" rx="8" ry="7" fill="#fff" />
    <Eyes x1={41} x2={41} y={28} r={3.2} />
    <path d="M30 22 Q16 20 16 34 Q16 42 22 45 Q22 36 31 36 Z" fill="#fff1d0" {...line} />
    <path d="M30 37 Q23 38 25 43 Q30 43 32 39 Z" fill={INK} />
  </g>
);
