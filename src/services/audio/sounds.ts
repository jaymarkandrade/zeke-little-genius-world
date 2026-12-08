"use client";
// Real recorded sounds (animals, vehicles, nature, instruments).
// Files live in public/audio/<group>/<id>.mp3 and are listed in public/audio/sounds.json.
// Each sound has a synthesized fallback so a missing file is never silent.

import { asset } from "@/utils/base";
import { audio } from "./audio-manager";
import { settingsStore } from "@/services/settings";
import { playAnimalSound } from "./creature-sounds";
import { synthVehicle, synthNature, synthInstrument } from "./synth-sounds";

export type SoundGroup = "animals" | "vehicles" | "nature" | "sfx";

let available: Record<SoundGroup, Set<string>> | null = null;
let loading: Promise<void> | null = null;
let current: HTMLAudioElement | null = null;

function load() {
  if (available) return Promise.resolve();
  loading ??= fetch(asset("/audio/sounds.json"))
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => ({}))
    .then((j: Partial<Record<SoundGroup, string[]>>) => {
      available = {
        animals: new Set(j.animals ?? []),
        vehicles: new Set(j.vehicles ?? []),
        nature: new Set(j.nature ?? []),
        sfx: new Set(j.sfx ?? []),
      };
    });
  return loading;
}

export function stopSound() {
  if (current) {
    current.pause();
    current = null;
  }
}

/** Play a recorded sound; resolves when it ends (max ~4 s). */
export async function playSound(group: SoundGroup, id: string, fallback?: () => void): Promise<void> {
  const s = settingsStore.get();
  if (!s.soundOn || !audio.unlocked) return;
  await load();
  stopSound();
  if (available?.[group].has(id)) {
    const el = new Audio(asset(`/audio/${group}/${id}.mp3`));
    el.volume = Math.min(1, s.masterVolume * s.sfxVolume * 1.3);
    current = el;
    const ok = await new Promise<boolean>((res) => {
      const t = setTimeout(() => res(true), 4500);
      el.onended = () => {
        clearTimeout(t);
        res(true);
      };
      el.onerror = () => {
        clearTimeout(t);
        res(false);
      };
      el.play().catch(() => {
        clearTimeout(t);
        res(false);
      });
    });
    if (current === el) current = null;
    if (ok) return;
  }
  // fallback: synthesized
  if (fallback) fallback();
  else if (group === "vehicles") synthVehicle(id);
  else if (group === "nature") synthNature(id);
  else if (group === "sfx") synthInstrument(id);
  else if (id === "cat" || id === "dog" || id === "lion" || id === "tiger") playAnimalSound(id === "cat" ? "meow" : id === "dog" ? "woof" : "roar");
  await new Promise((r) => setTimeout(r, 900));
}

export const playAnimal = (id: string) => playSound("animals", id);
export const playVehicle = (id: string) => playSound("vehicles", id);

/** Preload the sound list (cheap) so the first tap is instant. */
export function warmSounds() {
  void load();
}
