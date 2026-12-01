export interface ShapeInfo {
  id: string;
  name: string;
  color: string;
  /** SVG path in a 100x100 box. */
  path: string;
  sides?: number;
  fact: string;
  /** Everyday objects with this shape: [art id, word]. */
  things: { art: string; word: string }[];
}

const polygon = (n: number, r = 40, cx = 50, cy = 52, rot = -Math.PI / 2) =>
  "M" +
  Array.from({ length: n }, (_, i) => {
    const a = rot + (i / n) * Math.PI * 2;
    return `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(" L") +
  " Z";

export const SHAPES: ShapeInfo[] = [
  { id: "circle", name: "Circle", color: "#ff4d5e", path: "M50 10 A40 40 0 1 1 49.9 10 Z", fact: "A circle is round and has no corners!", things: [{ art: "ball", word: "ball" }, { art: "sun", word: "sun" }, { art: "orange", word: "orange" }] },
  { id: "square", name: "Square", color: "#3fb8f5", path: "M14 14 H86 V86 H14 Z", sides: 4, fact: "A square has four sides that are all the same!", things: [{ art: "chocolate", word: "chocolate" }] },
  { id: "triangle", name: "Triangle", color: "#2fc99a", path: "M50 10 L90 86 L10 86 Z", sides: 3, fact: "A triangle has three sides and three corners!", things: [{ art: "iceCream", word: "ice cream cone" }] },
  { id: "rectangle", name: "Rectangle", color: "#ff9a1f", path: "M6 26 H94 V74 H6 Z", sides: 4, fact: "A rectangle has two long sides and two short sides!", things: [{ art: "house", word: "door" }] },
  { id: "star", name: "Star", color: "#ffc727", path: "M50 6 L61 37 L94 38 L68 58 L77 90 L50 71 L23 90 L32 58 L6 38 L39 37 Z", fact: "A star has five points, like the stars in the sky!", things: [{ art: "star", word: "star" }] },
  { id: "heart", name: "Heart", color: "#ff6fb0", path: "M50 88 Q8 60 10 34 Q12 12 32 12 Q44 12 50 26 Q56 12 68 12 Q88 12 90 34 Q92 60 50 88 Z", fact: "A heart means love! Mama and Papa love you, Zeke!", things: [{ art: "heart", word: "heart" }] },
  { id: "oval", name: "Oval", color: "#9468f5", path: "M50 8 C78 8 86 30 86 50 C86 72 76 92 50 92 C24 92 14 72 14 50 C14 30 22 8 50 8 Z", fact: "An oval is like a stretched circle, the shape of an egg!", things: [{ art: "balloon", word: "balloon" }] },
  { id: "diamond", name: "Diamond", color: "#2fa6e0", path: "M50 6 L86 50 L50 94 L14 50 Z", sides: 4, fact: "A diamond looks like a square standing on its corner!", things: [{ art: "kite", word: "kite" }] },
  { id: "crescent", name: "Crescent", color: "#f2b705", path: "M62 8 A42 42 0 1 0 62 92 A34 34 0 1 1 62 8 Z", fact: "A crescent is the shape of the moon at night!", things: [{ art: "banana", word: "banana" }] },
  { id: "hexagon", name: "Hexagon", color: "#7ccf3f", path: polygon(6, 42, 50, 50, 0), sides: 6, fact: "A hexagon has six sides, like a honeycomb!", things: [] },
];

export const shapeBy = (id: string) => SHAPES.find((s) => s.id === id)!;
