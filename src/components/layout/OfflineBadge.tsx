"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, WifiOff } from "lucide-react";
import { checkOffline } from "@/services/offline";

/** Quiet indicator: shows "Works offline" only once every file is really cached,
 *  and "Offline" when the device has no connection. */
export function OfflineBadge() {
  const [ready, setReady] = useState(false);
  const [online, setOnline] = useState(true);
  useEffect(() => {
    let alive = true;
    const check = () => void checkOffline().then((s) => alive && setReady(s.ready));
    check();
    const t = setInterval(check, 20_000);
    const on = () => setOnline(navigator.onLine);
    on();
    window.addEventListener("online", on);
    window.addEventListener("offline", on);
    return () => {
      alive = false;
      clearInterval(t);
      window.removeEventListener("online", on);
      window.removeEventListener("offline", on);
    };
  }, []);
  if (!ready && online) return null;
  return (
    <p className="flex items-center justify-center gap-1.5 text-sm font-semibold text-ink-soft" data-testid="offline-badge">
      {online ? <CheckCircle2 className="h-4 w-4 text-mint-deep" /> : <WifiOff className="h-4 w-4" />}
      {online ? "Saved on this device — works offline" : ready ? "You're offline — everything still works!" : "You're offline"}
    </p>
  );
}
