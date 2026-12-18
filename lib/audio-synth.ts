'use client';

export type SynthTrackPreset =
  | 'ambient-guitar'
  | 'lofi-study'
  | 'soft-electronic';

export interface SynthLoopAsset {
  url: string;
  durationSec: number;
}

const SAMPLE_RATE = 22050;

function encodeWavMono(samples: Float32Array, sampleRate: number): Blob {
  const numSamples = samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Adds a plucked acoustic-guitar-inspired voice (warm filtered harmonics + pick transient)
 */
function addPluck(
  buf: Float32Array,
  startSec: number,
  durSec: number,
  freq: number,
  amp: number
) {
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(durSec * SAMPLE_RATE);

  for (let i = 0; i < len; i++) {
    const idx = (startIdx + i) % buf.length;
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 3.1);
    const brightEnv = Math.exp(-t * 9.5);
    const f1 = Math.sin(2 * Math.PI * freq * t);
    const f2 = 0.42 * Math.sin(2 * Math.PI * freq * 2 * t) * brightEnv;
    const f3 = 0.18 * Math.sin(2 * Math.PI * freq * 3 * t) * brightEnv;
    const detune = 0.25 * Math.sin(2 * Math.PI * (freq * 1.003) * t);
    buf[idx] += (f1 + f2 + f3 + detune) * env * amp;
  }
}

/**
 * Adds a warm lo-fi Rhodes/pad chord tone with soft attack
 */
function addWarmKeys(
  buf: Float32Array,
  startSec: number,
  durSec: number,
  freq: number,
  amp: number
) {
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(durSec * SAMPLE_RATE);

  for (let i = 0; i < len; i++) {
    const idx = (startIdx + i) % buf.length;
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.025);
    const release = Math.min(1, Math.max(0, (durSec - t) / 0.18));
    const decay = Math.exp(-t * 1.25);
    const trem = 0.88 + 0.12 * Math.sin(2 * Math.PI * 3.2 * t);
    const body =
      Math.sin(2 * Math.PI * freq * t) +
      0.24 * Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-t * 4.5);
    buf[idx] += body * attack * release * decay * trem * amp;
  }
}

/**
 * Adds a soft bell / FM melody voice for electronic track
 */
function addSoftBell(
  buf: Float32Array,
  startSec: number,
  durSec: number,
  freq: number,
  amp: number
) {
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(durSec * SAMPLE_RATE);

  for (let i = 0; i < len; i++) {
    const idx = (startIdx + i) % buf.length;
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.01) * Math.exp(-t * 3.8);
    const mod = 0.85 * Math.exp(-t * 6) * Math.sin(2 * Math.PI * freq * 2 * t);
    const carrier = Math.sin(2 * Math.PI * freq * t + mod);
    buf[idx] += carrier * env * amp;
  }
}

/**
 * Adds subtle algorithmic kick / snare / hat percussion (zero external samples)
 */
function addKick(buf: Float32Array, startSec: number, amp: number) {
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(0.18 * SAMPLE_RATE);
  for (let i = 0; i < len; i++) {
    const idx = (startIdx + i) % buf.length;
    const t = i / SAMPLE_RATE;
    const f = 48 + 95 * Math.exp(-t * 36);
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 16);
    buf[idx] += Math.sin(2 * Math.PI * f * t) * env * amp;
  }
}

function addBrushSnare(buf: Float32Array, startSec: number, amp: number) {
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(0.11 * SAMPLE_RATE);
  let seed = (startIdx * 1103515245 + 12345) & 0x7fffffff;
  for (let i = 0; i < len; i++) {
    const idx = (startIdx + i) % buf.length;
    const t = i / SAMPLE_RATE;
    seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
    const noise = (seed / 0x3fffffff) - 1;
    const env = Math.exp(-t * 28);
    const tone = 0.35 * Math.sin(2 * Math.PI * 195 * t) * Math.exp(-t * 32);
    buf[idx] += (noise * 0.65 + tone) * env * amp;
  }
}

function addClosedHat(buf: Float32Array, startSec: number, amp: number) {
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const len = Math.floor(0.045 * SAMPLE_RATE);
  let seed = (startIdx * 214013 + 2531011) & 0x7fffffff;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const idx = (startIdx + i) % buf.length;
    const t = i / SAMPLE_RATE;
    seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
    const white = (seed / 0x3fffffff) - 1;
    const highPassed = white - prev * 0.82;
    prev = white;
    const env = Math.exp(-t * 68);
    buf[idx] += highPassed * env * amp;
  }
}

function renderAmbientGuitarLoop(): Float32Array {
  // 84 BPM, 4 bars of 4/4 -> 16 beats = ~11.428s
  const beat = 60 / 84;
  const totalSec = 16 * beat;
  const buf = new Float32Array(Math.floor(totalSec * SAMPLE_RATE));

  // Dmaj9 -> Bm7 -> Gmaj7 -> A6 fingerstyle chord progression
  const chords = [
    [50, 57, 61, 64, 66], // Dmaj9
    [47, 54, 57, 62, 66], // Bm7
    [43, 50, 54, 59, 66], // Gmaj7
    [45, 52, 57, 61, 66], // A6
  ];

  const pattern = [0, 2, 3, 4, 2, 3, 1, 4];

  chords.forEach((chord, barIdx) => {
    const barStart = barIdx * 4 * beat;
    // Warm bass root hold
    addWarmKeys(buf, barStart, 3.8 * beat, midiToFreq(chord[0] - 12), 0.14);

    // Eight eighth-note arpeggio plucks per bar
    pattern.forEach((noteSlot, stepIdx) => {
      const t = barStart + stepIdx * (beat * 0.5);
      const midi = chord[noteSlot];
      addPluck(buf, t, 1.55, midiToFreq(midi), 0.19);
    });
  });

  // Soft delay echo pass for ambient guitar depth
  const delaySamples = Math.floor(0.357 * SAMPLE_RATE); // dotted eighth feel
  for (let i = delaySamples; i < buf.length; i++) {
    buf[i] += buf[i - delaySamples] * 0.24;
  }

  return buf;
}

function renderLofiStudyLoop(): Float32Array {
  // 96 BPM, 4 bars -> 16 beats = 10.0s
  const beat = 60 / 96;
  const totalSec = 16 * beat;
  const buf = new Float32Array(Math.floor(totalSec * SAMPLE_RATE));

  // Fmaj7 -> Em7 -> Dm9 -> Cmaj7
  const chords = [
    [53, 57, 60, 64],
    [52, 55, 59, 62],
    [50, 53, 57, 64],
    [48, 52, 55, 59],
  ];

  chords.forEach((chord, barIdx) => {
    const barStart = barIdx * 4 * beat;
    // Chord hit on beat 1 & subtle syncopation on beat 3.5
    chord.forEach((m, idx) => {
      addWarmKeys(buf, barStart + idx * 0.014, 2.6 * beat, midiToFreq(m), 0.11);
      addWarmKeys(
        buf,
        barStart + 2.5 * beat + idx * 0.01,
        1.4 * beat,
        midiToFreq(m),
        0.075
      );
    });

    // Simple lo-fi groove
    addKick(buf, barStart, 0.34);
    addKick(buf, barStart + 2.25 * beat, 0.26);
    addBrushSnare(buf, barStart + beat, 0.17);
    addBrushSnare(buf, barStart + 3 * beat, 0.18);

    for (let h = 0; h < 8; h++) {
      const swing = h % 2 === 1 ? 0.03 : 0;
      addClosedHat(buf, barStart + h * 0.5 * beat + swing, h % 2 === 0 ? 0.08 : 0.05);
    }
  });

  // Gentle dusty vinyl texture
  let seed = 424242;
  for (let i = 0; i < buf.length; i++) {
    seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
    const hiss = ((seed / 0x3fffffff) - 1) * 0.008;
    buf[i] += hiss;
  }

  return buf;
}

function renderSoftElectronicLoop(): Float32Array {
  // 78 BPM, 4 bars -> 16 beats = ~12.307s
  const beat = 60 / 78;
  const totalSec = 16 * beat;
  const buf = new Float32Array(Math.floor(totalSec * SAMPLE_RATE));

  // Am9 -> Fmaj7 -> Cmaj7 -> G6
  const chords = [
    [45, 52, 59, 60, 64],
    [41, 48, 57, 60, 64],
    [48, 55, 59, 64, 67],
    [43, 50, 59, 62, 64],
  ];

  const melodyOffsets = [4, 3, 2, 4, 3, 2, 4, 1];

  chords.forEach((chord, barIdx) => {
    const barStart = barIdx * 4 * beat;
    // Warm sub pulse
    addWarmKeys(buf, barStart, 1.9 * beat, midiToFreq(chord[0]), 0.18);
    addWarmKeys(buf, barStart + 2 * beat, 1.9 * beat, midiToFreq(chord[0]), 0.16);
    // Airy pad middle voices
    addWarmKeys(buf, barStart, 3.8 * beat, midiToFreq(chord[1]), 0.08);
    addWarmKeys(buf, barStart, 3.8 * beat, midiToFreq(chord[2]), 0.075);

    // Delicate bell synth arpeggio
    melodyOffsets.forEach((slot, stepIdx) => {
      const t = barStart + stepIdx * 0.5 * beat;
      addSoftBell(buf, t, 0.85, midiToFreq(chord[slot] + 12), 0.12);
    });

    addKick(buf, barStart, 0.25);
    addKick(buf, barStart + 2 * beat, 0.22);
    addClosedHat(buf, barStart + 1 * beat, 0.055);
    addClosedHat(buf, barStart + 3 * beat, 0.055);
  });

  return buf;
}

function normalizeBuffer(buf: Float32Array) {
  let peak = 0;
  for (let i = 0; i < buf.length; i++) {
    const abs = Math.abs(buf[i]);
    if (abs > peak) peak = abs;
  }
  const target = 0.78;
  const gain = peak > 0.001 ? target / peak : 1;
  for (let i = 0; i < buf.length; i++) {
    buf[i] *= gain;
  }
}

export function createSynthLoopUrl(preset: SynthTrackPreset): {
  url: string;
  durationSec: number;
} {
  let samples: Float32Array;
  if (preset === 'ambient-guitar') {
    samples = renderAmbientGuitarLoop();
  } else if (preset === 'lofi-study') {
    samples = renderLofiStudyLoop();
  } else {
    samples = renderSoftElectronicLoop();
  }

  normalizeBuffer(samples);
  const blob = encodeWavMono(samples, SAMPLE_RATE);
  const url = URL.createObjectURL(blob);
  return { url, durationSec: samples.length / SAMPLE_RATE };
}
