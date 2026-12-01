"use client";
// Learning progress: stars, items explored per category, activity completions,
// session time and an event log for the parent dashboard. Stored in IndexedDB.

import { createStore, useStore } from "@/utils/store";
import { idb } from "@/services/storage/idb";

export interface ActivityStat {
  plays: number;
  completions: number;
  correct: number;
  tries: number; // attempts including gentle misses
  lastAt: number;
}

export interface Progress {
  stars: number;
  explored: Record<string, string[]>; // category -> item ids seen/tapped
  activities: Record<string, ActivityStat>; // "category/activity" -> stats
  badges: string[];
  lastActivity: { href: string; title: string } | null;
  daily: { date: string; done: string[] };
  minutesByDay: Record<string, number>;
  levels: Record<string, number>; // adaptive difficulty per activity
}

export const EMPTY_PROGRESS: Progress = {
  stars: 0,
  explored: {},
  activities: {},
  badges: [],
  lastActivity: null,
  daily: { date: "", done: [] },
  minutesByDay: {},
  levels: {},
};

export interface LogEvent {
  t: number;
  type: "explore" | "complete" | "badge" | "star";
  category: string;
  detail: string;
}

export const progressStore = createStore<Progress>(EMPTY_PROGRESS);
export const useProgress = <S = Progress>(sel?: (p: Progress) => S) => useStore(progressStore, sel, EMPTY_PROGRESS);

/** A badge earned this moment, shown by the celebration overlay. */
export const badgeToastStore = createStore<string | null>(null);

const KEY = "progress";
let ready = false;
let saveTimer: number | undefined;

export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export async function initProgress() {
  if (ready || typeof window === "undefined") return;
  ready = true;
  let loaded = false;
  // Subscribe first so nothing Zeke does while the database opens is lost.
  progressStore.subscribe(() => {
    if (!loaded) return;
    clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => idb.put("kv", progressStore.get(), KEY).catch(() => {}), 300);
  });
  let saved: Progress | undefined;
  try {
    saved = await idb.get<Progress>("kv", KEY);
  } catch {
    /* private mode etc.: progress lives in memory for this visit */
  }
  loaded = true;
  // Save immediately when the page is hidden or closed (don't lose the last tap).
  const flush = () => {
    clearTimeout(saveTimer);
    idb.put("kv", progressStore.get(), KEY).catch(() => {});
  };
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && flush());
  // Merge anything recorded before loading finished with what was saved.
  progressStore.set(mergeProgress({ ...EMPTY_PROGRESS, ...(saved ?? {}) }, progressStore.get()));
  startTimeTracking();
}

function mergeProgress(saved: Progress, early: Progress): Progress {
  if (early === EMPTY_PROGRESS) return saved;
  const explored = { ...saved.explored };
  for (const [k, v] of Object.entries(early.explored)) explored[k] = [...new Set([...(explored[k] ?? []), ...v])];
  const activities = { ...saved.activities };
  for (const [k, a] of Object.entries(early.activities)) {
    const s = activities[k];
    activities[k] = s
      ? { plays: s.plays + a.plays, completions: s.completions + a.completions, correct: s.correct + a.correct, tries: s.tries + a.tries, lastAt: Math.max(s.lastAt, a.lastAt) }
      : a;
  }
  const daily = early.daily.date && early.daily.date === saved.daily.date ? { date: saved.daily.date, done: [...new Set([...saved.daily.done, ...early.daily.done])] } : early.daily.date ? early.daily : saved.daily;
  return {
    ...saved,
    stars: saved.stars + early.stars,
    explored,
    activities,
    badges: [...new Set([...saved.badges, ...early.badges])],
    lastActivity: early.lastActivity ?? saved.lastActivity,
    daily,
    levels: { ...saved.levels, ...early.levels },
  };
}

function log(e: Omit<LogEvent, "t">) {
  idb.put("events", { ...e, t: Date.now() }).catch(() => {});
}

export function markExplored(category: string, itemId: string) {
  const p = progressStore.get();
  const list = p.explored[category] ?? [];
  if (list.includes(itemId)) return;
  progressStore.set({ ...p, explored: { ...p.explored, [category]: [...list, itemId] } });
  log({ type: "explore", category, detail: itemId });
  checkBadges();
}

export function addStars(n = 1) {
  progressStore.set((p) => ({ ...p, stars: p.stars + n }));
  checkBadges();
}

export function recordAnswer(activityKey: string, correct: boolean) {
  progressStore.set((p) => {
    const a = p.activities[activityKey] ?? { plays: 0, completions: 0, correct: 0, tries: 0, lastAt: 0 };
    return {
      ...p,
      activities: { ...p.activities, [activityKey]: { ...a, tries: a.tries + 1, correct: a.correct + (correct ? 1 : 0), lastAt: Date.now() } },
    };
  });
}

export function recordPlay(activityKey: string, href: string, title: string) {
  progressStore.set((p) => {
    const a = p.activities[activityKey] ?? { plays: 0, completions: 0, correct: 0, tries: 0, lastAt: 0 };
    return {
      ...p,
      lastActivity: { href, title },
      activities: { ...p.activities, [activityKey]: { ...a, plays: a.plays + 1, lastAt: Date.now() } },
    };
  });
}

export function recordComplete(activityKey: string, stars = 3) {
  progressStore.set((p) => {
    const a = p.activities[activityKey] ?? { plays: 0, completions: 0, correct: 0, tries: 0, lastAt: 0 };
    return {
      ...p,
      stars: p.stars + stars,
      activities: { ...p.activities, [activityKey]: { ...a, completions: a.completions + 1, lastAt: Date.now() } },
    };
  });
  const [category] = activityKey.split("/");
  log({ type: "complete", category, detail: activityKey });
  markDailyDone(activityKey);
  checkBadges();
}

export function markDailyDone(stepId: string) {
  const d = today();
  progressStore.set((p) => {
    const daily = p.daily.date === d ? p.daily : { date: d, done: [] };
    if (daily.done.includes(stepId)) return p;
    return { ...p, daily: { date: d, done: [...daily.done, stepId] } };
  });
}

/** Adaptive difficulty: 0 = easiest. Steps up after streaks, down after struggles. */
export function getLevel(key: string) {
  return progressStore.get().levels[key] ?? 0;
}
export function setLevel(key: string, level: number) {
  progressStore.set((p) => ({ ...p, levels: { ...p.levels, [key]: Math.max(0, level) } }));
}

export async function resetProgress() {
  progressStore.set(EMPTY_PROGRESS);
  await idb.clear("events").catch(() => {});
  await idb.put("kv", EMPTY_PROGRESS, KEY).catch(() => {});
}

export async function readLog(): Promise<LogEvent[]> {
  return idb.all<LogEvent>("events").catch(() => []);
}

// ---- badges ---------------------------------------------------------------
export interface Badge {
  id: string;
  name: string;
  emojiColor: string;
  test: (p: Progress) => boolean;
}

const explored = (p: Progress, c: string) => p.explored[c]?.length ?? 0;
const completions = (p: Progress, prefix?: string) =>
  Object.entries(p.activities).reduce((n, [k, a]) => n + (!prefix || k.startsWith(prefix) ? a.completions : 0), 0);

export const BADGES: Badge[] = [
  { id: "first-star", name: "First Star", emojiColor: "#ffb627", test: (p) => p.stars >= 1 },
  { id: "ten-stars", name: "10 Stars", emojiColor: "#ff7eb6", test: (p) => p.stars >= 10 },
  { id: "fifty-stars", name: "50 Stars", emojiColor: "#9468f5", test: (p) => p.stars >= 50 },
  { id: "hundred-stars", name: "Star Champion", emojiColor: "#3fb8f5", test: (p) => p.stars >= 100 },
  { id: "abc-explorer", name: "ABC Explorer", emojiColor: "#ff6b6b", test: (p) => explored(p, "alphabet") >= 10 },
  { id: "abc-master", name: "A to Z!", emojiColor: "#ff6b6b", test: (p) => explored(p, "alphabet") >= 26 },
  { id: "counter", name: "Super Counter", emojiColor: "#2fc99a", test: (p) => explored(p, "numbers") >= 10 },
  { id: "rainbow", name: "Rainbow Friend", emojiColor: "#ff7eb6", test: (p) => explored(p, "colors") >= 11 },
  { id: "shape-star", name: "Shape Star", emojiColor: "#9468f5", test: (p) => explored(p, "shapes") >= 10 },
  { id: "game-five", name: "Game Player", emojiColor: "#3fb8f5", test: (p) => completions(p) >= 5 },
  { id: "game-twenty", name: "Little Genius", emojiColor: "#ffb627", test: (p) => completions(p) >= 20 },
];

export function checkBadges() {
  const p = progressStore.get();
  const earned = BADGES.filter((b) => !p.badges.includes(b.id) && b.test(p));
  if (!earned.length) return;
  progressStore.set({ ...p, badges: [...p.badges, ...earned.map((b) => b.id)] });
  earned.forEach((b) => log({ type: "badge", category: "rewards", detail: b.id }));
  badgeToastStore.set(earned[earned.length - 1].id);
}

// ---- time tracking (approximate, only while the tab is visible) -----------
function startTimeTracking() {
  let last = Date.now();
  let acc = 0;
  const tick = () => {
    const now = Date.now();
    if (document.visibilityState === "visible") acc += Math.min(now - last, 70_000);
    last = now;
    if (acc >= 60_000) {
      const mins = Math.floor(acc / 60_000);
      acc -= mins * 60_000;
      const d = today();
      progressStore.set((p) => ({ ...p, minutesByDay: { ...p.minutesByDay, [d]: (p.minutesByDay[d] ?? 0) + mins } }));
    }
  };
  setInterval(tick, 30_000);
  document.addEventListener("visibilitychange", () => {
    tick();
    last = Date.now();
  });
}
