// Original, gentle background music generated with Web Audio.
// A soft ukulele-ish plucked melody over a warm pad, looping every 8 bars.

const BPM = 92;
const BEAT = 60 / BPM;

// I – vi – IV – V in C major, each chord 2 beats... a classic, friendly loop.
const CHORDS: number[][] = [
  [261.63, 329.63, 392.0], // C
  [220.0, 261.63, 329.63], // Am
  [174.61, 220.0, 261.63], // F
  [196.0, 246.94, 293.66], // G
];

// Original melody (scale degrees in C pentatonic), 16 eighth-notes per chord pair.
const MELODY: (number | null)[] = [
  659.25, null, 783.99, 659.25, 587.33, null, 523.25, null,
  587.33, 659.25, null, 523.25, 440.0, null, null, null,
  523.25, null, 587.33, 659.25, 783.99, null, 659.25, null,
  587.33, null, 523.25, 587.33, 392.0, null, null, null,
];

export class MusicLoop {
  private ctx: AudioContext;
  private out: GainNode;
  private timer: number | null = null;
  private nextTime = 0;
  private step = 0;

  constructor(ctx: AudioContext, destination: AudioNode) {
    this.ctx = ctx;
    this.out = ctx.createGain();
    this.out.gain.value = 0;
    this.out.connect(destination);
  }

  get playing() {
    return this.timer !== null;
  }

  start(volume: number) {
    if (this.timer !== null) return this.setVolume(volume);
    this.nextTime = this.ctx.currentTime + 0.1;
    this.step = 0;
    this.out.gain.cancelScheduledValues(this.ctx.currentTime);
    this.out.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.6);
    this.timer = window.setInterval(() => this.schedule(), 100);
    this.schedule();
  }

  stop() {
    if (this.timer === null) return;
    window.clearInterval(this.timer);
    this.timer = null;
    this.out.gain.setTargetAtTime(0, this.ctx.currentTime, 0.3);
  }

  setVolume(v: number) {
    this.out.gain.setTargetAtTime(v, this.ctx.currentTime, 0.2);
  }

  /** Temporarily quiet music while narration plays. */
  duck(on: boolean, base: number) {
    this.out.gain.setTargetAtTime(on ? base * 0.35 : base, this.ctx.currentTime, 0.15);
  }

  private schedule() {
    const eighth = BEAT / 2;
    while (this.nextTime < this.ctx.currentTime + 0.4) {
      const s = this.step % 32;
      const chord = CHORDS[Math.floor(s / 8) % 4];
      if (s % 8 === 0) chord.forEach((f) => this.pad(f / 2, this.nextTime, eighth * 8));
      if (s % 2 === 0) this.pluck(chord[(s / 2) % 3], this.nextTime, 0.05);
      const m = MELODY[s];
      if (m) this.pluck(m, this.nextTime, 0.09);
      this.nextTime += eighth;
      this.step++;
    }
  }

  private pluck(freq: number, t: number, vol: number) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const f = this.ctx.createBiquadFilter();
    o.type = "triangle";
    o.frequency.value = freq;
    f.type = "lowpass";
    f.frequency.setValueAtTime(3200, t);
    f.frequency.exponentialRampToValueAtTime(700, t + 0.4);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    o.connect(f).connect(g).connect(this.out);
    o.start(t);
    o.stop(t + 0.6);
  }

  private pad(freq: number, t: number, dur: number) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.035, t + 0.4);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.out);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
}
