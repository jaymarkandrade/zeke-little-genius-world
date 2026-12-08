"use client";
// Offline readiness. Only claims "ready offline" after checking that every file
// in /precache.json is actually present in the service-worker cache.

export interface OfflineStatus {
  supported: boolean;
  active: boolean; // a service worker controls this page
  cached: number;
  total: number;
  missing: string[];
  ready: boolean;
}

async function cacheName(): Promise<string | null> {
  if (typeof caches === "undefined") return null;
  const names = (await caches.keys()).filter((k) => k.startsWith("zeke-"));
  return names.sort().pop() ?? null;
}

async function manifest(): Promise<string[]> {
  // prefer the cached copy so this also works offline
  const name = await cacheName();
  if (name) {
    const hit = await (await caches.open(name)).match(asset("/precache.json"));
    if (hit) return hit.json();
  }
  const r = await fetch(asset("/precache.json"), { cache: "no-store" });
  return r.ok ? r.json() : [];
}

export async function checkOffline(): Promise<OfflineStatus> {
  const supported = typeof navigator !== "undefined" && "serviceWorker" in navigator && typeof caches !== "undefined";
  if (!supported) return { supported, active: false, cached: 0, total: 0, missing: [], ready: false };
  const active = !!navigator.serviceWorker.controller;
  // Development server: no service worker, no precache list.
  if (process.env.NODE_ENV !== "production") return { supported, active, cached: 0, total: 0, missing: [], ready: false };
  let files: string[] = [];
  try {
    files = await manifest();
  } catch {
    /* offline and nothing cached */
  }
  const name = await cacheName();
  const missing: string[] = [];
  if (name) {
    const c = await caches.open(name);
    const keys = new Set((await c.keys()).map((r) => new URL(r.url).pathname));
    for (const f of files) if (!keys.has(f)) missing.push(f);
  } else missing.push(...files);
  const total = files.length;
  return { supported, active, cached: total - missing.length, total, missing, ready: total > 0 && missing.length === 0 };
}

/** Download anything not cached yet (e.g. after an interrupted first visit). */
export async function downloadEverything(onProgress?: (done: number, total: number) => void): Promise<OfflineStatus> {
  if ("serviceWorker" in navigator) {
    try {
      await navigator.serviceWorker.register(asset("/sw.js"));
      await navigator.serviceWorker.ready;
    } catch {
      /* fall through: we can still fill the cache directly */
    }
  }
  let st = await checkOffline();
  const name = (await cacheName()) ?? "zeke-manual";
  const c = await caches.open(name);
  let done = st.cached;
  for (let i = 0; i < st.missing.length; i += 10) {
    await Promise.all(
      st.missing.slice(i, i + 10).map((f) =>
        c
          .add(new Request(f, { cache: "reload" }))
          .catch(() => {})
          .finally(() => onProgress?.(++done, st.total)),
      ),
    );
  }
  st = await checkOffline();
  return st;
}
import { asset } from "@/utils/base";
