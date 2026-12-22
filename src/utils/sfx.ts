// Synthesized Web Audio API SFX Engine — zero external audio files, works offline

const MUTE_KEY = 'vedansh_quizzerr_sfx_muted';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.muted = window.localStorage.getItem(MUTE_KEY) === '1';
      } catch {
        this.muted = false;
      }
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(MUTE_KEY, this.muted ? '1' : '0');
      } catch {
        // ignore storage errors
      }
    }
    if (!this.muted) {
      this.playTap();
    }
    return this.muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    endFreq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.08,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playTap() {
    this.tone(540, 420, 0.055, 'triangle', 0.045);
  }

  playFlip() {
    this.tone(240, 620, 0.09, 'sine', 0.05);
    this.tone(520, 310, 0.07, 'triangle', 0.025, 0.04);
  }

  playSwitch(on: boolean) {
    if (on) {
      this.tone(320, 680, 0.075, 'triangle', 0.07);
      this.tone(880, 1020, 0.06, 'sine', 0.04, 0.045);
    } else {
      this.tone(520, 220, 0.08, 'triangle', 0.06);
    }
  }

  playPop() {
    this.tone(360, 740, 0.08, 'sine', 0.065);
  }

  playMastered() {
    this.tone(523.25, 523.25, 0.14, 'sine', 0.065, 0);
    this.tone(659.25, 659.25, 0.16, 'sine', 0.065, 0.07);
    this.tone(783.99, 783.99, 0.24, 'triangle', 0.075, 0.14);
  }

  playSelect() {
    this.tone(440, 520, 0.06, 'sine', 0.045);
  }

  playWrong() {
    this.tone(240, 180, 0.18, 'triangle', 0.06, 0);
    this.tone(190, 145, 0.22, 'sine', 0.05, 0.09);
  }

  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      this.tone(f, f * 1.005, 0.34, 'triangle', 0.075, idx * 0.085);
    });
  }
}

export const sfx = new SoundEngine();
