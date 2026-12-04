export type SoundEffectType =
  | 'hover'
  | 'click'
  | 'cardHover'
  | 'eventSelect'
  | 'register'
  | 'nav';

const STORAGE_KEY = 'pratibha_cybernetics_sound_pref';

interface ActiveVoice {
  stop: () => void;
}

/**
 * Synthesizes clean, short, retro-futuristic Web Audio API sound effects.
 * - Never autoplays on load.
 * - Activates only after explicit user interaction.
 * - Persists user preference in localStorage.
 * - Throttles rapid hover events to prevent overlapping noise.
 * - Supports instant mute that stops all active voices immediately.
 */
class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = false;
  private unlocked = false;
  private activeVoices = new Set<ActiveVoice>();
  private lastPlayed: Record<SoundEffectType, number> = {
    hover: 0,
    click: 0,
    cardHover: 0,
    eventSelect: 0,
    register: 0,
    nav: 0,
  };
  private listeners = new Set<(enabled: boolean) => void>();

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        // Default to enabled preference once the user interacts, unless explicitly muted
        this.enabled = saved !== 'off';
      } catch {
        this.enabled = true;
      }
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public isUnlocked(): boolean {
    return this.unlocked;
  }

  public subscribe(listener: (enabled: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener(this.enabled);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.24 : 0;
      this.masterGain.connect(this.ctx.destination);
    }

    return this.ctx;
  }

  /**
   * Must only be called inside a user gesture handler (click, keydown, pointerdown).
   */
  public unlockFromGesture(): void {
    if (this.unlocked) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    this.unlocked = true;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
    } catch {
      // Ignore storage failures in restricted contexts
    }

    if (next) {
      this.unlockFromGesture();
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(0.24, this.ctx.currentTime, 0.01);
      }
      this.playToneSequence([
        { freq: 520, duration: 0.045, type: 'triangle', gain: 0.22, delay: 0 },
        { freq: 780, duration: 0.06, type: 'sine', gain: 0.24, delay: 0.04 },
      ]);
    } else {
      this.stopAll();
    }

    this.notify();
  }

  public toggle(): boolean {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  public stopAll(): void {
    for (const voice of this.activeVoices) {
      try {
        voice.stop();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    this.activeVoices.clear();

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0, now);
    }
  }

  private canPlay(type: SoundEffectType, cooldownMs: number): boolean {
    if (!this.enabled || !this.unlocked) return false;
    const now = performance.now();
    if (now - this.lastPlayed[type] < cooldownMs) {
      return false;
    }
    this.lastPlayed[type] = now;
    return true;
  }

  private registerVoice(stopFn: () => void, durationMs: number): void {
    const voice: ActiveVoice = { stop: stopFn };
    this.activeVoices.add(voice);
    window.setTimeout(() => {
      this.activeVoices.delete(voice);
    }, durationMs + 60);
  }

  private playToneSequence(
    steps: Array<{
      freq: number;
      endFreq?: number;
      duration: number;
      type: OscillatorType;
      gain: number;
      delay?: number;
      filterFreq?: number;
    }>
  ): void {
    if (!this.enabled || !this.unlocked) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const baseTime = ctx.currentTime;
    this.masterGain.gain.setValueAtTime(0.24, baseTime);

    for (const step of steps) {
      const start = baseTime + (step.delay ?? 0);
      const end = start + step.duration;

      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.type = step.type;
      osc.frequency.setValueAtTime(step.freq, start);
      if (step.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(30, step.endFreq),
          end
        );
      }

      gainNode.gain.setValueAtTime(0.0001, start);
      gainNode.gain.linearRampToValueAtTime(step.gain, start + 0.008);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, end);

      if (step.filterFreq) {
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(step.filterFreq, start);
        osc.connect(filter);
        filter.connect(gainNode);
      } else {
        osc.connect(gainNode);
      }

      gainNode.connect(this.masterGain);
      osc.start(start);
      osc.stop(end + 0.02);

      this.registerVoice(() => {
        gainNode.gain.cancelScheduledValues(ctx.currentTime);
        gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
        osc.stop();
      }, ((step.delay ?? 0) + step.duration) * 1000);
    }
  }

  /** Button hover: subtle retro UI blip */
  public playHover(): void {
    if (!this.canPlay('hover', 95)) return;
    this.playToneSequence([
      { freq: 920, endFreq: 1120, duration: 0.04, type: 'sine', gain: 0.14 },
    ]);
  }

  /** Button click: arcade confirmation sound */
  public playClick(): void {
    if (!this.canPlay('click', 65)) return;
    this.playToneSequence([
      { freq: 440, endFreq: 660, duration: 0.045, type: 'square', gain: 0.12, filterFreq: 1800 },
      { freq: 880, duration: 0.065, type: 'triangle', gain: 0.2, delay: 0.035 },
    ]);
  }

  /** Event card hover: futuristic electronic scan sound */
  public playCardHover(): void {
    if (!this.canPlay('cardHover', 180)) return;
    this.playToneSequence([
      {
        freq: 260,
        endFreq: 760,
        duration: 0.12,
        type: 'sawtooth',
        gain: 0.12,
        filterFreq: 1400,
      },
      {
        freq: 1180,
        endFreq: 980,
        duration: 0.06,
        type: 'sine',
        gain: 0.09,
        delay: 0.06,
      },
    ]);
  }

  /** Event selection: cinematic transition sound */
  public playEventSelect(): void {
    if (!this.canPlay('eventSelect', 140)) return;
    this.playToneSequence([
      {
        freq: 140,
        endFreq: 55,
        duration: 0.24,
        type: 'triangle',
        gain: 0.34,
        filterFreq: 420,
      },
      {
        freq: 330,
        endFreq: 660,
        duration: 0.16,
        type: 'sawtooth',
        gain: 0.12,
        delay: 0.02,
        filterFreq: 1900,
      },
      {
        freq: 990,
        endFreq: 1320,
        duration: 0.12,
        type: 'sine',
        gain: 0.14,
        delay: 0.08,
      },
    ]);
  }

  /** Registration CTA: retro arcade confirmation chord */
  public playRegister(): void {
    if (!this.canPlay('register', 120)) return;
    this.playToneSequence([
      { freq: 523.25, duration: 0.06, type: 'triangle', gain: 0.22, delay: 0 },
      { freq: 659.25, duration: 0.06, type: 'triangle', gain: 0.22, delay: 0.055 },
      { freq: 783.99, duration: 0.08, type: 'triangle', gain: 0.24, delay: 0.11 },
      { freq: 1046.5, duration: 0.14, type: 'sine', gain: 0.24, delay: 0.165 },
    ]);
  }

  /** Navigation item click: subtle electronic interface sound */
  public playNav(): void {
    if (!this.canPlay('nav', 80)) return;
    this.playToneSequence([
      { freq: 640, endFreq: 960, duration: 0.045, type: 'sine', gain: 0.16 },
    ]);
  }
}

export const soundEngine = new RetroSoundEngine();
