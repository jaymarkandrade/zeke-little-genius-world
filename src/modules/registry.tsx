"use client";
import { useEffect, useState, type ComponentType } from "react";
import { Leo } from "@/components/mascot/Leo";
import { warmSounds } from "@/services/audio/sounds";

type Acts = Record<string, ComponentType>;

/** Each category's games load only when opened (smaller first load, faster on phones). */
const LOADERS: Record<string, () => Promise<Acts>> = {
  alphabet: () => import("./alphabet").then((m) => m.ALPHABET_ACTIVITIES),
  numbers: () => import("./numbers").then((m) => m.NUMBER_ACTIVITIES),
  colors: () => import("./colors").then((m) => m.COLOR_ACTIVITIES),
  shapes: () => import("./shapes").then((m) => m.SHAPE_ACTIVITIES),
  animals: () => import("./animals").then((m) => m.ANIMAL_ACTIVITIES),
  body: () => import("./body").then((m) => m.BODY_ACTIVITIES),
  senses: () => import("./senses").then((m) => m.SENSE_ACTIVITIES),
  fruits: () => import("./food").then((m) => m.FRUIT_ACTIVITIES),
  food: () => import("./food").then((m) => m.FOOD_ACTIVITIES),
  vehicles: () => import("./vehicles").then((m) => m.VEHICLE_ACTIVITIES),
  "ph-transport": () => import("./vehicles").then((m) => m.PH_ACTIVITIES),
  objects: () => import("./world").then((m) => m.OBJECT_ACTIVITIES),
  nature: () => import("./world").then((m) => m.NATURE_ACTIVITIES),
  music: () => import("./world").then((m) => m.MUSIC_ACTIVITIES),
  "my-name": () => import("./name").then((m) => m.NAME_ACTIVITIES),
  family: () => import("./family").then((m) => m.FAMILY_ACTIVITIES),
  memory: () => import("./brain").then((m) => m.MEMORY_ACTIVITIES),
  puzzles: () => import("./brain").then((m) => m.PUZZLE_ACTIVITIES),
  matching: () => import("./brain").then((m) => m.MATCHING_ACTIVITIES),
  patterns: () => import("./brain").then((m) => m.PATTERN_ACTIVITIES),
};

export function ActivityRouter({ category, activity }: { category: string; activity: string }) {
  const [C, setC] = useState<ComponentType | null | undefined>(undefined);
  useEffect(() => {
    warmSounds();
    let alive = true;
    const load = LOADERS[category];
    if (!load) return setC(null);
    load()
      .then((acts) => alive && setC(() => acts[activity] ?? null))
      .catch(() => alive && setC(null));
    return () => {
      alive = false;
    };
  }, [category, activity]);
  if (C === undefined)
    return (
      <div className="grid min-h-[50dvh] place-items-center" aria-busy="true">
        <Leo mood="think" size={120} />
      </div>
    );
  if (C === null) return <p className="p-8 text-center text-2xl">Oops! Let&apos;s go back and pick another game.</p>;
  return <C />;
}
