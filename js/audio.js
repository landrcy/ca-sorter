/* ==========================================================================
   THE CA SORTER — Synthesized Enchanted Web Audio Engine
   Pure Web Audio API (no external audio assets required)
   ========================================================================== */

class CAAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.lastHoverAt = 0;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.playChime(587.33, 0.18, 0.08);
    }
    return this.enabled;
  }

  playHover() {
    const now = performance.now();
    if (now - this.lastHoverAt < 70) return;
    this.lastHoverAt = now;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.06);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.032, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  playChime(freq = 523.25, duration = 0.35, volume = 0.08) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    harmonic.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    harmonic.frequency.setValueAtTime(freq * 2, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    const hGain = ctx.createGain();
    hGain.gain.setValueAtTime(0.35, t);

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    harmonic.start(t);
    osc.stop(t + duration + 0.04);
    harmonic.stop(t + duration + 0.04);
  }

  playSelect(stepIndex = 0) {
    // Ascending D-minor / Dorian mystical pentatonic chimes across questions
    const scale = [392.0, 440.0, 466.16, 523.25, 587.33, 659.25, 698.46, 783.99];
    const base = scale[stepIndex % scale.length];
    this.playChime(base, 0.42, 0.075);
    setTimeout(() => this.playChime(base * 1.25, 0.32, 0.045), 65);
  }

  playCeremonySuspense() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    // Warm low mystical drone
    const drone = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    drone.type = 'sawtooth';
    drone.frequency.setValueAtTime(110, t);
    drone.frequency.linearRampToValueAtTime(146.83, t + 4.0);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(220, t);
    filter.frequency.exponentialRampToValueAtTime(640, t + 4.0);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.055, t + 1.0);
    gain.gain.linearRampToValueAtTime(0.075, t + 3.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 4.3);

    drone.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    drone.start(t);
    drone.stop(t + 4.4);

    // Subtle ascending harp notes during thinking
    const notes = [293.66, 349.23, 440.0, 523.25, 587.33, 698.46, 880.0];
    notes.forEach((n, idx) => {
      setTimeout(() => {
        if (this.enabled) this.playChime(n, 0.65, 0.04);
      }, 380 + idx * 460);
    });
  }

  playRevealFanfare() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Regal warm major-9th arpeggiated fanfare chord
    const chord = [293.66, 369.99, 440.0, 587.33, 739.99, 880.0];
    chord.forEach((freq, i) => {
      setTimeout(() => {
        this.playChime(freq, 1.55, i === 0 ? 0.095 : 0.068);
      }, i * 75);
    });
  }

  playEvilRevealFanfare() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    // Deep ominous villain bass hit
    const sub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(73.42, t); // D2
    sub.frequency.exponentialRampToValueAtTime(69.3, t + 1.8);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, t);
    filter.frequency.exponentialRampToValueAtTime(140, t + 1.8);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.14, t + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.0);
    sub.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    sub.start(t);
    sub.stop(t + 2.05);

    // Diminished / tritone dark chime cascade
    const evilChord = [293.66, 349.23, 415.3, 554.37, 622.25];
    evilChord.forEach((freq, i) => {
      setTimeout(() => {
        this.playChime(freq, 1.6, 0.075);
      }, i * 90);
    });
  }
}

export const caAudio = new CAAudioEngine();
