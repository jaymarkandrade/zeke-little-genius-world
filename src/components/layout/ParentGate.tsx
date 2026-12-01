"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

/**
 * Adult gate: press and hold for 3 seconds, then answer a simple sum written
 * in words (a toddler can't read it). Escape closes.
 */
export function ParentGate({ open, onClose, onPass }: { open: boolean; onClose: () => void; onPass: () => void }) {
  const [stage, setStage] = useState<"hold" | "quiz">("hold");
  const [progress, setProgress] = useState(0);
  const [q, setQ] = useState(() => makeQ());
  const [answer, setAnswer] = useState("");
  const [err, setErr] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    setStage("hold");
    setProgress(0);
    setAnswer("");
    setErr(false);
    setQ(makeQ());
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);

  const startHold = () => {
    const t0 = performance.now();
    const tick = () => {
      const p = Math.min(1, (performance.now() - t0) / 3000);
      setProgress(p);
      if (p >= 1) {
        setStage("quiz");
        timer.current = null;
        return;
      }
      timer.current = requestAnimationFrame(tick);
    };
    timer.current = requestAnimationFrame(tick);
  };
  const stopHold = () => {
    if (timer.current) cancelAnimationFrame(timer.current);
    timer.current = null;
    if (stage === "hold") setProgress(0);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(answer) === q.a) {
      onClose();
      onPass();
    } else {
      setErr(true);
      setQ(makeQ());
      setAnswer("");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-ink/60 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Grown-ups only">
          <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-pop">
            <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-cream">
              <X />
            </button>
            <h2 className="text-2xl font-bold">Grown-ups only</h2>
            {stage === "hold" ? (
              <>
                <p className="mt-2 text-ink-soft">Press and hold the button for 3 seconds.</p>
                <button
                  type="button"
                  onPointerDown={startHold}
                  onPointerUp={stopHold}
                  onPointerLeave={stopHold}
                  onPointerCancel={stopHold}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && !e.repeat && startHold()}
                  onKeyUp={stopHold}
                  onContextMenu={(e) => e.preventDefault()}
                  className="relative mx-auto mt-5 grid h-28 w-28 touch-none place-items-center rounded-full bg-grape-soft font-bold text-grape-deep"
                  data-testid="parent-hold"
                >
                  <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                    <circle cx="50" cy="50" r="44" fill="none" stroke="#9468f5" strokeWidth="8" strokeDasharray={`${progress * 276.5} 276.5`} strokeLinecap="round" />
                  </svg>
                  Hold
                </button>
              </>
            ) : (
              <form onSubmit={submit} className="mt-3 flex flex-col gap-3">
                <label htmlFor="gate-answer" className="text-lg">
                  What is <b>{q.text}</b>?
                </label>
                <input
                  id="gate-answer"
                  inputMode="numeric"
                  autoFocus
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value.replace(/\D/g, ""))}
                  className="h-14 rounded-2xl border-2 border-grape-soft px-4 text-center text-2xl font-bold outline-none focus:border-grape"
                  data-testid="parent-answer"
                />
                {err && <p className="text-coral-deep">Not quite — here is a new one.</p>}
                <button type="submit" className="h-14 rounded-2xl bg-grape-deep text-lg font-bold text-white">
                  Enter
                </button>
              </form>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const W = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
function makeQ() {
  const a = 3 + Math.floor(Math.random() * 7);
  const b = 2 + Math.floor(Math.random() * 6);
  return { text: `${W[a]} plus ${W[b]}`, a: a + b };
}
