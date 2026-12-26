// Gentle celestial music box generated purely with Web Audio API.
// Strictly off by default; only initialized on explicit user toggle.

const MELODY_NOTES: { freq: number; beat: number; dur: number }[] = [
  // Soft original pentatonic lullaby in F major / D minor glow
  { freq: 523.25, beat: 0, dur: 1.6 }, // C5
  { freq: 659.25, beat: 1, dur: 1.4 }, // E5
  { freq: 783.99, beat: 2, dur: 1.8 }, // G5
  { freq: 880.0, beat: 3.5, dur: 1.4 }, // A5
  { freq: 783.99, beat: 4.5, dur: 2.0 }, // G5

  { freq: 659.25, beat: 6.5, dur: 1.4 }, // E5
  { freq: 587.33, beat: 7.5, dur: 1.6 }, // D5
  { freq: 523.25, beat: 9, dur: 2.0 }, // C5
  { freq: 440.0, beat: 10.5, dur: 1.4 }, // A4
  { freq: 523.25, beat: 11.5, dur: 2.2 }, // C5

  { freq: 587.33, beat: 13.5, dur: 1.5 }, // D5
  { freq: 659.25, beat: 14.5, dur: 1.5 }, // E5
  { freq: 783.99, beat: 15.5, dur: 1.8 }, // G5
  { freq: 1046.5, beat: 17, dur: 2.4 }, // C6
  { freq: 880.0, beat: 19, dur: 1.5 }, // A5
  { freq: 783.99, beat: 20, dur: 2.2 }, // G5

  { freq: 659.25, beat: 22, dur: 1.5 }, // E5
  { freq: 587.33, beat: 23, dur: 1.5 }, // D5
  { freq: 440.0, beat: 24, dur: 1.8 }, // A4
  { freq: 523.25, beat: 25.5, dur: 2.8 }, // C5
];

const CHORD_PADS: { freqs: number[]; beat: number; dur: number }[] = [
  { freqs: [174.61, 261.63, 329.63], beat: 0, dur: 6.5 }, // Fmaj7
  { freqs: [220.0, 261.63, 329.63], beat: 6.5, dur: 6.5 }, // Am
  { freqs: [146.83, 220.0, 293.66], beat: 13, dur: 6.5 }, // Dm
  { freqs: [196.0, 246.94, 293.66], beat: 19.5, dur: 6.5 }, // G
];

const BEAT_SEC = 0.62;
const LOOP_LENGTH_SEC = 28 * BEAT_SEC;

class AuroraMusicBox {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private schedulerTimer: number | null = null;
  private nextLoopTime = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playChime(freq: number, startTime: number, duration: number, volume = 0.09) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, startTime);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.value = 0.18;

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(volume, startTime + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(env);
    env.connect(this.masterGain);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + duration + 0.05);
    harmonic.stop(startTime + duration + 0.05);
  }

  private playPadChord(freqs: number[], startTime: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, startTime);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.025, startTime + 1.2);
    env.gain.linearRampToValueAtTime(0.02, startTime + duration - 1.2);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    filter.connect(env);
    env.connect(this.masterGain);

    for (const freq of freqs) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.1);
    }
  }

  private scheduleLoop(startTime: number) {
    for (const note of MELODY_NOTES) {
      this.playChime(note.freq, startTime + note.beat * BEAT_SEC, note.dur, 0.085);
    }
    for (const pad of CHORD_PADS) {
      this.playPadChord(pad.freqs, startTime + pad.beat * BEAT_SEC, pad.dur * BEAT_SEC);
    }
  }

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.55, now + 0.6);

    this.nextLoopTime = now + 0.08;
    this.scheduleLoop(this.nextLoopTime);
    this.nextLoopTime += LOOP_LENGTH_SEC;

    this.schedulerTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx) return;
      if (this.ctx.currentTime + 2.0 >= this.nextLoopTime) {
        this.scheduleLoop(this.nextLoopTime);
        this.nextLoopTime += LOOP_LENGTH_SEC;
      }
    }, 800);

    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public playSparkle(): void {
    if (!this.isPlaying || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    this.playChime(1046.5, now, 0.55, 0.055);
    this.playChime(1318.51, now + 0.07, 0.65, 0.05);
    this.playChime(1567.98, now + 0.14, 0.85, 0.045);
  }
}

export const musicBox = new AuroraMusicBox();
