"use client";
// Central audio engine.
//  - One narration channel: starting new speech always stops the previous one.
//  - Separate sound-effect and music channels, each with its own volume.
//  - Nothing plays until the first user gesture unlocks audio (autoplay rules).
//  - Narration fallback chain: parent recording → prerecorded clip → Web Speech → silent.

import { asset } from "@/utils/base";
import { createStore, useStore } from "@/utils/store";
import { settingsStore } from "@/services/settings";
import { SFX, type SfxName } from "./sfx";
import { MusicLoop } from "./music";
import { speechKey, splitSentences } from "./speech-key";
import { getRecording } from "./recordings";

export interface NarrationState {
  speaking: boolean;
  text: string;
}
export const narrationStore = createStore<NarrationState>({ speaking: false, text: "" });
export const useNarration = () => useStore(narrationStore);

export const unlockStore = createStore<boolean>(false);
export const useAudioUnlocked = () => useStore(unlockStore, undefined, false);

class AudioManager {
  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private voiceGain: GainNode | null = null;
  private music: MusicLoop | null = null;
  private token = 0;
  private currentEl: HTMLAudioElement | null = null;
  private clipKeys: Set<string> | null = null;
  private clipKeysLoading: Promise<void> | null = null;
  private voices: SpeechSynthesisVoice[] = [];

  get unlocked() {
    return unlockStore.get();
  }

  /** Must be called from inside a user gesture (tap/click/key). */
  unlock() {
    if (typeof window === "undefined") return;
    try {
      this.setupAudio();
    } catch {
      /* no Web Audio here: the app still works, just without effects/music */
    }
    // Always let Zeke in, even if audio could not start.
    if (!unlockStore.get()) unlockStore.set(true);
    void this.loadClipKeys();
  }

  private setupAudio() {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      const master = this.ctx.createGain();
      master.connect(this.ctx.destination);
      this.sfxGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.voiceGain = this.ctx.createGain();
      this.sfxGain.connect(master);
      this.musicGain.connect(master);
      this.voiceGain.connect(master);
      this.music = new MusicLoop(this.ctx, this.musicGain);
      this.applyVolumes();
      settingsStore.subscribe(() => this.applyVolumes());
      this.loadVoices();
      // iOS: speak an empty utterance inside the gesture to enable speechSynthesis
      try {
        if ("speechSynthesis" in window) {
          const u = new SpeechSynthesisUtterance(" ");
          u.volume = 0;
          window.speechSynthesis.speak(u);
        }
      } catch {
        /* ignore */
      }
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
  }

  private applyVolumes() {
    const s = settingsStore.get();
    if (!this.ctx || !this.sfxGain || !this.musicGain || !this.voiceGain) return;
    const on = s.soundOn ? s.masterVolume : 0;
    const t = this.ctx.currentTime;
    this.sfxGain.gain.setTargetAtTime(on * s.sfxVolume, t, 0.05);
    this.voiceGain.gain.setTargetAtTime(on * s.voiceVolume, t, 0.05);
    this.musicGain.gain.setTargetAtTime(on, t, 0.05);
    if (this.currentEl) this.currentEl.volume = on * s.voiceVolume;
    if (s.musicOn && s.soundOn) this.music?.start(s.musicVolume);
    else this.music?.stop();
  }

  private loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const grab = () => (this.voices = window.speechSynthesis.getVoices());
    grab();
    window.speechSynthesis.addEventListener?.("voiceschanged", grab);
  }

  listVoices(): SpeechSynthesisVoice[] {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
    const v = window.speechSynthesis.getVoices();
    return v.length ? v : this.voices;
  }

  /** Picks the parent-chosen voice, else a warm English voice if one exists. */
  private chooseVoice(): SpeechSynthesisVoice | undefined {
    const all = this.listVoices();
    const chosen = settingsStore.get().voiceURI;
    if (chosen) {
      const v = all.find((x) => x.voiceURI === chosen);
      if (v) return v;
    }
    const en = all.filter((v) => v.lang?.toLowerCase().startsWith("en"));
    // The teacher voice is the parent's (a man's) cloned voice; when a line has no clip, fall back to
    // a male device voice so the voice doesn't suddenly switch to a woman's.
    const prefs = [/guy/i, /andrew/i, /brian/i, /christopher/i, /eric/i, /davis/i, /david/i, /mark/i, /daniel/i, /alex/i, /fred/i, /male/i, /google uk english male/i];
    for (const p of prefs) {
      const v = en.find((x) => p.test(x.name));
      if (v) return v;
    }
    return en[0] ?? all[0];
  }

  private loadClipKeys() {
    if (this.clipKeys || this.clipKeysLoading) return this.clipKeysLoading ?? Promise.resolve();
    this.clipKeysLoading = fetch(asset("/audio/voice/manifest.json"))
      .then((r) => (r.ok ? r.json() : []))
      .then((keys: string[]) => {
        this.clipKeys = new Set(keys);
      })
      .catch(() => {
        this.clipKeys = new Set();
      });
    return this.clipKeysLoading;
  }

  play(name: SfxName, arg?: number) {
    if (!this.ctx || !this.sfxGain || !settingsStore.get().soundOn) return;
    try {
      (SFX[name] as (c: AudioContext, o: AudioNode, a?: number) => void)(this.ctx, this.sfxGain, arg);
    } catch {
      /* a failed effect must never break a game */
    }
  }

  /** Raw access for modules that synthesize their own sounds (vehicles, songs). */
  get context() {
    return this.ctx;
  }
  get effectsOut() {
    return this.sfxGain;
  }

  stopSpeech() {
    this.token++;
    this.haltCurrent();
    narrationStore.set({ speaking: false, text: "" });
  }

  private haltCurrent() {
    if (this.currentEl) {
      this.currentEl.pause();
      this.currentEl.src = "";
      this.currentEl = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  /**
   * Speak one line or several in order. Any newer call interrupts this one.
   * Resolves true when finished, false if it was interrupted.
   * `onLine(i)` fires as each line starts (used for counting animations).
   */
  async say(lines: string | string[], opts: { onLine?: (i: number) => void; gap?: number } = {}): Promise<boolean> {
    const list = (Array.isArray(lines) ? lines : [lines]).filter(Boolean);
    // Line collector for generating voice clips (only active when a test sets this hook).
    const hook = (globalThis as { __zekeSpoken?: (t: string) => void }).__zekeSpoken;
    if (hook) list.forEach(hook);
    const my = ++this.token;
    this.haltCurrent();
    if (!this.unlocked || !list.length) return false;
    const s = settingsStore.get();
    const base = s.musicVolume;
    this.music?.duck(true, base);
    try {
      for (let i = 0; i < list.length; i++) {
        if (my !== this.token) return false;
        narrationStore.set({ speaking: true, text: list[i] });
        opts.onLine?.(i);
        if (settingsStore.get().soundOn) await this.speakOne(list[i], my);
        else await new Promise((r) => setTimeout(r, 500 + list[i].length * 40));
        if (my !== this.token) return false;
        if (opts.gap && i < list.length - 1) await new Promise((r) => setTimeout(r, opts.gap));
      }
      return true;
    } finally {
      if (my === this.token) {
        narrationStore.set({ speaking: false, text: "" });
        this.music?.duck(false, settingsStore.get().musicVolume);
      }
    }
  }

  private async speakOne(text: string, my: number): Promise<void> {
    const key = speechKey(text);
    const rec = await getRecording(key).catch(() => undefined);
    if (my !== this.token) return;
    if (rec) {
      const url = URL.createObjectURL(rec);
      try {
        if (await this.playUrl(url, my)) return;
      } finally {
        URL.revokeObjectURL(url);
      }
    }
    await this.loadClipKeys();
    if (my !== this.token) return;
    if (this.clipKeys?.has(key)) {
      if (await this.playUrl(asset(`/audio/voice/${key}.mp3`), my, true)) return;
    }
    // Voice clips are generated per sentence so common sentences ("Super job, Zeke!") are
    // shared by many lines. Play them in order; only if every sentence has a clip.
    const parts = splitSentences(text);
    if (parts.length > 1 && this.clipKeys && parts.every((p) => this.clipKeys!.has(speechKey(p)))) {
      for (const p of parts) {
        if (my !== this.token) return;
        if (!(await this.playUrl(asset(`/audio/voice/${speechKey(p)}.mp3`), my, true))) return this.webSpeech(text, my);
      }
      return;
    }
    await this.webSpeech(text, my);
  }

  private playUrl(url: string, my: number, natural = false): Promise<boolean> {
    return new Promise((resolve) => {
      const el = new Audio(url);
      const s = settingsStore.get();
      el.volume = (s.soundOn ? s.masterVolume : 0) * s.voiceVolume;
      // Generated voice clips play at their natural speed so they sound exactly like the parent.
      el.playbackRate = natural ? 1 : Math.min(1.2, Math.max(0.75, s.speechRate / 0.9));
      this.currentEl = el;
      const done = (ok: boolean) => {
        el.onended = el.onerror = null;
        if (this.currentEl === el) this.currentEl = null;
        resolve(ok);
      };
      el.onended = () => done(true);
      el.onerror = () => done(false);
      el.play().catch(() => done(false));
      if (my !== this.token) done(false);
    });
  }

  private webSpeech(text: string, my: number): Promise<void> {
    return new Promise((resolve) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setTimeout(resolve, 400 + text.length * 50);
        return;
      }
      const s = settingsStore.get();
      const u = new SpeechSynthesisUtterance(text);
      const v = this.chooseVoice();
      if (v) {
        u.voice = v;
        u.lang = v.lang;
      } else u.lang = "en-US";
      u.rate = s.speechRate;
      u.pitch = s.speechPitch;
      u.volume = Math.min(1, s.masterVolume * s.voiceVolume);
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        clearTimeout(guard);
        resolve();
      };
      // Some browsers never fire onend; never let a game hang waiting.
      const guard = setTimeout(finish, 1500 + text.length * 110);
      u.onend = finish;
      u.onerror = finish;
      if (my !== this.token) return finish();
      window.speechSynthesis.speak(u);
    });
  }
}

export const audio = new AudioManager();

/** Convenience helpers used throughout the app. */
export const say = (lines: string | string[], opts?: Parameters<AudioManager["say"]>[1]) => audio.say(lines, opts);
export const sfx = (name: SfxName, arg?: number) => audio.play(name, arg);
