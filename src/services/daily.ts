"use client";
// Today's Adventure: a short, varied path through the ready categories.
// The plan is deterministic per day so it doesn't reshuffle on reload.

import { CATEGORIES } from "@/data/categories";
import { settingsStore } from "@/services/settings";
import { today } from "@/services/progress";

export interface DailyStep {
  id: string; // "category/activity"
  title: string;
  catTitle: string;
  art: string;
  bg: string;
  href: string;
}

function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
}

export function dailyPlan(date = today()): DailyStep[] {
  const s = settingsStore.get();
  const rnd = seeded(date);
  const cats = CATEGORIES.filter((c) => c.ready && c.activities.length && !s.disabledCategories.includes(c.id));
  const size = Math.max(3, Math.min(8, s.dailyAdventureSize));
  const steps: DailyStep[] = [];
  const order = cats.slice().sort(() => rnd() - 0.5);
  for (let i = 0; steps.length < size && i < size * 4; i++) {
    const c = order[i % order.length];
    const games = c.activities.filter((a) => !steps.some((st) => st.id === `${c.id}/${a.id}`));
    if (!games.length) continue;
    const a = games[Math.floor(rnd() * games.length)];
    steps.push({ id: `${c.id}/${a.id}`, title: a.title, catTitle: c.title, art: a.art, bg: c.bg, href: `/learn/${c.id}/${a.id}/` });
  }
  return steps;
}
