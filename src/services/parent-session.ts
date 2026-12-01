"use client";
// Remembers that a grown-up passed the parent gate, for this browser tab only,
// for 30 minutes. Typing /parents/ directly still shows the gate.
const KEY = "zeke.parentUntil";
const TTL = 30 * 60_000;

export function parentUnlocked(): boolean {
  try {
    return Number(sessionStorage.getItem(KEY) ?? 0) > Date.now();
  } catch {
    return false;
  }
}
export function unlockParents() {
  try {
    sessionStorage.setItem(KEY, String(Date.now() + TTL));
  } catch {
    /* ignore */
  }
}
export function lockParents() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
