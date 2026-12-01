"use client";
import { useCallback, type ReactNode } from "react";
import { Volume2 } from "lucide-react";
import { ActivityShell } from "../ActivityShell";
import { ChoiceGrid, type Choice } from "../ChoiceGrid";
import { useRounds } from "@/engine/useRounds";
import { say } from "@/services/audio/audio-manager";

export interface QuizRound<T extends string | number = string> {
  prompt: string;
  speak?: string | string[];
  choices: Choice<T>[];
  answer: T;
  /** Spoken after a correct answer (defaults to random praise). */
  praise?: string | string[];
  /** Spoken after a miss (defaults to gentle encouragement). */
  hint?: string | string[];
  /** Optional thing shown above the choices (e.g. objects to count). */
  stage?: ReactNode;
  /** Show a big "hear it" button (for listening games). */
  listen?: boolean;
  cols?: number;
  tileClass?: string;
  onCorrect?: () => void;
}

/** Generic "listen/look, then tap the right one" game. */
export function QuizGame<T extends string | number>({
  activityKey,
  title,
  total = 5,
  makeRound,
  maxLevel,
}: {
  activityKey: string;
  title: string;
  total?: number;
  makeRound: (level: number, index: number, prev?: QuizRound<T>) => QuizRound<T>;
  maxLevel?: number;
}) {
  const mk = useCallback(makeRound, []); // eslint-disable-line react-hooks/exhaustive-deps
  const g = useRounds<QuizRound<T>>({ activityKey, total, makeRound: mk, maxLevel });
  const r = g.round;
  return (
    <ActivityShell activityKey={activityKey} title={title} prompt={r.prompt} speak={r.speak} index={g.index} total={g.total} done={g.done} onAgain={g.restart}>
      <div className="flex w-full flex-col items-center gap-4 sm:gap-6">
        {r.listen && (
          <button type="button" onClick={() => void say(r.speak ?? r.prompt)} className="relative grid h-24 w-24 place-items-center rounded-full bg-grape-deep text-white shadow-pop active:translate-y-1 sm:h-28 sm:w-28" aria-label="Listen again" data-testid="listen">
            <span className="absolute inset-0 rounded-full bg-grape/60" style={{ animation: "pulse-ring 1.8s ease-out infinite" }} />
            <Volume2 className="relative h-12 w-12" />
          </button>
        )}
        {r.stage}
        <ChoiceGrid
          key={g.roundKey}
          choices={r.choices}
          answer={r.answer}
          cols={r.cols}
          tileClass={r.tileClass}
          hint={g.showHint}
          disabled={g.locked}
          onCorrect={(at) => {
            r.onCorrect?.();
            void g.correct({ praise: r.praise, at });
          }}
          onMiss={() => void g.miss(r.hint)}
        />
      </div>
    </ActivityShell>
  );
}
