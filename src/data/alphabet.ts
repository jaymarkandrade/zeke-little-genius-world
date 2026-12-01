export interface Letter {
  upper: string;
  lower: string;
  word: string;
  art: string; // illustration id
  color: string;
  /** How the letter name is spoken (TTS sometimes says "A" as "uh"). */
  say: string;
  sound?: "meow" | "woof" | "roar";
}

export const ALPHABET: Letter[] = [
  { upper: "A", lower: "a", word: "Apple", art: "apple", color: "#ff4d5e", say: "Ay" },
  { upper: "B", lower: "b", word: "Ball", art: "ball", color: "#3fb8f5", say: "Bee" },
  { upper: "C", lower: "c", word: "Cat", art: "cat", color: "#ff9a1f", say: "See", sound: "meow" },
  { upper: "D", lower: "d", word: "Dog", art: "dog", color: "#a8754a", say: "Dee", sound: "woof" },
  { upper: "E", lower: "e", word: "Elephant", art: "elephant", color: "#7d8fc4", say: "Ee" },
  { upper: "F", lower: "f", word: "Fish", art: "fish", color: "#2fa6e0", say: "Eff" },
  { upper: "G", lower: "g", word: "Grapes", art: "grapes", color: "#9468f5", say: "Jee" },
  { upper: "H", lower: "h", word: "House", art: "house", color: "#e8574f", say: "Aitch" },
  { upper: "I", lower: "i", word: "Ice Cream", art: "iceCream", color: "#ff7eb6", say: "Eye" },
  { upper: "J", lower: "j", word: "Jellyfish", art: "jellyfish", color: "#ff5fa2", say: "Jay" },
  { upper: "K", lower: "k", word: "Kite", art: "kite", color: "#2fc99a", say: "Kay" },
  { upper: "L", lower: "l", word: "Lion", art: "lion", color: "#f29a1f", say: "Ell", sound: "roar" },
  { upper: "M", lower: "m", word: "Monkey", art: "monkey", color: "#9b6a43", say: "Em" },
  { upper: "N", lower: "n", word: "Nest", art: "nest", color: "#b07a46", say: "En" },
  { upper: "O", lower: "o", word: "Orange", art: "orange", color: "#ff8a1f", say: "Oh" },
  { upper: "P", lower: "p", word: "Penguin", art: "penguin", color: "#3b4a6b", say: "Pee" },
  { upper: "Q", lower: "q", word: "Queen", art: "queen", color: "#9468f5", say: "Kyoo" },
  { upper: "R", lower: "r", word: "Rabbit", art: "rabbit", color: "#ff7eb6", say: "Ar" },
  { upper: "S", lower: "s", word: "Sun", art: "sun", color: "#f2a900", say: "Ess" },
  { upper: "T", lower: "t", word: "Tiger", art: "tiger", color: "#ff8a1f", say: "Tee", sound: "roar" },
  { upper: "U", lower: "u", word: "Umbrella", art: "umbrella", color: "#ff4d5e", say: "You" },
  { upper: "V", lower: "v", word: "Violin", art: "violin", color: "#c56a2d", say: "Vee" },
  { upper: "W", lower: "w", word: "Whale", art: "whale", color: "#4f8ef7", say: "Double you" },
  { upper: "X", lower: "x", word: "Xylophone", art: "xylophone", color: "#9468f5", say: "Ex" },
  { upper: "Y", lower: "y", word: "Yo-yo", art: "yoyo", color: "#2fc99a", say: "Why" },
  { upper: "Z", lower: "z", word: "Zebra", art: "zebra", color: "#3a2e4f", say: "Zee" },
];

export const letterBy = (ch: string) => ALPHABET.find((l) => l.upper === ch.toUpperCase())!;
