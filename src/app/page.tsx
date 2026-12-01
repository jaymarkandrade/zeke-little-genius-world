"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Play, ArrowRight, Map } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Leo } from "@/components/mascot/Leo";
import { CategoryCard } from "@/components/ui/CategoryCard";
import { Art } from "@/illustrations";
import { CATEGORIES } from "@/data/categories";
import { WELCOMES } from "@/data/family";
import { say, sfx, useNarration } from "@/services/audio/audio-manager";
import { useProgress, today } from "@/services/progress";
import { useSettings } from "@/services/settings";
import { dailyPlan } from "@/services/daily";
import { OfflineBadge } from "@/components/layout/OfflineBadge";

export default function Home() {
  const router = useRouter();
  const last = useProgress((p) => p.lastActivity);
  const daily = useProgress((p) => p.daily);
  const disabled = useSettings((s) => s.disabledCategories);
  const size = useSettings((s) => s.dailyAdventureSize);
  const { speaking } = useNarration();
  const [greet, setGreet] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const plan = useMemo(() => (mounted ? dailyPlan() : []), [mounted, disabled, size]);
  const doneToday = daily.date === today() ? daily.done : [];
  const doneCount = plan.filter((s) => doneToday.includes(s.id)).length;
  const nextStep = plan.find((s) => !doneToday.includes(s.id));
  const cats = CATEGORIES.filter((c) => !disabled.includes(c.id));

  const tapLeo = () => {
    const i = (greet + 1) % WELCOMES.length;
    setGreet(i);
    sfx("boing");
    void say(WELCOMES[i]);
  };

  const play = () => {
    sfx("whoosh");
    void say("Let's go, Zeke!");
    router.push(nextStep?.href ?? "/learn/alphabet/");
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-3 sm:gap-8 sm:px-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sun-soft via-bubble-soft to-sky-soft px-4 py-5 shadow-pop sm:px-8 sm:py-8">
        <Decor />
        <div className="relative flex flex-col items-center gap-4 md:flex-row md:gap-8">
          <button type="button" onClick={tapLeo} aria-label="Tap Leo the lion" className="shrink-0 rounded-full">
            <Leo mood={speaking ? "talk" : "wave"} size={170} className="sm:!h-[230px] sm:!w-[220px]" />
          </button>
          <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
            <motion.h1 initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Hello, <span className="text-coral-deep">Zeke!</span>
            </motion.h1>
            <p className="text-xl font-semibold text-ink-soft sm:text-2xl">{WELCOMES[greet === 0 ? 1 : greet]}</p>
            <div className="mt-1 flex flex-wrap justify-center gap-3 md:justify-start">
              <motion.button
                type="button"
                onClick={play}
                whileTap={{ scale: 0.94 }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="flex min-h-20 items-center gap-3 rounded-[2rem] bg-mint-deep px-8 text-3xl font-bold text-white shadow-pop sm:px-10 sm:text-4xl"
                data-testid="play-button"
              >
                <Play className="h-9 w-9 fill-white" /> PLAY
              </motion.button>
              {mounted && last && (
                <Link href={last.href} onClick={() => sfx("whoosh")} className="flex min-h-20 items-center gap-2 rounded-[2rem] bg-white px-5 text-lg font-bold shadow-pop sm:text-xl">
                  <ArrowRight className="h-6 w-6 text-grape-deep" />
                  <span>
                    <span className="block text-sm font-semibold text-ink-soft">Continue</span>
                    {last.title}
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Today's adventure preview */}
      {mounted && plan.length > 0 && (
        <section aria-labelledby="today-h" className="rounded-[2rem] bg-white/70 p-4 shadow-pop-sm sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 id="today-h" className="flex items-center gap-2 text-2xl font-bold sm:text-3xl">
              <Map className="h-7 w-7 text-sky-deep" /> Today&apos;s Adventure
            </h2>
            <Link href="/today/" className="rounded-full bg-sky-deep px-4 py-2 text-lg font-bold text-white shadow-pop-sm">
              {doneCount}/{plan.length} ★
            </Link>
          </div>
          <ol className="flex gap-2 overflow-x-auto pb-2 sm:gap-3" style={{ scrollbarWidth: "thin" }}>
            {plan.map((s, i) => {
              const done = doneToday.includes(s.id);
              return (
                <li key={s.id} className="shrink-0">
                  <Link href={s.href} className={`relative flex w-24 flex-col items-center gap-1 rounded-3xl p-2 text-center text-sm font-bold shadow-pop-sm sm:w-28 ${done ? "opacity-70" : ""}`} style={{ background: s.bg }}>
                    <Art id={s.art} className="h-14 w-14 sm:h-16 sm:w-16" />
                    <span className="leading-tight">{s.title}</span>
                    {done && <span className="absolute -right-1 -top-1 grid h-8 w-8 place-items-center rounded-full bg-sun text-lg shadow-pop-sm">★</span>}
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* Categories */}
      <section aria-labelledby="cats-h">
        <h2 id="cats-h" className="mb-3 text-2xl font-bold sm:text-3xl">
          What shall we learn?
        </h2>
        <div className="grid grid-cols-2 gap-3 xs:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {cats.map((c, i) => (
            <CategoryCard key={c.id} c={c} i={i} />
          ))}
        </div>
      </section>
      <OfflineBadge />
    </div>
  );
}

function Decor() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {[
        ["8%", "12%", 30, "#ffc727"],
        ["88%", "18%", 22, "#ff7eb6"],
        ["78%", "78%", 26, "#3fb8f5"],
        ["4%", "80%", 18, "#2fc99a"],
        ["55%", "8%", 16, "#9468f5"],
      ].map(([l, t, s, c], i) => (
        <svg key={i} viewBox="0 0 100 100" className="absolute animate-twinkle" style={{ left: l as string, top: t as string, width: s as number, height: s as number, animationDelay: `${i * 0.4}s` }}>
          <path d="M50 6 L61 37 L94 38 L68 58 L77 90 L50 71 L23 90 L32 58 L6 38 L39 37 Z" fill={c as string} />
        </svg>
      ))}
    </div>
  );
}
