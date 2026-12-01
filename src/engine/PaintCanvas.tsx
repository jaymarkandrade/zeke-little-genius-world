"use client";
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { Eraser, Undo2, Trash2, Download, PaintBucket, Brush } from "lucide-react";
import { sfx } from "@/services/audio/audio-manager";

export const PALETTE = ["#ff3b4a", "#ff8a1f", "#ffd21f", "#3cc44a", "#2fc99a", "#2f7bf5", "#3fb8f5", "#9050f0", "#ff6fb0", "#9a5f32", "#2b2633", "#9aa3b2", "#ffffff"];

export interface ColorRegion {
  id: string;
  d: string;
}

/**
 * Coloring book: tap-to-fill regions (great for toddlers) plus free brush
 * painting on top. Works with finger, mouse and stylus (pen pressure aware).
 * Undo, eraser, clear, and save as PNG locally.
 */
export function PaintCanvas({
  regions,
  outline,
  viewBox = "0 0 100 100",
  name = "picture",
  onPaint,
}: {
  regions: ColorRegion[];
  outline?: ReactNode;
  viewBox?: string;
  name?: string;
  onPaint?: (regionId: string, color: string) => void;
}) {
  const [color, setColor] = useState(PALETTE[0]);
  const [tool, setTool] = useState<"fill" | "brush" | "eraser">("fill");
  const [size, setSize] = useState(4);
  const [fills, setFills] = useState<Record<string, string>>({});
  const [lines, setLines] = useState<{ pts: [number, number][]; color: string; size: number }[]>([]);
  const [history, setHistory] = useState<{ fills: Record<string, string>; lines: typeof lines }[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);
  const drawing = useRef(false);

  useEffect(() => {
    setFills({});
    setLines([]);
    setHistory([]);
  }, [regions]);

  const snapshot = () => setHistory((h) => [...h.slice(-30), { fills, lines }]);
  const toLocal = (e: RPointerEvent): [number, number] => {
    const m = svgRef.current!.getScreenCTM()!;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return [p.x, p.y];
  };

  const fill = (id: string) => {
    if (tool === "brush") return;
    snapshot();
    const c = tool === "eraser" ? "#ffffff" : color;
    setFills((f) => ({ ...f, [id]: c }));
    sfx("pop");
    onPaint?.(id, c);
  };

  const down = (e: RPointerEvent<SVGSVGElement>) => {
    if (tool !== "brush") return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    snapshot();
    const w = e.pointerType === "pen" && e.pressure > 0 ? size * (0.5 + e.pressure) : size;
    setLines((l) => [...l, { pts: [toLocal(e)], color, size: w }]);
  };
  const move = (e: RPointerEvent<SVGSVGElement>) => {
    if (!drawing.current) return;
    const p = toLocal(e);
    setLines((l) => {
      const c = l.slice();
      const last = c[c.length - 1];
      c[c.length - 1] = { ...last, pts: [...last.pts, p] };
      return c;
    });
  };
  const up = () => {
    if (drawing.current) sfx("paint");
    drawing.current = false;
  };

  const undo = () => {
    const prev = history[history.length - 1];
    if (!prev) return;
    setFills(prev.fills);
    setLines(prev.lines);
    setHistory((h) => h.slice(0, -1));
  };
  const clear = () => {
    snapshot();
    setFills({});
    setLines([]);
  };

  const save = async () => {
    const svg = svgRef.current;
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    const blob = new Blob([xml], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 1200;
      c.height = 1200;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(async (png) => {
        if (!png) return;
        // keep a private copy in the family gallery
        try {
          const { idb } = await import("@/services/storage/idb");
          await idb.put("blobs", png, `art:${Date.now()}:${name}`);
        } catch {
          /* ignore */
        }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(png);
        a.download = `zeke-${name}-${new Date().toISOString().slice(0, 10)}.png`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        sfx("success");
      }, "image/png");
    };
    img.src = url;
  };

  return (
    <div className="flex w-full flex-col items-center gap-3 lg:flex-row lg:items-start lg:justify-center">
      <div className="aspect-square w-full max-w-[min(92vw,62dvh,36rem)] rounded-[2rem] bg-white p-2 shadow-pop">
        <svg
          ref={svgRef}
          xmlns="http://www.w3.org/2000/svg"
          viewBox={viewBox}
          className={`h-full w-full ${tool === "brush" ? "play-surface touch-none" : ""}`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          data-testid="paint-canvas"
        >
          <rect x="-50" y="-50" width="300" height="300" fill="#fff" />
          {regions.map((r) => (
            <path
              key={r.id}
              d={r.d}
              fill={fills[r.id] ?? "#ffffff"}
              stroke="#3a2e4f"
              strokeWidth="1.6"
              strokeLinejoin="round"
              onClick={() => fill(r.id)}
              data-region={r.id}
              style={{ cursor: tool === "brush" ? "crosshair" : "pointer", transition: "fill 0.2s" }}
            />
          ))}
          {lines.map((l, i) => (
            <path
              key={i}
              d={"M" + l.pts.map((p) => p.join(" ")).join(" L")}
              fill="none"
              stroke={l.color}
              strokeWidth={l.size}
              strokeLinecap="round"
              strokeLinejoin="round"
              pointerEvents="none"
            />
          ))}
          <g pointerEvents="none">{outline}</g>
        </svg>
      </div>

      <div className="flex w-full max-w-xl flex-col gap-3 lg:w-72">
        <div className="flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="Colors">
          {PALETTE.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={color === c && tool !== "eraser"}
              aria-label={`Color ${c}`}
              onClick={() => {
                setColor(c);
                if (tool === "eraser") setTool("fill");
                sfx("tap");
              }}
              className={`h-11 w-11 rounded-full border-4 shadow-pop-sm transition-transform sm:h-12 sm:w-12 ${color === c && tool !== "eraser" ? "scale-115 border-ink" : "border-white"}`}
              style={{ background: c }}
            />
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <ToolBtn on={tool === "fill"} label="Fill" onClick={() => setTool("fill")}>
            <PaintBucket />
          </ToolBtn>
          <ToolBtn on={tool === "brush"} label="Brush" onClick={() => setTool("brush")}>
            <Brush />
          </ToolBtn>
          <ToolBtn on={tool === "eraser"} label="Eraser" onClick={() => setTool("eraser")}>
            <Eraser />
          </ToolBtn>
          <ToolBtn label="Undo" onClick={undo}>
            <Undo2 />
          </ToolBtn>
          <ToolBtn label="Clear" onClick={clear}>
            <Trash2 />
          </ToolBtn>
          <ToolBtn label="Save" onClick={save}>
            <Download />
          </ToolBtn>
        </div>
        {tool === "brush" && (
          <div className="flex items-center justify-center gap-3" role="radiogroup" aria-label="Brush size">
            {[2, 4, 8].map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                aria-label={`Brush size ${s}`}
                onClick={() => setSize(s)}
                className={`grid h-12 w-12 place-items-center rounded-full bg-white shadow-pop-sm ${size === s ? "ring-4 ring-grape" : ""}`}
              >
                <span className="rounded-full" style={{ width: s * 3, height: s * 3, background: color }} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ToolBtn({ on, label, onClick, children }: { on?: boolean; label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={on}
      onClick={() => {
        sfx("tap");
        onClick();
      }}
      className={`flex h-14 min-w-14 flex-col items-center justify-center rounded-2xl px-2 text-xs font-bold shadow-pop-sm [&_svg]:h-6 [&_svg]:w-6 ${on ? "bg-grape-deep text-white" : "bg-white text-ink"}`}
    >
      {children}
      <span>{label}</span>
    </button>
  );
}
