"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FamilySettings } from "@/components/family/FamilySettings";
import { CATEGORIES } from "@/data/categories";
import { FAMILY } from "@/data/family";
import { DEFAULT_SETTINGS, resetSettings, updateSettings, useSettings } from "@/services/settings";
import { resetProgress } from "@/services/progress";
import { Dashboard } from "@/components/parents/Dashboard";
import { DataManager } from "@/components/parents/DataManager";
import { OfflineAndInstall } from "@/components/parents/OfflineAndInstall";
import { ParentGate } from "@/components/layout/ParentGate";
import { parentUnlocked, unlockParents, lockParents } from "@/services/parent-session";
import { useRouter } from "next/navigation";
import { useAudioUnlocked } from "@/services/audio/audio-manager";
import { BarChart3, Users, SlidersHorizontal, HardDrive, LogOut } from "lucide-react";
import { audio, say } from "@/services/audio/audio-manager";

const TABS = [
  { id: "progress", name: "Progress", icon: BarChart3 },
  { id: "family", name: "Family & voice", icon: Users },
  { id: "settings", name: "Settings", icon: SlidersHorizontal },
  { id: "data", name: "Data & backup", icon: HardDrive },
] as const;
type Tab = (typeof TABS)[number]["id"];

/**
 * Parent dashboard. Protected by the parent gate even when the URL is typed directly
 * (the unlock lasts for this browser tab until "Lock" or 30 minutes).
 */
export default function Parents() {
  const router = useRouter();
  const [ok, setOk] = useState<boolean | null>(null);
  const started = useAudioUnlocked();
  useEffect(() => setOk(parentUnlocked()), []);
  if (ok === null) return null;
  if (!ok)
    return (
      <ParentGate
        open={started}
        onClose={() => router.push("/")}
        onPass={() => {
          unlockParents();
          setOk(true);
        }}
      />
    );
  return <ParentArea onLock={() => { lockParents(); router.push("/"); }} />;
}

function ParentArea({ onLock }: { onLock: () => void }) {
  const s = useSettings();
  const [tab, setTab] = useState<Tab>("progress");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  useEffect(() => {
    const load = () => setVoices(audio.listVoices());
    load();
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.addEventListener?.("voiceschanged", load);
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.removeEventListener?.("voiceschanged", load);
    };
  }, []);

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 px-3 pb-10 sm:px-6">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-3xl font-bold">For Mama &amp; Papa</h1>
        <button type="button" onClick={onLock} className="flex h-12 shrink-0 items-center gap-1.5 rounded-xl bg-white px-3 font-bold shadow-pop-sm" aria-label="Lock the parent area">
          <LogOut className="h-5 w-5" /> Lock
        </button>
      </div>
      <p className="text-ink-soft">
        Everything here stays on this device. Nothing is sent anywhere. Learner: <b>{FAMILY.child.full}</b> (&ldquo;{FAMILY.child.nickname}&rdquo;).
      </p>

      <div className="sticky top-[4.5rem] z-10 -mx-1 flex gap-1.5 overflow-x-auto rounded-2xl bg-cream/90 p-1 backdrop-blur sm:top-20">
        <div className="flex shrink-0 gap-1.5" role="tablist" aria-label="Parent sections">
        {TABS.map(({ id, name, icon: I }) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`flex h-12 shrink-0 items-center gap-1.5 rounded-xl px-3 font-bold ${tab === id ? "bg-ink text-white" : "bg-white"}`}>
            <I className="h-5 w-5" /> {name}
          </button>
        ))}
        </div>
      </div>

      {tab === "progress" && (
        <Card title="Zeke's learning">
          <Dashboard />
        </Card>
      )}

      {tab === "settings" && (
      <>
      <Card title="Sound & voice">
        <Toggle label="Sound" on={s.soundOn} set={(v) => updateSettings({ soundOn: v })} />
        <Toggle label="Background music" on={s.musicOn} set={(v) => updateSettings({ musicOn: v })} />
        <Slider label="Master volume" value={s.masterVolume} set={(v) => updateSettings({ masterVolume: v })} />
        <Slider label="Voice volume" value={s.voiceVolume} set={(v) => updateSettings({ voiceVolume: v })} />
        <Slider label="Effects volume" value={s.sfxVolume} set={(v) => updateSettings({ sfxVolume: v })} />
        <Slider label="Music volume" value={s.musicVolume} set={(v) => updateSettings({ musicVolume: v })} />
        <Slider label="Speaking speed" value={s.speechRate} min={0.6} max={1.3} set={(v) => updateSettings({ speechRate: v })} />
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Voice</span>
          <select className="h-12 rounded-xl border-2 border-grape-soft bg-white px-3" value={s.voiceURI ?? ""} onChange={(e) => updateSettings({ voiceURI: e.target.value || null })}>
            <option value="">Automatic (best English voice)</option>
            {voices.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>
                {v.name} ({v.lang})
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="h-12 self-start rounded-xl bg-grape-deep px-5 font-bold text-white" onClick={() => void say(`Hello, Zeke! This is your Mama, ${FAMILY.mama.first}, and your Papa, ${FAMILY.papa.first}!`)}>
          Test voice
        </button>
      </Card>

      <Card title="Learning">
        <label className="flex flex-col gap-1">
          <span className="font-semibold">Difficulty</span>
          <select className="h-12 rounded-xl border-2 border-grape-soft bg-white px-3" value={s.difficulty} onChange={(e) => updateSettings({ difficulty: e.target.value as typeof s.difficulty })}>
            <option value="auto">Automatic (adapts to Zeke)</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>
        <Slider label={`Today's adventure steps: ${s.dailyAdventureSize}`} value={s.dailyAdventureSize} min={3} max={8} step={1} set={(v) => updateSettings({ dailyAdventureSize: v })} />
        <Slider label={`Break reminder: ${s.breakReminderMinutes ? `${s.breakReminderMinutes} min` : "off"}`} value={s.breakReminderMinutes} min={0} max={60} step={5} set={(v) => updateSettings({ breakReminderMinutes: v })} />
        <Toggle label="Calm mode (fewer animations)" on={s.calmMode} set={(v) => updateSettings({ calmMode: v })} />
        <fieldset className="flex flex-col gap-1">
          <legend className="font-semibold">Show these areas</legend>
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <label key={c.id} className="flex min-h-11 items-center gap-2">
                <input
                  type="checkbox"
                  className="h-5 w-5"
                  checked={!s.disabledCategories.includes(c.id)}
                  onChange={(e) => updateSettings({ disabledCategories: e.target.checked ? s.disabledCategories.filter((x) => x !== c.id) : [...s.disabledCategories, c.id] })}
                />
                {c.title}
                {!c.ready && <span className="text-xs text-ink-soft">(coming soon)</span>}
              </label>
            ))}
          </div>
        </fieldset>
      </Card>

      </>
      )}

      {tab === "family" && (
        <Card title="Family, names & voice">
          <FamilySettings />
        </Card>
      )}

      {tab === "data" && (
        <>
          <Card title="Offline & install">
            <OfflineAndInstall />
          </Card>
          <Card title="Backup, recordings & artwork">
            <DataManager />
          </Card>
      <Card title="About">
        <p className="text-ink-soft">Illustrations, music and Leo are original. Real animal and vehicle sounds come from Wikimedia Commons.</p>
        <Link href="/parents/credits/" className="self-start rounded-xl bg-cream px-4 py-3 font-bold shadow-pop-sm">
          Sound credits
        </Link>
      </Card>

      <Card title="Reset">
        <div className="flex flex-wrap gap-3">
          <button type="button" className="h-12 rounded-xl bg-white px-4 font-bold shadow-pop-sm" onClick={() => confirm("Reset all settings to defaults?") && resetSettings()}>
            Reset settings
          </button>
          <button type="button" className="h-12 rounded-xl bg-coral-deep px-4 font-bold text-white shadow-pop-sm" onClick={() => confirm("Erase all of Zeke's stars and progress on this device?") && void resetProgress()}>
            Reset progress
          </button>
        </div>
        <p className="text-sm text-ink-soft">Defaults: speech speed {DEFAULT_SETTINGS.speechRate}, break reminder {DEFAULT_SETTINGS.breakReminderMinutes} min.</p>
      </Card>
        </>
      )}
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="selectable flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-pop-sm sm:p-6">
      <h2 className="text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-cream p-3 text-center">
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-sm text-ink-soft">{label}</div>
    </div>
  );
}
function Toggle({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <label className="flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-xl px-1 hover:bg-cream">
      <span className="font-semibold">{label}</span>
      <input type="checkbox" role="switch" className="h-7 w-7 shrink-0 accent-grape" checked={on} onChange={(e) => set(e.target.checked)} />
    </label>
  );
}
function Slider({ label, value, set, min = 0, max = 1, step = 0.05 }: { label: string; value: number; set: (v: number) => void; min?: number; max?: number; step?: number }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="font-semibold">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="h-8 accent-grape" />
    </label>
  );
}
