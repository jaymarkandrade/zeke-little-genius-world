export interface ColorInfo {
  id: string;
  name: string;
  hex: string;
  /** Darker shade for outlines / text on light backgrounds. */
  deep: string;
  /** Real-world things that are this colour: [art id, word, optional tint]. */
  things: { art: string; word: string; tint?: string }[];
}

export const COLORS: ColorInfo[] = [
  { id: "red", name: "Red", hex: "#ff3b4a", deep: "#c4122a", things: [{ art: "apple", word: "apple" }, { art: "strawberry", word: "strawberry" }, { art: "tomato", word: "tomato" }, { art: "heart", word: "heart" }] },
  { id: "blue", name: "Blue", hex: "#2f7bf5", deep: "#1650b8", things: [{ art: "whale", word: "whale" }, { art: "blueberry", word: "blueberries" }, { art: "fish", word: "fish", tint: "#2f7bf5" }, { art: "shirt", word: "shirt", tint: "#2f7bf5" }] },
  { id: "yellow", name: "Yellow", hex: "#ffd21f", deep: "#7a6200", things: [{ art: "banana", word: "banana" }, { art: "sun", word: "sun" }, { art: "duck", word: "duck" }, { art: "star", word: "star" }] },
  { id: "green", name: "Green", hex: "#3cc44a", deep: "#1f7a2b", things: [{ art: "frog", word: "frog", tint: "#3cc44a" }, { art: "leaf", word: "leaf", tint: "#3cc44a" }, { art: "grapes", word: "green grapes", tint: "#8ed64a" }, { art: "apple", word: "green apple", tint: "#7ccf3f" }] },
  { id: "orange", name: "Orange", hex: "#ff8a1f", deep: "#b85500", things: [{ art: "orange", word: "orange" }, { art: "pumpkin", word: "pumpkin" }, { art: "tiger", word: "tiger" }, { art: "fish", word: "goldfish", tint: "#ff8a1f" }] },
  { id: "purple", name: "Purple", hex: "#9050f0", deep: "#5f22b8", things: [{ art: "grapes", word: "grapes" }, { art: "queen", word: "queen's dress" }, { art: "balloon", word: "balloon", tint: "#9050f0" }, { art: "flower", word: "flower", tint: "#9050f0" }] },
  { id: "pink", name: "Pink", hex: "#ff6fb0", deep: "#c2246e", things: [{ art: "pig", word: "pig" }, { art: "flower", word: "flower" }, { art: "iceCream", word: "ice cream" }, { art: "jellyfish", word: "jellyfish" }] },
  { id: "black", name: "Black", hex: "#2b2633", deep: "#000000", things: [{ art: "coal", word: "coal" }, { art: "penguin", word: "penguin", tint: "#2b2633" }, { art: "cat", word: "black cat", tint: "#3a3640" }, { art: "ball", word: "ball", tint: "#2b2633" }] },
  { id: "white", name: "White", hex: "#ffffff", deep: "#5d5870", things: [{ art: "snowman", word: "snowman" }, { art: "cloud", word: "cloud" }, { art: "sheep", word: "sheep" }, { art: "rabbit", word: "rabbit", tint: "#ffffff" }] },
  { id: "brown", name: "Brown", hex: "#9a5f32", deep: "#5f3615", things: [{ art: "bear", word: "bear" }, { art: "chocolate", word: "chocolate" }, { art: "teddy", word: "teddy bear" }, { art: "horse", word: "horse" }] },
  { id: "gray", name: "Gray", hex: "#9aa3b2", deep: "#5d6573", things: [{ art: "elephantGray", word: "elephant" }, { art: "mouseToy", word: "mouse" }, { art: "cloud", word: "rain cloud", tint: "#b8bfcc" }, { art: "dolphin", word: "dolphin", tint: "#9aa3b2" }] },
];

export const colorBy = (id: string) => COLORS.find((c) => c.id === id)!;
