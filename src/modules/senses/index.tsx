"use client";
import { SENSES, SENSE_EXAMPLES, TEXTURES, TASTES } from "@/data/body";
import { Art } from "@/illustrations";
import { ExploreGrid } from "@/components/game/templates/ExploreGrid";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { SortBins } from "@/components/game/templates/SortBins";
import { playSound, type SoundGroup } from "@/services/audio/sounds";
import { say } from "@/services/audio/audio-manager";
import { markExplored } from "@/services/progress";
import { pick, sample, shuffle } from "@/utils/store";
import { Volume2 } from "lucide-react";
import { ANIMALS } from "@/data/animals";
import { INSTRUMENTS } from "@/data/world";

const CAT = "senses";
const organChoice = (id: (typeof SENSES)[number]["id"]) => {
  const s = SENSES.find((x) => x.id === id)!;
  return { id: s.id, label: s.organ, content: (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <Art id={s.art} className="h-3/4 w-3/4" />
      <span className="text-lg font-bold capitalize">{s.organ}</span>
    </div>
  ) };
};

function Learn() {
  return (
    <ExploreGrid
      activityKey={`${CAT}/learn`}
      title="My Five Senses"
      prompt="Tap a sense, Zeke!"
      completeAfter={5}
      cols="grid-cols-3 sm:grid-cols-5"
      items={SENSES.map((s) => ({
        id: s.id,
        name: s.name,
        art: s.art,
        tag: s.organ,
        lines: [`We use our ${s.organ} to ${s.verb}!`, ...SENSE_EXAMPLES.filter((e) => e.sense === s.id).slice(0, 2).map((e) => e.text)],
        motion: "wiggle" as const,
      }))}
    />
  );
}

function WhichSense() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/which`}
      title="Which Sense?"
      makeRound={(lvl, i) => {
        const direct = i % 2 === 0; // alternate "what do we use to hear?" and picture examples
        if (direct) {
          const s = pick(SENSES);
          const opts = sample(SENSES.map((x) => x.id), lvl === 0 ? 3 : 4, s.id);
          return {
            prompt: `What do we use to ${s.verb}?`,
            speak: `Zeke, ${s.q}`,
            answer: s.id,
            praise: [`Yes! We use our ${s.organ} to ${s.verb}!`],
            onCorrect: () => markExplored(CAT, s.id),
            choices: opts.map(organChoice),
          };
        }
        const ex = pick(SENSE_EXAMPLES);
        const s = SENSES.find((x) => x.id === ex.sense)!;
        const opts = sample(SENSES.map((x) => x.id), lvl === 0 ? 3 : 4, s.id);
        return {
          prompt: `What do we use?`,
          speak: [`Look at this, Zeke!`, `What do we use to ${s.verb} it?`],
          answer: s.id,
          praise: [ex.text],
          stage: (
            <button type="button" className="rounded-[2rem] bg-white p-3 shadow-pop" onClick={() => ex.sound && void playSound(ex.sound[0] as SoundGroup, ex.sound[1])} aria-label="Picture">
              <Art id={ex.art} className="h-28 w-28 sm:h-36 sm:w-36" />
            </button>
          ),
          choices: opts.map(organChoice),
        };
      }}
    />
  );
}

/** Listen to a sound, then pick what made it. */
function ListenCarefully() {
  const sources = [
    ...ANIMALS.filter((a) => a.sound).slice(0, 14).map((a) => ({ id: a.id, name: a.name.toLowerCase(), art: a.art, g: "animals" as SoundGroup, s: a.sound! })),
    ...INSTRUMENTS.filter((x) => x.id !== "xylophone").map((x) => ({ id: x.id, name: x.name, art: x.art, g: "sfx" as SoundGroup, s: x.sound })),
    { id: "rain", name: "rain", art: "rain", g: "nature" as SoundGroup, s: "rain" },
    { id: "thunder", name: "thunder", art: "stormy", g: "nature" as SoundGroup, s: "thunder" },
    { id: "car", name: "car", art: "car", g: "vehicles" as SoundGroup, s: "car" },
    { id: "train", name: "train", art: "train", g: "vehicles" as SoundGroup, s: "train" },
  ];
  return (
    <QuizGame<string>
      activityKey={`${CAT}/listen`}
      title="Listen Carefully"
      makeRound={(lvl, _i, prev) => {
        const target = pick(sources.filter((x) => x.id !== prev?.answer));
        const opts = sample(sources.filter((x) => x.s !== target.s || x.id === target.id), lvl === 0 ? 3 : 4, target);
        const play = async () => {
          await playSound(target.g, target.s);
        };
        return {
          prompt: "Use your ears! What do you hear?",
          speak: "Use your ears, Zeke! What do you hear?",
          answer: target.id,
          praise: [`Yes! We hear the ${target.name} with our ears!`],
          stage: (
            <button
              type="button"
              onClick={() => void play()}
              ref={(el) => {
                if (el && el.dataset.k !== target.id + _i) {
                  el.dataset.k = target.id + _i;
                  setTimeout(() => void play(), 2200);
                }
              }}
              className="relative grid h-24 w-24 place-items-center rounded-full bg-grape-deep text-white shadow-pop"
              aria-label="Play the sound again"
              data-testid="listen"
            >
              <span className="absolute inset-0 rounded-full bg-grape/60" style={{ animation: "pulse-ring 1.8s ease-out infinite" }} />
              <Volume2 className="relative h-12 w-12" />
            </button>
          ),
          choices: opts.map((x) => ({ id: x.id, label: x.name, content: <Art id={x.art} className="h-4/5 w-4/5" /> })),
        };
      }}
    />
  );
}

function Textures() {
  return (
    <SortBins
      activityKey={`${CAT}/textures`}
      title="Soft or Rough?"
      prompt="Touch with your eyes! Is it soft or rough?"
      make={(lvl) => {
        const groups = lvl < 2 ? TEXTURES.filter((t) => t.id === "soft" || t.id === "rough") : TEXTURES.filter((t) => t.id !== "hard");
        const used = new Set<string>();
        const items = groups.flatMap((g) =>
          shuffle([...g.items])
            .filter((a) => (used.has(a) ? false : (used.add(a), true)))
            .slice(0, 2)
            .map((a) => ({ id: `${g.id}-${a}`, bin: g.id, label: a, content: <Art id={a} className="h-full w-full" />, sayOnSort: `Yes! It feels ${g.name}!` })),
        );
        const COLORS: Record<string, string> = { soft: "#ff7eb6", rough: "#c98a3a", smooth: "#3fb8f5" };
        return {
          bins: groups.map((g) => ({ id: g.id, label: g.name, color: COLORS[g.id], header: <span className="capitalize">{g.name}</span> })),
          items: shuffle(items),
        };
      }}
    />
  );
}

function Tastes() {
  return (
    <SortBins
      activityKey={`${CAT}/tastes`}
      title="Sweet or Sour?"
      prompt="Is it sweet, sour, or salty?"
      make={(lvl) => {
        const groups = lvl === 0 ? TASTES.filter((t) => t.id !== "salty") : TASTES;
        const COLORS: Record<string, string> = { sweet: "#ff7eb6", sour: "#f2b705", salty: "#9aa3b2" };
        return {
          bins: groups.map((g) => ({ id: g.id, label: g.name, color: COLORS[g.id], header: <span className="capitalize">{g.name}</span> })),
          items: shuffle(groups.flatMap((g) => g.items.slice(0, 2).map((a) => ({ id: `${g.id}-${a}`, bin: g.id, label: a, content: <Art id={a} className="h-full w-full" />, sayOnSort: `Yes! It tastes ${g.name}!` })))),
        };
      }}
    />
  );
}

export const SENSE_ACTIVITIES = { learn: Learn, which: WhichSense, listen: ListenCarefully, textures: Textures, tastes: Tastes };
void say;
