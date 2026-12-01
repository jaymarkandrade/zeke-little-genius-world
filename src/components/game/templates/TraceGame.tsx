"use client";
import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ActivityShell } from "../ActivityShell";
import { TraceBoard } from "@/engine/TraceBoard";
import { say, sfx } from "@/services/audio/audio-manager";
import { recordComplete, markExplored } from "@/services/progress";
import { starBurst } from "@/components/rewards/StarBurst";
import { Celebration } from "@/components/rewards/Celebration";
import { PRAISE } from "@/data/family";
import { pick } from "@/utils/store";

export interface TraceTarget {
  char: string; // glyph key
  label: string;
  speakStart: string | string[];
  speakDone: string | string[];
  color: string;
  side?: ReactNode;
  exploreId?: string;
}

/** Trace a series of glyphs; Previous/Next to choose any of them. */
export function TraceGame({ activityKey, title, targets, everyN = 5 }: { activityKey: string; title: string; targets: TraceTarget[]; everyN?: number }) {
  const [i, setI] = useState(0);
  const [count, setCount] = useState(0);
  const [party, setParty] = useState(false);
  const [boardKey, setBoardKey] = useState(0);
  const t = targets[i];
  const [cat] = activityKey.split("/");

  const go = (n: number) => {
    sfx("whoosh");
    setI((n + targets.length) % targets.length);
    setBoardKey((k) => k + 1);
  };

  const complete = async () => {
    sfx("success");
    starBurst();
    if (t.exploreId) markExplored(cat, t.exploreId);
    const c = count + 1;
    setCount(c);
    await say([...(Array.isArray(t.speakDone) ? t.speakDone : [t.speakDone]), pick(PRAISE)]);
    if (c % everyN === 0) {
      recordComplete(activityKey, 3);
      setParty(true);
    } else go(i + 1);
  };

  return (
    <ActivityShell activityKey={activityKey} title={title} prompt={`Trace ${t.label}!`} speak={t.speakStart} index={i} introOnMount>
      <div className="flex w-full flex-col items-center gap-4 md:flex-row md:items-center md:justify-center md:gap-8">
        <div className="hidden md:block">{t.side}</div>
        <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
          <button type="button" aria-label="Previous" onClick={() => go(i - 1)} className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white shadow-pop-sm">
            <ChevronLeft className="h-8 w-8" />
          </button>
          <TraceBoard key={`${boardKey}-${t.char}`} char={t.char} color={t.color} onComplete={complete} />
          <button type="button" aria-label="Next" onClick={() => go(i + 1)} className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white shadow-pop-sm">
            <ChevronRight className="h-8 w-8" />
          </button>
        </div>
      </div>
      <Celebration
        open={party}
        onAgain={() => {
          setParty(false);
          go(i + 1);
        }}
        onHome={() => history.back()}
      />
    </ActivityShell>
  );
}
