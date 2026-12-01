"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Leo } from "@/components/mascot/Leo";
import { Art } from "@/illustrations";
import { dailyPlan } from "@/services/daily";
import { today, useProgress } from "@/services/progress";
import { say, sfx } from "@/services/audio/audio-manager";
import { Confetti } from "@/components/rewards/Confetti";

export default function Today() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const plan = useMemo(() => (mounted ? dailyPlan() : []), [mounted]);
  const daily = useProgress((p) => p.daily);
  const done = daily.date === today() ? daily.done : [];
  const doneCount = plan.filter((s) => done.includes(s.id)).length;
  const all = plan.length > 0 && doneCount === plan.length;
  const [fire, setFire] = useState(0);
  const spoke = useRef(false);

  useEffect(() => {
    if (!mounted || spoke.current) return;
    spoke.current = true;
    if (all) {
      setFire(1);
      sfx("fanfare");
      void say(["You completed today's adventure, Zeke!", "Super job! See you tomorrow!"]);
    } else void say(["Today's adventure!", doneCount ? `You did ${doneCount}! Let's keep going!` : "Let's start, Zeke!"]);
  }, [mounted, all, doneCount]);

  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-3 sm:px-6">
      <Confetti fire={fire} />
      <div className="flex w-full items-center gap-3 rounded-[2.5rem] bg-gradient-to-br from-sky-soft to-mint-soft p-4 shadow-pop sm:p-6">
        <Leo mood={all ? "cheer" : "wave"} size={110} />
        <div>
          <h1 className="text-3xl font-bold sm:text-5xl">Today&apos;s Adventure</h1>
          <p className="text-xl font-semibold text-ink-soft">{all ? "YOU COMPLETED TODAY'S ADVENTURE, ZEKE!" : `${doneCount} of ${plan.length} done`}</p>
        </div>
      </div>
      {/* winding path */}
      <ol className="relative flex w-full flex-col items-center gap-2 py-2" aria-label="Adventure path">
        {plan.map((s, i) => {
          const isDone = done.includes(s.id);
          const isNext = !isDone && plan.findIndex((p) => !done.includes(p.id)) === i;
          const offset = [0, 28, 0, -28][i % 4];
          return (
            <li key={s.id} className="flex w-full flex-col items-center">
              {i > 0 && <span className="h-6 w-2 rounded-full" style={{ background: isDone || isNext ? "#2fc99a" : "#d9d4e3" }} aria-hidden />}
              <motion.div initial={{ opacity: 0, x: offset * 2 }} animate={{ opacity: 1, x: `${offset}%` }} transition={{ delay: i * 0.08 }} className="w-full max-w-sm">
                <Link
                  href={s.href}
                  onClick={() => sfx("whoosh")}
                  className={`relative flex items-center gap-3 rounded-[2rem] p-3 shadow-pop ${isNext ? "ring-[6px] ring-sun" : ""}`}
                  style={{ background: s.bg }}
                  aria-label={`Step ${i + 1}: ${s.title}${isDone ? ", done" : ""}`}
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-2xl font-bold shadow-pop-sm ${isDone ? "bg-sun" : "bg-white"}`}>{isDone ? "★" : i + 1}</span>
                  <Art id={s.art} className="h-16 w-16 shrink-0" />
                  <span className="flex flex-col">
                    <span className="text-xl font-bold leading-tight">{s.title}</span>
                    <span className="text-sm font-semibold text-ink-soft">{s.catTitle}</span>
                  </span>
                  {isNext && (
                    <motion.span className="absolute -right-2 -top-3 rounded-full bg-coral px-3 py-1 text-sm font-bold text-white shadow-pop-sm" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>
                      Next!
                    </motion.span>
                  )}
                </Link>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
