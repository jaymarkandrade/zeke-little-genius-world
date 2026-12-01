"use client";
// Parent-recorded pronunciations, stored privately in IndexedDB.
// Keyed by speechKey(text) so a recording replaces that exact phrase everywhere.
import { idb } from "@/services/storage/idb";

const PREFIX = "rec:";
let cache: Set<string> | null = null;

async function keys(): Promise<Set<string>> {
  if (cache) return cache;
  try {
    const all = await idb.keys("blobs");
    cache = new Set(all.map(String).filter((k) => k.startsWith(PREFIX)).map((k) => k.slice(PREFIX.length)));
  } catch {
    cache = new Set();
  }
  return cache;
}

export async function getRecording(key: string): Promise<Blob | undefined> {
  const k = await keys();
  if (!k.has(key)) return undefined;
  return idb.get<Blob>("blobs", PREFIX + key);
}

export async function saveRecording(key: string, blob: Blob) {
  await idb.put("blobs", blob, PREFIX + key);
  (await keys()).add(key);
}

export async function deleteRecording(key: string) {
  await idb.delete("blobs", PREFIX + key);
  (await keys()).delete(key);
}

export async function listRecordings(): Promise<string[]> {
  return [...(await keys())];
}
