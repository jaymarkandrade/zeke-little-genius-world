// Synthesized sound effects (Web Audio): no files, no copyright, offline-ready.
// Everything is soft and friendly — there is deliberately no "buzzer" sound.

type Ctx = AudioContext;

function env(ctx: Ctx, g: GainNode, t: number, peak: number, attack: number, decay: number) {
  g.gain.cancelScheduledValues(t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

function tone(ctx: Ctx, out: AudioNode, freq: number, start: number, dur: number, type: OscillatorType = "sine", vol = 0.3, glideTo?: number) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, start);
  if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, start + dur);
  env(ctx, g, start, vol, 0.012, dur);
  o.connect(g).connect(out);
  o.start(start);
  o.stop(start + dur + 0.05);
}

function noise(ctx: Ctx, out: AudioNode, start: number, dur: number, vol = 0.2, filterFreq = 1200, q = 0.8, sweepTo?: number) {
  const len = Math.ceil(ctx.sampleRate * (dur + 0.05));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const f = ctx.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.setValueAtTime(filterFreq, start);
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, start + dur);
  f.Q.value = q;
  const g = ctx.createGain();
  env(ctx, g, start, vol, 0.03, dur);
  src.connect(f).connect(g).connect(out);
  src.start(start);
  src.stop(start + dur + 0.05);
}

const C5 = 523.25, D5 = 587.33, E5 = 659.25, G5 = 783.99, A5 = 880, C6 = 1046.5, E6 = 1318.5, G4 = 392, A4 = 440, E4 = 329.63;

export const SFX = {
  tap(ctx: Ctx, out: AudioNode) {
    const t = ctx.currentTime;
    tone(ctx, out, 660, t, 0.08, "triangle", 0.18, 990);
  },
  pop(ctx: Ctx, out: AudioNode) {
    const t = ctx.currentTime;
    tone(ctx, out, 420, t, 0.12, "sine", 0.35, 1400);
  },
  pick(ctx: Ctx, out: AudioNode) {
    const t = ctx.currentTime;
    tone(ctx, out, 520, t, 0.1, "triangle", 0.2, 780);
  },
  drop(ctx: Ctx, out: AudioNode) {
    const t = ctx.currentTime;
    tone(ctx, out, 700, t, 0.14, "sine", 0.3, 350);
  },
  success(ctx: Ctx, out: AudioNode) {
    const t = ctx.currentTime;
    [C5, E5, G5, C6].forEach((f, i) => tone(ctx, out, f, t + i * 0.085, 0.28, "triangle", 0.24));
    tone(ctx, out, E6, t + 0.34, 0.5, "sine", 0.12);
  },
  /** Gentle, encouraging "let's try again" — rising, never a buzzer. */
  tryAgain(ctx: Ctx, out: AudioNode) {
    const t = ctx.currentTime;
    tone(ctx, out, E5, t, 0.18, "sine", 0.2);
    tone(ctx, out, D5, t + 0.16, 0.18, "sine", 0.18);
    tone(ctx, out, E5, t + 0.32, 0.3, "sine", 0.2);
  },
  star(ctx: Ctx, out: AudioNode) {
    const t = ctx.currentTime;
    [C6, E6, G5 * 2].forEach((f, i) => tone(ctx, out, f, t + i * 0.06, 0.35, "sine", 0.14));
  },
  whoosh(ctx: Ctx, out: AudioNode) {
    noise(ctx, out, ctx.currentTime, 0.45, 0.22, 400, 0.7, 3000);
  },
  fanfare(ctx: Ctx, out: AudioNode) {
    const t = ctx.currentTime;
    const notes: [number, number, number][] = [
      [G4, 0, 0.14], [C5, 0.14, 0.14], [E5, 0.28, 0.14], [G5, 0.42, 0.3], [E5, 0.74, 0.14], [G5, 0.88, 0.6],
    ];
    notes.forEach(([f, s, d]) => {
      tone(ctx, out, f, t + s, d + 0.1, "square", 0.07);
      tone(ctx, out, f, t + s, d + 0.15, "triangle", 0.2);
    });
    [C5, E5, G5, C6].forEach((f) => tone(ctx, out, f, t + 0.88, 0.9, "sine", 0.08));
  },
  flip(ctx: Ctx, out: AudioNode) {
    noise(ctx, out, ctx.currentTime, 0.12, 0.15, 2500, 1.2, 5000);
  },
  boing(ctx: Ctx, out: AudioNode) {
    const t = ctx.currentTime;
    tone(ctx, out, 180, t, 0.35, "sine", 0.3, 520);
  },
  count(ctx: Ctx, out: AudioNode, step = 0) {
    const scale = [C5, D5, E5, G5, A5, C6, D5 * 2, E6];
    tone(ctx, out, scale[step % scale.length], ctx.currentTime, 0.22, "triangle", 0.22);
  },
  paint(ctx: Ctx, out: AudioNode) {
    noise(ctx, out, ctx.currentTime, 0.08, 0.06, 3000, 0.5);
  },
  chime(ctx: Ctx, out: AudioNode) {
    const t = ctx.currentTime;
    [A4, E5, A5].forEach((f, i) => tone(ctx, out, f, t + i * 0.12, 0.6, "sine", 0.16));
  },
  yawn(ctx: Ctx, out: AudioNode) {
    const t = ctx.currentTime;
    tone(ctx, out, 300, t, 0.9, "sine", 0.18, 160);
    tone(ctx, out, E4, t, 0.9, "triangle", 0.06, 200);
  },
} as const;

export type SfxName = keyof typeof SFX;
