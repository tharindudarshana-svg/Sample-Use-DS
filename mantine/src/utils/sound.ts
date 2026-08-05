/**
 * In-browser sound cues via Web Audio — no audio files, works offline.
 * Mirrors the Ash design's "Keyboard & Sound" section (click / success /
 * error / notify) and is used by EntgraSoundToggle and, optionally, by
 * EntgraToast to play a cue matching each toast's tone.
 */
export type EntgraSoundName = 'click' | 'success' | 'error' | 'notify';

let ctx: AudioContext | null = null;
let enabled = true;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/** Enable/disable all `playEntgraSound` calls globally (used by EntgraSoundToggle). */
export function setEntgraSoundEnabled(next: boolean) {
  enabled = next;
}

export function isEntgraSoundEnabled() {
  return enabled;
}

const RECIPES: Record<EntgraSoundName, Array<{ freq: number; at: number; dur: number; type?: OscillatorType }>> = {
  click: [{ freq: 720, at: 0, dur: 0.045, type: 'sine' }],
  success: [
    { freq: 660, at: 0, dur: 0.09, type: 'sine' },
    { freq: 990, at: 0.08, dur: 0.14, type: 'sine' },
  ],
  error: [
    { freq: 220, at: 0, dur: 0.12, type: 'sawtooth' },
    { freq: 160, at: 0.1, dur: 0.16, type: 'sawtooth' },
  ],
  notify: [
    { freq: 520, at: 0, dur: 0.07, type: 'sine' },
    { freq: 780, at: 0.09, dur: 0.1, type: 'sine' },
  ],
};

/** Play a synthesised UI sound cue. No-op if disabled, unsupported, or before the first user gesture (browser autoplay policy). */
export function playEntgraSound(name: EntgraSoundName) {
  if (!enabled) return;
  const audioCtx = getContext();
  if (!audioCtx) return;

  for (const note of RECIPES[name]) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = note.type ?? 'sine';
    osc.frequency.value = note.freq;
    const startAt = audioCtx.currentTime + note.at;
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(0.16, startAt + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + note.dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(startAt);
    osc.stop(startAt + note.dur + 0.02);
  }
}
