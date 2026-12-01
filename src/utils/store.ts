import { useSyncExternalStore } from "react";

/** Minimal observable store usable from React via useSyncExternalStore. */
export function createStore<T>(initial: T) {
  let state = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => state,
    set(next: T | ((prev: T) => T)) {
      state = typeof next === "function" ? (next as (p: T) => T)(state) : next;
      listeners.forEach((l) => l());
    },
    subscribe(l: () => void) {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
}

export type Store<T> = ReturnType<typeof createStore<T>>;

export function useStore<T, S = T>(store: Store<T>, select?: (s: T) => S, serverValue?: T): S {
  const sel = select ?? ((s: T) => s as unknown as S);
  return useSyncExternalStore(
    store.subscribe,
    () => sel(store.get()),
    () => sel(serverValue ?? store.get()),
  );
}

export const shuffle = <T,>(arr: readonly T[]): T[] => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];

/** n random distinct items from arr, always including `must` if given. */
export function sample<T>(arr: readonly T[], n: number, must?: T): T[] {
  const pool = shuffle(arr.filter((x) => x !== must));
  const out = pool.slice(0, must !== undefined ? n - 1 : n);
  if (must !== undefined) out.push(must);
  return shuffle(out);
}

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
