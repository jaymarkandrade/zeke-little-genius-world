"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { say, sfx } from "@/services/audio/audio-manager";
import { recordAnswer, recordComplete, getLevel, setLevel } from "@/services/progress";
import { PRAISE, ENCOURAGE } from "@/data/family";
import { pick, sleep } from "@/utils/store";
import { starBurst } from "@/components/rewards/StarBurst";
import { settingsStore } from "@/services/settings";

/**
 * Shared game loop for quiz-style activities:
 *  - builds a round with makeRound(level)
 *  - correct → praise, star, next round; miss → gentle encouragement, retry
 *  - after `total` rounds → celebration + progress
 *  - adaptive level: 3 first-try successes in a row step up, 2 struggles step down
 */
export function useRounds<R>({
  activityKey,
  total = 5,
  makeRound,
  maxLevel = 3,
}: {
  activityKey: string;
  total?: number;
  makeRound: (level: number, index: number, prev?: R) => R;
  maxLevel?: number;
}) {
  const fixed = settingsStore.get().difficulty;
  const initialLevel = fixed === "auto" ? getLevel(activityKey) : { easy: 0, medium: 1, hard: 2 }[fixed];
  const [level, setLvl] = useState(Math.min(initialLevel, maxLevel));
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState<R>(() => makeRound(Math.min(initialLevel, maxLevel), 0));
  const [done, setDone] = useState(false);
  const [locked, setLocked] = useState(false);
  const [missesThisRound, setMisses] = useState(0);
  const [roundKey, setRoundKey] = useState(0);
  const streak = useRef(0);
  const struggles = useRef(0);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const nextRound = useCallback(
    (lvl: number, i: number, prev: R) => {
      setRound(makeRound(lvl, i, prev));
      setMisses(0);
      setRoundKey((k) => k + 1);
    },
    [makeRound],
  );

  /** Call when Zeke gets it right. Optional `praise` overrides the spoken line. */
  const correct = useCallback(
    async (opts: { praise?: string | string[]; at?: { x: number; y: number }; wait?: number } = {}) => {
      if (locked) return;
      setLocked(true);
      sfx("success");
      starBurst(opts.at?.x, opts.at?.y);
      recordAnswer(activityKey, true);
      let lvl = level;
      if (missesThisRound === 0) {
        streak.current++;
        struggles.current = 0;
        if (fixed === "auto" && streak.current >= 3 && lvl < maxLevel) {
          lvl++;
          streak.current = 0;
          setLvl(lvl);
          setLevel(activityKey, lvl);
        }
      } else streak.current = 0;
      await say(opts.praise ?? pick(PRAISE));
      await sleep(opts.wait ?? 250);
      if (!alive.current) return;
      const ni = index + 1;
      if (ni >= total) {
        recordComplete(activityKey, 3);
        setDone(true);
      } else {
        setIndex(ni);
        nextRound(lvl, ni, round);
      }
      setLocked(false);
    },
    [locked, activityKey, level, missesThisRound, fixed, maxLevel, index, total, nextRound, round],
  );

  /** Call on a miss. Never negative: gentle sound, encouragement, try again. */
  const miss = useCallback(
    async (hint?: string | string[]) => {
      if (locked) return;
      sfx("tryAgain");
      recordAnswer(activityKey, false);
      setMisses((m) => m + 1);
      streak.current = 0;
      if (missesThisRound >= 1) {
        struggles.current++;
        if (fixed === "auto" && struggles.current >= 2 && level > 0) {
          setLvl(level - 1);
          setLevel(activityKey, level - 1);
          struggles.current = 0;
        }
      }
      await say(hint ?? pick(ENCOURAGE));
    },
    [locked, activityKey, missesThisRound, fixed, level],
  );

  const restart = useCallback(() => {
    setDone(false);
    setIndex(0);
    nextRound(level, 0, round);
  }, [level, nextRound, round]);

  return {
    round,
    roundKey,
    index,
    total,
    level,
    done,
    locked,
    /** After 2 misses, activities highlight the right answer. */
    showHint: missesThisRound >= 2,
    misses: missesThisRound,
    correct,
    miss,
    restart,
  };
}
