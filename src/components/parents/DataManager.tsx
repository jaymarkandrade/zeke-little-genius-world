"use client";
import { useEffect, useRef, useState } from "react";
import { Download, Upload, Trash2, Play } from "lucide-react";
import { clearMedia, downloadBackup, restoreBackup, storageEstimate } from "@/services/backup";
import { deleteRecording, getRecording, listRecordings } from "@/services/audio/recordings";
import { idb } from "@/services/storage/idb";

/** Backup/restore, saved artwork, recordings list, storage used. */
export function DataManager() {
  const [msg, setMsg] = useState("");
  const [est, setEst] = useState<{ used: number; quota: number } | null>(null);
  const [recs, setRecs] = useState<string[]>([]);
  const [art, setArt] = useState<{ key: string; url: string }[]>([]);
  const file = useRef<HTMLInputElement>(null);

  const refresh = async () => {
    setEst(await storageEstimate());
    setRecs(await listRecordings());
    const keys = (await idb.keys("blobs").catch(() => [])).map(String).filter((k) => k.startsWith("art:"));
    const items: { key: string; url: string }[] = [];
    for (const k of keys) {
      const b = await idb.get<Blob>("blobs", k);
      if (b) items.push({ key: k, url: URL.createObjectURL(b) });
    }
    setArt((old) => {
      old.forEach((o) => URL.revokeObjectURL(o.url));
      return items;
    });
  };
  useEffect(() => {
    void refresh();
  }, []);

  const playRec = async (k: string) => {
    const b = await getRecording(k);
    if (!b) return;
    const a = new Audio(URL.createObjectURL(b));
    void a.play();
  };
  const mb = (n: number) => `${(n / 1024 / 1024).toFixed(1)} MB`;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => void downloadBackup().then(() => setMsg("Backup saved to your downloads."))} className="flex h-12 items-center gap-2 rounded-xl bg-grape-deep px-4 font-bold text-white" data-testid="backup">
          <Download className="h-5 w-5" /> Save a backup
        </button>
        <button type="button" onClick={() => file.current?.click()} className="flex h-12 items-center gap-2 rounded-xl bg-white px-4 font-bold shadow-pop-sm">
          <Upload className="h-5 w-5" /> Restore from backup
        </button>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          data-testid="restore-input"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            if (!confirm("Restoring replaces Zeke's progress, photos and recordings on this device with the backup. Continue?")) return;
            const r = await restoreBackup(f);
            setMsg(r.ok ? "Backup restored." : r.error);
            void refresh();
          }}
        />
        {est && <span className="text-sm text-ink-soft">Using {mb(est.used)} on this device</span>}
      </div>
      {msg && <p className="rounded-xl bg-mint-soft px-3 py-2 text-sm font-semibold" role="status">{msg}</p>}
      <p className="text-sm text-ink-soft">The backup is one file containing progress, settings, photos and recordings. Keep it somewhere private; use it to move Zeke&apos;s world to a new device.</p>

      <div>
        <h3 className="mb-1 font-bold">Voice recordings ({recs.length})</h3>
        {recs.length ? (
          <ul className="flex flex-col gap-1.5">
            {recs.map((k) => (
              <li key={k} className="flex items-center justify-between gap-2 rounded-xl bg-cream px-3 py-1.5 text-sm">
                <span className="truncate">{k.replace(/-[a-z0-9]+$/, "").replace(/-/g, " ")}</span>
                <span className="flex gap-1">
                  <button type="button" aria-label="Play recording" onClick={() => void playRec(k)} className="grid h-10 w-10 place-items-center rounded-lg bg-white">
                    <Play className="h-4 w-4" />
                  </button>
                  <button type="button" aria-label="Delete recording" onClick={() => void deleteRecording(k).then(refresh)} className="grid h-10 w-10 place-items-center rounded-lg bg-white">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-ink-soft">None yet. Record names in “Family, names &amp; voice”.</p>
        )}
      </div>

      <div>
        <h3 className="mb-1 font-bold">Saved artwork ({art.length})</h3>
        {art.length ? (
          <>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {art.map((a) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={a.key} src={a.url} alt="Zeke's artwork" className="aspect-square w-full rounded-xl border border-ink/10 object-cover" />
              ))}
            </div>
            <button type="button" onClick={() => confirm("Delete all saved artwork?") && void clearMedia("art:").then(refresh)} className="mt-2 h-10 rounded-xl bg-white px-3 text-sm font-bold shadow-pop-sm">
              Delete all artwork
            </button>
          </>
        ) : (
          <p className="text-sm text-ink-soft">Pictures Zeke saves in the coloring games appear here.</p>
        )}
      </div>
    </div>
  );
}
