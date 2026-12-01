"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { FOODS, FRUITS, VEGETABLES, type Food } from "@/data/food";
import { COLORS, colorBy } from "@/data/colors";
import { Art } from "@/illustrations";
import { ActivityShell } from "@/components/game/ActivityShell";
import { Flashcards } from "@/components/game/Flashcards";
import { ExploreGrid } from "@/components/game/templates/ExploreGrid";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { MatchPairs } from "@/components/game/templates/MatchPairs";
import { SortBins } from "@/components/game/templates/SortBins";
import { DndProvider, Draggable, DropZone } from "@/engine/dragdrop";
import { Splat } from "@/modules/colors";
import { say, sfx } from "@/services/audio/audio-manager";
import { markExplored, recordComplete } from "@/services/progress";
import { pick, sample, shuffle } from "@/utils/store";
import { starBurst } from "@/components/rewards/StarBurst";
import { BigButton } from "@/components/ui/Button";
import { RotateCcw } from "lucide-react";

const PRODUCE = [...FRUITS, ...VEGETABLES];
const art = (f: Food, cls = "h-4/5 w-4/5") => <Art id={f.art} className={cls} />;
const easy = ["apple", "banana", "orange", "grapes", "strawberry", "watermelon", "carrot", "broccoli", "tomato", "corn", "mango", "potato"];
const pool = (lvl: number, list = PRODUCE) => (lvl === 0 ? list.filter((f) => easy.includes(f.id)) : list);

// ---------------------------------------------------------------- fruits & veggies cards
function ProduceCards() {
  const [i, setI] = useState(0);
  const intro = (f: Food) => [`This is ${f.id === "grapes" ? "" : "a "}${f.name.toLowerCase()}!`, `It's a ${f.kind}.`, f.fact];
  return (
    <ActivityShell activityKey="fruits/learn" title="Fruit & Veggie Cards" prompt="Swipe to see more!" introOnMount={false}>
      <Flashcards
        items={PRODUCE}
        index={i}
        onIndex={setI}
        onShow={(f) => {
          markExplored("fruits", f.id);
          void say(intro(f));
        }}
        onReplay={(f) => void say(intro(f))}
        render={(f) => (
          <div className="flex flex-col items-center gap-2 rounded-[2.5rem] bg-white p-4 pb-12 shadow-pop">
            <motion.div key={f.id} animate={{ rotate: [0, -8, 8, 0] }} className="h-44 w-44 sm:h-56 sm:w-56">
              {art(f, "h-full w-full")}
            </motion.div>
            <div className="text-4xl font-bold sm:text-5xl">{f.name}</div>
            <div className="flex items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-sm font-bold uppercase text-white ${f.kind === "fruit" ? "bg-coral-deep" : "bg-leaf"}`}>{f.kind}</span>
              <span className="flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-sm font-bold">
                <Splat c={colorBy(f.color)} className="h-5 w-5" /> {colorBy(f.color).name}
              </span>
            </div>
            <p className="text-center text-lg font-semibold text-ink-soft">{f.fact}</p>
          </div>
        )}
        stripLabel={(f) => f.name}
        strip={(f, _, active) => <span className={`grid h-12 w-12 place-items-center rounded-xl bg-white p-0.5 shadow-pop-sm ${active ? "ring-4 ring-grape" : ""}`}>{art(f, "h-full w-full")}</span>}
      />
    </ActivityShell>
  );
}

function FindFood({ list, key2, title }: { list: Food[]; key2: string; title: string }) {
  return (
    <QuizGame<string>
      activityKey={key2}
      title={title}
      makeRound={(lvl, _i, prev) => {
        const target = pick(pool(lvl, list).filter((f) => f.id !== prev?.answer));
        const opts = sample(pool(lvl, list), lvl === 0 ? 3 : 4, target);
        return {
          prompt: `Find the ${target.name.toLowerCase()}!`,
          speak: `Zeke, can you find the ${target.name.toLowerCase()}?`,
          answer: target.id,
          praise: [`Yes! The ${target.name.toLowerCase()}!`, target.fact],
          onCorrect: () => markExplored(key2.split("/")[0], target.id),
          choices: opts.map((f) => ({ id: f.id, label: f.name, content: art(f) })),
        };
      }}
    />
  );
}

function FruitOrVeg() {
  return (
    <SortBins
      activityKey="fruits/sort"
      title="Fruit or Vegetable?"
      prompt="Fruits in the red basket. Vegetables in the green basket!"
      make={(lvl) => ({
        bins: [
          { id: "fruit", label: "the fruit basket", color: "#ff4d5e", header: <><Art id="apple" className="h-10 w-10" /> Fruits</> },
          { id: "vegetable", label: "the vegetable basket", color: "#4ea51f", header: <><Art id="carrot" className="h-10 w-10" /> Veggies</> },
        ],
        items: shuffle([...sample(pool(lvl, FRUITS), lvl === 0 ? 2 : 3), ...sample(pool(lvl, VEGETABLES), lvl === 0 ? 2 : 3)]).map((f) => ({ id: f.id, bin: f.kind, label: f.name, content: art(f, "h-full w-full"), sayOnSort: `${f.name} is a ${f.kind}!` })),
      })}
    />
  );
}

function FoodColors() {
  const used = Array.from(new Set(PRODUCE.map((f) => f.color)));
  return (
    <QuizGame<string>
      activityKey="fruits/color"
      title="Food Colors"
      makeRound={(lvl, _i, prev) => {
        const f = pick(pool(lvl).filter((x) => x.id !== prev?.answer));
        const opts = sample(COLORS.filter((c) => used.includes(c.id)).map((c) => c.id), 3, f.color);
        return {
          prompt: `What color is the ${f.name.toLowerCase()}?`,
          speak: `Zeke, what color is the ${f.name.toLowerCase()}?`,
          answer: f.color,
          praise: [`Yes! The ${f.name.toLowerCase()} is ${colorBy(f.color).name.toLowerCase()}!`],
          stage: <div className="rounded-[2rem] bg-white p-3 shadow-pop">{art(f, "h-32 w-32 sm:h-40 sm:w-40")}</div>,
          cols: 3,
          choices: opts.map((c) => ({ id: c, label: colorBy(c).name, content: <div className="flex flex-col items-center"><Splat c={colorBy(c)} className="h-16 w-16 sm:h-20 sm:w-20" /><span className="font-bold">{colorBy(c).name}</span></div> })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- virtual fruit basket (free play)
function FruitBasket() {
  const [inBasket, setIn] = useState<string[]>([]);
  const [round, setRound] = useState(0);
  const avail = FRUITS.filter((f) => !inBasket.includes(f.id));
  const onDrop = (id: string) => {
    const f = FRUITS.find((x) => x.id === id)!;
    const next = [...inBasket, id];
    setIn(next);
    sfx("drop");
    const el = document.querySelector("[data-dropzone=basket]")?.getBoundingClientRect();
    if (el) starBurst(el.left + el.width / 2, el.top);
    void say(`${f.name}! That's ${next.length}!`);
    if (next.length === 5) {
      recordComplete("fruits/basket", 3);
      void say(["Wow, Zeke! Five yummy fruits in your basket!", "What a healthy basket!"]);
    }
    return true;
  };
  return (
    <ActivityShell activityKey="fruits/basket" title="Fruit Basket" prompt="Put your favorite fruits in the basket!">
      <DndProvider key={round} onDrop={onDrop}>
        <div className="flex w-full max-w-5xl flex-col items-center gap-4 md:flex-row md:items-start">
          <div className="grid flex-1 grid-cols-4 gap-2 sm:grid-cols-5 sm:gap-3">
            {avail.map((f) => (
              <Draggable key={f.id} id={f.id} label={f.name} className="grid aspect-square place-items-center rounded-2xl bg-white p-1.5 shadow-pop-sm">
                {art(f, "h-full w-full")}
              </Draggable>
            ))}
          </div>
          <div className="flex flex-col items-center gap-2">
            <DropZone id="basket" label="the basket">
              <div className="relative h-56 w-64 sm:h-64 sm:w-72">
                <svg viewBox="0 0 200 170" className="absolute inset-0 h-full w-full" aria-hidden>
                  <path d="M40 70 Q100 -20 160 70" fill="none" stroke="#a8754a" strokeWidth="10" strokeLinecap="round" />
                  <path d="M14 70 H186 L166 160 Q100 172 34 160 Z" fill="#d9a066" stroke="#3a2e4f" strokeWidth="4" strokeLinejoin="round" />
                  <path d="M24 96 H176 M30 124 H170 M60 72 L66 162 M100 72 V166 M140 72 L134 162" stroke="#a8754a" strokeWidth="4" />
                </svg>
                <div className="absolute inset-x-6 top-[30%] flex flex-wrap justify-center gap-0.5">
                  {inBasket.map((id) => (
                    <motion.div key={id} initial={{ y: -40, scale: 0.5 }} animate={{ y: 0, scale: 1 }} className="h-12 w-12 sm:h-14 sm:w-14">
                      <Art id={id} className="h-full w-full" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </DropZone>
            <div className="text-2xl font-bold">{inBasket.length} fruits</div>
            {inBasket.length > 0 && (
              <BigButton tone="white" size="sm" icon={<RotateCcw className="h-5 w-5" />} onClick={() => { setIn([]); setRound((r) => r + 1); }}>
                Empty basket
              </BigButton>
            )}
          </div>
        </div>
      </DndProvider>
    </ActivityShell>
  );
}

function NameMatch() {
  return (
    <MatchPairs
      activityKey="fruits/name"
      title="Name Match"
      prompt="Drag each food to its name!"
      makePairs={(lvl) =>
        sample(pool(lvl), 3).map((f) => ({
          id: f.id,
          label: f.name,
          piece: art(f, "h-20 w-20 sm:h-24 sm:w-24"),
          target: <span className="text-2xl font-bold sm:text-3xl">{f.name}</span>,
          sayOnMatch: `${f.name}!`,
        }))
      }
    />
  );
}

// ---------------------------------------------------------------- healthy eating
const MEALS = FOODS.filter((f) => f.kind === "meal");
const TREATS = FOODS.filter((f) => f.kind === "treat");

function FoodFriends() {
  return (
    <ExploreGrid
      activityKey="food/learn"
      title="Food Friends"
      prompt="Tap a food to learn about it!"
      completeAfter={8}
      filters={[
        { id: "every", name: "Everyday", art: "rice", match: (i) => FOODS.find((f) => f.id === i.id)!.healthy },
        { id: "some", name: "Sometimes", art: "cake", match: (i) => !FOODS.find((f) => f.id === i.id)!.healthy },
      ]}
      items={[...MEALS, ...shuffle(PRODUCE).slice(0, 8), ...TREATS].map((f) => ({
        id: f.id,
        name: f.name,
        art: f.art,
        tag: f.healthy ? "everyday food" : "sometimes treat",
        lines: [`${f.name}!`, f.fact],
      }))}
    />
  );
}

function HealthyOrSometimes() {
  return (
    <SortBins
      activityKey="food/healthy"
      title="Everyday or Sometimes?"
      prompt="Everyday foods make us strong. Sometimes treats are just for special times!"
      make={(lvl) => ({
        bins: [
          { id: "every", label: "everyday foods", color: "#2fc99a", header: <>💪 Everyday</> },
          { id: "some", label: "sometimes treats", color: "#ff7eb6", header: <>🎂 Sometimes</> },
        ],
        items: shuffle([...sample([...MEALS, ...PRODUCE], lvl === 0 ? 2 : 3), ...sample(TREATS, lvl === 0 ? 2 : 3)]).map((f) => ({
          id: f.id,
          bin: f.healthy ? "every" : "some",
          label: f.name,
          content: art(f, "h-full w-full"),
          sayOnSort: f.healthy ? `${f.name} is an everyday food!` : `${f.name} is a sometimes treat!`,
        })),
      })}
    />
  );
}

/** Build a plate: needs one fruit or veg, one meal food, and a drink — gentle guidance, no failing. */
function HealthyPlate() {
  const [plate, setPlate] = useState<string[]>([]);
  const [k, setK] = useState(0);
  const choices = [...MEALS, ...sample(PRODUCE, 6), ...TREATS.slice(0, 3)];
  const onDrop = (id: string) => {
    const f = FOODS.find((x) => x.id === id)!;
    if (!f.healthy) {
      sfx("boing");
      void say(`${f.name} is a sometimes treat. Let's pick an everyday food for our plate!`);
      return false;
    }
    if (plate.length >= 4) return false;
    const next = [...plate, id];
    setPlate(next);
    sfx("drop");
    void say(`${f.name}! Yummy!`);
    const hasProduce = next.some((x) => ["fruit", "vegetable"].includes(FOODS.find((f) => f.id === x)!.kind));
    if (next.length === 4) {
      recordComplete("food/plate", 3);
      starBurst();
      void say(hasProduce ? ["What a healthy plate, Zeke!", "Fruits and vegetables make you strong!"] : ["Great plate, Zeke!", "Next time, let's add a fruit or vegetable too!"]);
    }
    return true;
  };
  return (
    <ActivityShell activityKey="food/plate" title="Make a Healthy Plate" prompt="Put 4 everyday foods on your plate!">
      <DndProvider key={k} onDrop={onDrop}>
        <div className="flex w-full max-w-5xl flex-col items-center gap-4 md:flex-row md:items-start">
          <div className="grid flex-1 grid-cols-4 gap-2 sm:grid-cols-5 sm:gap-3">
            {choices
              .filter((f) => !plate.includes(f.id))
              .map((f) => (
                <Draggable key={f.id} id={f.id} label={f.name} className="grid aspect-square place-items-center rounded-2xl bg-white p-1.5 shadow-pop-sm">
                  {art(f, "h-full w-full")}
                </Draggable>
              ))}
          </div>
          <div className="flex flex-col items-center gap-2">
            <DropZone id="plate" label="the plate">
              <div className="relative grid h-64 w-64 place-items-center rounded-full border-[10px] border-sky-soft bg-white shadow-pop sm:h-72 sm:w-72">
                <div className="grid grid-cols-2 gap-1">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="grid h-20 w-20 place-items-center rounded-full border-4 border-dashed border-ink/10 sm:h-24 sm:w-24">
                      {plate[i] && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-full w-full">
                          <Art id={FOODS.find((f) => f.id === plate[i])!.art} className="h-full w-full" />
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </DropZone>
            {plate.length > 0 && (
              <BigButton tone="white" size="sm" icon={<RotateCcw className="h-5 w-5" />} onClick={() => { setPlate([]); setK((x) => x + 1); }}>
                New plate
              </BigButton>
            )}
          </div>
        </div>
      </DndProvider>
    </ActivityShell>
  );
}

export const FRUIT_ACTIVITIES = {
  learn: ProduceCards,
  find: () => <FindFood list={PRODUCE} key2="fruits/find" title="Find the Fruit" />,
  sort: FruitOrVeg,
  color: FoodColors,
  basket: FruitBasket,
  name: NameMatch,
};
export const FOOD_ACTIVITIES = {
  learn: FoodFriends,
  healthy: HealthyOrSometimes,
  plate: HealthyPlate,
  find: () => <FindFood list={FOODS} key2="food/find" title="Find the Food" />,
};
