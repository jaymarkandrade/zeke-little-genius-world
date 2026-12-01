"use client";
import { createStore, useStore } from "@/utils/store";

export type Difficulty = "auto" | "easy" | "medium" | "hard";

export interface Settings {
  soundOn: boolean;
  musicOn: boolean;
  masterVolume: number; // 0..1
  voiceVolume: number;
  sfxVolume: number;
  musicVolume: number;
  voiceURI: string | null; // Web Speech voice chosen by a parent
  speechRate: number; // 0.6..1.3
  speechPitch: number; // 0.8..1.4
  calmMode: boolean; // fewer/softer animations
  difficulty: Difficulty;
  disabledCategories: string[];
  dailyAdventureSize: number; // number of steps in today's adventure
  breakReminderMinutes: number; // 0 = off
}

export const DEFAULT_SETTINGS: Settings = {
  soundOn: true,
  musicOn: false,
  masterVolume: 0.9,
  voiceVolume: 1,
  sfxVolume: 0.7,
  musicVolume: 0.35,
  voiceURI: null,
  speechRate: 0.9,
  speechPitch: 1.1,
  calmMode: false,
  difficulty: "auto",
  disabledCategories: [],
  dailyAdventureSize: 5,
  breakReminderMinutes: 20,
};

const KEY = "zeke.settings.v1";

function load(): Settings {
  if (typeof localStorage === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export const settingsStore = createStore<Settings>(DEFAULT_SETTINGS);
let loaded = false;

export function initSettings() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  settingsStore.set(load());
  applyCalm(settingsStore.get().calmMode);
  settingsStore.subscribe(() => {
    const s = settingsStore.get();
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      /* storage full or blocked: settings simply won't persist */
    }
    applyCalm(s.calmMode);
  });
}

function applyCalm(on: boolean) {
  document.documentElement.classList.toggle("calm", on);
}

export function updateSettings(patch: Partial<Settings>) {
  settingsStore.set((s) => ({ ...s, ...patch }));
}

export function resetSettings() {
  settingsStore.set(DEFAULT_SETTINGS);
}

export function useSettings<S = Settings>(select?: (s: Settings) => S) {
  return useStore(settingsStore, select, DEFAULT_SETTINGS);
}

export function prefersCalm() {
  if (typeof window === "undefined") return false;
  return settingsStore.get().calmMode || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
