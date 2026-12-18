'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SparkleBurst, ChevronStreak } from '@/components/EditorialGfx';
import {
  portfolioConfig,
  pickText,
  type Language,
} from '@/lib/portfolio-config';

export type FocusedPageKey =
  | 'about'
  | 'explore'
  | 'work'
  | 'photo'
  | 'sound'
  | 'contact';

export type NavigationMode = 'free' | 'focused';

type TransitionKind =
  | 'paper-wipe'
  | 'line-scan'
  | 'frame-reveal'
  | 'camera-shutter'
  | 'waveform'
  | 'vermilion-wipe';

interface TransitionState {
  id: number;
  href: string;
  kind: TransitionKind;
  code: string;
  label: string;
}

interface AudioPrefsState {
  uiMuted: boolean;
  uiVolume: number;
  pianoMuted: boolean;
  pianoVolume: number;
  catMuted: boolean;
  catVolume: number;
}

const DEFAULT_AUDIO_PREFS: AudioPrefsState = {
  uiMuted: true,
  uiVolume: 0.7,
  pianoMuted: true,
  pianoVolume: 0.75,
  catMuted: true,
  catVolume: 0.75,
};

const AUDIO_STORAGE_KEY = 'aiko_audio_prefs_v1';
const LANG_STORAGE_KEY = 'aiko_lang';

interface PortfolioExperienceContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  mode: NavigationMode;
  focusedPage: FocusedPageKey | null;
  activeSection: string;
  navigateToSection: (href: string) => void;
  exitFocusedMode: () => void;
  // Independent Audio Channel States
  uiMuted: boolean;
  uiVolume: number;
  setUiMuted: (muted: boolean) => void;
  setUiVolume: (vol: number) => void;
  toggleUiMute: () => void;
  pianoMuted: boolean;
  pianoVolume: number;
  setPianoMuted: (muted: boolean) => void;
  setPianoVolume: (vol: number) => void;
  togglePianoMute: () => void;
  catMuted: boolean;
  catVolume: number;
  setCatMuted: (muted: boolean) => void;
  setCatVolume: (vol: number) => void;
  toggleCatMute: () => void;
  // SFX Methods
  playClick: () => void;
  playHover: () => void;
  playZap: () => void;
  playCatJump: () => void;
  playCatLand: () => void;
  playCatScore: () => void;
  playCatHit: () => void;
  playCatGameOver: () => void;
}

const PortfolioExperienceContext =
  createContext<PortfolioExperienceContextValue | null>(null);

export function usePortfolioExperience() {
  const ctx = useContext(PortfolioExperienceContext);
  if (!ctx) {
    throw new Error(
      'usePortfolioExperience must be used inside PortfolioExperienceProvider'
    );
  }
  return ctx;
}

const HREF_TO_PAGE: Record<string, FocusedPageKey> = {
  '#about': 'about',
  '#services': 'explore',
  '#work': 'work',
  '#journal': 'photo',
  '#sound': 'sound',
  '#contact': 'contact',
};

const OBSERVED_IDS = ['about', 'services', 'work', 'journal', 'sound', 'contact'];
const EQUALIZER_BARS = [34, 62, 86, 48, 92, 58, 76, 40, 84, 68, 52, 78, 44, 64];

const SECTION_KIND_CODE: Record<string, { kind: TransitionKind; code: string }> = {
  '#top': { kind: 'vermilion-wipe', code: '00' },
  '#about': { kind: 'paper-wipe', code: '01' },
  '#services': { kind: 'line-scan', code: '02' },
  '#work': { kind: 'frame-reveal', code: '03' },
  '#journal': { kind: 'camera-shutter', code: '04' },
  '#sound': { kind: 'waveform', code: '05' },
  '#contact': { kind: 'vermilion-wipe', code: '06' },
};

function clampVolume(v: unknown, fallback: number): number {
  if (typeof v !== 'number' || Number.isNaN(v)) return fallback;
  return Math.max(0.05, Math.min(1, v));
}

export default function PortfolioExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const langListeners = useRef(new Set<() => void>());
  const audioListeners = useRef(new Set<() => void>());
  const cachedAudioRef = useRef<{ raw: string | null; value: AudioPrefsState }>({
    raw: null,
    value: DEFAULT_AUDIO_PREFS,
  });

  const subscribeLang = useCallback((cb: () => void) => {
    langListeners.current.add(cb);
    const onStorage = (e: StorageEvent) => {
      if (e.key === LANG_STORAGE_KEY) cb();
    };
    window.addEventListener('storage', onStorage);
    return () => {
      langListeners.current.delete(cb);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const getLangSnapshot = useCallback((): Language => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch {
      // Ignore storage error
    }
    return 'en';
  }, []);

  const language = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    () => 'en' as Language
  );

  const subscribeAudio = useCallback((cb: () => void) => {
    audioListeners.current.add(cb);
    const onStorage = (e: StorageEvent) => {
      if (e.key === AUDIO_STORAGE_KEY) cb();
    };
    window.addEventListener('storage', onStorage);
    return () => {
      audioListeners.current.delete(cb);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const getAudioSnapshot = useCallback((): AudioPrefsState => {
    try {
      const raw = window.localStorage.getItem(AUDIO_STORAGE_KEY);
      if (raw === cachedAudioRef.current.raw) {
        return cachedAudioRef.current.value;
      }
      if (!raw) {
        cachedAudioRef.current = { raw: null, value: DEFAULT_AUDIO_PREFS };
        return DEFAULT_AUDIO_PREFS;
      }
      const parsed = JSON.parse(raw) as Partial<AudioPrefsState>;
      const merged: AudioPrefsState = {
        uiMuted: typeof parsed.uiMuted === 'boolean' ? parsed.uiMuted : true,
        uiVolume: clampVolume(parsed.uiVolume, DEFAULT_AUDIO_PREFS.uiVolume),
        pianoMuted:
          typeof parsed.pianoMuted === 'boolean' ? parsed.pianoMuted : true,
        pianoVolume: clampVolume(
          parsed.pianoVolume,
          DEFAULT_AUDIO_PREFS.pianoVolume
        ),
        catMuted:
          typeof parsed.catMuted === 'boolean' ? parsed.catMuted : true,
        catVolume: clampVolume(parsed.catVolume, DEFAULT_AUDIO_PREFS.catVolume),
      };
      cachedAudioRef.current = { raw, value: merged };
      return merged;
    } catch {
      return DEFAULT_AUDIO_PREFS;
    }
  }, []);

  const audioPrefs = useSyncExternalStore(
    subscribeAudio,
    getAudioSnapshot,
    () => DEFAULT_AUDIO_PREFS
  );

  const writeAudioPrefs = useCallback(
    (updater: (prev: AudioPrefsState) => AudioPrefsState) => {
      const prev = getAudioSnapshot();
      const next = updater(prev);
      try {
        const serialized = JSON.stringify(next);
        window.localStorage.setItem(AUDIO_STORAGE_KEY, serialized);
        cachedAudioRef.current = { raw: serialized, value: next };
      } catch {
        cachedAudioRef.current = { raw: null, value: next };
      }
      audioListeners.current.forEach((cb) => cb());
      return next;
    },
    [getAudioSnapshot]
  );

  const setLanguage = useCallback((lang: Language) => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage error
    }
    langListeners.current.forEach((cb) => cb());
  }, []);

  const toggleLanguage = useCallback(() => {
    const next: Language = getLangSnapshot() === 'en' ? 'id' : 'en';
    setLanguage(next);
  }, [getLangSnapshot, setLanguage]);

  const [focusedPage, setFocusedPage] = useState<FocusedPageKey | null>(null);
  const [activeSection, setActiveSection] = useState('');
  const [transition, setTransition] = useState<TransitionState | null>(null);

  const sfxCtxRef = useRef<AudioContext | null>(null);
  const timersRef = useRef<number[]>([]);
  const transitionIdRef = useRef(0);
  const focusedPageRef = useRef<FocusedPageKey | null>(null);
  const languageRef = useRef<Language>('en');
  const audioPrefsRef = useRef<AudioPrefsState>(DEFAULT_AUDIO_PREFS);
  const lastHoverAtRef = useRef(0);
  const lastClickAtRef = useRef(0);
  const lastZapAtRef = useRef(0);

  useEffect(() => {
    focusedPageRef.current = focusedPage;
  }, [focusedPage]);

  useEffect(() => {
    languageRef.current = language;
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  useEffect(() => {
    audioPrefsRef.current = audioPrefs;
  }, [audioPrefs]);

  const mode: NavigationMode = focusedPage !== null ? 'focused' : 'free';

  const clearTransitionTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const ensureSfxContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!sfxCtxRef.current || sfxCtxRef.current.state === 'closed') {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      try {
        sfxCtxRef.current = new Ctx();
      } catch {
        return null;
      }
    }
    if (sfxCtxRef.current.state === 'suspended') {
      void sfxCtxRef.current.resume().catch(() => {});
    }
    return sfxCtxRef.current;
  }, []);

  useEffect(() => {
    return () => {
      clearTransitionTimers();
      if (sfxCtxRef.current && sfxCtxRef.current.state !== 'closed') {
        void sfxCtxRef.current.close().catch(() => {});
        sfxCtxRef.current = null;
      }
    };
  }, [clearTransitionTimers]);

  // Lock main document scroll in Focused Page Mode; restore cleanly on exit/unmount
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (focusedPage !== null) {
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
    } else {
      html.style.overflow = '';
      body.style.overflow = '';
    }

    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
    };
  }, [focusedPage]);

  const playTonePing = useCallback(
    (freq: number, vol = 0.03) => {
      const ctx = ensureSfxContext();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.07);
      } catch {
        // Ignore AudioContext errors
      }
    },
    [ensureSfxContext]
  );

  // Channel 1: UI SFX
  const setUiMuted = useCallback(
    (muted: boolean) => {
      const next = writeAudioPrefs((prev) => ({ ...prev, uiMuted: muted }));
      if (!muted) {
        playTonePing(587.33, 0.03 * next.uiVolume);
      }
    },
    [writeAudioPrefs, playTonePing]
  );

  const setUiVolume = useCallback(
    (vol: number) => {
      writeAudioPrefs((prev) => ({ ...prev, uiVolume: clampVolume(vol, 0.7) }));
    },
    [writeAudioPrefs]
  );

  const toggleUiMute = useCallback(() => {
    const next = writeAudioPrefs((prev) => ({ ...prev, uiMuted: !prev.uiMuted }));
    if (!next.uiMuted) {
      playTonePing(587.33, 0.03 * next.uiVolume);
    }
  }, [writeAudioPrefs, playTonePing]);

  // Channel 2: Piano & Loops
  const setPianoMuted = useCallback(
    (muted: boolean) => {
      const next = writeAudioPrefs((prev) => ({ ...prev, pianoMuted: muted }));
      if (!muted) {
        playTonePing(659.25, 0.028 * next.pianoVolume);
      }
    },
    [writeAudioPrefs, playTonePing]
  );

  const setPianoVolume = useCallback(
    (vol: number) => {
      writeAudioPrefs((prev) => ({
        ...prev,
        pianoVolume: clampVolume(vol, 0.75),
      }));
    },
    [writeAudioPrefs]
  );

  const togglePianoMute = useCallback(() => {
    const next = writeAudioPrefs((prev) => ({
      ...prev,
      pianoMuted: !prev.pianoMuted,
    }));
    if (!next.pianoMuted) {
      playTonePing(659.25, 0.028 * next.pianoVolume);
    }
  }, [writeAudioPrefs, playTonePing]);

  // Channel 3: Cat Runner SFX
  const setCatMuted = useCallback(
    (muted: boolean) => {
      const next = writeAudioPrefs((prev) => ({ ...prev, catMuted: muted }));
      if (!muted) {
        playTonePing(783.99, 0.028 * next.catVolume);
      }
    },
    [writeAudioPrefs, playTonePing]
  );

  const setCatVolume = useCallback(
    (vol: number) => {
      writeAudioPrefs((prev) => ({
        ...prev,
        catVolume: clampVolume(vol, 0.75),
      }));
    },
    [writeAudioPrefs]
  );

  const toggleCatMute = useCallback(() => {
    const next = writeAudioPrefs((prev) => ({
      ...prev,
      catMuted: !prev.catMuted,
    }));
    if (!next.catMuted) {
      playTonePing(783.99, 0.028 * next.catVolume);
    }
  }, [writeAudioPrefs, playTonePing]);

  // UI SFX Synthesizers
  const playClick = useCallback(() => {
    const { uiMuted, uiVolume } = audioPrefsRef.current;
    if (uiMuted) return;
    const nowMs = performance.now();
    if (nowMs - lastClickAtRef.current < 45) return;
    lastClickAtRef.current = nowMs;

    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.032);
      gain.gain.setValueAtTime(0.045 * uiVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.042);
    } catch {
      // Ignore AudioContext state errors
    }
  }, [ensureSfxContext]);

  const playHover = useCallback(() => {
    const { uiMuted, uiVolume } = audioPrefsRef.current;
    if (uiMuted) return;
    const nowMs = performance.now();
    if (nowMs - lastHoverAtRef.current < 90) return;
    lastHoverAtRef.current = nowMs;

    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.018);
      gain.gain.setValueAtTime(0.018 * uiVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.026);
    } catch {
      // Ignore AudioContext state errors
    }
  }, [ensureSfxContext]);

  // Crisp short retro-tech laser zap for important CTAs, mode shifts, & actions
  const playZap = useCallback(() => {
    const { uiMuted, uiVolume } = audioPrefsRef.current;
    if (uiMuted) return;
    const nowMs = performance.now();
    if (nowMs - lastZapAtRef.current < 65) return;
    lastZapAtRef.current = nowMs;

    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1020, now);
      osc.frequency.exponentialRampToValueAtTime(250, now + 0.072);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2800, now);
      filter.frequency.exponentialRampToValueAtTime(680, now + 0.072);

      gain.gain.setValueAtTime(0.042 * uiVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.078);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.085);
    } catch {
      // Ignore AudioContext state errors
    }
  }, [ensureSfxContext]);

  const playPaperWhoosh = useCallback(() => {
    const { uiMuted, uiVolume } = audioPrefsRef.current;
    if (uiMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const bufferSize = Math.floor(ctx.sampleRate * 0.16);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.exponentialRampToValueAtTime(1650, now + 0.15);
      filter.Q.setValueAtTime(1.4, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.05 * uiVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } catch {
      // Ignore AudioContext state errors
    }
  }, [ensureSfxContext]);

  const playCameraShutter = useCallback(() => {
    const { uiMuted, uiVolume } = audioPrefsRef.current;
    if (uiMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;

      [0, 0.065].forEach((offset, idx) => {
        const len = Math.floor(ctx.sampleRate * 0.032);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const arr = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          arr[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;

        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(idx === 0 ? 1150 : 1750, now + offset);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.075 * uiVolume, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.032);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(now + offset);
      });
    } catch {
      // Ignore AudioContext state errors
    }
  }, [ensureSfxContext]);

  const playWaveformBlip = useCallback(() => {
    const { uiMuted, uiVolume } = audioPrefsRef.current;
    if (uiMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [329.63, 493.88].forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.03 * uiVolume, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.19);
      });
    } catch {
      // Ignore AudioContext state errors
    }
  }, [ensureSfxContext]);

  // Cat Runner Game Audio Engine (independent channel)
  const playCatJump = useCallback(() => {
    const { catMuted, catVolume } = audioPrefsRef.current;
    if (catMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.07);
      gain.gain.setValueAtTime(0.042 * catVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } catch {
      // Ignore AudioContext errors
    }
  }, [ensureSfxContext]);

  const playCatLand = useCallback(() => {
    const { catMuted, catVolume } = audioPrefsRef.current;
    if (catMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(72, now + 0.04);
      gain.gain.setValueAtTime(0.036 * catVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch {
      // Ignore AudioContext errors
    }
  }, [ensureSfxContext]);

  const playCatScore = useCallback(() => {
    const { catMuted, catVolume } = audioPrefsRef.current;
    if (catMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const notes = [659.25, 987.77];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.055;
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.034 * catVolume, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.1);
      });
    } catch {
      // Ignore AudioContext errors
    }
  }, [ensureSfxContext]);

  const playCatHit = useCallback(() => {
    const { catMuted, catVolume } = audioPrefsRef.current;
    if (catMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(58, now + 0.12);
      gain.gain.setValueAtTime(0.062 * catVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    } catch {
      // Ignore AudioContext errors
    }
  }, [ensureSfxContext]);

  const playCatGameOver = useCallback(() => {
    const { catMuted, catVolume } = audioPrefsRef.current;
    if (catMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const notes = [349.23, 293.66, 220];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + 0.08 + idx * 0.09;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.045 * catVolume, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.13);
      });
    } catch {
      // Ignore AudioContext errors
    }
  }, [ensureSfxContext]);

  // Passive IntersectionObserver ONLY in Free Scroll Mode
  useEffect(() => {
    if (focusedPage !== null) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
    );

    for (const id of OBSERVED_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const handleScrollTopReset = () => {
      if (window.scrollY < 180) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleScrollTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTopReset);
    };
  }, [focusedPage]);

  // Trigger interruptible graphic transition
  const runTransition = useCallback(
    (href: string, onMidpoint: () => void) => {
      const kindCode = SECTION_KIND_CODE[href] ?? {
        kind: 'paper-wipe' as TransitionKind,
        code: '01',
      };
      const localizedMap = portfolioConfig.ui.transitions;
      const localizedLabel = localizedMap[href]
        ? pickText(localizedMap[href], languageRef.current)
        : 'SECTION';

      if (prefersReducedMotion) {
        clearTransitionTimers();
        setTransition(null);
        onMidpoint();
        return;
      }

      clearTransitionTimers();

      if (href === '#journal') {
        playCameraShutter();
      } else if (href === '#sound') {
        playWaveformBlip();
      } else {
        playPaperWhoosh();
      }

      const id = ++transitionIdRef.current;
      setTransition({
        id,
        href,
        kind: kindCode.kind,
        code: kindCode.code,
        label: localizedLabel,
      });

      const jumpTimer = window.setTimeout(() => {
        if (transitionIdRef.current !== id) return;
        onMidpoint();
      }, 240);

      const exitTimer = window.setTimeout(() => {
        if (transitionIdRef.current !== id) return;
        setTransition(null);
      }, 580);

      timersRef.current.push(jumpTimer, exitTimer);
    },
    [
      prefersReducedMotion,
      clearTransitionTimers,
      playCameraShutter,
      playWaveformBlip,
      playPaperWhoosh,
    ]
  );

  const exitFocusedMode = useCallback(() => {
    const cleanUrl = window.location.pathname + window.location.search;
    if (focusedPageRef.current === null) {
      if (window.location.hash) {
        window.history.pushState(null, '', cleanUrl);
      }
      setActiveSection('');
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      return;
    }

    runTransition('#top', () => {
      if (window.location.hash) {
        window.history.pushState({ focusedPage: null }, '', cleanUrl);
      }
      setFocusedPage(null);
      setActiveSection('');
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }, [prefersReducedMotion, runTransition]);

  const navigateToSection = useCallback(
    (href: string) => {
      if (!href.startsWith('#')) return;

      if (href === '#top') {
        exitFocusedMode();
        return;
      }

      const targetKey = HREF_TO_PAGE[href];
      if (!targetKey) return;

      if (focusedPageRef.current === targetKey) {
        return;
      }

      runTransition(href, () => {
        if (window.location.hash !== href) {
          window.history.pushState({ focusedPage: targetKey }, '', href);
        }
        setFocusedPage(targetKey);
        setActiveSection(href);
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    },
    [exitFocusedMode, runTransition]
  );

  // Escape exits Focused Page Mode (yields if menu/popover consumed it)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (focusedPageRef.current !== null) {
        exitFocusedMode();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [exitFocusedMode]);

  useEffect(() => {
    const syncWithLocation = () => {
      clearTransitionTimers();
      transitionIdRef.current += 1;
      setTransition(null);

      const hash = window.location.hash;
      const mapped = HREF_TO_PAGE[hash] ?? null;

      if (mapped) {
        setFocusedPage(mapped);
        setActiveSection(hash);
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setFocusedPage(null);
        setActiveSection('');
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', syncWithLocation);
    window.addEventListener('hashchange', syncWithLocation);
    return () => {
      window.removeEventListener('popstate', syncWithLocation);
      window.removeEventListener('hashchange', syncWithLocation);
    };
  }, [clearTransitionTimers]);

  return (
    <PortfolioExperienceContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        mode,
        focusedPage,
        activeSection,
        navigateToSection,
        exitFocusedMode,
        uiMuted: audioPrefs.uiMuted,
        uiVolume: audioPrefs.uiVolume,
        setUiMuted,
        setUiVolume,
        toggleUiMute,
        pianoMuted: audioPrefs.pianoMuted,
        pianoVolume: audioPrefs.pianoVolume,
        setPianoMuted,
        setPianoVolume,
        togglePianoMute,
        catMuted: audioPrefs.catMuted,
        catVolume: audioPrefs.catVolume,
        setCatMuted,
        setCatVolume,
        toggleCatMute,
        playClick,
        playHover,
        playZap,
        playCatJump,
        playCatLand,
        playCatScore,
        playCatHit,
        playCatGameOver,
      }}
    >
      {children}

      {/* Interruptible Section-Specific Page Transition Curtain (~580ms) */}
      <AnimatePresence mode="wait">
        {transition && (
          <motion.div
            key={transition.id}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          >
            {transition.kind === 'paper-wipe' && (
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full w-full flex-col justify-between bg-[#F3EFE6] px-6 py-10 text-[#0E0E10] zine-grain-light md:px-10"
              >
                <div className="flex items-center justify-between font-mono-tabular text-xs tracking-widest">
                  <span>{transition.code}</span>
                  <SparkleBurst className="h-5 w-5 text-[#E63B2E]" />
                </div>
                <div className="flex items-center justify-between border-y border-[#0E0E10]/20 py-5">
                  <span className="font-bitmap text-2xl sm:text-4xl">
                    {transition.label}
                  </span>
                  <ChevronStreak className="h-4 w-16 text-[#E63B2E]" />
                </div>
                <span className="font-mono-tabular text-[11px] text-[#0E0E10]/60">
                  PAPER PLATE // WIPE
                </span>
              </motion.div>
            )}

            {transition.kind === 'line-scan' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative flex h-full w-full flex-col justify-between bg-[#0A0A0B] px-6 py-10 text-[#F4F1EA] photocopy-scanlines md:px-10"
              >
                <motion.div
                  initial={{ y: '-10vh' }}
                  animate={{ y: '105vh' }}
                  transition={{ duration: 0.48, ease: 'linear' }}
                  className="absolute inset-x-0 top-0 h-[3px] bg-[#E63B2E]"
                />
                <span className="font-mono-tabular text-xs text-[#E63B2E]">
                  SCAN // {transition.code}
                </span>
                <div className="flex items-baseline justify-between border-y border-[#F4F1EA]/15 py-5">
                  <span className="font-bitmap text-2xl sm:text-4xl">
                    {transition.label}
                  </span>
                  <SparkleBurst className="h-5 w-5 text-[#E63B2E]" />
                </div>
                <span className="font-mono-tabular text-[11px] text-[#8E8C86]">
                  INDEXING PRACTICE
                </span>
              </motion.div>
            )}

            {transition.kind === 'frame-reveal' && (
              <div className="relative flex h-full w-full flex-col">
                <motion.div
                  initial={{ y: '-100%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="h-1/2 w-full border-b-2 border-[#E63B2E] bg-[#0A0A0B]"
                />
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '100%' }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="h-1/2 w-full bg-[#111114]"
                />
                <div className="absolute inset-0 flex items-center justify-center px-6">
                  <div className="flex items-center gap-4 border border-[#F4F1EA]/25 bg-[#0A0A0B] px-6 py-4">
                    <SparkleBurst className="h-4 w-4 text-[#E63B2E]" />
                    <span className="font-bitmap text-xl text-[#F4F1EA] sm:text-3xl">
                      {transition.label}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {transition.kind === 'camera-shutter' && (
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0A0B]/92">
                <motion.div
                  initial={{ y: '-100%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-0 top-0 h-1/2 border-b border-[#F4F1EA]/20 bg-[#0A0A0B]"
                />
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '100%' }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-0 bottom-0 h-1/2 border-t border-[#F4F1EA]/20 bg-[#0A0A0B]"
                />

                <motion.div
                  initial={{ scale: 2.1, rotate: -24, opacity: 0.25 }}
                  animate={{ scale: 0.42, rotate: 0, opacity: 1 }}
                  exit={{ scale: 2.3, rotate: 20, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex h-[70vmax] w-[70vmax] items-center justify-center rounded-full border-2 border-dashed border-[#F4F1EA]/30"
                >
                  <div className="h-[72%] w-[72%] rounded-full border border-[#E63B2E]/65" />
                </motion.div>

                <motion.div
                  initial={{ scale: 1.24, opacity: 0.4 }}
                  animate={{ scale: 0.96, opacity: 1 }}
                  exit={{ scale: 1.12, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute flex flex-col items-center justify-center gap-3 text-center"
                >
                  <div className="relative flex h-20 w-24 items-center justify-center">
                    <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-[#E63B2E]" />
                    <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-[#E63B2E]" />
                    <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#E63B2E]" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#E63B2E]" />
                    <span className="h-4 w-px bg-[#F4F1EA]" />
                    <span className="absolute h-px w-4 bg-[#F4F1EA]" />
                  </div>
                  <span className="font-mono-tabular text-[11px] tracking-widest text-[#F4F1EA]">
                    {transition.label}
                  </span>
                </motion.div>
              </div>
            )}

            {transition.kind === 'waveform' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex h-full w-full flex-col justify-between bg-[#0A0A0B] px-6 py-10 text-[#F4F1EA] md:px-10"
              >
                <span className="font-mono-tabular text-xs text-[#E63B2E]">
                  SIGNAL // {transition.code}
                </span>
                <div className="mx-auto flex h-28 w-full max-w-2xl items-center justify-center gap-2">
                  {EQUALIZER_BARS.map((h, i) => (
                    <motion.span
                      key={i}
                      initial={{ scaleY: 0.15 }}
                      animate={{ scaleY: h / 100 }}
                      exit={{ scaleY: 0.1 }}
                      transition={{
                        duration: 0.22,
                        delay: i * 0.012,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`h-full w-2.5 origin-center ${
                        i % 3 === 0 ? 'bg-[#E63B2E]' : 'bg-[#F4F1EA]'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-bitmap text-xl text-[#F4F1EA]">
                  {transition.label}
                </span>
              </motion.div>
            )}

            {transition.kind === 'vermilion-wipe' && (
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full w-full flex-col justify-between bg-[#E63B2E] px-6 py-10 text-[#0A0A0B] md:px-10"
              >
                <span className="font-mono-tabular text-xs font-semibold tracking-widest">
                  ISSUE // {transition.code}
                </span>
                <div className="flex items-center justify-between border-y border-[#0A0A0B]/25 py-5">
                  <span className="font-bitmap text-3xl text-[#F4F1EA] sm:text-5xl">
                    {transition.label}
                  </span>
                  <SparkleBurst className="h-6 w-6 text-[#0A0A0B]" />
                </div>
                <span className="font-mono-tabular text-[11px] font-semibold">
                  DIRECT TRANSMISSION
                </span>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </PortfolioExperienceContext.Provider>
  );
}
