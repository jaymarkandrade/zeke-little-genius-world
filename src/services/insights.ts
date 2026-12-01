"use client";
// Turns the local progress + activity log into a parent-friendly summary.
// Descriptive only: what Zeke explored and practised — never a score of the child.

import { CATEGORIES, activityBy, categoryBy } from "@/data/categories";
import { BADGES, type LogEvent, type Progress } from "@/services/progress";
import { ALPHABET } from "@/data/alphabet";
import { ANIMALS } from "@/data/animals";
import { VEHICLES } from "@/data/vehicles";
import { BODY_PARTS } from "@/data/body";
import { FOODS } from "@/data/food";
import { COLORS } from "@/data/colors";
import { SHAPES } from "@/data/shapes";
import { NATURE, OBJECTS, WEATHER } from "@/data/world";

/** How many distinct items each category has to explore (for "x of y"). */
export const TOTALS: Record<string, number> = {
  alphabet: ALPHABET.length,
  numbers: 20,
  colors: COLORS.length,
  shapes: SHAPES.length,
  animals: ANIMALS.length,
  body: BODY_PARTS.length,
  senses: 5,
  fruits: FOODS.filter((f) => f.kind === "fruit" || f.kind === "vegetable").length,
  food: FOODS.length,
  vehicles: VEHICLES.length,
  "ph-transport": 9,
  "my-name": 2,
  family: 3,
  objects: OBJECTS.length,
  nature: NATURE.length + WEATHER.length,
};

export const dayKey = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export interface Insights {
  days: { day: string; label: string; minutes: number; activities: number }[];
  totalMinutes: number;
  weekMinutes: number;
  activeDays: number;
  categories: { id: string; title: string; explored: number; total?: number; plays: number; completions: number; tries: number; correct: number }[];
  mostUsed: { key: string; title: string; category: string; plays: number }[];
  practice: { key: string; title: string; category: string; tries: number; rate: number }[];
  recent: { t: number; text: string }[];
  badges: { id: string; name: string }[];
}

export function buildInsights(p: Progress, log: LogEvent[], now = Date.now()): Insights {
  // last 14 days
  const days: Insights["days"] = [];
  for (let i = 13; i >= 0; i--) {
    const t = now - i * 86_400_000;
    const k = dayKey(t);
    days.push({ day: k, label: new Date(t).toLocaleDateString(undefined, { weekday: "short", day: "numeric" }), minutes: p.minutesByDay[k] ?? 0, activities: 0 });
  }
  for (const e of log) {
    if (e.type !== "complete") continue;
    const d = days.find((x) => x.day === dayKey(e.t));
    if (d) d.activities++;
  }

  const categories = CATEGORIES.map((c) => {
    const acts = Object.entries(p.activities).filter(([k]) => k.startsWith(c.id + "/"));
    return {
      id: c.id,
      title: c.title,
      explored: p.explored[c.id]?.length ?? 0,
      total: TOTALS[c.id],
      plays: acts.reduce((n, [, a]) => n + a.plays, 0),
      completions: acts.reduce((n, [, a]) => n + a.completions, 0),
      tries: acts.reduce((n, [, a]) => n + a.tries, 0),
      correct: acts.reduce((n, [, a]) => n + a.correct, 0),
    };
  });

  const title = (k: string) => {
    const [c, a] = k.split("/");
    return activityBy(c, a)?.title ?? k;
  };
  const mostUsed = Object.entries(p.activities)
    .filter(([, a]) => a.plays > 0)
    .sort((a, b) => b[1].plays - a[1].plays)
    .slice(0, 5)
    .map(([k, a]) => ({ key: k, title: title(k), category: categoryBy(k.split("/")[0])?.title ?? "", plays: a.plays }));

  // "Could use more practice": enough tries to judge, and a low first-try rate.
  const practice = Object.entries(p.activities)
    .filter(([, a]) => a.tries >= 6)
    .map(([k, a]) => ({ key: k, title: title(k), category: categoryBy(k.split("/")[0])?.title ?? "", tries: a.tries, rate: a.correct / a.tries }))
    .filter((x) => x.rate < 0.7)
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const recent = log
    .filter((e) => e.type === "complete" || e.type === "badge")
    .sort((a, b) => b.t - a.t)
    .slice(0, 8)
    .map((e) => ({
      t: e.t,
      text: e.type === "badge" ? `Earned the “${BADGES.find((b) => b.id === e.detail)?.name ?? e.detail}” badge` : `Finished ${title(e.detail)} (${categoryBy(e.category)?.title ?? e.category})`,
    }));

  const totalMinutes = Object.values(p.minutesByDay).reduce((a, b) => a + b, 0);
  return {
    days,
    totalMinutes,
    weekMinutes: days.slice(-7).reduce((a, d) => a + d.minutes, 0),
    activeDays: Object.values(p.minutesByDay).filter((m) => m > 0).length,
    categories,
    mostUsed,
    practice,
    recent,
    badges: BADGES.filter((b) => p.badges.includes(b.id)).map((b) => ({ id: b.id, name: b.name })),
  };
}
