"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { motion } from "motion/react";
import { Eraser } from "lucide-react";
import { checkpoints, glyphFor, toPath, type Pt } from "./glyphs";
import { sfx } from "@/services/audio/audio-manager";
import { BigButton } from "@/components/ui/Button";

/**
 * Tracing for letters, numbers and shapes with finger, mouse or stylus.
 * Each stroke shows a pulsing green start dot; Zeke's ink lights up the
 * dotted guide as he covers it. A stroke counts once ~80% of it is covered,
 * in any direction — forgiving enough for toddlers.
 */
export function TraceBoard({
  char,
  color = "#9468f5",
  onComplete,
  onStrokeDone,
}: {
  char: string;
  color?: string;
  onComplete: () => void;
  onStrokeDone?: (i: number, total: number) => void;
}) {
  const g = useMemo(() => glyphFor(char), [char]);
  const svgRef = useRef<SVGSVGElement>(null);
  const strokes = useMemo(() => (g ? g.glyph.map((s) => checkpoints(s, 6)) : []), [g]);
  const [hit, setHit] = useState<boolean[][]>(() => strokes.map((s) => s.map(() => false)));
  const [ink, setInk] = useState<Pt[][]>([]);
  const [doneStrokes, setDoneStrokes] = useState<boolean[]>(() => strokes.map(() => false));
  const drawing = useRef<number | null>(null);
  const completed = useRef(false);
  const lastSound = useRef(0);

  const reset = useCallback(() => {
    setHit(strokes.map((s) => s.map(() => false)));
    setDoneStrokes(strokes.map(() => false));
    setInk([]);
    completed.current = false;
  }, [strokes]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => reset(), [char]);

  if (!g) return null;
  const { w, h } = g;
  const radius = w * 0.11;
  const current = doneStrokes.findIndex((d) => !d);

  const toLocal = (e: RPointerEvent): Pt | null => {
    const svg = svgRef.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return [p.x, p.y];
  };

  const mark = (p: Pt) => {
    setHit((prev) => {
      let changed = false;
      const next = prev.map((row, si) =>
        row.map((v, ci) => {
          if (v) return v;
          const [cx, cy] = strokes[si][ci];
          if (Math.hypot(cx - p[0], cy - p[1]) < radius) {
            changed = true;
            return true;
          }
          return v;
        }),
      );
      if (!changed) return prev;
      const now = performance.now();
      if (now - lastSound.current > 90) {
        lastSound.current = now;
        sfx("paint");
      }
      setDoneStrokes((ds) => {
        const nd = ds.map((d, si) => d || next[si].filter(Boolean).length / next[si].length >= 0.8);
        nd.forEach((d, si) => {
          if (d && !ds[si]) {
            sfx("pop");
            onStrokeDone?.(si, nd.length);
          }
        });
        if (nd.every(Boolean) && !completed.current) {
          completed.current = true;
          setTimeout(onComplete, 250);
        }
        return nd;
      });
      return next;
    });
  };

  const down = (e: RPointerEvent<SVGSVGElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = toLocal(e);
    if (!p) return;
    drawing.current = e.pointerId;
    setInk((s) => [...s, [p]]);
    mark(p);
  };
  const move = (e: RPointerEvent<SVGSVGElement>) => {
    if (drawing.current !== e.pointerId) return;
    const p = toLocal(e);
    if (!p) return;
    setInk((s) => {
      // The board may have been cleared mid-stroke (Clear button, or a new letter).
      if (!s.length) return [[p]];
      const c = s.slice();
      c[c.length - 1] = [...c[c.length - 1], p];
      return c;
    });
    mark(p);
  };
  const up = () => (drawing.current = null);

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="relative w-full max-w-[min(80vw,26rem)] rounded-[2rem] bg-white p-3 shadow-pop" style={{ aspectRatio: `${w + 20}/${h + 20}`, maxHeight: "min(60dvh, 34rem)" }}>
        <svg
          ref={svgRef}
          viewBox={`-10 -10 ${w + 20} ${h + 20}`}
          className="play-surface h-full w-full touch-none"
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          role="img"
          aria-label={`Trace ${char}`}
          data-testid="trace-board"
        >
          {w === 100 && h === 140 && (
            <g stroke="#e4d9ff" strokeWidth="1.5">
              <line x1="-6" x2="106" y1="15" y2="15" />
              <line x1="-6" x2="106" y1="60" y2="60" strokeDasharray="4 4" />
              <line x1="-6" x2="106" y1="125" y2="125" stroke="#c9b8ff" />
            </g>
          )}
          {/* faint fat guide */}
          {g.glyph.map((s, i) => (
            <path key={`bg${i}`} d={toPath(s)} fill="none" stroke="#f1ecfa" strokeWidth={radius * 1.7} strokeLinecap="round" strokeLinejoin="round" />
          ))}
          {/* dotted checkpoints */}
          {strokes.map((pts, si) =>
            pts.map(([x, y], ci) => (
              <circle key={`${si}-${ci}`} cx={x} cy={y} r={hit[si]?.[ci] ? 3.4 : 2.4} fill={hit[si]?.[ci] ? color : "#b9acd0"} />
            )),
          )}
          {/* Zeke's ink */}
          {ink.map((s, i) => (
            <path key={`ink${i}`} d={toPath(s)} fill="none" stroke={color} strokeOpacity={0.75} strokeWidth={radius * 0.9} strokeLinecap="round" strokeLinejoin="round" />
          ))}
          {/* start dot + direction for the current stroke */}
          {current >= 0 && (
            <g pointerEvents="none">
              <motion.circle
                cx={g.glyph[current][0][0]}
                cy={g.glyph[current][0][1]}
                r={radius * 0.7}
                fill="#2fc99a"
                stroke="#fff"
                strokeWidth="2"
                animate={{ r: [radius * 0.55, radius * 0.85, radius * 0.55] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
              <path
                d={toPath(g.glyph[current].slice(0, Math.max(2, Math.ceil(g.glyph[current].length / 3))))}
                fill="none"
                stroke="#2fc99a"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
                style={{ animation: "dash-march 0.9s linear infinite" }}
              />
            </g>
          )}
        </svg>
        <div className="pointer-events-none absolute right-3 top-3 flex gap-1" aria-label={`${doneStrokes.filter(Boolean).length} of ${doneStrokes.length} lines`}>
          {doneStrokes.map((d, i) => (
            <span key={i} data-cover={Math.round(((hit[i]?.filter(Boolean).length ?? 0) / (hit[i]?.length || 1)) * 100)} className={`h-3 w-3 rounded-full ${d ? "bg-mint" : "bg-grape-soft"}`} />
          ))}
        </div>
      </div>
      <BigButton tone="white" size="sm" icon={<Eraser className="h-5 w-5" />} onClick={reset}>
        Clear
      </BigButton>
    </div>
  );
}
