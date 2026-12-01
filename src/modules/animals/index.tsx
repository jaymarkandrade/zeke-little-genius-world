"use client";
import { ANIMALS, WITH_SOUND, HABITATS, type Animal } from "@/data/animals";
import { Art } from "@/illustrations";
import { ExploreGrid } from "@/components/game/templates/ExploreGrid";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { MatchPairs } from "@/components/game/templates/MatchPairs";
import { MemoryGame } from "@/components/game/templates/MemoryGame";
import { SortBins } from "@/components/game/templates/SortBins";
import { playAnimal } from "@/services/audio/sounds";
import { say } from "@/services/audio/audio-manager";
import { markExplored } from "@/services/progress";
import { pick, sample, shuffle } from "@/utils/store";
import { Volume2 } from "lucide-react";

const CAT = "animals";
const art = (a: Animal, cls = "h-4/5 w-4/5") => <Art id={a.art} className={cls} />;
const sound = (a: Animal) => () => playAnimal(a.sound ?? a.id);
/** Easy animals first (farm & pets), then wild, then everything. */
const pool = (lvl: number, list = ANIMALS) => {
  const easy = ["dog", "cat", "cow", "pig", "duck", "sheep", "horse", "chicken", "lion", "elephant", "monkey", "frog"];
  return lvl === 0 ? list.filter((a) => easy.includes(a.id)) : list;
};

function Meet() {
  return (
    <ExploreGrid
      activityKey={`${CAT}/learn`}
      title="Meet the Animals"
      prompt="Tap an animal to hear it, Zeke!"
      completeAfter={8}
      filters={[
        { id: "all", name: "All", match: () => true },
        ...HABITATS.map((h) => ({ id: h.id, name: h.name, art: h.art, match: (i: { id: string }) => ANIMALS.find((a) => a.id === i.id)!.habitat === h.id })),
        { id: "home", name: "Pets", art: "dog", match: (i: { id: string }) => ANIMALS.find((a) => a.id === i.id)!.habitat === "home" },
      ]}
      items={ANIMALS.map((a) => ({
        id: a.id,
        name: a.name,
        art: a.art,
        lines: [`This is a ${a.name.toLowerCase()}!`, `The ${a.name.toLowerCase()} says ${a.says}`, a.fact],
        sound: a.sound ? sound(a) : undefined,
        motion: a.habitat === "sky" ? "fly" : a.habitat === "water" ? "float" : "bounce",
      }))}
    />
  );
}

function WhoSaysThat() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/sound`}
      title="Who Says That?"
      makeRound={(lvl, _i, prev) => {
        const list = pool(lvl, WITH_SOUND);
        const target = pick(list.filter((a) => a.id !== prev?.answer && !(prev && ANIMALS.find((x) => x.id === prev.answer)?.sound === a.sound)));
        const opts = sample(list.filter((a) => a.sound !== target.sound || a.id === target.id), lvl === 0 ? 3 : 4, target);
        const play = async () => {
          await say("Listen!");
          await playAnimal(target.sound!);
          await say("Who says that?");
        };
        return {
          prompt: "Listen! Who says that?",
          speak: "Listen!",
          listen: false,
          answer: target.id,
          praise: [`Yes! The ${target.name.toLowerCase()} says ${target.says}`],
          hint: "Good try! Listen again.",
          onCorrect: () => markExplored(CAT, target.id),
          stage: <SoundButton onPlay={play} autoplay={target.id} />,
          choices: opts.map((a) => ({ id: a.id, label: a.name, content: art(a) })),
        };
      }}
    />
  );
}

/** Big replay button that also auto-plays once per round. */
function SoundButton({ onPlay, autoplay }: { onPlay: () => Promise<void>; autoplay?: string }) {
  return (
    <button
      type="button"
      onClick={() => void onPlay()}
      ref={(el) => {
        if (el && autoplay && el.dataset.played !== autoplay) {
          el.dataset.played = autoplay;
          setTimeout(() => void onPlay(), 1200);
        }
      }}
      className="relative grid h-24 w-24 place-items-center rounded-full bg-grape-deep text-white shadow-pop active:translate-y-1 sm:h-28 sm:w-28"
      aria-label="Play the sound again"
      data-testid="listen"
    >
      <span className="absolute inset-0 rounded-full bg-grape/60" style={{ animation: "pulse-ring 1.8s ease-out infinite" }} />
      <Volume2 className="relative h-12 w-12" />
    </button>
  );
}

function FindAnimal() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/find`}
      title="Find the Animal"
      makeRound={(lvl, _i, prev) => {
        const target = pick(pool(lvl).filter((a) => a.id !== prev?.answer));
        const opts = sample(pool(lvl), [3, 4, 6][lvl] ?? 4, target);
        return {
          prompt: `Find the ${target.name.toLowerCase()}!`,
          speak: `Zeke, can you find the ${target.name.toLowerCase()}?`,
          answer: target.id,
          praise: [`Yes! The ${target.name.toLowerCase()}!`],
          onCorrect: () => {
            markExplored(CAT, target.id);
            if (target.sound) void playAnimal(target.sound);
          },
          choices: opts.map((a) => ({ id: a.id, label: a.name, content: art(a) })),
        };
      }}
    />
  );
}

function MatchSound() {
  return (
    <MatchPairs
      activityKey={`${CAT}/match`}
      title="Match the Sound"
      prompt="Tap a sound to hear it. Then match it to the animal!"
      makePairs={(lvl) => {
        const seen = new Set<string>();
        const list = shuffle(pool(lvl, WITH_SOUND)).filter((a) => (seen.has(a.sound!) ? false : (seen.add(a.sound!), true)));
        return list.slice(0, 3).map((a) => ({
          id: a.id,
          label: `${a.says}`,
          piece: (
            <span
              className="flex flex-col items-center"
              onPointerDown={() => {
                void playAnimal(a.sound!);
              }}
            >
              <Volume2 className="h-10 w-10 text-grape-deep" />
              <span className="text-base font-bold sm:text-lg">{a.says}</span>
            </span>
          ),
          target: art(a, "h-20 w-20 sm:h-24 sm:w-24"),
          sayOnMatch: `The ${a.name.toLowerCase()} says ${a.says}`,
        }));
      }}
    />
  );
}

function Babies() {
  const withBaby = ANIMALS.filter((a) => a.baby);
  return (
    <MatchPairs
      activityKey={`${CAT}/babies`}
      title="Baby Animals"
      prompt="Drag each baby to its parent!"
      makePairs={() =>
        sample(withBaby, 3).map((a) => ({
          id: a.id,
          label: `baby ${a.baby!.name}`,
          piece: <Art id={a.baby!.art} className="h-20 w-20 sm:h-24 sm:w-24" />,
          target: art(a, "h-20 w-20 sm:h-24 sm:w-24"),
          sayOnMatch: `A baby ${a.name.toLowerCase()} is called a ${a.baby!.name}!`,
        }))
      }
    />
  );
}

function AnimalMemory() {
  return (
    <MemoryGame
      activityKey={`${CAT}/memory`}
      title="Animal Memory"
      pool={ANIMALS.slice(0, 20).map((a) => ({
        id: a.id,
        label: a.name,
        content: art(a, "h-full w-full"),
        onMatch: async () => {
          await say(`Two ${a.name === "Sheep" || a.name === "Fish" ? a.name.toLowerCase() : a.name.toLowerCase() + "s"}!`);
          if (a.sound) await playAnimal(a.sound);
        },
      }))}
    />
  );
}

function Habitats() {
  return (
    <SortBins
      activityKey={`${CAT}/habitat`}
      title="Where Do They Live?"
      prompt="Farm animals go to the farm. Wild animals go to the wild!"
      make={(lvl) => {
        const two = lvl < 2;
        const bins = two ? HABITATS.filter((h) => h.id === "farm" || h.id === "wild") : HABITATS.filter((h) => h.id !== "sky");
        const items = bins.flatMap((b) => sample(ANIMALS.filter((a) => a.habitat === b.id), lvl === 0 ? 2 : 3));
        return {
          bins: bins.map((b) => ({ id: b.id, label: `the ${b.name.toLowerCase()}`, color: b.color, header: <><Art id={b.art} className="h-10 w-10" /> {b.name}</> })),
          items: shuffle(items).map((a) => ({ id: a.id, bin: a.habitat, label: a.name, content: art(a, "h-full w-full"), sayOnSort: `The ${a.name.toLowerCase()} lives ${a.habitat === "farm" ? "on the farm" : a.habitat === "water" ? "in the water" : "in the wild"}!` })),
        };
      }}
    />
  );
}

export const ANIMAL_ACTIVITIES = {
  learn: Meet,
  sound: WhoSaysThat,
  find: FindAnimal,
  match: MatchSound,
  babies: Babies,
  memory: AnimalMemory,
  habitat: Habitats,
};
