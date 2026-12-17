'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SparkleBurst, ChevronStreak } from '@/components/EditorialGfx';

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

interface PortfolioExperienceContextValue {
  mode: NavigationMode;
  focusedPage: FocusedPageKey | null;
  isMuted: boolean;
  toggleMute: () => void;
  activeSection: string;
  navigateToSection: (href: string) => void;
  exitFocusedMode: () => void;
  playClick: () => void;
  playHover: () => void;
  playJump: () => void;
  playHit: () => void;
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

const SECTION_META: Record<
  string,
  { kind: TransitionKind; code: string; label: string }
> = {
  '#top': { kind: 'vermilion-wipe', code: '00', label: 'FREE SCROLL // HERO' },
  '#about': { kind: 'paper-wipe', code: '01', label: 'ABOUT // PROFILE' },
  '#services': { kind: 'line-scan', code: '02', label: 'EXPLORE // PRACTICE' },
  '#work': { kind: 'frame-reveal', code: '03', label: 'WORK // BUILDS' },
  '#journal': {
    kind: 'camera-shutter',
    code: '04',
    label: 'PHOTO // CONTACT SHEET',
  },
  '#sound': { kind: 'waveform', code: '05', label: 'SOUND // NOTES' },
  '#contact': { kind: 'vermilion-wipe', code: '06', label: 'CONTACT // INBOX' },
};

export default function PortfolioExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isMuted, setIsMuted] = useState(true); // UI SFX muted by default
  const [focusedPage, setFocusedPage] = useState<FocusedPageKey | null>(null);
  const [activeSection, setActiveSection] = useState('');
  const [transition, setTransition] = useState<TransitionState | null>(null);

  const sfxCtxRef = useRef<AudioContext | null>(null);
  const timersRef = useRef<number[]>([]);
  const transitionIdRef = useRef(0);
  const focusedPageRef = useRef<FocusedPageKey | null>(null);
  const lastHoverAtRef = useRef(0);
  const lastClickAtRef = useRef(0);

  useEffect(() => {
    focusedPageRef.current = focusedPage;
  }, [focusedPage]);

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

  // Subtle synthesized UI SFX (strictly silent until user enables SFX ON)
  const playClick = useCallback(() => {
    if (isMuted) return;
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
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.032);
      gain.gain.setValueAtTime(0.038, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // Ignore AudioContext state errors
    }
  }, [isMuted, ensureSfxContext]);

  const playHover = useCallback(() => {
    if (isMuted) return;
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
      osc.frequency.setValueAtTime(840, now);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.018);
      gain.gain.setValueAtTime(0.016, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.025);
    } catch {
      // Ignore AudioContext state errors
    }
  }, [isMuted, ensureSfxContext]);

  const playPaperWhoosh = useCallback(() => {
    if (isMuted) return;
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
      filter.frequency.setValueAtTime(500, now);
      filter.frequency.exponentialRampToValueAtTime(1600, now + 0.15);
      filter.Q.setValueAtTime(1.4, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } catch {
      // Ignore AudioContext state errors
    }
  }, [isMuted, ensureSfxContext]);

  const playCameraShutter = useCallback(() => {
    if (isMuted) return;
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
        gain.gain.setValueAtTime(0.06, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.032);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(now + offset);
      });
    } catch {
      // Ignore AudioContext state errors
    }
  }, [isMuted, ensureSfxContext]);

  const playWaveformBlip = useCallback(() => {
    if (isMuted) return;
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
        gain.gain.linearRampToValueAtTime(0.024, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.19);
      });
    } catch {
      // Ignore AudioContext state errors
    }
  }, [isMuted, ensureSfxContext]);

  const playJump = useCallback(() => {
    if (isMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.065);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch {
      // Ignore AudioContext state errors
    }
  }, [isMuted, ensureSfxContext]);

  const playHit = useCallback(() => {
    if (isMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(170, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.11);
      gain.gain.setValueAtTime(0.048, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } catch {
      // Ignore AudioContext state errors
    }
  }, [isMuted, ensureSfxContext]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (!next) {
        const ctx = ensureSfxContext();
        if (ctx) {
          try {
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(587.33, now);
            gain.gain.setValueAtTime(0.028, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.07);
          } catch {
            // Ignore AudioContext state errors
          }
        }
      }
      return next;
    });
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
      const meta = SECTION_META[href] ?? {
        kind: 'paper-wipe',
        code: '01',
        label: 'SECTION',
      };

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
      setTransition({ id, href, ...meta });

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

  // Return to Free Scroll Mode (Hero at top, all sections unlocked)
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

  // Enter or switch Focused Page Mode when navbar links are clicked (or return on #top)
  const navigateToSection = useCallback(
    (href: string) => {
      if (!href.startsWith('#')) return;

      if (href === '#top') {
        exitFocusedMode();
        return;
      }

      const targetKey = HREF_TO_PAGE[href];
      if (!targetKey) return;

      // Ignore redundant click if already viewing that Focused Page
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

  // Escape exits Focused Page Mode (yields if a menu/dialog already consumed it)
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

  // Sync Browser Back / Forward with Free Scroll & Focused Page modes cleanly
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
        mode,
        focusedPage,
        isMuted,
        toggleMute,
        activeSection,
        navigateToSection,
        exitFocusedMode,
        playClick,
        playHover,
        playJump,
        playHit,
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
                  INDEXING CAPABILITIES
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
