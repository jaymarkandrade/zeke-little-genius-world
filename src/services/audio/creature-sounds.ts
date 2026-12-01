"use client";
// Synthesized stand-in animal sounds for Phase 1 (cat/dog/lion appear on
// ABC cards). Phase 2 adds real CC0 recordings that take priority.
import { audio } from "./audio-manager";

export function playAnimalSound(kind: "meow" | "woof" | "roar") {
  const ctx = audio.context;
  const out = audio.effectsOut;
  if (!ctx || !out) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  const f = ctx.createBiquadFilter();
  f.type = "bandpass";
  o.connect(f).connect(g).connect(out);
  g.gain.setValueAtTime(0.0001, t);
  if (kind === "meow") {
    o.type = "sawtooth";
    f.frequency.setValueAtTime(900, t);
    f.frequency.linearRampToValueAtTime(1800, t + 0.25);
    f.frequency.linearRampToValueAtTime(700, t + 0.6);
    f.Q.value = 4;
    o.frequency.setValueAtTime(500, t);
    o.frequency.linearRampToValueAtTime(800, t + 0.2);
    o.frequency.linearRampToValueAtTime(420, t + 0.6);
    g.gain.exponentialRampToValueAtTime(0.25, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
    o.start(t);
    o.stop(t + 0.7);
  } else if (kind === "woof") {
    o.type = "sawtooth";
    f.frequency.value = 600;
    f.Q.value = 1.5;
    [0, 0.3].forEach((d) => {
      o.frequency.setValueAtTime(260, t + d);
      o.frequency.exponentialRampToValueAtTime(140, t + d + 0.16);
      g.gain.setValueAtTime(0.0001, t + d);
      g.gain.exponentialRampToValueAtTime(0.35, t + d + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.18);
    });
    o.start(t);
    o.stop(t + 0.55);
  } else {
    o.type = "sawtooth";
    f.frequency.setValueAtTime(400, t);
    f.frequency.linearRampToValueAtTime(900, t + 0.4);
    f.frequency.linearRampToValueAtTime(300, t + 1.2);
    f.Q.value = 1;
    o.frequency.setValueAtTime(110, t);
    o.frequency.linearRampToValueAtTime(150, t + 0.4);
    o.frequency.linearRampToValueAtTime(80, t + 1.2);
    const lfo = ctx.createOscillator();
    const lg = ctx.createGain();
    lfo.frequency.value = 28;
    lg.gain.value = 18;
    lfo.connect(lg).connect(o.frequency);
    lfo.start(t);
    lfo.stop(t + 1.3);
    g.gain.exponentialRampToValueAtTime(0.4, t + 0.15);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.25);
    o.start(t);
    o.stop(t + 1.3);
  }
}
