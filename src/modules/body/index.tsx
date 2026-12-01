"use client";
import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import { BODY_PARTS, LEVEL1, LEVEL2, INSIDE, partBy, thisIs, type BodyPart } from "@/data/body";
import { BODY_SONG } from "@/data/world";
import { BodyKid, type KidMove } from "./BodyKid";
import { Art } from "@/illustrations";
import { ActivityShell } from "@/components/game/ActivityShell";
import { Flashcards } from "@/components/game/Flashcards";
import { MatchPairs } from "@/components/game/templates/MatchPairs";
import { useRounds } from "@/engine/useRounds";
import { say, sfx } from "@/services/audio/audio-manager";
import { markExplored, recordComplete } from "@/services/progress";
import { pick, sample } from "@/utils/store";
import { BigButton } from "@/components/ui/Button";
import { Play, Square } from "lucide-react";
import { songBeat } from "@/services/audio/song";

const CAT = "body";
const OUTSIDE = BODY_PARTS.filter((p) => p.region !== "inside");
const LEVELS = [
  { n: 1, name: "Level 1", ids: LEVEL1 },
  { n: 2, name: "Level 2", ids: LEVEL2 },
  { n: 3, name: "All", ids: OUTSIDE.map((p) => p.id) },
];

/** Zoomed view of the character showing one part (for cards/matching). */
export function PartView({ p, className = "" }: { p: BodyPart; className?: string }) {
  if (p.art) return <Art id={p.art} className={className} />;
  const xs = p.spots.flatMap(([cx, , rx]) => [cx - rx, cx + rx]);
  const ys = p.spots.flatMap(([, cy, , ry]) => [cy - ry, cy + ry]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) + 50;
  return <BodyKid className={className} highlight={p} viewBox={`${cx - size / 2} ${cy - size / 2} ${size} ${size}`} />;
}

// ---------------------------------------------------------------- explore
function Explore({ inside = false }: { inside?: boolean }) {
  const key = inside ? `${CAT}/inside` : `${CAT}/explore`;
  const parts = inside ? INSIDE.map(partBy) : OUTSIDE;
  const [sel, setSel] = useState<BodyPart | null>(null);
  const [mk, setMk] = useState(0);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [lvl, setLvl] = useState(0);
  const avail = inside ? parts : parts.filter((p) => LEVELS[lvl].ids.includes(p.id));

  const tap = (p: BodyPart) => {
    setSel(p);
    setMk((k) => k + 1);
    sfx("pop");
    markExplored(CAT, p.id);
    const s = new Set(seen).add(p.id);
    setSeen(s);
    if (s.size === (inside ? 6 : 8) && seen.size < (inside ? 6 : 8)) recordComplete(key, 3);
    void say([`Hello, Zeke! ${thisIs(p)}`, p.use]);
  };
  return (
    <ActivityShell activityKey={key} title={inside ? "Inside My Body" : "Tap My Body"} prompt={sel ? thisIs(sel) : inside ? "Tap inside the body!" : "Tap a body part!"}>
      <div className="flex w-full flex-col items-center gap-3 md:flex-row md:items-start md:justify-center md:gap-8">
        {sel && (
          <motion.div key={sel.id + mk} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full max-w-md rounded-[2rem] bg-white p-3 text-center shadow-pop md:hidden" data-testid="body-label-sm">
            <div className="text-3xl font-bold uppercase tracking-wide text-coral-deep">{sel.name}</div>
            <p className="text-lg font-semibold text-ink-soft">{sel.use}</p>
          </motion.div>
        )}
        <div className="relative w-[min(60vw,20rem)] shrink-0 md:w-[min(32vw,22rem)]" style={{ maxHeight: "68dvh", aspectRatio: "1/2" }}>
          <BodyKid className="h-full w-full" highlight={sel} move={sel?.anim ?? null} moveKey={mk} inside={inside} hotspots={avail} onTap={tap} />
        </div>
        <div className="flex w-full max-w-md flex-col gap-3">
          {!inside && (
            <div className="flex justify-center gap-2" role="radiogroup" aria-label="Level">
              {LEVELS.map((l, i) => (
                <button key={l.n} type="button" role="radio" aria-checked={lvl === i} onClick={() => setLvl(i)} className={`h-12 rounded-full px-4 font-bold shadow-pop-sm ${lvl === i ? "bg-grape-deep text-white" : "bg-white"}`}>
                  {l.name}
                </button>
              ))}
            </div>
          )}
          {sel && (
            <motion.div key={sel.id + mk} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="hidden rounded-[2rem] bg-white p-4 text-center shadow-pop md:block" data-testid="body-label">
              <div className="text-5xl font-bold uppercase tracking-wide text-coral-deep">{sel.name}</div>
              <p className="mt-1 text-xl font-semibold text-ink-soft">{sel.use}</p>
            </motion.div>
          )}
          <div className="flex flex-wrap justify-center gap-2">
            {avail.map((p) => (
              <button key={p.id} type="button" onClick={() => tap(p)} className={`h-11 rounded-full px-3 text-base font-bold capitalize shadow-pop-sm ${sel?.id === p.id ? "bg-sun" : "bg-white"}`} data-chip={p.id}>
                {seen.has(p.id) ? "★ " : ""}
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </ActivityShell>
  );
}

// ---------------------------------------------------------------- find it (tap the right spot)
interface FindRound {
  target: BodyPart;
  prompt: string;
}
const FIND_PHRASES = (p: BodyPart) => [`Zeke, can you find the ${p.name}?`, `Touch the ${p.name}!`, `Where ${p.plural ? "are" : "is"} the ${p.name}?`, `Tap the ${p.name}!`, `Show me the ${p.name}!`];

function FindIt({ challenge = false }: { challenge?: boolean }) {
  const key = challenge ? `${CAT}/challenge` : `${CAT}/find`;
  const make = useCallback((lvl: number, _i: number, prev?: FindRound): FindRound => {
    const ids = challenge ? [...LEVEL1, ...LEVEL2] : lvl === 0 ? LEVEL1 : [...LEVEL1, ...LEVEL2];
    const target = partBy(pick(ids.filter((x) => x !== prev?.target.id)));
    return { target, prompt: pick(FIND_PHRASES(target)) };
  }, [challenge]);
  const g = useRounds<FindRound>({ activityKey: key, total: challenge ? 8 : 5, makeRound: make, maxLevel: 1 });
  const [mk, setMk] = useState(0);
  const [hl, setHl] = useState<BodyPart | null>(null);
  useEffect(() => setHl(null), [g.roundKey]);
  const parts = challenge ? OUTSIDE : g.level === 0 ? LEVEL1.map(partBy) : [...LEVEL1, ...LEVEL2].map(partBy);

  const tap = (p: BodyPart, e: React.MouseEvent) => {
    if (g.locked) return;
    // overlapping parts: accept if the tap is inside any of the target's spots
    const svg = (e.target as SVGElement).ownerSVGElement!;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse());
    const inTarget = g.round.target.spots.some(([cx, cy, rx, ry]) => ((pt.x - cx) / (Math.max(rx, 9) + 3)) ** 2 + ((pt.y - cy) / (Math.max(ry, 9) + 3)) ** 2 <= 1);
    if (p.id === g.round.target.id || inTarget) {
      setHl(g.round.target);
      setMk((k) => k + 1);
      markExplored(CAT, g.round.target.id);
      void g.correct({ praise: ["AMAZING, ZEKE! YOU FOUND IT!", g.round.target.use], at: { x: e.clientX, y: e.clientY } });
    } else {
      void g.miss(g.misses >= 1 ? `Good try! Let's find it together! Look for the glowing ${g.round.target.name}.` : `That's the ${p.name}. Good try! Let's find the ${g.round.target.name}!`);
    }
  };

  return (
    <ActivityShell activityKey={key} title={challenge ? "Body Challenge" : "Find It!"} prompt={g.round.prompt} index={g.index} total={g.total} done={g.done} onAgain={g.restart}>
      <div className="relative w-[min(62vw,20rem)] md:w-[min(30vw,22rem)]" style={{ maxHeight: "70dvh", aspectRatio: "1/2" }}>
        <BodyKid className="h-full w-full" highlight={hl} move={hl?.anim ?? null} moveKey={mk} hotspots={parts} showSpots={g.showHint ? [g.round.target.id] : undefined} onTap={tap} />
      </div>
    </ActivityShell>
  );
}

// ---------------------------------------------------------------- flashcards
function BodyCards() {
  const cards = [...LEVEL1, ...LEVEL2, ...INSIDE].map(partBy);
  const intro = (p: BodyPart) => [thisIs(p), p.use];
  return (
    <ActivityShell activityKey={`${CAT}/flashcards`} title="Body Cards" prompt="Swipe or tap the arrows!" introOnMount={false}>
      <Flashcards
        items={cards}
        onShow={(p) => {
          markExplored(CAT, p.id);
          void say(intro(p));
        }}
        onReplay={(p) => void say(intro(p))}
        render={(p) => (
          <div className="flex flex-col items-center gap-2 rounded-[2.5rem] bg-white p-4 pb-12 shadow-pop">
            <div className="h-48 w-48 sm:h-60 sm:w-60">
              <PartView p={p} className="h-full w-full" />
            </div>
            <div className="text-4xl font-bold uppercase text-coral-deep sm:text-5xl">{p.name}</div>
            <p className="text-center text-xl font-semibold text-ink-soft">{p.use}</p>
          </div>
        )}
      />
    </ActivityShell>
  );
}

// ---------------------------------------------------------------- matching: picture → name
function BodyMatch() {
  return (
    <MatchPairs
      activityKey={`${CAT}/match`}
      title="Body Match"
      prompt="Drag each picture to its name!"
      makePairs={(lvl) =>
        sample((lvl === 0 ? LEVEL1 : [...LEVEL1, ...LEVEL2]).map(partBy), 3).map((p) => ({
          id: p.id,
          label: p.name,
          piece: <PartView p={p} className="h-20 w-20 sm:h-24 sm:w-24" />,
          target: <span className="text-2xl font-bold capitalize sm:text-3xl">{p.name}</span>,
          sayOnMatch: thisIs(p),
        }))
      }
    />
  );
}

// ---------------------------------------------------------------- song
export function BodySong({ activityKey = `${CAT}/song` }: { activityKey?: string }) {
  const [line, setLine] = useState(-1);
  const [mk, setMk] = useState(0);
  const [playing, setPlaying] = useState(false);
  const MOVE: Record<string, KidMove> = { head: "head", shoulders: "shoulders", knees: "knees", toes: "toes", clap: "clap", wiggle: "wiggle", stomp: "stomp", turn: "turn", jump: "jump", wave: "wave" };

  const stop = () => {
    setPlaying(false);
    setLine(-1);
    songBeat.stop();
    void say("");
  };
  const play = async () => {
    setPlaying(true);
    songBeat.start();
    const ok = await say(
      BODY_SONG.map((l) => l.line),
      {
        gap: 500,
        onLine: (i) => {
          setLine(i);
          setMk((k) => k + 1);
        },
      },
    );
    songBeat.stop();
    setPlaying(false);
    setLine(-1);
    if (ok) {
      recordComplete(activityKey, 3);
      sfx("fanfare");
    }
  };
  useEffect(() => () => songBeat.stop(), []);
  const cur = BODY_SONG[line];
  return (
    <ActivityShell activityKey={activityKey} title="Wiggle and Move" prompt={cur ? cur.line : "Let's sing and move, Zeke!"} introOnMount={!playing}>
      <div className="flex w-full flex-col items-center gap-4 md:flex-row md:justify-center md:gap-10">
        <div className="w-[min(55vw,18rem)] md:w-[min(28vw,20rem)]" style={{ aspectRatio: "1/2", maxHeight: "62dvh" }}>
          <BodyKid className="h-full w-full" move={cur ? MOVE[cur.move] : null} moveKey={mk} />
        </div>
        <div className="flex max-w-md flex-col items-center gap-3">
          <ol className="flex flex-col gap-1.5 text-lg font-semibold">
            {BODY_SONG.map((l, i) => (
              <li key={i} className={`rounded-2xl px-3 py-1 transition-colors ${i === line ? "bg-sun text-ink" : "text-ink-soft"}`}>
                {l.line}
              </li>
            ))}
          </ol>
          {playing ? (
            <BigButton tone="coral" size="lg" icon={<Square className="h-7 w-7" />} onClick={stop}>
              Stop
            </BigButton>
          ) : (
            <BigButton tone="mint" size="lg" icon={<Play className="h-7 w-7 fill-white" />} onClick={() => void play()} data-testid="song-play">
              Sing!
            </BigButton>
          )}
        </div>
      </div>
    </ActivityShell>
  );
}

export const BODY_ACTIVITIES = {
  explore: () => <Explore />,
  find: () => <FindIt />,
  flashcards: BodyCards,
  match: BodyMatch,
  inside: () => <Explore inside />,
  song: () => <BodySong />,
  challenge: () => <FindIt challenge />,
};
