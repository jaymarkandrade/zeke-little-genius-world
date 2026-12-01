"use client";
import { useEffect, useState, type ComponentType } from "react";
import { ALPHABET_ACTIVITIES } from "./alphabet";
import { NUMBER_ACTIVITIES } from "./numbers";
import { COLOR_ACTIVITIES } from "./colors";
import { SHAPE_ACTIVITIES } from "./shapes";
import { Leo } from "@/components/mascot/Leo";

const REGISTRY: Record<string, Record<string, ComponentType>> = {
  alphabet: ALPHABET_ACTIVITIES,
  numbers: NUMBER_ACTIVITIES,
  colors: COLOR_ACTIVITIES,
  shapes: SHAPE_ACTIVITIES,
};

/**
 * Activities pick random questions, so they render only in the browser
 * (prerendering them would produce different text than the client → hydration error).
 */
export function ActivityRouter({ category, activity }: { category: string; activity: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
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
