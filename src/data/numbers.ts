export const NUMBER_WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
];

/** Spoken word for any number 0..100 (data is ready to grow past 20). */
export function numberWord(n: number): string {
  if (n <= 20) return NUMBER_WORDS[n];
  if (n === 100) return "one hundred";
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const t = Math.floor(n / 10);
  const u = n % 10;
  return u ? `${tens[t]}-${NUMBER_WORDS[u]}` : tens[t];
}

export const MAX_NUMBER = 20;

/** Things to count, with their plural names. */
export const COUNTABLES = [
  { art: "star", one: "star", many: "stars" },
  { art: "apple", one: "apple", many: "apples" },
  { art: "balloon", one: "balloon", many: "balloons" },
  { art: "car", one: "car", many: "cars" },
  { art: "duck", one: "duck", many: "ducks" },
  { art: "flower", one: "flower", many: "flowers" },
  { art: "ball", one: "ball", many: "balls" },
  { art: "fish", one: "fish", many: "fish" },
  { art: "cat", one: "cat", many: "cats" },
  { art: "strawberry", one: "strawberry", many: "strawberries" },
];

export const NUMBER_COLORS = ["#ff4d5e", "#ff9a1f", "#f2b705", "#2fc99a", "#3fb8f5", "#9468f5", "#ff7eb6"];
export const numberColor = (n: number) => NUMBER_COLORS[(n - 1 + NUMBER_COLORS.length) % NUMBER_COLORS.length];
