"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FAMILY } from "@/data/family";
import { ActivityShell } from "@/components/game/ActivityShell";
import { QuizGame } from "@/components/game/templates/QuizGame";
import { MatchPairs } from "@/components/game/templates/MatchPairs";
import { Portrait } from "@/components/family/Portrait";
import { say, sfx } from "@/services/audio/audio-manager";
import { markExplored, recordComplete } from "@/services/progress";
import { loadPhotos, usePhotos, type Who } from "@/services/family";
import { LETTER_SAY, spoken } from "@/services/names";
import { pick, sample, shuffle } from "@/utils/store";
import { starBurst } from "@/components/rewards/StarBurst";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { Art } from "@/illustrations";

const CAT = "family";
const PEOPLE: Who[] = ["zeke", "mama", "papa"];

/** Names as shown and spoken. Always Mama and Papa. */
export function person(w: Who) {
  const s = spoken();
  if (w === "zeke") return { call: "Zeke", show: "ZEKE", full: FAMILY.child.full, intro: `That's you, ${s.zeke}!`, more: `Your whole name is ${s.akio} ${s.yzekiel} Jee ${s.andrade}.`, color: "#3fb8f5" };
  if (w === "mama") return { call: "Mama", show: "MAMA", full: FAMILY.mama.full, intro: `This is your Mama, ${s.charmaine}!`, more: `Mama loves you very much, ${s.zeke}!`, color: "#ff7eb6" };
  return { call: "Papa", show: "PAPA", full: FAMILY.papa.full, intro: `This is your Papa, ${s.jayMark}!`, more: `Papa loves you very much, ${s.zeke}!`, color: "#2fc99a" };
}

const Card = ({ w, big = false }: { w: Who; big?: boolean }) => (
  <div className="flex h-full w-full flex-col items-center justify-center gap-1">
    <Portrait who={w} className={big ? "h-36 w-36 sm:h-48 sm:w-48" : "aspect-square w-3/4"} />
    <span className="border-b-4 text-xl font-bold sm:text-2xl" style={{ borderColor: person(w).color }}>
      {person(w).call}
    </span>
  </div>
);

// ---------------------------------------------------------------- my lovely family
function MyFamily() {
  const [sel, setSel] = useState<Who | null>(null);
  const [seen, setSeen] = useState<Set<Who>>(new Set());
  const tap = async (w: Who) => {
    setSel(w);
    sfx("pop");
    markExplored(CAT, w);
    const s = new Set(seen).add(w);
    setSeen(s);
    await say([person(w).intro, person(w).more]);
    if (s.size === 3 && seen.size < 3) {
      recordComplete(`${CAT}/learn`, 3);
      starBurst();
      await say(`Zeke, Mama, and Papa! Your lovely family!`.replace("Zeke", spoken().zeke));
    }
  };
  return (
    <ActivityShell activityKey={`${CAT}/learn`} title="My Lovely Family" prompt={sel ? (sel === "zeke" ? "That's you, Zeke!" : sel === "mama" ? "This is your Mama, Charmaine!" : "This is your Papa, Jay Mark!") : "Tap each person in your family!"} speak={["This is your lovely family!", "Tap each person!"]}>
      <div className="flex w-full flex-col items-center gap-5">
        <div className="grid w-full max-w-4xl grid-cols-3 gap-2 sm:gap-6">
          {(["mama", "zeke", "papa"] as Who[]).map((w) => (
            <motion.button
              key={w}
              type="button"
              onClick={() => void tap(w)}
              data-person={w}
              aria-label={person(w).call}
              animate={sel === w ? { y: [0, -16, 0], rotate: [0, -3, 3, 0] } : {}}
              className={`flex flex-col items-center gap-1 rounded-[2rem] bg-white p-2 shadow-pop sm:p-4 ${sel === w ? "ring-[6px] ring-sun" : ""}`}
            >
              <Portrait who={w} className="aspect-square w-full" />
              <span className="border-b-[6px] text-2xl font-bold sm:text-4xl" style={{ borderColor: person(w).color }}>
                {person(w).call}
              </span>
              {seen.has(w) && <Heart className="h-6 w-6 fill-coral text-coral-deep" />}
            </motion.button>
          ))}
        </div>
        {sel && (
          <motion.div key={sel} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-white px-5 py-3 text-center shadow-pop" data-testid="family-full-name">
            <div className="text-2xl font-bold sm:text-3xl">{person(sel).full}</div>
            <div className="text-lg font-semibold text-ink-soft">{sel === "zeke" ? "Everyone calls you Zeke!" : `${person(sel).call} loves you very much, Zeke!`}</div>
          </motion.div>
        )}
      </div>
    </ActivityShell>
  );
}

// ---------------------------------------------------------------- who am I? / find Mama / find Papa / find Zeke
function FindPerson({ only, activityKey, title }: { only?: Who; activityKey: string; title: string }) {
  return (
    <QuizGame<Who>
      activityKey={activityKey}
      title={title}
      makeRound={(_lvl, i) => {
        const target: Who = only ?? (["mama", "papa", "zeke"] as Who[])[i % 3];
        const s = spoken();
        const ask = target === "zeke" ? `Where is ${s.zeke}? Can you find yourself?` : `${s.zeke}, can you find ${person(target).call}?`;
        return {
          prompt: target === "zeke" ? "Where is Zeke?" : `Find ${person(target).call}!`,
          speak: ask,
          answer: target,
          praise: [target === "zeke" ? `Yes! That's you, ${s.zeke}!` : `Yes! That's ${person(target).call}!`, person(target).more],
          cols: 3,
          choices: shuffle(PEOPLE).map((w) => ({ id: w, label: person(w).call, content: <div className="flex h-full w-full flex-col items-center justify-center"><Portrait who={w} className="aspect-square w-4/5" /></div> })),
        };
      }}
    />
  );
}

function WhoAmI() {
  return (
    <QuizGame<Who>
      activityKey={`${CAT}/who`}
      title="Who Am I?"
      makeRound={(_lvl, _i, prev) => {
        const target = pick(PEOPLE.filter((w) => w !== prev?.answer));
        const s = spoken();
        const clue = target === "mama" ? `I am ${s.charmaine}. Who am I?` : target === "papa" ? `I am ${s.jayMark}. Who am I?` : `My name is ${s.akio}. Everyone calls me ${s.zeke}. Who am I?`;
        return {
          prompt: "Who am I?",
          speak: clue,
          answer: target,
          praise: [target === "zeke" ? `Yes! It's you, ${s.zeke}!` : `Yes! It's ${person(target).call}!`],
          cols: 3,
          choices: shuffle(PEOPLE).map((w) => ({ id: w, label: person(w).call, content: <Card w={w} /> })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- match names to people
function MatchNames() {
  return (
    <MatchPairs
      activityKey={`${CAT}/match`}
      title="Name Match"
      prompt="Drag each name to the right person!"
      total={2}
      makePairs={() =>
        PEOPLE.map((w) => ({
          id: w,
          label: person(w).show,
          piece: <span className="font-letter text-4xl font-bold sm:text-5xl" style={{ color: person(w).color }}>{person(w).show}</span>,
          target: <Portrait who={w} className="h-20 w-20 sm:h-24 sm:w-24" />,
          sayOnMatch: w === "zeke" ? `${spoken().zeke}! That's you!` : `${person(w).call}!`,
        }))
      }
    />
  );
}

// ---------------------------------------------------------------- family name recognition (read the word)
function ReadNames() {
  return (
    <QuizGame<Who>
      activityKey={`${CAT}/read`}
      title="Read the Names"
      makeRound={(_lvl, _i, prev) => {
        const target = pick(PEOPLE.filter((w) => w !== prev?.answer));
        return {
          prompt: "Who is this name?",
          speak: `Look at this word. Who is it?`,
          answer: target,
          praise: [`Yes! ${person(target).show.split("").map((c) => LETTER_SAY[c]).join(", ")}. ${person(target).call}!`],
          stage: (
            <div className="rounded-[2rem] bg-white px-6 py-3 shadow-pop">
              <span className="font-letter text-6xl font-bold tracking-wide sm:text-8xl" style={{ color: person(target).color }}>
                {person(target).show}
              </span>
            </div>
          ),
          cols: 3,
          choices: shuffle(PEOPLE).map((w) => ({ id: w, label: person(w).call, content: <div className="flex h-full w-full items-center justify-center"><Portrait who={w} className="aspect-square w-4/5" /></div> })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- family letters
function FamilyLetters() {
  return (
    <QuizGame<string>
      activityKey={`${CAT}/letters`}
      title="Family Letters"
      makeRound={(lvl) => {
        const w = pick(PEOPLE);
        const first = person(w).show[0];
        const opts = shuffle([first, ...sample("ZMPAKBTS".split("").filter((c) => c !== first), lvl === 0 ? 2 : 3)]);
        return {
          prompt: `${person(w).call} starts with which letter?`,
          speak: `${w === "zeke" ? spoken().zeke : person(w).call} starts with which letter?`,
          answer: first,
          praise: [`Yes! ${LETTER_SAY[first]} is for ${w === "zeke" ? spoken().zeke : person(w).call}!`],
          stage: <Portrait who={w} className="h-28 w-28 sm:h-36 sm:w-36" />,
          choices: opts.map((c) => ({ id: c, label: `Letter ${c}`, content: <span className="font-letter text-7xl font-bold" style={{ color: person(w).color }}>{c}</span> })),
        };
      }}
    />
  );
}

// ---------------------------------------------------------------- family album
function FamilyAlbum() {
  const { album, loaded } = usePhotos();
  const [i, setI] = useState(0);
  useEffect(() => void loadPhotos(), []);
  const pages: { who: Who | "family"; url?: string }[] = album.length
    ? album.map((a) => ({ who: a.who, url: a.url }))
    : [{ who: "family" }, { who: "zeke" }, { who: "mama" }, { who: "papa" }];
  const p = pages[i % pages.length];
  const shown = p.who === "family" ? "Zeke, Mama and Papa! Your lovely family!" : p.who === "zeke" ? "That's you, Zeke!" : `This is your ${person(p.who).call}!`;
  const line = p.who === "family" ? `${spoken().zeke}, Mama and Papa! Your lovely family!` : person(p.who).intro;
  useEffect(() => {
    if (loaded) void say(line);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, loaded]);
  const go = (d: number) => {
    sfx("whoosh");
    setI((x) => (x + d + pages.length) % pages.length);
    if (i + d >= pages.length - 1) recordComplete(`${CAT}/album`, 3);
  };
  return (
    <ActivityShell activityKey={`${CAT}/album`} title="My Family Album" prompt={shown} speak={line} introOnMount={false}>
      <div className="flex w-full items-center justify-center gap-2 sm:gap-6">
        <button type="button" aria-label="Previous" onClick={() => go(-1)} className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white shadow-pop-sm sm:h-20 sm:w-20">
          <ChevronLeft className="h-9 w-9" />
        </button>
        <motion.div key={i} initial={{ rotate: -4, opacity: 0, scale: 0.9 }} animate={{ rotate: (i % 2 ? 2 : -2), opacity: 1, scale: 1 }} className="w-full max-w-lg rounded-xl bg-white p-3 pb-6 shadow-pop sm:p-4 sm:pb-8">
          {p.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.url} alt={p.who === "family" ? "Family photo" : person(p.who).call} className="aspect-square w-full rounded-md object-cover" />
          ) : p.who === "family" ? (
            <Art id="familyTogether" className="aspect-square w-full rounded-md bg-sky-soft" />
          ) : (
            <div className="aspect-square w-full rounded-md bg-sky-soft p-6">
              <Portrait who={p.who} className="h-full w-full" />
            </div>
          )}
          <div className="mt-3 text-center text-2xl font-bold" style={{ fontFamily: "var(--font-letter)" }}>
            {p.who === "family" ? "My Lovely Family" : person(p.who).call}
          </div>
        </motion.div>
        <button type="button" aria-label="Next" onClick={() => go(1)} className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white shadow-pop-sm sm:h-20 sm:w-20">
          <ChevronRight className="h-9 w-9" />
        </button>
      </div>
      {!album.length && loaded && <p className="mt-3 text-center text-sm font-semibold text-ink-soft">Grown-ups: add your own family photos in the Parents area.</p>}
    </ActivityShell>
  );
}

export const FAMILY_ACTIVITIES = {
  learn: MyFamily,
  who: WhoAmI,
  mama: () => <FindPerson only="mama" activityKey={`${CAT}/mama`} title="Find Mama" />,
  papa: () => <FindPerson only="papa" activityKey={`${CAT}/papa`} title="Find Papa" />,
  zeke: () => <FindPerson only="zeke" activityKey={`${CAT}/zeke`} title="Find Zeke" />,
  match: MatchNames,
  read: ReadNames,
  letters: FamilyLetters,
  album: FamilyAlbum,
};
