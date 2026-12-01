"use client";
import * as animals from "./animals";
import * as objects from "./objects";
import * as animals2 from "./animals2";
import * as food from "./food";
import * as vehiclesLand from "./vehiclesLand";
import * as vehiclesMore from "./vehiclesMore";
import * as things from "./things";
import * as body from "./body";
import * as family from "./family";
import type { ArtComponent } from "./kit";

const pick = (m: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(m).filter(([, v]) => typeof v === "function")) as Record<string, ArtComponent>;

/** Illustration ids grouped by source file (used by the review gallery). */
export const ART_GROUPS: Record<string, Record<string, ArtComponent>> = {
  animals: pick(animals),
  objects: pick(objects),
  animals2: pick(animals2),
  food: pick(food),
  vehiclesLand: pick(vehiclesLand),
  vehiclesMore: pick(vehiclesMore),
  things: pick(things),
  body: pick(body),
  family: pick(family),
};

/** Every illustration by id. Content data refers to art by these ids. */
export const ART: Record<string, ArtComponent> = Object.assign({}, ...Object.values(ART_GROUPS));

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
