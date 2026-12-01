"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { VEHICLES, GROUPS, PLACES, VEHICLE_FACTS, VEHICLE_LEVELS, PH_VEHICLES, vehicleBy, type Vehicle } from "@/data/vehicles";
import { Art } from "@/illustrations";
import { ActivityShell } from "@/components/game/ActivityShell";
import { Flashcards } from "@/components/game/Flashcards";
import { ExploreGrid } from "@/components/game/templates/ExploreGrid";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { SortBins } from "@/components/game/templates/SortBins";
import { PaintCanvas } from "@/engine/PaintCanvas";
import { playVehicle } from "@/services/audio/sounds";
import { say, sfx } from "@/services/audio/audio-manager";
import { markExplored, recordComplete } from "@/services/progress";
import { pick, sample, shuffle } from "@/utils/store";
import { Volume2 } from "lucide-react";
import { VEHICLE_PAGES } from "./coloring";
import { BuildVehicle } from "./BuildVehicle";
import { DriveGame } from "./DriveGame";

const CAT = "vehicles";
const art = (v: Vehicle, cls = "h-4/5 w-4/5") => <Art id={v.art} className={cls} />;
const MOTION = { drive: "drive", fly: "fly", float: "float", rail: "drive", up: "up" } as const;
const groupName = (v: Vehicle) => GROUPS.find((g) => g.id === v.group)!.name;
const placeOf = (v: Vehicle) => PLACES.find((p) => p.id === v.place)!;
const pool = (lvl: number, list = VEHICLES) => list.filter((v) => v.level <= lvl + 1 || lvl >= 3);

export const vehicleLines = (v: Vehicle) => [`Zeke, look! This is a ${v.name.toUpperCase()}!`, `The ${v.name.toLowerCase()} goes ${v.says}`, v.does];

export function VehicleExplore({ list = VEHICLES, activityKey = `${CAT}/explore`, title = "Vehicle World", filters = true }: { list?: Vehicle[]; activityKey?: string; title?: string; filters?: boolean }) {
  return (
    <ExploreGrid
      activityKey={activityKey}
      title={title}
      prompt="Tap a vehicle to hear it go!"
      completeAfter={8}
      filters={filters ? GROUPS.map((g) => ({ id: g.id, name: g.name, art: g.art, match: (i: { id: string }) => vehicleBy(i.id).group === g.id })) : undefined}
      items={list.map((v) => ({
        id: v.id,
        name: v.name,
        art: v.art,
        tag: `${groupName(v)} · ${placeOf(v).phrase}`,
        lines: vehicleLines(v),
        sound: () => playVehicle(v.sound),
        motion: MOTION[v.motion],
      }))}
    />
  );
}

function VehicleCards() {
  const intro = (v: Vehicle) => [`This is a ${v.name.toLowerCase()}!`, v.does];
  return (
    <ActivityShell activityKey={`${CAT}/flashcards`} title="Vehicle Cards" prompt="Swipe to see more vehicles!" introOnMount={false}>
      <Flashcards
        items={VEHICLES}
        onShow={(v) => {
          markExplored(CAT, v.id);
          void say(intro(v)).then((ok) => { if (ok) void playVehicle(v.sound); });
        }}
        onReplay={(v) => void say(intro(v)).then((ok) => { if (ok) void playVehicle(v.sound); })}
        render={(v) => (
          <div className="flex flex-col items-center gap-2 rounded-[2.5rem] bg-white p-4 pb-12 shadow-pop">
            <motion.button type="button" key={v.id} aria-label={`Play ${v.name} sound`} onClick={() => void playVehicle(v.sound)} animate={{ x: [-30, 0] }} className="h-40 w-40 sm:h-56 sm:w-56">
              {art(v, "h-full w-full")}
            </motion.button>
            <div className="text-center text-3xl font-bold sm:text-5xl">{v.name}</div>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="rounded-full px-3 py-1 text-sm font-bold text-white" style={{ background: GROUPS.find((g) => g.id === v.group)!.color }}>
                {groupName(v)}
              </span>
              <span className="rounded-full bg-cream px-3 py-1 text-sm font-bold">{placeOf(v).name}</span>
              <button type="button" onClick={() => void playVehicle(v.sound)} className="flex min-h-11 items-center gap-1 rounded-full bg-grape-soft px-4 text-base font-bold text-grape-deep">
                <Volume2 className="h-4 w-4" /> {v.says}
              </button>
            </div>
            <p className="text-center text-lg font-semibold text-ink-soft">{v.does}</p>
          </div>
        )}
      />
    </ActivityShell>
  );
}

/** Questions like "Can you find the bus?" plus "Which one flies in the sky?" */
export function FindVehicle({ list = VEHICLES, activityKey = `${CAT}/find`, title = "Find the Vehicle" }: { list?: Vehicle[]; activityKey?: string; title?: string }) {
  const RIDDLES: { q: string; test: (v: Vehicle) => boolean }[] = [
    { q: "Which vehicle flies in the sky?", test: (v) => v.place === "sky" },
    { q: "Which vehicle travels on railway tracks?", test: (v) => v.place === "rail" },
    { q: "Which vehicle floats on the water?", test: (v) => v.place === "water" },
    { q: "Which vehicle helps build roads and houses?", test: (v) => !!v.tags?.includes("construction") },
    { q: "Which vehicle helps when there is an emergency?", test: (v) => !!v.tags?.includes("emergency") },
  ];
  return (
    <QuizGame<string>
      activityKey={activityKey}
      title={title}
      makeRound={(lvl, i, prev) => {
        const p = pool(lvl, list).length >= 4 ? pool(lvl, list) : list;
        if (i % 3 === 2 && list === VEHICLES) {
          const r = pick(RIDDLES);
          const yes = pick(p.filter(r.test).length ? p.filter(r.test) : VEHICLES.filter(r.test));
          const no = sample(p.filter((v) => !r.test(v)), 2);
          return {
            prompt: r.q,
            speak: `Zeke, ${r.q.toLowerCase()}`,
            answer: yes.id,
            praise: [`Yes! The ${yes.name.toLowerCase()}!`, yes.does],
            onCorrect: () => void playVehicle(yes.sound),
            choices: shuffle([yes, ...no]).map((v) => ({ id: v.id, label: v.name, content: art(v) })),
          };
        }
        const target = pick(p.filter((v) => v.id !== prev?.answer));
        const opts = sample(p, lvl === 0 ? 3 : 4, target);
        return {
          prompt: `Find the ${target.name.toLowerCase()}!`,
          speak: pick([`Zeke, can you find the ${target.name.toUpperCase()}?`, `Where is the ${target.name.toLowerCase()}?`, `Which one is the ${target.name.toLowerCase()}?`]),
          answer: target.id,
          praise: [`Yes! The ${target.name.toLowerCase()}! ${target.says}`],
          onCorrect: () => {
            markExplored(activityKey.split("/")[0], target.id);
            void playVehicle(target.sound);
          },
          choices: opts.map((v) => ({ id: v.id, label: v.name, content: art(v) })),
        };
      }}
    />
  );
}

/** Play a sound without showing the vehicle; pick which one made it. */
export function GuessSound({ list = VEHICLES, activityKey = `${CAT}/sound`, title = "Guess the Sound" }: { list?: Vehicle[]; activityKey?: string; title?: string }) {
  const distinct = (vs: Vehicle[]) => {
    const seen = new Set<string>();
    return vs.filter((v) => (seen.has(v.sound) ? false : (seen.add(v.sound), true)));
  };
  return (
    <QuizGame<string>
      activityKey={activityKey}
      title={title}
      makeRound={(lvl, i, prev) => {
        const base = distinct(shuffle(list.length > 6 ? pool(Math.max(lvl, 1), list) : list));
        const target = pick(base.filter((v) => v.id !== prev?.answer));
        const opts = sample(base, Math.min(lvl === 0 ? 3 : 4, base.length), target);
        const play = () => playVehicle(target.sound);
        return {
          prompt: "Listen! What vehicle makes this sound?",
          speak: "Zeke, what vehicle makes this sound?",
          answer: target.id,
          praise: [`Yes! The ${target.name.toLowerCase()} goes ${target.says}`],
          hint: "Good try! Listen again.",
          stage: (
            <button
              type="button"
              onClick={() => void play()}
              ref={(el) => {
                if (el && el.dataset.k !== `${target.id}${i}`) {
                  el.dataset.k = `${target.id}${i}`;
                  setTimeout(() => void play(), 2600);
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
          choices: opts.map((v) => ({ id: v.id, label: v.name, content: art(v) })),
        };
      }}
    />
  );
}

/** Vehicle → where it travels (Airplane → Sky). */
function WhereDoesItGo() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/where`}
      title="Where Does It Go?"
      makeRound={(lvl, _i, prev) => {
        // avoid asking the same place twice in a row
        const target = pick(pool(lvl).filter((v) => v.place !== prev?.answer));
        const plc = placeOf(target);
        return {
          prompt: `Where does the ${target.name.toLowerCase()} go?`,
          speak: `Zeke, where does the ${target.name.toLowerCase()} travel?`,
          answer: plc.id,
          praise: [`Yes! The ${target.name.toLowerCase()} goes ${plc.phrase}!`],
          stage: (
            <motion.div key={target.id} animate={{ x: [-20, 20, 0] }} className="rounded-[2rem] bg-white p-3 shadow-pop">
              {art(target, "h-28 w-28 sm:h-36 sm:w-36")}
            </motion.div>
          ),
          cols: 4,
          choices: PLACES.map((p) => ({
            id: p.id,
            label: p.name,
            content: (
              <div className="flex h-full w-full flex-col items-center justify-center">
                <Art id={p.art} className="h-3/4 w-3/4" />
                <span className="text-base font-bold sm:text-lg">{p.name}</span>
              </div>
            ),
          })),
        };
      }}
    />
  );
}

/** Sort into Land / Air / Water / Railway, or Emergency / Construction. */
function VehicleSort() {
  return (
    <SortBins
      activityKey={`${CAT}/sort`}
      title="Vehicle Sorting"
      prompt="Put each vehicle where it belongs!"
      total={4}
      make={(lvl, i) => {
        if (i % 2 === 1) {
          const em = sample(VEHICLES.filter((v) => v.tags?.includes("emergency")), lvl === 0 ? 2 : 3);
          const co = sample(VEHICLES.filter((v) => v.tags?.includes("construction")), lvl === 0 ? 2 : 3);
          return {
            bins: [
              { id: "emergency", label: "emergency", color: "#e0303a", header: <><Art id="ambulance" className="h-10 w-10" /> Emergency</> },
              { id: "construction", label: "construction", color: "#ffb627", header: <><Art id="constructionSite" className="h-10 w-10" /> Building</> },
            ],
            items: shuffle([...em, ...co]).map((v) => ({ id: v.id, bin: v.tags!.includes("emergency") ? "emergency" : "construction", label: v.name, content: art(v, "h-full w-full"), sayOnSort: v.tags!.includes("emergency") ? `The ${v.name.toLowerCase()} helps in emergencies!` : `The ${v.name.toLowerCase()} helps build things!` })),
          };
        }
        const places = lvl === 0 ? PLACES.filter((p) => p.id !== "rail") : PLACES;
        const items = places.flatMap((p) => sample(pool(lvl).filter((v) => v.place === p.id), lvl === 0 ? 2 : 2));
        return {
          bins: places.map((p) => ({ id: p.id, label: p.name, color: p.color, header: <><Art id={p.art} className="h-9 w-9" /> <span className="text-base sm:text-xl">{p.name === "Road" ? "Land" : p.name === "Railway" ? "Rail" : p.name}</span></> })),
          items: shuffle(items).map((v) => ({ id: v.id, bin: v.place, label: v.name, content: art(v, "h-full w-full"), sayOnSort: `The ${v.name.toLowerCase()} goes ${placeOf(v).phrase}!` })),
        };
      }}
    />
  );
}

function HowVehiclesWork() {
  return (
    <ExploreGrid
      activityKey={`${CAT}/how`}
      title="How Vehicles Work"
      prompt="Tap a picture to learn how it works!"
      completeAfter={6}
      cols="grid-cols-3 sm:grid-cols-4 lg:grid-cols-6"
      items={VEHICLE_FACTS.map((f) => {
        const v = vehicleBy(f.art);
        return { id: f.art, name: v.name, art: f.art, lines: [f.text], sound: () => playVehicle(v.sound), motion: MOTION[v.motion] };
      })}
    />
  );
}

function VehicleColoring() {
  const [page, setPage] = useState(0);
  const p = VEHICLE_PAGES[page];
  return (
    <ActivityShell activityKey={`${CAT}/color`} title="Vehicle Coloring" prompt="Pick a color, then tap the vehicle!">
      <div className="flex w-full flex-col items-center gap-4">
        <div className="flex w-full gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center" role="radiogroup" aria-label="Pictures">
          {VEHICLE_PAGES.map((cp, k) => (
            <button key={cp.id} type="button" role="radio" aria-checked={page === k} onClick={() => { sfx("whoosh"); setPage(k); void say(`Let's color the ${cp.name.toLowerCase()}!`); }} className={`h-11 shrink-0 rounded-full px-3 text-base font-bold shadow-pop-sm sm:h-12 sm:px-4 sm:text-lg ${page === k ? "bg-grape-deep text-white" : "bg-white"}`}>
              {cp.name}
            </button>
          ))}
        </div>
        <PaintCanvas key={p.id} regions={p.regions} outline={p.details} name={p.id} onPaint={() => recordComplete(`${CAT}/color`, 0)} />
      </div>
    </ActivityShell>
  );
}

/** Level path: Everyday → Special → Emergency → Construction → Expert quiz. */
function VehicleLevels() {
  const [lvl, setLvl] = useState<number | null>(null);
  if (lvl !== null) {
    const ids = lvl < 4 ? VEHICLE_LEVELS[lvl].ids : null;
    const list = ids ? ids.map(vehicleBy) : VEHICLES;
    return (
      <div>
        <div className="mx-auto mb-1 flex max-w-6xl px-3 sm:px-6">
          <button type="button" onClick={() => setLvl(null)} className="h-11 rounded-full bg-white px-4 font-bold shadow-pop-sm">
            ← All levels
          </button>
        </div>
        {lvl < 4 ? <VehicleExplore key={lvl} list={list} activityKey={`${CAT}/levels`} title={VEHICLE_LEVELS[lvl].name} filters={false} /> : lvl === 4 ? <GuessSound key="x" activityKey={`${CAT}/levels`} title="Vehicle Expert" /> : null}
      </div>
    );
  }
  const all = [...VEHICLE_LEVELS.map((l) => ({ name: l.name, art: l.ids[0] })), { name: "Vehicle Expert", art: "racingCar" }];
  return (
    <ActivityShell activityKey={`${CAT}/levels`} title="Vehicle Expert" prompt="Pick a level, Zeke!">
      <ol className="flex w-full max-w-md flex-col gap-3">
        {all.map((l, i) => (
          <li key={l.name}>
            <button type="button" onClick={() => { sfx("whoosh"); setLvl(i); void say(`Level ${i + 1}! ${l.name}!`); }} className="flex w-full items-center gap-3 rounded-[2rem] bg-white p-3 text-left shadow-pop">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sun text-2xl font-bold">{i + 1}</span>
              <Art id={l.art} className="h-16 w-16" />
              <span className="text-xl font-bold">{l.name}</span>
            </button>
          </li>
        ))}
      </ol>
    </ActivityShell>
  );
}

export const VEHICLE_ACTIVITIES = {
  explore: () => <VehicleExplore />,
  flashcards: VehicleCards,
  find: () => <FindVehicle />,
  sound: () => <GuessSound />,
  where: WhereDoesItGo,
  sort: VehicleSort,
  how: HowVehiclesWork,
  color: VehicleColoring,
  build: BuildVehicle,
  drive: () => <DriveGame />,
  levels: VehicleLevels,
};

// ---------------------------------------------------------------- Philippine rides
export const PH_ACTIVITIES = {
  learn: () => <VehicleExplore list={PH_VEHICLES} activityKey="ph-transport/learn" title="Philippine Rides" filters={false} />,
  find: () => <FindVehicle list={PH_VEHICLES} activityKey="ph-transport/find" title="Find the Ride" />,
  sound: () => <GuessSound list={PH_VEHICLES} activityKey="ph-transport/sound" title="Beep Beep!" />,
  drive: () => <DriveGame only="jeepney" activityKey="ph-transport/drive" />,
};
