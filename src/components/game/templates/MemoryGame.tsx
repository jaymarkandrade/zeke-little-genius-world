"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ActivityShell } from "../ActivityShell";
import { say, sfx } from "@/services/audio/audio-manager";
import { recordAnswer, recordComplete, getLevel, setLevel } from "@/services/progress";
import { shuffle, sleep } from "@/utils/store";
import { starBurst } from "@/components/rewards/StarBurst";

export interface MemoryItem {
  id: string;
  label: string;
  content: ReactNode;
  onMatch?: () => Promise<void> | void;
}

/**
 * Flip-two-cards memory. Starts with 2 pairs and grows (2 → 3 → 4 → 6 → 8)
 * as Zeke finishes boards. Cards are big buttons; keyboard works too.
 */
export function MemoryGame({ activityKey, title, pool, back = "★" }: { activityKey: string; title: string; pool: MemoryItem[]; back?: ReactNode }) {
  const SIZES = [2, 3, 4, 6, 8];
  const [level, setLvl] = useState(() => Math.min(getLevel(activityKey), SIZES.length - 1));
  const [round, setRound] = useState(0);
  const pairs = Math.min(SIZES[level], pool.length);
  const deck = useMemo(() => {
    const chosen = shuffle(pool).slice(0, pairs);
    return shuffle(chosen.flatMap((it) => [0, 1].map((k) => ({ key: `${it.id}-${k}`, item: it }))));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pairs, round]);
  const [open, setOpen] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    setOpen([]);
    setMatched([]);
  }, [deck]);

  const flip = async (key: string, id: string, e: React.MouseEvent) => {
    if (busy.current || open.includes(key) || matched.includes(id)) return;
    sfx("flip");
    const next = [...open, key];
    setOpen(next);
    if (next.length < 2) return;
    busy.current = true;
    const [a, b] = next.map((k) => deck.find((d) => d.key === k)!.item);
    if (a.id === b.id) {
      await sleep(250);
      sfx("success");
      starBurst(e.clientX, e.clientY);
      recordAnswer(activityKey, true);
      const m = [...matched, a.id];
      setMatched(m);
      setOpen([]);
      // unlock right away: Zeke can keep flipping while the sound plays
      busy.current = false;
      if (a.onMatch) void a.onMatch();
      else void say(`${a.label}! A match!`);
      if (m.length === pairs) {
        await sleep(1800);
        recordComplete(activityKey, 3);
        const nl = Math.min(level + 1, SIZES.length - 1);
        setLevel(activityKey, nl);
        setDone(true);
      }
    } else {
      recordAnswer(activityKey, false);
      await sleep(900);
      sfx("flip");
      setOpen([]);
    }
    busy.current = false;
  };

  const cols = deck.length <= 4 ? 2 : deck.length <= 6 ? 3 : 4;
  return (
    <ActivityShell
      activityKey={activityKey}
      title={title}
      prompt="Tap two cards. Find the pairs!"
      speak="Tap two cards, Zeke. Can you find the pairs?"
      done={done}
      onAgain={() => {
        setDone(false);
        setLvl(getLevel(activityKey));
        setRound((r) => r + 1);
      }}
    >
      <div className="grid w-full gap-2.5 sm:gap-4" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, maxWidth: cols * 170 }}>
        {deck.map((d) => {
          const up = open.includes(d.key) || matched.includes(d.item.id);
          return (
            <button
              key={d.key}
              type="button"
              onClick={(e) => void flip(d.key, d.item.id, e)}
              aria-label={up ? d.item.label : "Hidden card"}
              data-card={d.item.id}
              className="relative aspect-[3/4] [perspective:800px]"
            >
              <motion.div className="absolute inset-0 [transform-style:preserve-3d]" animate={{ rotateY: up ? 180 : 0 }} transition={{ duration: 0.35 }}>
                <div className="absolute inset-0 grid place-items-center rounded-[1.5rem] bg-gradient-to-br from-grape to-bubble text-5xl text-white shadow-pop [backface-visibility:hidden]">{back}</div>
                <div className={`absolute inset-0 grid place-items-center rounded-[1.5rem] bg-white p-2 shadow-pop [backface-visibility:hidden] [transform:rotateY(180deg)] ${matched.includes(d.item.id) ? "ring-[5px] ring-mint" : ""}`}>{d.item.content}</div>
              </motion.div>
            </button>
          );
        })}
      </div>
    </ActivityShell>
  );
}
