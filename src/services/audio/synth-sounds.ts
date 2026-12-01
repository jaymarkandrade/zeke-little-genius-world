"use client";
// Synthesized fallbacks for vehicle, nature and instrument sounds (Web Audio).
import { audio } from "./audio-manager";

function ctxOut() {
  const ctx = audio.context;
  const out = audio.effectsOut;
  return ctx && out ? { ctx, out } : null;
}

function osc(ctx: AudioContext, out: AudioNode, type: OscillatorType, f0: number, t0: number, dur: number, vol: number, f1?: number) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t0);
  if (f1) o.frequency.linearRampToValueAtTime(f1, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.03);
  g.gain.setValueAtTime(vol, t0 + dur - 0.06);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(out);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
  return o;
}

function noise(ctx: AudioContext, out: AudioNode, t0: number, dur: number, vol: number, type: BiquadFilterType, f: number, f1?: number) {
  const len = Math.ceil(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const s = ctx.createBufferSource();
  s.buffer = buf;
  const fl = ctx.createBiquadFilter();
  fl.type = type;
  fl.frequency.setValueAtTime(f, t0);
  if (f1) fl.frequency.linearRampToValueAtTime(f1, t0 + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.08);
  g.gain.setValueAtTime(vol, t0 + dur - 0.15);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(fl).connect(g).connect(out);
  s.start(t0);
}

function engine(ctx: AudioContext, out: AudioNode, t: number, dur: number, f0: number, f1: number, vol = 0.25) {
  const o = osc(ctx, out, "sawtooth", f0, t, dur, vol, f1);
  const lfo = ctx.createOscillator();
  const lg = ctx.createGain();
  lfo.frequency.value = 22;
  lg.gain.value = f0 * 0.15;
  lfo.connect(lg).connect(o.frequency);
  lfo.start(t);
  lfo.stop(t + dur);
}

function siren(ctx: AudioContext, out: AudioNode, t: number, lo: number, hi: number, period: number, cycles: number) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "square";
  for (let i = 0; i < cycles; i++) {
    o.frequency.setValueAtTime(lo, t + i * period);
    o.frequency.linearRampToValueAtTime(hi, t + i * period + period / 2);
    o.frequency.linearRampToValueAtTime(lo, t + (i + 1) * period);
  }
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.09, t + 0.05);
  g.gain.setValueAtTime(0.09, t + cycles * period - 0.1);
  g.gain.exponentialRampToValueAtTime(0.0001, t + cycles * period);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + cycles * period + 0.05);
}

function horn(ctx: AudioContext, out: AudioNode, t: number, f: number, dur: number, n = 2) {
  for (let i = 0; i < n; i++) {
    osc(ctx, out, "square", f, t + i * (dur + 0.12), dur, 0.08);
    osc(ctx, out, "square", f * 1.26, t + i * (dur + 0.12), dur, 0.06);
  }
}

export function synthVehicle(id: string) {
  const c = ctxOut();
  if (!c) return;
  const { ctx, out } = c;
  const t = ctx.currentTime + 0.02;
  switch (id) {
    case "siren":
      return siren(ctx, out, t, 600, 1300, 1.2, 2);
    case "policeSiren":
      return siren(ctx, out, t, 700, 1500, 0.35, 6);
    case "ambulanceSiren":
      for (let i = 0; i < 4; i++) {
        osc(ctx, out, "square", 960, t + i * 0.6, 0.3, 0.08);
        osc(ctx, out, "square", 770, t + i * 0.6 + 0.3, 0.3, 0.08);
      }
      return;
    case "carHorn":
    case "bus":
      return horn(ctx, out, t, id === "bus" ? 330 : 440, 0.28, 2);
    case "shipHorn":
      osc(ctx, out, "sawtooth", 110, t, 1.6, 0.18);
      osc(ctx, out, "sawtooth", 82, t, 1.6, 0.14);
      return;
    case "train":
    case "steamTrain":
      for (let i = 0; i < 6; i++) noise(ctx, out, t + i * 0.22, 0.18, 0.25, "bandpass", 1600);
      osc(ctx, out, "triangle", 700, t + 1.4, 0.6, 0.15);
      osc(ctx, out, "triangle", 880, t + 1.4, 0.6, 0.1);
      return;
    case "airplane":
      return noise(ctx, out, t, 2.2, 0.35, "bandpass", 300, 2400);
    case "helicopter":
      for (let i = 0; i < 14; i++) noise(ctx, out, t + i * 0.12, 0.08, 0.35, "lowpass", 500);
      return;
    case "boat":
      engine(ctx, out, t, 1.8, 70, 90, 0.18);
      noise(ctx, out, t, 1.8, 0.12, "lowpass", 600);
      return;
    case "bicycleBell":
      for (let i = 0; i < 2; i++) {
        osc(ctx, out, "sine", 2100, t + i * 0.25, 0.4, 0.15);
        osc(ctx, out, "sine", 3150, t + i * 0.25, 0.3, 0.06);
      }
      return;
    case "motorcycle":
      return engine(ctx, out, t, 1.6, 90, 220, 0.2);
    case "truck":
    case "tractor":
      return engine(ctx, out, t, 1.8, 50, 65, 0.22);
    case "rocket":
      return noise(ctx, out, t, 2.4, 0.45, "lowpass", 200, 1200);
    case "car":
    default:
      return engine(ctx, out, t, 1.4, 80, 180, 0.2);
  }
}

export function synthNature(id: string) {
  const c = ctxOut();
  if (!c) return;
  const { ctx, out } = c;
  const t = ctx.currentTime + 0.02;
  if (id === "thunder") return noise(ctx, out, t, 2.2, 0.6, "lowpass", 220, 60);
  if (id === "wind") return noise(ctx, out, t, 2.4, 0.3, "bandpass", 400, 900);
  if (id === "waves" || id === "stream") return noise(ctx, out, t, 2.4, 0.3, "lowpass", 900, 300);
  if (id === "birdsong") {
    for (let i = 0; i < 5; i++) osc(ctx, out, "sine", 2400 + (i % 2) * 600, t + i * 0.16, 0.1, 0.12, 3200);
    return;
  }
  return noise(ctx, out, t, 2.2, 0.25, "highpass", 3000); // rain
}

const NOTES = [523.25, 659.25, 783.99];
export function synthInstrument(id: string) {
  const c = ctxOut();
  if (!c) return;
  const { ctx, out } = c;
  const t = ctx.currentTime + 0.02;
  switch (id) {
    case "drum":
      osc(ctx, out, "sine", 140, t, 0.35, 0.6, 50);
      osc(ctx, out, "sine", 140, t + 0.4, 0.35, 0.6, 50);
      return;
    case "clap":
      for (let i = 0; i < 2; i++) noise(ctx, out, t + i * 0.3, 0.12, 0.5, "bandpass", 1500);
      return;
    case "maraca":
      for (let i = 0; i < 4; i++) noise(ctx, out, t + i * 0.18, 0.1, 0.3, "highpass", 5000);
      return;
    case "tambourine":
      for (let i = 0; i < 3; i++) {
        noise(ctx, out, t + i * 0.25, 0.2, 0.25, "highpass", 6000);
        osc(ctx, out, "sine", 4200, t + i * 0.25, 0.2, 0.04);
      }
      return;
    case "bell":
      osc(ctx, out, "sine", 1046, t, 1.2, 0.2);
      osc(ctx, out, "sine", 2093, t, 0.8, 0.06);
      return;
    case "trumpet":
      NOTES.forEach((f, i) => osc(ctx, out, "sawtooth", f / 2, t + i * 0.22, 0.3, 0.1));
      return;
    case "guitar":
      NOTES.forEach((f, i) => osc(ctx, out, "triangle", f / 2, t + i * 0.08, 0.9, 0.15));
      return;
    case "piano":
    default:
      NOTES.forEach((f, i) => osc(ctx, out, "triangle", f, t + i * 0.25, 0.5, 0.18));
  }
}
