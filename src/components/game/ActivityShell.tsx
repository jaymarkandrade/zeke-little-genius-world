"use client";
import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { LeoSays } from "@/components/mascot/LeoSays";
import type { LeoMood } from "@/components/mascot/Leo";
import { Celebration } from "@/components/rewards/Celebration";
import { say } from "@/services/audio/audio-manager";
import { recordPlay } from "@/services/progress";
import { useNarration } from "@/services/audio/audio-manager";

/** Common frame for every activity: Leo's instruction, progress dots,
 *  the play area, and the end-of-activity celebration. */
export function ActivityShell({
  activityKey,
  title,
  prompt,
  speak,
  mood,
  index,
  total,
  done,
  onAgain,
  children,
  introOnMount = true,
}: {
  activityKey: string;
  title: string;
  prompt: string;
  speak?: string | string[];
  mood?: LeoMood;
  index?: number;
  total?: number;
  done?: boolean;
  onAgain?: () => void;
  children: ReactNode;
  introOnMount?: boolean;
}) {
  const router = useRouter();
  const [category] = activityKey.split("/");
  const { speaking } = useNarration();

  useEffect(() => {
    recordPlay(activityKey, `/learn/${activityKey}/`, title);
  }, [activityKey, title]);

  // Speak the instruction whenever it changes (each new round).
  useEffect(() => {
    if (!introOnMount) return;
    const t = setTimeout(() => void say(speak ?? prompt), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prompt, index]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-3 pb-6 sm:gap-4 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <LeoSays text={prompt} speak={speak} mood={speaking ? "talk" : (mood ?? "idle")} size={88} compact />
        {total !== undefined && index !== undefined && (
          <div className="mb-4 flex gap-1.5" role="img" aria-label={`Round ${Math.min(index + 1, total)} of ${total}`}>
            {Array.from({ length: total }).map((_, i) => (
              <svg key={i} viewBox="0 0 100 100" className={`h-6 w-6 transition-transform sm:h-8 sm:w-8 ${i === index ? "scale-125" : ""}`} aria-hidden>
                <path
                  d="M50 6 L61 37 L94 38 L68 58 L77 90 L50 71 L23 90 L32 58 L6 38 L39 37 Z"
                  fill={i < index || done ? "#ffc727" : "#ffffff"}
                  stroke="#3a2e4f"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
              </svg>
            ))}
          </div>
        )}
      </div>
      <div className="flex min-h-0 flex-1 flex-col items-center">{children}</div>
      <Celebration open={!!done} onAgain={onAgain} onHome={() => router.push(`/learn/${category}/`)} />
    </div>
  );
}
