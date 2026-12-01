"use client";
// Universal drag-and-drop built on Pointer Events (mouse, touch, pen), plus
// tap-to-select → tap-to-place and keyboard (Enter/Space to pick, Enter on a
// target to drop) — no HTML5 drag API, which doesn't work on touch.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as RPointerEvent,
  type ReactNode,
} from "react";
import { sfx } from "@/services/audio/audio-manager";

interface DndState {
  selected: string | null; // tap-selected item id
  dragging: string | null;
  over: string | null;
}

interface DndApi extends DndState {
  select(id: string | null): void;
  registerZone(id: string, el: HTMLElement | null): void;
  /** Called when an item is released on a zone (or tapped into one). Return true if accepted. */
  tryDrop(itemId: string, zoneId: string): boolean;
  beginDrag(id: string): void;
  moveDrag(x: number, y: number): void;
  endDrag(x: number, y: number): string | null;
}

const Ctx = createContext<DndApi | null>(null);

export function DndProvider({ children, onDrop }: { children: ReactNode; onDrop: (itemId: string, zoneId: string) => boolean }) {
  const zones = useRef(new Map<string, HTMLElement>());
  const [state, setState] = useState<DndState>({ selected: null, dragging: null, over: null });
  const onDropRef = useRef(onDrop);
  onDropRef.current = onDrop;

  const zoneAt = useCallback((x: number, y: number) => {
    for (const [id, el] of zones.current) {
      const r = el.getBoundingClientRect();
      // generous hit area for little fingers
      const pad = 16;
      if (x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad) return id;
    }
    return null;
  }, []);

  const api = useMemo<DndApi>(
    () => ({
      ...state,
      select: (id) => setState((s) => ({ ...s, selected: id })),
      registerZone: (id, el) => {
        if (el) zones.current.set(id, el);
        else zones.current.delete(id);
      },
      tryDrop: (itemId, zoneId) => {
        const ok = onDropRef.current(itemId, zoneId);
        setState({ selected: null, dragging: null, over: null });
        return ok;
      },
      beginDrag: (id) => setState((s) => ({ ...s, dragging: id, selected: null })),
      moveDrag: (x, y) => {
        const z = zoneAt(x, y);
        setState((s) => (s.over === z ? s : { ...s, over: z }));
      },
      endDrag: (x, y) => {
        const z = zoneAt(x, y);
        setState((s) => ({ ...s, dragging: null, over: null }));
        return z;
      },
    }),
    [state, zoneAt],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export const useDnd = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useDnd outside DndProvider");
  return c;
};

/** A draggable piece. Drag it, or tap it then tap a target. */
export function Draggable({
  id,
  children,
  className = "",
  disabled,
  label,
  style,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  label: string;
  style?: CSSProperties;
}) {
  const dnd = useDnd();
  const ref = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number; px: number; py: number; moved: boolean } | null>(null);
  const [offset, setOffset] = useState<{ x: number; y: number } | null>(null);
  const [returning, setReturning] = useState(false);

  const onPointerDown = (e: RPointerEvent) => {
    if (disabled || e.button > 0) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, px: e.clientX, py: e.clientY, moved: false };
    setReturning(false);
  };
  const onPointerMove = (e: RPointerEvent) => {
    const s = start.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!s.moved && Math.hypot(dx, dy) > 8) {
      s.moved = true;
      dnd.beginDrag(id);
      sfx("pick");
    }
    if (s.moved) {
      setOffset({ x: dx, y: dy });
      dnd.moveDrag(e.clientX, e.clientY);
    }
  };
  const onPointerUp = (e: RPointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    if (!s.moved) {
      // tap → select / deselect
      sfx("pick");
      dnd.select(dnd.selected === id ? null : id);
      return;
    }
    const zone = dnd.endDrag(e.clientX, e.clientY);
    const ok = zone ? dnd.tryDrop(id, zone) : false;
    if (!ok) {
      setReturning(true);
      setOffset(null);
    } else setOffset(null);
  };
  const onPointerCancel = () => {
    start.current = null;
    dnd.endDrag(-1, -1);
    setReturning(true);
    setOffset(null);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      sfx("pick");
      dnd.select(dnd.selected === id ? null : id);
    } else if (e.key === "Escape") dnd.select(null);
  };

  const selected = dnd.selected === id;
  const dragging = dnd.dragging === id;
  return (
    <div
      ref={ref}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-pressed={selected}
      aria-disabled={disabled}
      data-draggable={id}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onKeyDown={onKeyDown}
      className={`play-surface relative cursor-grab select-none outline-none active:cursor-grabbing ${selected ? "ring-[6px] ring-sun ring-offset-2 ring-offset-transparent" : ""} ${className}`}
      style={{
        ...style,
        transform: offset ? `translate(${offset.x}px, ${offset.y}px) scale(1.08)` : undefined,
        transition: offset ? "none" : returning ? "transform 0.35s cubic-bezier(.34,1.56,.64,1)" : undefined,
        zIndex: dragging ? 40 : selected ? 5 : undefined,
        boxShadow: dragging ? "0 20px 30px -10px rgb(58 46 79 / 0.4)" : undefined,
        opacity: disabled ? 0.35 : 1,
      }}
    >
      {children}
    </div>
  );
}

/** A target area. Tapping it while an item is selected drops the item here. */
export function DropZone({
  id,
  children,
  className = "",
  label,
  style,
  activeClass = "ring-[6px] ring-mint scale-[1.03]",
}: {
  id: string;
  children?: ReactNode;
  className?: string;
  label: string;
  style?: CSSProperties;
  activeClass?: string;
}) {
  const dnd = useDnd();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    dnd.registerZone(id, ref.current);
    return () => dnd.registerZone(id, null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  const place = () => {
    if (dnd.selected) dnd.tryDrop(dnd.selected, id);
  };
  const hot = dnd.over === id || (!!dnd.selected && false);
  const waiting = !!dnd.selected;
  return (
    <div
      ref={ref}
      role="button"
      tabIndex={waiting ? 0 : -1}
      aria-label={label}
      data-dropzone={id}
      onClick={place}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          place();
        }
      }}
      className={`transition-transform duration-150 ${hot ? activeClass : ""} ${waiting ? "cursor-pointer animate-[bob_1.6s_ease-in-out_infinite]" : ""} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
