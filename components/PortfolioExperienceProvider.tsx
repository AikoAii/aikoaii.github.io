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

type TransitionKind =
  | 'paper-wipe'
  | 'line-scan'
  | 'frame-reveal'
  | 'camera-shutter'
  | 'waveform'
  | 'vermilion-wipe';

interface TransitionState {
  href: string;
  kind: TransitionKind;
  code: string;
  label: string;
}

interface PortfolioExperienceContextValue {
  isMuted: boolean;
  toggleMute: () => void;
  activeSection: string;
  navigateToSection: (href: string) => void;
  playClick: () => void;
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

const SECTION_META: Record<
  string,
  { kind: TransitionKind; code: string; label: string }
> = {
  '#top': { kind: 'vermilion-wipe', code: '00', label: 'ISSUE // TOP' },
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

const OBSERVED_IDS = ['about', 'services', 'work', 'journal', 'sound', 'contact'];
const EQUALIZER_BARS = [34, 62, 86, 48, 92, 58, 76, 40, 84, 68, 52, 78, 44, 64];

export default function PortfolioExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isMuted, setIsMuted] = useState(true); // Muted by default
  const [activeSection, setActiveSection] = useState('');
  const [transition, setTransition] = useState<TransitionState | null>(null);

  const sfxCtxRef = useRef<AudioContext | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTransitionTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const ensureSfxContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!sfxCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      sfxCtxRef.current = new Ctx();
    }
    if (sfxCtxRef.current.state === 'suspended') {
      void sfxCtxRef.current.resume();
    }
    return sfxCtxRef.current;
  }, []);

  useEffect(() => {
    return () => {
      clearTransitionTimers();
      if (sfxCtxRef.current) {
        void sfxCtxRef.current.close();
        sfxCtxRef.current = null;
      }
    };
  }, [clearTransitionTimers]);

  // Subtle synthesized UI SFX (only plays when user explicitly unmutes)
  const playClick = useCallback(() => {
    if (isMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.032);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }, [isMuted, ensureSfxContext]);

  const playPaperWhoosh = useCallback(() => {
    if (isMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.18);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.exponentialRampToValueAtTime(1600, now + 0.16);
    filter.Q.setValueAtTime(1.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }, [isMuted, ensureSfxContext]);

  const playCameraShutter = useCallback(() => {
    if (isMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    [0, 0.06].forEach((offset, idx) => {
      const len = Math.floor(ctx.sampleRate * 0.035);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const arr = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        arr[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(idx === 0 ? 1100 : 1600, now + offset);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.065, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.035);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now + offset);
    });
  }, [isMuted, ensureSfxContext]);

  const playWaveformBlip = useCallback(() => {
    if (isMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    [329.63, 493.88].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.025, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    });
  }, [isMuted, ensureSfxContext]);

  const playJump = useCallback(() => {
    if (isMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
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
  }, [isMuted, ensureSfxContext]);

  const playHit = useCallback(() => {
    if (isMuted) return;
    const ctx = ensureSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(170, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.11);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }, [isMuted, ensureSfxContext]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (!next) {
        // Initialize audio context cleanly on explicit unmute gesture
        const ctx = ensureSfxContext();
        if (ctx) {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(587.33, now);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.07);
        }
      }
      return next;
    });
  }, [ensureSfxContext]);

  // Passive active section observer during manual native scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const id of OBSERVED_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Support browser back/forward hash navigation
  useEffect(() => {
    const handleHashOrPop = () => {
      const hash = window.location.hash;
      if (!hash) {
        setActiveSection('');
        return;
      }
      setActiveSection(hash);
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    };

    window.addEventListener('popstate', handleHashOrPop);
    window.addEventListener('hashchange', handleHashOrPop);
    return () => {
      window.removeEventListener('popstate', handleHashOrPop);
      window.removeEventListener('hashchange', handleHashOrPop);
    };
  }, [prefersReducedMotion]);

  // Page-like navigation transition (covers screen -> jumps cleanly -> reveals)
  const navigateToSection = useCallback(
    (href: string) => {
      if (!href.startsWith('#')) return;
      const meta = SECTION_META[href] ?? {
        kind: 'paper-wipe',
        code: '01',
        label: 'SECTION',
      };

      const jumpToTarget = () => {
        if (window.location.hash !== href) {
          window.history.pushState(null, '', href);
        }
        setActiveSection(href);
        if (href === '#top') {
          window.scrollTo({ top: 0, behavior: 'auto' });
          return;
        }
        const el = document.getElementById(href.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: 'auto' });
        }
      };

      if (prefersReducedMotion) {
        jumpToTarget();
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

      setTransition({ href, ...meta });

      const jumpTimer = window.setTimeout(() => {
        jumpToTarget();
      }, 270);

      const exitTimer = window.setTimeout(() => {
        setTransition(null);
      }, 610);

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

  return (
    <PortfolioExperienceContext.Provider
      value={{
        isMuted,
        toggleMute,
        activeSection,
        navigateToSection,
        playClick,
        playJump,
        playHit,
      }}
    >
      {children}

      {/* Section-Specific Graphic Transition Curtain (only on nav clicks, ~600ms) */}
      <AnimatePresence>
        {transition && (
          <motion.div
            key={transition.href + transition.kind}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          >
            {transition.kind === 'paper-wipe' && (
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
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
                transition={{ duration: 0.24 }}
                className="relative flex h-full w-full flex-col justify-between bg-[#0A0A0B] px-6 py-10 text-[#F4F1EA] photocopy-scanlines md:px-10"
              >
                <motion.div
                  initial={{ top: '0%' }}
                  animate={{ top: '100%' }}
                  transition={{ duration: 0.52, ease: 'linear' }}
                  className="absolute inset-x-0 h-[3px] bg-[#E63B2E]"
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
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                  className="h-1/2 w-full border-b-2 border-[#E63B2E] bg-[#0A0A0B]"
                />
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '100%' }}
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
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
              <div className="relative flex h-full w-full items-center justify-center bg-[#0A0A0B]/95">
                {/* Circular aperture iris snap */}
                <motion.div
                  initial={{ scale: 2.2, opacity: 0.2 }}
                  animate={{ scale: 0.12, opacity: 1 }}
                  exit={{ scale: 2.4, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="h-[110vmax] w-[110vmax] rounded-full border-[18px] border-[#F4F1EA]/25 bg-[#0A0A0B]"
                />
                {/* Viewfinder reticle & label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#E63B2E]">
                    <span className="h-3 w-px bg-[#E63B2E]" />
                    <span className="absolute h-px w-3 bg-[#E63B2E]" />
                  </div>
                  <span className="font-mono-tabular text-xs tracking-widest text-[#F4F1EA]">
                    {transition.label}
                  </span>
                </div>
              </div>
            )}

            {transition.kind === 'waveform' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24 }}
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
                        duration: 0.24,
                        delay: i * 0.015,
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
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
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
