"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, Home, Music, Music2, Volume2, VolumeX, Trophy, Map, Lock } from "lucide-react";
import { IconButton } from "@/components/ui/Button";
import { updateSettings, useSettings } from "@/services/settings";
import { useProgress } from "@/services/progress";
import { audio } from "@/services/audio/audio-manager";
import { useState } from "react";
import { ParentGate } from "./ParentGate";
import { unlockParents } from "@/services/parent-session";

function StarCount() {
  const stars = useProgress((p) => p.stars);
  return (
    <Link href="/rewards/" className="flex h-12 items-center gap-1.5 rounded-full bg-white pl-1.5 pr-4 text-xl font-bold shadow-pop-sm sm:h-14" aria-label={`${stars} stars. Open my rewards`}>
      <svg viewBox="0 0 100 100" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden>
        <path d="M50 6 L61 37 L94 38 L68 58 L77 90 L50 71 L23 90 L32 58 L6 38 L39 37 Z" fill="#ffc727" stroke="#3a2e4f" strokeWidth="6" strokeLinejoin="round" />
      </svg>
      <span data-testid="star-count">{stars}</span>
    </Link>
  );
}

export function SoundToggles({ className = "" }: { className?: string }) {
  const soundOn = useSettings((s) => s.soundOn);
  const musicOn = useSettings((s) => s.musicOn);
  return (
    <div className={`flex gap-2 ${className}`}>
      <IconButton
        label={soundOn ? "Sound on. Tap to mute" : "Sound off. Tap to turn on"}
        pressed={soundOn}
        tone={soundOn ? "white" : "coral"}
        onClick={() => {
          if (soundOn) audio.stopSpeech();
          updateSettings({ soundOn: !soundOn });
        }}
      >
        {soundOn ? <Volume2 className="h-6 w-6" /> : <VolumeX className="h-6 w-6" />}
      </IconButton>
      <IconButton label={musicOn ? "Music on. Tap to stop" : "Music off. Tap to play"} pressed={musicOn} tone={musicOn ? "grape" : "white"} onClick={() => updateSettings({ musicOn: !musicOn })}>
        {musicOn ? <Music className="h-6 w-6" /> : <Music2 className="h-6 w-6 opacity-50" />}
      </IconButton>
    </div>
  );
}

/** Top bar: back/home on the left, stars + sound on the right.
 *  On mobile the main navigation moves to the bottom bar. */
export function TopBar() {
  const path = usePathname();
  const router = useRouter();
  const isHome = path === "/";
  const [gate, setGate] = useState(false);
  const back = () => {
    const parts = path.split("/").filter(Boolean);
    parts.pop();
    router.push(parts.length ? `/${parts.join("/")}/` : "/");
  };

  return (
    <header className="safe-top sticky top-0 z-30 bg-cream/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-3">
        {!isHome ? (
          <IconButton label="Go back" tone="sun" onClick={back}>
            <ArrowLeft className="h-7 w-7" />
          </IconButton>
        ) : (
          <Link href="/" className="flex items-center gap-2" aria-label="Zeke's Little Genius World home">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-sun text-2xl font-bold shadow-pop-sm sm:h-14 sm:w-14">Z</span>
            <span className="hidden text-xl font-bold leading-none text-ink md:block">
              Zeke&apos;s <span className="text-coral">Little</span> <span className="text-sky">Genius</span> <span className="text-mint">World</span>
            </span>
          </Link>
        )}
        {!isHome && (
          <Link href="/" aria-label="Home" className="hidden h-12 w-12 place-items-center rounded-full bg-white shadow-pop-sm sm:grid sm:h-14 sm:w-14">
            <Home className="h-6 w-6" />
          </Link>
        )}
        <nav className="ml-2 hidden items-center gap-2 lg:flex" aria-label="Main">
          <NavLink href="/" label="Home" icon={<Home className="h-5 w-5" />} active={isHome} />
          <NavLink href="/today/" label="Today" icon={<Map className="h-5 w-5" />} active={path.startsWith("/today")} />
          <NavLink href="/rewards/" label="My Stars" icon={<Trophy className="h-5 w-5" />} active={path.startsWith("/rewards")} />
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <StarCount />
          <SoundToggles className="hidden sm:flex" />
          <IconButton label="Grown-ups" onClick={() => setGate(true)} className="hidden md:grid">
            <Lock className="h-5 w-5 opacity-60" />
          </IconButton>
        </div>
      </div>
      <ParentGate open={gate} onClose={() => setGate(false)} onPass={() => { unlockParents(); router.push("/parents/"); }} />
    </header>
  );
}

function NavLink({ href, label, icon, active }: { href: string; label: string; icon: React.ReactNode; active: boolean }) {
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={`flex h-12 items-center gap-2 rounded-full px-4 text-lg font-bold transition-colors ${active ? "bg-ink text-white" : "bg-white/70 text-ink hover:bg-white"}`}>
      {icon}
      {label}
    </Link>
  );
}

/** Bottom navigation for phones & small tablets (under lg). */
export function BottomBar() {
  const path = usePathname();
  const router = useRouter();
  const [gate, setGate] = useState(false);
  const items = [
    { href: "/", label: "Home", icon: Home, active: path === "/" },
    { href: "/today/", label: "Today", icon: Map, active: path.startsWith("/today") },
    { href: "/rewards/", label: "Stars", icon: Trophy, active: path.startsWith("/rewards") },
  ];
  return (
    <>
      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t-4 border-white bg-cream/95 backdrop-blur-md lg:hidden" aria-label="Main">
        <div className="mx-auto flex max-w-xl items-stretch justify-around gap-1 px-2 py-1.5">
          {items.map(({ href, label, icon: I, active }) => (
            <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex min-h-14 flex-1 flex-col items-center justify-center rounded-2xl text-sm font-bold ${active ? "bg-ink text-white" : "text-ink"}`}>
              <I className="h-6 w-6" />
              {label}
            </Link>
          ))}
          <SoundToggles className="items-center sm:hidden" />
          <button type="button" onClick={() => setGate(true)} aria-label="Grown-ups" className="flex min-h-14 flex-1 flex-col items-center justify-center rounded-2xl text-sm font-bold text-ink-soft md:hidden">
            <Lock className="h-5 w-5" />
            Parents
          </button>
        </div>
      </nav>
      <ParentGate open={gate} onClose={() => setGate(false)} onPass={() => { unlockParents(); router.push("/parents/"); }} />
    </>
  );
}
