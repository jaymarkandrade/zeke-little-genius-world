"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, CloudDownload, WifiOff, Smartphone, Tablet, Monitor } from "lucide-react";
import { checkOffline, downloadEverything, type OfflineStatus } from "@/services/offline";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}

/** Shows real offline readiness, lets a parent fill the cache, and explains installing as an app. */
export function OfflineAndInstall() {
  const [st, setSt] = useState<OfflineStatus | null>(null);
  const [busy, setBusy] = useState<[number, number] | null>(null);
  const [installEvt, setInstallEvt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    void checkOffline().then(setSt);
    setOnline(navigator.onLine);
    const on = () => setOnline(navigator.onLine);
    window.addEventListener("online", on);
    window.addEventListener("offline", on);
    const bip = (e: Event) => {
      e.preventDefault();
      setInstallEvt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", bip);
    setInstalled(window.matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", on);
      window.removeEventListener("beforeinstallprompt", bip);
    };
  }, []);

  const download = async () => {
    setBusy([st?.cached ?? 0, st?.total ?? 0]);
    const r = await downloadEverything((d, t) => setBusy([d, t]));
    setSt(r);
    setBusy(null);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl bg-cream p-3" data-testid="offline-status">
        <div className="flex flex-wrap items-center gap-3">
          {st?.ready ? <CheckCircle2 className="h-8 w-8 text-mint-deep" /> : <CloudDownload className="h-8 w-8 text-grape-deep" />}
          <div className="flex-1">
            <div className="text-lg font-bold">{!st ? "Checking…" : !st.supported ? "This browser can't save the app for offline use." : st.ready ? "Ready to play offline" : st.total === 0 ? "Offline saving works in the installed or published app" : "Not fully saved for offline yet"}</div>
            {st?.supported && st.total > 0 && (
              <div className="text-sm text-ink-soft">
                {st.cached} of {st.total} files saved on this device{!online && " · you are offline now"}
              </div>
            )}
          </div>
          {st?.supported && !st.ready && st.total > 0 && (
            <button type="button" disabled={!!busy || !online} onClick={() => void download()} className="flex h-12 items-center gap-2 rounded-xl bg-grape-deep px-4 font-bold text-white disabled:opacity-50" data-testid="download-all">
              <CloudDownload className="h-5 w-5" /> {busy ? `Saving ${busy[0]} of ${busy[1]}…` : "Download everything"}
            </button>
          )}
        </div>
        {busy && (
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white" role="progressbar" aria-valuenow={busy[0]} aria-valuemax={busy[1]} aria-label="Saving for offline">
            <div className="h-full rounded-full bg-grape transition-[width]" style={{ width: `${(busy[0] / Math.max(1, busy[1])) * 100}%` }} />
          </div>
        )}
        {!online && !st?.ready && (
          <p className="mt-2 flex items-center gap-2 text-sm text-coral-deep">
            <WifiOff className="h-4 w-4" /> Connect to the internet once to finish saving.
          </p>
        )}
      </div>

      <div>
        <h3 className="mb-2 text-lg font-bold">Install as an app</h3>
        {installed ? (
          <p className="rounded-2xl bg-mint-soft p-3 font-semibold">It&apos;s installed! Zeke can open it from the home screen.</p>
        ) : installEvt ? (
          <button
            type="button"
            onClick={async () => {
              await installEvt.prompt();
              const c = await installEvt.userChoice;
              if (c.outcome === "accepted") setInstalled(true);
              setInstallEvt(null);
            }}
            className="mb-3 h-12 rounded-xl bg-mint-deep px-5 font-bold text-white"
          >
            Install Zeke&apos;s World on this device
          </button>
        ) : null}
        <div className="grid gap-3 md:grid-cols-3">
          <Guide icon={<Smartphone className="h-6 w-6" />} title="Android phone or tablet" steps={["Open the app in Chrome.", "Tap the ⋮ menu (top right).", "Tap “Install app” or “Add to Home screen”."]} />
          <Guide icon={<Tablet className="h-6 w-6" />} title="iPad or iPhone" steps={["Open the app in Safari.", "Tap the Share button (square with an arrow).", "Tap “Add to Home Screen”, then “Add”."]} />
          <Guide icon={<Monitor className="h-6 w-6" />} title="Windows or Mac" steps={["Open the app in Edge or Chrome.", "Click the install icon at the right of the address bar.", "Click “Install”."]} />
        </div>
        <p className="mt-2 text-sm text-ink-soft">Installing needs the app to be served over https (for example on Vercel). On this computer, http://localhost also works.</p>
      </div>
    </div>
  );
}

function Guide({ icon, title, steps }: { icon: React.ReactNode; title: string; steps: string[] }) {
  return (
    <div className="rounded-2xl bg-cream p-3">
      <div className="mb-1 flex items-center gap-2 font-bold">
        {icon} {title}
      </div>
      <ol className="list-decimal pl-5 text-sm">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </div>
  );
}
