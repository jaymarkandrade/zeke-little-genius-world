"use client";
// Original upbeat backing track for the body-movement song (Web Audio, no files):
// a bouncy bass line + hand claps on beats 2 and 4 + a little melody, 112 BPM.
import { audio } from "./audio-manager";
import { settingsStore } from "@/services/settings";

const BPM = 112;
const BEAT = 60 / BPM;
const BASS = [130.81, 130.81, 196.0, 164.81, 174.61, 174.61, 196.0, 146.83]; // C C G E F F G D
const TUNE = [523.25, 587.33, 659.25, 523.25, 698.46, 659.25, 587.33, 783.99];

class SongBeat {
  private timer: number | null = null;
  private next = 0;
  private step = 0;
  private gain: GainNode | null = null;

  start() {
    const ctx = audio.context;
    const out = audio.effectsOut;
    if (!ctx || !out || this.timer !== null || !settingsStore.get().soundOn) return;
    this.gain = ctx.createGain();
    this.gain.gain.value = 0.5;
    this.gain.connect(out);
    this.next = ctx.currentTime + 0.05;
    this.step = 0;
    this.timer = window.setInterval(() => this.tick(), 80);
  }

  stop() {
    if (this.timer !== null) clearInterval(this.timer);
    this.timer = null;
    const ctx = audio.context;
    if (this.gain && ctx) this.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
    this.gain = null;
  }

  private tick() {
    const ctx = audio.context!;
    while (this.gain && this.next < ctx.currentTime + 0.3) {
      const s = this.step;
      const t = this.next;
      if (s % 2 === 0) this.note(BASS[(s / 2) % 8] / 2, t, BEAT * 0.9, "triangle", 0.35);
      if (s % 4 === 2) this.clap(t);
      if (s % 8 === 0 || s % 8 === 5) this.note(TUNE[Math.floor(s / 4) % 8], t, BEAT * 0.6, "square", 0.04);
      this.next += BEAT / 2;
      this.step++;
    }
  }

  private note(f: number, t: number, d: number, type: OscillatorType, v: number) {
    const ctx = audio.context!;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(this.gain!);
    o.start(t);
    o.stop(t + d + 0.02);
  }

  private clap(t: number) {
    const ctx = audio.context!;
    const len = Math.ceil(ctx.sampleRate * 0.12);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 1600;
    const g = ctx.createGain();
    g.gain.value = 0.5;
    src.connect(f).connect(g).connect(this.gain!);
    src.start(t);
  }
}

export const songBeat = new SongBeat();
