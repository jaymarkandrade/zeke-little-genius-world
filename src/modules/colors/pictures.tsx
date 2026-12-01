import type { ColorRegion } from "@/engine/PaintCanvas";

/** Coloring-book pictures: each region is a separately fillable area. */
export interface ColoringPage {
  id: string;
  name: string;
  regions: ColorRegion[];
  details?: React.ReactNode;
}

const eye = (x: number, y: number) => (
  <g>
    <circle cx={x} cy={y} r="2.6" fill="#3a2e4f" />
    <circle cx={x + 0.9} cy={y - 0.9} r="0.9" fill="#fff" />
  </g>
);

export const COLORING_PAGES: ColoringPage[] = [
  {
    id: "lion",
    name: "Leo the Lion",
    regions: [
      { id: "mane", d: "M50 8 C72 8 90 24 90 46 C90 68 72 84 50 84 C28 84 10 68 10 46 C10 24 28 8 50 8 Z" },
      { id: "face", d: "M50 20 C66 20 76 32 76 46 C76 62 64 72 50 72 C36 72 24 62 24 46 C24 32 34 20 50 20 Z" },
      { id: "muzzle", d: "M50 50 C60 50 64 56 64 60 C64 66 58 70 50 70 C42 70 36 66 36 60 C36 56 40 50 50 50 Z" },
      { id: "body", d: "M28 80 C28 72 38 70 50 70 C62 70 72 72 72 80 L72 96 L28 96 Z" },
    ],
    details: (
      <g fill="none" stroke="#3a2e4f" strokeWidth="1.6" strokeLinecap="round">
        {eye(41, 42)}
        {eye(59, 42)}
        <path d="M46 54 L54 54 L50 58 Z" fill="#3a2e4f" />
        <path d="M50 58 Q46 64 42 61 M50 58 Q54 64 58 61" />
      </g>
    ),
  },
  {
    id: "house",
    name: "House",
    regions: [
      { id: "sky", d: "M0 0 H100 V70 H0 Z" },
      { id: "roof", d: "M14 46 L50 16 L86 46 Z" },
      { id: "wall", d: "M22 46 H78 V86 H22 Z" },
      { id: "door", d: "M43 62 H57 V86 H43 Z" },
      { id: "win1", d: "M28 54 H38 V64 H28 Z" },
      { id: "win2", d: "M62 54 H72 V64 H62 Z" },
      { id: "sun", d: "M86 14 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0" },
      { id: "grass", d: "M0 82 Q50 74 100 82 V100 H0 Z" },
    ],
  },
  {
    id: "fish",
    name: "Fish",
    regions: [
      { id: "water", d: "M0 0 H100 V100 H0 Z" },
      { id: "tail", d: "M70 50 L94 30 L92 70 Z" },
      { id: "body", d: "M14 50 C14 34 30 26 46 26 C62 26 74 38 74 50 C74 62 62 74 46 74 C30 74 14 66 14 50 Z" },
      { id: "fin", d: "M38 28 C44 14 58 16 60 28 Z" },
      { id: "stripe", d: "M44 28 C38 40 38 60 44 72 L52 72 C46 60 46 40 52 28 Z" },
      { id: "bubble1", d: "M20 18 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0" },
      { id: "bubble2", d: "M30 8 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0" },
    ],
    details: <g>{eye(26, 46)}</g>,
  },
  {
    id: "car",
    name: "Car",
    regions: [
      { id: "body", d: "M8 70 L8 54 Q10 46 20 44 L28 28 Q32 22 40 22 L62 22 Q70 22 74 30 L80 44 Q92 46 92 56 L92 70 Z" },
      { id: "win1", d: "M33 42 L39 30 L50 30 L50 42 Z" },
      { id: "win2", d: "M56 42 L56 30 L66 30 L72 42 Z" },
      { id: "wheel1", d: "M26 72 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0" },
      { id: "wheel2", d: "M74 72 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0" },
      { id: "road", d: "M0 84 H100 V100 H0 Z" },
    ],
  },
  {
    id: "flower",
    name: "Flower",
    regions: [
      { id: "p1", d: "M50 14 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0" },
      { id: "p2", d: "M68 30 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0" },
      { id: "p3", d: "M62 52 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0" },
      { id: "p4", d: "M38 52 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0" },
      { id: "p5", d: "M32 30 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0" },
      { id: "center", d: "M50 35 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0" },
      { id: "stem", d: "M47 64 H53 V96 H47 Z" },
      { id: "leaf", d: "M53 82 Q70 66 82 74 Q70 90 53 82 Z" },
    ],
  },
  {
    id: "butterfly",
    name: "Butterfly",
    regions: [
      { id: "wing1", d: "M48 44 C30 10 4 18 10 40 C14 54 34 52 48 48 Z" },
      { id: "wing2", d: "M52 44 C70 10 96 18 90 40 C86 54 66 52 52 48 Z" },
      { id: "wing3", d: "M48 52 C30 56 12 70 22 84 C32 94 44 76 48 58 Z" },
      { id: "wing4", d: "M52 52 C70 56 88 70 78 84 C68 94 56 76 52 58 Z" },
      { id: "body", d: "M46 30 C46 26 54 26 54 30 L54 80 C54 86 46 86 46 80 Z" },
      { id: "spot1", d: "M26 34 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0" },
      { id: "spot2", d: "M74 34 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0" },
    ],
    details: (
      <g fill="none" stroke="#3a2e4f" strokeWidth="1.6" strokeLinecap="round">
        <path d="M48 28 Q42 16 38 14 M52 28 Q58 16 62 14" />
      </g>
    ),
  },
];
