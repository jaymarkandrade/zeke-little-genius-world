"use client";
import * as animals from "./animals";
import * as objects from "./objects";
import type { ArtComponent } from "./kit";

/** Every illustration by id. Content data refers to art by these ids. */
export const ART: Record<string, ArtComponent> = { ...animals, ...objects };

export function Art({ id, color, className, title }: { id: string; color?: string; className?: string; title?: string }) {
  const C = ART[id];
  return (
    <svg viewBox="0 0 100 100" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} focusable="false">
      {C ? <C color={color} /> : <Missing />}
    </svg>
  );
}

/** Friendly placeholder if an art id is ever missing (never a broken image). */
function Missing() {
  return (
    <g>
      <circle cx="50" cy="50" r="36" fill="#ffe7a8" stroke="#3a2e4f" strokeWidth="3" />
      <text x="50" y="62" textAnchor="middle" fontSize="36" fill="#3a2e4f">?</text>
    </g>
  );
}

export function hasArt(id: string) {
  return id in ART;
}
