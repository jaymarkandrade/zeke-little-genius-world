"use client";
import { useEffect, useState, type ComponentType } from "react";
import { ALPHABET_ACTIVITIES } from "./alphabet";
import { NUMBER_ACTIVITIES } from "./numbers";
import { COLOR_ACTIVITIES } from "./colors";
import { SHAPE_ACTIVITIES } from "./shapes";
import { ANIMAL_ACTIVITIES } from "./animals";
import { BODY_ACTIVITIES } from "./body";
import { SENSE_ACTIVITIES } from "./senses";
import { FRUIT_ACTIVITIES, FOOD_ACTIVITIES } from "./food";
import { VEHICLE_ACTIVITIES, PH_ACTIVITIES } from "./vehicles";
import { OBJECT_ACTIVITIES, NATURE_ACTIVITIES, MUSIC_ACTIVITIES } from "./world";
import { NAME_ACTIVITIES } from "./name";
import { FAMILY_ACTIVITIES } from "./family";
import { MEMORY_ACTIVITIES, PUZZLE_ACTIVITIES, MATCHING_ACTIVITIES, PATTERN_ACTIVITIES } from "./brain";
import { Leo } from "@/components/mascot/Leo";
import { warmSounds } from "@/services/audio/sounds";

export const REGISTRY: Record<string, Record<string, ComponentType>> = {
  alphabet: ALPHABET_ACTIVITIES,
  numbers: NUMBER_ACTIVITIES,
  colors: COLOR_ACTIVITIES,
  shapes: SHAPE_ACTIVITIES,
  animals: ANIMAL_ACTIVITIES,
  body: BODY_ACTIVITIES,
  senses: SENSE_ACTIVITIES,
  fruits: FRUIT_ACTIVITIES,
  food: FOOD_ACTIVITIES,
  vehicles: VEHICLE_ACTIVITIES,
  "ph-transport": PH_ACTIVITIES,
  objects: OBJECT_ACTIVITIES,
  nature: NATURE_ACTIVITIES,
  music: MUSIC_ACTIVITIES,
  "my-name": NAME_ACTIVITIES,
  family: FAMILY_ACTIVITIES,
  memory: MEMORY_ACTIVITIES,
  puzzles: PUZZLE_ACTIVITIES,
  matching: MATCHING_ACTIVITIES,
  patterns: PATTERN_ACTIVITIES,
};

/**
 * Activities pick random questions, so they render only in the browser
 * (prerendering them would produce different text than the client → hydration error).
 */
export function ActivityRouter({ category, activity }: { category: string; activity: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    warmSounds();
  }, []);
  const C = REGISTRY[category]?.[activity];
  if (!mounted)
    return (
      <div className="grid min-h-[50dvh] place-items-center">
        <Leo mood="think" size={120} />
      </div>
    );
  if (!C) return <p className="p-8 text-center text-2xl">Coming soon!</p>;
  return <C />;
}
