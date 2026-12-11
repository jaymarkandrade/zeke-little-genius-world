"use client";
// How names are SPOKEN by the computer voice. Written names never change
// (see data/family.ts); only the sound is adjustable by a parent.
// A parent recording of a phrase (Recorder) always wins over this.

import { createStore, useStore } from "@/utils/store";

export interface SpokenNames {
  zeke: string;
  akio: string;
  yzekiel: string;
  andrade: string;
  charmaine: string;
  jayMark: string;
}

export const DEFAULT_SPOKEN: SpokenNames = {
  zeke: "Zeek",
  // Normal spellings: they match how Papa says the names in his voice sample.
  akio: "Akio",
  yzekiel: "Yzekiel",
  andrade: "Andrade",
  charmaine: "Charmaine",
  jayMark: "Jay Mark",
};

const KEY = "zeke.spokenNames.v2"; // v2: normal spellings (old phonetic ones are not reused)
export const spokenStore = createStore<SpokenNames>(DEFAULT_SPOKEN);
let loaded = false;
function ensure() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) spokenStore.set({ ...DEFAULT_SPOKEN, ...JSON.parse(raw) });
  } catch {
    /* defaults */
  }
}
export function setSpoken(patch: Partial<SpokenNames>) {
  ensure();
  spokenStore.set((s) => ({ ...s, ...patch }));
  try {
    localStorage.setItem(KEY, JSON.stringify(spokenStore.get()));
  } catch {
    /* ignore */
  }
}
export function useSpoken() {
  ensure();
  return useStore(spokenStore, undefined, DEFAULT_SPOKEN);
}
export function spoken(): SpokenNames {
  ensure();
  return spokenStore.get();
}

/** Spoken name for a letter (Z → "Zee"). */
export const LETTER_SAY: Record<string, string> = {
  A: "Ay", B: "Bee", C: "See", D: "Dee", E: "Ee", F: "Eff", G: "Jee", H: "Aitch", I: "Eye", J: "Jay", K: "Kay", L: "Ell", M: "Em",
  N: "En", O: "Oh", P: "Pee", Q: "Kyoo", R: "Ar", S: "Ess", T: "Tee", U: "You", V: "Vee", W: "Double you", X: "Ex", Y: "Why", Z: "Zee",
};
export const spell = (word: string) => word.replace(/[^A-Za-z]/g, "").toUpperCase().split("").map((c) => LETTER_SAY[c]).join(", ");
