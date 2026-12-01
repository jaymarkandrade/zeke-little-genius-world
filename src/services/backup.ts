"use client";
// Local backup / restore of everything the app stores: settings, spoken names,
// progress, activity log, photos, recordings, saved artwork. Produces a single
// JSON file the parent saves wherever they like. Nothing is sent anywhere.

import { idb } from "@/services/storage/idb";
import { settingsStore, DEFAULT_SETTINGS } from "@/services/settings";
import { progressStore, EMPTY_PROGRESS, type Progress, type LogEvent } from "@/services/progress";
import { spokenStore, DEFAULT_SPOKEN } from "@/services/names";

interface BackupFile {
  app: "zekes-little-genius-world";
  version: 1;
  savedAt: string;
  settings: unknown;
  spoken: unknown;
  progress: Progress;
  events: LogEvent[];
  blobs: { key: string; type: string; data: string }[];
}

const toB64 = (b: Blob) =>
  new Promise<string>((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result).split(",")[1] ?? "");
    r.onerror = rej;
    r.readAsDataURL(b);
  });
const fromB64 = (s: string, type: string) => {
  const bin = atob(s);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return new Blob([u], { type });
};

export async function makeBackup(): Promise<Blob> {
  const blobs: BackupFile["blobs"] = [];
  for (const k of await idb.keys("blobs").catch(() => [])) {
    const b = await idb.get<Blob>("blobs", k);
    if (b) blobs.push({ key: String(k), type: b.type, data: await toB64(b) });
  }
  const file: BackupFile = {
    app: "zekes-little-genius-world",
    version: 1,
    savedAt: new Date().toISOString(),
    settings: settingsStore.get(),
    spoken: spokenStore.get(),
    progress: progressStore.get(),
    events: await idb.all<LogEvent>("events").catch(() => []),
    blobs,
  };
  return new Blob([JSON.stringify(file)], { type: "application/json" });
}

export async function downloadBackup() {
  const blob = await makeBackup();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `zeke-world-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}

/** Restore replaces everything currently stored on this device. */
export async function restoreBackup(file: Blob): Promise<{ ok: true } | { ok: false; error: string }> {
  let data: BackupFile;
  try {
    data = JSON.parse(await file.text());
  } catch {
    return { ok: false, error: "That file is not a backup from this app." };
  }
  if (data?.app !== "zekes-little-genius-world" || data.version !== 1) return { ok: false, error: "That file is not a backup from this app." };
  await idb.clear("blobs").catch(() => {});
  await idb.clear("events").catch(() => {});
  for (const b of data.blobs ?? []) await idb.put("blobs", fromB64(b.data, b.type), b.key);
  for (const e of data.events ?? []) await idb.put("events", e);
  const progress = { ...EMPTY_PROGRESS, ...(data.progress ?? {}) };
  await idb.put("kv", progress, "progress");
  progressStore.set(progress);
  settingsStore.set({ ...DEFAULT_SETTINGS, ...(data.settings as object) });
  spokenStore.set({ ...DEFAULT_SPOKEN, ...(data.spoken as object) });
  try {
    localStorage.setItem("zeke.spokenNames.v1", JSON.stringify(spokenStore.get()));
  } catch {
    /* ignore */
  }
  return { ok: true };
}

/** Erase photos, recordings and artwork (keeps progress and settings). */
export async function clearMedia(prefix: "photo:" | "rec:" | "art:") {
  for (const k of await idb.keys("blobs").catch(() => [])) if (String(k).startsWith(prefix)) await idb.delete("blobs", k);
}

/** Approximate storage used on this device. */
export async function storageEstimate(): Promise<{ used: number; quota: number } | null> {
  try {
    const e = await navigator.storage?.estimate?.();
    return e ? { used: e.usage ?? 0, quota: e.quota ?? 0 } : null;
  } catch {
    return null;
  }
}
