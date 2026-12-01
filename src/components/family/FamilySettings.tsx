"use client";
import { useEffect, useRef, useState } from "react";
import { Camera, Trash2, ImagePlus } from "lucide-react";
import { FAMILY } from "@/data/family";
import { Portrait } from "./Portrait";
import { Recorder } from "./Recorder";
import { addAlbumPhoto, loadPhotos, removeAlbumPhoto, removePortrait, setPortrait, usePhotos, type Who } from "@/services/family";
import { DEFAULT_SPOKEN, setSpoken, useSpoken, type SpokenNames } from "@/services/names";
import { say } from "@/services/audio/audio-manager";

const WHO: { id: Who; label: string; full: string }[] = [
  { id: "zeke", label: "Zeke", full: FAMILY.child.full },
  { id: "mama", label: "Mama", full: FAMILY.mama.full },
  { id: "papa", label: "Papa", full: FAMILY.papa.full },
];

/** Parent-only: family photos, how names are pronounced, and voice recordings. */
export function FamilySettings() {
  const { portraits, album } = usePhotos();
  useEffect(() => void loadPhotos(), []);
  const sp = useSpoken();
  const [albumWho, setAlbumWho] = useState<Who | "family">("family");
  const albumInput = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3 className="mb-2 text-lg font-bold">Family pictures</h3>
        <p className="mb-2 text-sm text-ink-soft">Replace the cartoons with real photos. Photos are resized and saved only on this device.</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {WHO.map((w) => (
            <div key={w.id} className="flex flex-col items-center gap-2 rounded-2xl bg-cream p-3">
              <Portrait who={w.id} className="h-24 w-24" />
              <div className="text-center font-bold">
                {w.label}
                <div className="text-xs font-semibold text-ink-soft">{w.full}</div>
              </div>
              <label className="flex h-11 cursor-pointer items-center gap-1 rounded-xl bg-grape-deep px-3 font-bold text-white">
                <Camera className="h-4 w-4" /> {portraits[w.id] ? "Change photo" : "Add photo"}
                <input type="file" accept="image/*" className="sr-only" data-testid={`portrait-${w.id}`} onChange={(e) => e.target.files?.[0] && void setPortrait(w.id, e.target.files[0])} />
              </label>
              {portraits[w.id] && (
                <button type="button" onClick={() => void removePortrait(w.id)} className="flex h-11 items-center gap-1 rounded-xl bg-white px-3 font-bold">
                  <Trash2 className="h-4 w-4" /> Use cartoon
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-lg font-bold">Family album</h3>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <select className="h-11 rounded-xl border-2 border-grape-soft bg-white px-2" value={albumWho} onChange={(e) => setAlbumWho(e.target.value as Who | "family")} aria-label="Who is in the photo">
            <option value="family">Whole family</option>
            <option value="zeke">Zeke</option>
            <option value="mama">Mama</option>
            <option value="papa">Papa</option>
          </select>
          <button type="button" onClick={() => albumInput.current?.click()} className="flex h-11 items-center gap-1 rounded-xl bg-grape-deep px-3 font-bold text-white">
            <ImagePlus className="h-4 w-4" /> Add photos
          </button>
          <input ref={albumInput} type="file" accept="image/*" multiple className="sr-only" data-testid="album-input" onChange={async (e) => { for (const f of Array.from(e.target.files ?? [])) await addAlbumPhoto(albumWho, f); e.target.value = ""; }} />
          <span className="text-sm text-ink-soft">{album.length} photo{album.length === 1 ? "" : "s"}</span>
        </div>
        {album.length > 0 && (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {album.map((a) => (
              <div key={a.key} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.url} alt={a.who} className="aspect-square w-full rounded-xl object-cover" />
                <button type="button" onClick={() => void removeAlbumPhoto(a.key)} aria-label="Delete photo" className="absolute right-1 top-1 grid h-9 w-9 place-items-center rounded-full bg-white/90">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="mb-1 text-lg font-bold">How names are said</h3>
        <p className="mb-2 text-sm text-ink-soft">The written names never change. If the computer voice says a name wrongly, type how it should sound (for example &ldquo;Zeek&rdquo;) and press Test.</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              ["zeke", "Zeke"],
              ["akio", "Akio"],
              ["yzekiel", "Yzekiel"],
              ["andrade", "Andrade"],
              ["charmaine", "Charmaine"],
              ["jayMark", "Jay Mark"],
            ] as [keyof SpokenNames, string][]
          ).map(([k, label]) => (
            <div key={k} className="flex min-w-0 flex-wrap items-center gap-2 rounded-2xl bg-cream p-2">
              <label htmlFor={`say-${k}`} className="w-full font-semibold xs:w-24 xs:shrink-0">{label}</label>
              <input id={`say-${k}`} value={sp[k]} onChange={(e) => setSpoken({ [k]: e.target.value || DEFAULT_SPOKEN[k] })} className="h-11 w-0 min-w-0 flex-1 rounded-xl border-2 border-grape-soft bg-white px-2" />
              <button type="button" onClick={() => void say(sp[k])} className="h-11 shrink-0 rounded-xl bg-white px-3 font-bold">
                Test
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-1 text-lg font-bold">Record your own voice</h3>
        <p className="mb-2 text-sm text-ink-soft">Your recording replaces the computer voice for that exact line, everywhere in the app. Recordings stay on this device.</p>
        <div className="flex flex-col gap-2">
          <Recorder phrase={sp.zeke} label="Zeke (his name)" />
          <Recorder phrase={sp.akio} label="Akio" />
          <Recorder phrase={sp.yzekiel} label="Yzekiel" />
          <Recorder phrase={sp.andrade} label="Andrade" />
          <Recorder phrase={`Hello, ${sp.zeke}!`} label="“Hello, Zeke!”" />
          <Recorder phrase={`That's you, ${sp.zeke}!`} label="“That's you, Zeke!”" />
          <Recorder phrase={`This is your Mama, ${sp.charmaine}!`} label="“This is your Mama, Charmaine!”" />
          <Recorder phrase={`This is your Papa, ${sp.jayMark}!`} label="“This is your Papa, Jay Mark!”" />
          <Recorder phrase={`Mama loves you very much, ${sp.zeke}!`} label="“Mama loves you very much!”" />
          <Recorder phrase={`Papa loves you very much, ${sp.zeke}!`} label="“Papa loves you very much!”" />
        </div>
      </div>
    </div>
  );
}
