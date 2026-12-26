/**
 * Procedural ambient rain soundscape built purely with the Web Audio API.
 *
 * Why procedural instead of an external MP3?
 * - Zero CDN/network dependency or licensing risk
 * - Starts instantly on click inside any browser (including offline)
 * - Soft stereo pink-filtered noise + gentle roof wash + subtle raindrop ticks
 *   with smooth fade-in / fade-out envelopes (no harsh clicks)
 */

interface RainEngine {
  ctx: AudioContext;
  masterGain: GainNode;
  dropTimer: number | null;
  sources: AudioNode[];
  active: boolean;
}

let engine: RainEngine | null = null;

function createNoiseBuffer(
  ctx: AudioContext,
  durationSec: number,
  pinkFilter: boolean
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;

    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      if (pinkFilter) {
        // Paul Kellet pink-noise approximation for warm, natural rain spectrum
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
        b6 = white * 0.115926;
      } else {
        data[i] = white * 0.25;
      }
    }
  }

  return buffer;
}

function scheduleNextDrop(e: RainEngine) {
  if (!e.active) return;

  const delayMs = 140 + Math.random() * 380;
  e.dropTimer = window.setTimeout(() => {
    if (!e.active || e.ctx.state !== "running") return;

    const now = e.ctx.currentTime;
    const osc = e.ctx.createOscillator();
    const dropGain = e.ctx.createGain();
    const pan = e.ctx.createStereoPanner();

    const baseFreq = 900 + Math.random() * 1450;
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.42, now + 0.055);

    const peak = 0.008 + Math.random() * 0.014;
    dropGain.gain.setValueAtTime(0.0001, now);
    dropGain.gain.exponentialRampToValueAtTime(peak, now + 0.004);
    dropGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

    pan.pan.value = Math.random() * 1.4 - 0.7;

    osc.connect(dropGain);
    dropGain.connect(pan);
    pan.connect(e.masterGain);

    osc.start(now);
    osc.stop(now + 0.075);

    scheduleNextDrop(e);
  }, delayMs);
}

function ensureEngine(): RainEngine | null {
  if (engine) return engine;

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0.0001;
  masterGain.connect(ctx.destination);

  // Layer 1: Wide steady rain bed (pink noise -> gentle low-pass + high-pass)
  const rainSource = ctx.createBufferSource();
  rainSource.buffer = createNoiseBuffer(ctx, 4.0, true);
  rainSource.loop = true;

  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 130;

  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 1750;

  // Slow breathing modulation so rain feels organic instead of static
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.14;
  lfoGain.gain.value = 340;
  lfo.connect(lfoGain);
  lfoGain.connect(lp.frequency);

  const bedGain = ctx.createGain();
  bedGain.gain.value = 0.85;

  rainSource.connect(hp);
  hp.connect(lp);
  lp.connect(bedGain);
  bedGain.connect(masterGain);

  // Layer 2: Soft warm rumble/window canopy wash
  const canopySource = ctx.createBufferSource();
  canopySource.buffer = createNoiseBuffer(ctx, 3.5, true);
  canopySource.loop = true;

  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 520;
  bp.Q.value = 0.55;

  const canopyGain = ctx.createGain();
  canopyGain.gain.value = 0.45;

  canopySource.connect(bp);
  bp.connect(canopyGain);
  canopyGain.connect(masterGain);

  rainSource.start();
  canopySource.start();
  lfo.start();

  engine = {
    ctx,
    masterGain,
    dropTimer: null,
    sources: [rainSource, canopySource, lfo],
    active: false,
  };
  return engine;
}

export async function startRainSound(): Promise<boolean> {
  const e = ensureEngine();
  if (!e) return false;

  if (e.ctx.state === "suspended") {
    try {
      await e.ctx.resume();
    } catch {
      return false;
    }
  }

  e.active = true;
  const now = e.ctx.currentTime;
  e.masterGain.gain.cancelScheduledValues(now);
  e.masterGain.gain.setValueAtTime(Math.max(e.masterGain.gain.value, 0.0001), now);
  e.masterGain.gain.exponentialRampToValueAtTime(0.42, now + 0.85);

  if (e.dropTimer === null) {
    scheduleNextDrop(e);
  }
  return true;
}

export function stopRainSound(): void {
  if (!engine) return;
  engine.active = false;
  if (engine.dropTimer !== null) {
    window.clearTimeout(engine.dropTimer);
    engine.dropTimer = null;
  }

  const now = engine.ctx.currentTime;
  engine.masterGain.gain.cancelScheduledValues(now);
  engine.masterGain.gain.setValueAtTime(Math.max(engine.masterGain.gain.value, 0.0001), now);
  engine.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
}

export function disposeRainSound(): void {
  if (!engine) return;
  const e = engine;
  engine = null;
  e.active = false;
  if (e.dropTimer !== null) {
    window.clearTimeout(e.dropTimer);
  }
  try {
    e.ctx.close();
  } catch {
    // Ignore close errors on already-closed AudioContext
  }
}
