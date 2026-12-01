"use client";
// Family photos (portraits + album), kept privately in IndexedDB on this device.
// Nothing is ever uploaded. Photos are downscaled to save space.

import { idb } from "@/services/storage/idb";
import { createStore, useStore } from "@/utils/store";

export type Who = "zeke" | "mama" | "papa";
export interface AlbumPhoto {
  key: string;
  who: Who | "family";
  url: string; // object URL for display
}

const PORTRAIT = (w: Who) => `photo:portrait:${w}`;
const ALBUM_PREFIX = "photo:album:";

interface FamilyPhotos {
  portraits: Partial<Record<Who, string>>;
  album: AlbumPhoto[];
  loaded: boolean;
}
export const photosStore = createStore<FamilyPhotos>({ portraits: {}, album: [], loaded: false });
export const usePhotos = () => useStore(photosStore, undefined, { portraits: {}, album: [], loaded: false });

let loading: Promise<void> | null = null;
export function loadPhotos() {
  if (typeof window === "undefined") return Promise.resolve();
  loading ??= (async () => {
    const portraits: FamilyPhotos["portraits"] = {};
    const album: AlbumPhoto[] = [];
    try {
      for (const k of (await idb.keys("blobs")).map(String)) {
        if (k.startsWith("photo:portrait:")) {
          const b = await idb.get<Blob>("blobs", k);
          if (b) portraits[k.split(":")[2] as Who] = URL.createObjectURL(b);
        } else if (k.startsWith(ALBUM_PREFIX)) {
          const b = await idb.get<Blob>("blobs", k);
          if (b) album.push({ key: k, who: k.split(":")[2] as AlbumPhoto["who"], url: URL.createObjectURL(b) });
        }
      }
    } catch {
      /* storage unavailable: cartoons are used */
    }
    album.sort((a, b) => a.key.localeCompare(b.key));
    photosStore.set({ portraits, album, loaded: true });
  })();
  return loading;
}

/** Downscale an image file to max 1000px JPEG (strips location metadata too). */
export async function shrinkImage(file: Blob, max = 1000): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const s = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * s);
    c.height = Math.round(img.height * s);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    return await new Promise<Blob>((res) => c.toBlob((b) => res(b ?? file), "image/jpeg", 0.85));
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function setPortrait(who: Who, file: Blob) {
  const blob = await shrinkImage(file, 600);
  await idb.put("blobs", blob, PORTRAIT(who));
  const p = photosStore.get();
  if (p.portraits[who]) URL.revokeObjectURL(p.portraits[who]!);
  photosStore.set({ ...p, portraits: { ...p.portraits, [who]: URL.createObjectURL(blob) } });
}

export async function removePortrait(who: Who) {
  await idb.delete("blobs", PORTRAIT(who));
  const p = photosStore.get();
  const portraits = { ...p.portraits };
  if (portraits[who]) URL.revokeObjectURL(portraits[who]!);
  delete portraits[who];
  photosStore.set({ ...p, portraits });
}

export async function addAlbumPhoto(who: AlbumPhoto["who"], file: Blob) {
  const blob = await shrinkImage(file);
  const key = `${ALBUM_PREFIX}${who}:${Date.now()}`;
  await idb.put("blobs", blob, key);
  const p = photosStore.get();
  photosStore.set({ ...p, album: [...p.album, { key, who, url: URL.createObjectURL(blob) }] });
}

export async function removeAlbumPhoto(key: string) {
  await idb.delete("blobs", key);
  const p = photosStore.get();
  const ph = p.album.find((a) => a.key === key);
  if (ph) URL.revokeObjectURL(ph.url);
  photosStore.set({ ...p, album: p.album.filter((a) => a.key !== key) });
}
