// Web Audio API sound generator — no external files needed.
// Includes: Netflix-style "ta-dum" intro, UI hover tick, and click pop.

let ctx = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone({ freq, dur, type = "sine", gain = 0.3, delay = 0, sweepTo = null }) {
  const c = getCtx();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (sweepTo) osc.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noiseBurst({ dur = 0.15, gain = 0.15, delay = 0 }) {
  const c = getCtx();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const buf = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * dur)), c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  }
  const src = c.createBufferSource();
  src.buffer = buf;
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 180;
  bp.Q.value = 1.2;
  const g = c.createGain();
  g.gain.value = gain;
  src.connect(bp).connect(g).connect(c.destination);
  src.start(t0);
  src.stop(t0 + dur);
}

// Netflix-inspired "TA-DUM" (not the real sound — a friendly homage)
export function playTaDum() {
  const c = getCtx();
  if (!c) return;
  // Low thump "TA"
  tone({ freq: 110, sweepTo: 55, dur: 0.35, type: "sine", gain: 0.55, delay: 0 });
  tone({ freq: 220, sweepTo: 110, dur: 0.35, type: "triangle", gain: 0.25, delay: 0 });
  noiseBurst({ dur: 0.25, gain: 0.12, delay: 0 });
  // Big "DUM"
  tone({ freq: 82, sweepTo: 41, dur: 0.9, type: "sine", gain: 0.75, delay: 0.42 });
  tone({ freq: 164, sweepTo: 82, dur: 0.9, type: "triangle", gain: 0.35, delay: 0.42 });
  tone({ freq: 41, dur: 1.1, type: "sine", gain: 0.4, delay: 0.42 });
  noiseBurst({ dur: 0.5, gain: 0.18, delay: 0.42 });
}

export function playHover() {
  tone({ freq: 880, sweepTo: 1200, dur: 0.06, type: "triangle", gain: 0.06 });
}

export function playClick() {
  tone({ freq: 520, sweepTo: 260, dur: 0.09, type: "square", gain: 0.09 });
  tone({ freq: 1200, dur: 0.05, type: "triangle", gain: 0.05, delay: 0.02 });
}

export function playSelect() {
  tone({ freq: 660, sweepTo: 990, dur: 0.12, type: "triangle", gain: 0.12 });
  tone({ freq: 990, sweepTo: 1320, dur: 0.12, type: "triangle", gain: 0.09, delay: 0.06 });
}

export function playWhoosh() {
  noiseBurst({ dur: 0.4, gain: 0.08 });
  tone({ freq: 300, sweepTo: 60, dur: 0.4, type: "sawtooth", gain: 0.05 });
}
