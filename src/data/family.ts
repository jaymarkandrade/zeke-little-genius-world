/** The family — the single source of truth for names used anywhere in the app.
 *  ALWAYS "Mama" and "Papa" (never the other words). */
export const FAMILY = {
  child: {
    nickname: "Zeke",
    first: "Akio",
    middle: "Yzekiel",
    middleInitial: "G.",
    last: "Andrade",
    full: "Akio Yzekiel G. Andrade",
  },
  mama: { call: "Mama", full: "Charmaine G. Andrade", first: "Charmaine" },
  papa: { call: "Papa", full: "Jay Mark B. Andrade", first: "Jay Mark" },
} as const;

export const APP_NAME = "Zeke's Little Genius World";

export const WELCOMES = [
  "Hello, Zeke!",
  "Welcome to your Little Genius World!",
  "Are you ready for an adventure?",
  "Let's discover something amazing!",
  "Come on, Zeke! Let's learn and play!",
];

export const PRAISE = [
  "Super job, Zeke!",
  "You did it!",
  "Amazing work!",
  "Wow, Zeke! Great job!",
  "You're doing amazing, Zeke!",
  "Hooray! That's right!",
  "Excellent, Zeke!",
  "You're so smart, Zeke!",
];

export const ENCOURAGE = [
  "Good try! Let's try again!",
  "Ooh, so close! Try again, Zeke!",
  "Good try! Let's find it together!",
  "That's okay! Let's try another one!",
];
