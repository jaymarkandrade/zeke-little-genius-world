import type { SVGProps, ReactNode } from "react";

/** Shared drawing style for every illustration in the app:
 *  chunky soft outline, round joins, viewBox 0 0 100 100. */
export const INK = "#3a2e4f";
export const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;
export const thin = { stroke: INK, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" } as const;

export interface ArtProps {
  /** Override main colour (used by colouring & colour games). */
  color?: string;
}

export type ArtComponent = (p: ArtProps) => ReactNode;

export function Eyes({ x1, x2, y, r = 3.2 }: { x1: number; x2: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x1} cy={y} r={r} fill={INK} />
      <circle cx={x2} cy={y} r={r} fill={INK} />
      <circle cx={x1 + r * 0.35} cy={y - r * 0.4} r={r * 0.35} fill="#fff" />
      <circle cx={x2 + r * 0.35} cy={y - r * 0.4} r={r * 0.35} fill="#fff" />
    </g>
  );
}

export function Cheeks({ x1, x2, y, r = 4 }: { x1: number; x2: number; y: number; r?: number }) {
  return (
    <g fill="#ff8fa8" opacity={0.55}>
      <ellipse cx={x1} cy={y} rx={r} ry={r * 0.65} />
      <ellipse cx={x2} cy={y} rx={r} ry={r * 0.65} />
    </g>
  );
}

export function Smile({ cx, y, w = 8 }: { cx: number; y: number; w?: number }) {
  return <path d={`M${cx - w / 2} ${y} Q${cx} ${y + w * 0.6} ${cx + w / 2} ${y}`} fill="none" {...line} strokeWidth={2.5} />;
}

export function Svg({ children, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true" focusable="false" {...rest}>
      {children}
    </svg>
  );
}

/** Round to 2 decimals so server and browser render identical SVG numbers. */
export const r2 = (n: number) => Math.round(n * 100) / 100;
