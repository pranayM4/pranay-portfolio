// Subtle procedural ambient drone using Web Audio API (no external audio file needed)
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscA: OscillatorNode | null = null;
  private oscB: OscillatorNode | null = null;
  private lfo: OscillatorNode | null = null;
  private enabled = false;

  public isEnabled() {
    return this.enabled;
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public setEnabled(next: boolean) {
    if (next === this.enabled) return;
    if (next) this.start();
    else this.stop();
  }

  private start() {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        const master = this.ctx.createGain();
        master.gain.value = 0.0001;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 185;
        filter.Q.value = 1.4;

        const oscA = this.ctx.createOscillator();
        oscA.type = 'sine';
        oscA.frequency.value = 55; // A1 subtle sub

        const oscB = this.ctx.createOscillator();
        oscB.type = 'triangle';
        oscB.frequency.value = 82.41; // E2 warm fifth

        const oscBGain = this.ctx.createGain();
        oscBGain.gain.value = 0.25;

        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.frequency.value = 0.09;
        lfoGain.gain.value = 45;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);

        oscA.connect(filter);
        oscB.connect(oscBGain);
        oscBGain.connect(filter);
        filter.connect(master);
        master.connect(this.ctx.destination);

        oscA.start();
        oscB.start();
        lfo.start();

        this.masterGain = master;
        this.oscA = oscA;
        this.oscB = oscB;
        this.lfo = lfo;
      }

      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      if (this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.065, now, 0.35);
      }
      this.enabled = true;
    } catch {
      this.enabled = false;
    }
  }

  private stop() {
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.2);
    }
    this.enabled = false;
  }

  public dispose() {
    try {
      this.oscA?.stop();
      this.oscB?.stop();
      this.lfo?.stop();
      void this.ctx?.close();
    } catch {
      // ignore
    }
    this.ctx = null;
  }
}

export const ambientAudio = new AmbientAudioEngine();
