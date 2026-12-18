'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { portfolioConfig, pickText } from '@/lib/portfolio-config';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

type CursorMode = 'default' | 'photo' | 'work' | 'sound';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const { language } = usePortfolioExperience();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isSuppressed, setIsSuppressed] = useState(false);
  const [cursorMode, setCursorMode] = useState<CursorMode>('default');
  const [hoverKind, setHoverKind] = useState<'default' | 'interactive'>('default');
  const [rawCursorLabel, setRawCursorLabel] = useState<string>('');
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const coordRef = useRef<HTMLSpanElement | null>(null);
  const labelWrapRef = useRef<HTMLSpanElement | null>(null);
  const rippleTimersRef = useRef<number[]>([]);
  const lastStateRef = useRef<{
    visible: boolean;
    suppressed: boolean;
    mode: CursorMode;
    hover: 'default' | 'interactive';
    label: string;
  }>({
    visible: false,
    suppressed: false,
    mode: 'default',
    hover: 'default',
    label: '',
  });

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 720, damping: 44, mass: 0.22 });
  const smoothY = useSpring(cursorY, { stiffness: 720, damping: 44, mass: 0.22 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches && !prefersReducedMotion);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const timers = rippleTimersRef.current;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      if (!lastStateRef.current.visible) {
        lastStateRef.current.visible = true;
        setIsVisible(true);
      }

      const rawTarget = e.target;
      const target =
        rawTarget instanceof Element
          ? rawTarget
          : rawTarget instanceof Node
            ? rawTarget.parentElement
            : null;

      if (!target) {
        if (lastStateRef.current.suppressed) {
          lastStateRef.current.suppressed = false;
          setIsSuppressed(false);
        }
        if (lastStateRef.current.mode !== 'default') {
          lastStateRef.current.mode = 'default';
          setCursorMode('default');
        }
        if (lastStateRef.current.hover !== 'default') {
          lastStateRef.current.hover = 'default';
          setHoverKind('default');
        }
        if (lastStateRef.current.label !== '') {
          lastStateRef.current.label = '';
          setRawCursorLabel('');
        }
        return;
      }

      // Suppress custom cursor on native form fields, editable text, and marked suppress zones
      const suppressed = Boolean(
        target.closest(
          '[data-cursor-suppress="true"], input:not([type="range"]), textarea, select, [contenteditable="true"]'
        )
      );
      if (suppressed !== lastStateRef.current.suppressed) {
        lastStateRef.current.suppressed = suppressed;
        setIsSuppressed(suppressed);
      }

      if (suppressed) {
        if (lastStateRef.current.hover !== 'default') {
          lastStateRef.current.hover = 'default';
          setHoverKind('default');
        }
        if (lastStateRef.current.label !== '') {
          lastStateRef.current.label = '';
          setRawCursorLabel('');
        }
        return;
      }

      const modeAttr = target
        .closest('[data-cursor-mode]')
        ?.getAttribute('data-cursor-mode');
      const nextMode: CursorMode =
        modeAttr === 'photo' || modeAttr === 'work' || modeAttr === 'sound'
          ? modeAttr
          : 'default';

      if (nextMode !== lastStateRef.current.mode) {
        lastStateRef.current.mode = nextMode;
        setCursorMode(nextMode);
      }

      const nearRight = e.clientX > window.innerWidth - 156;
      const nearBottom = e.clientY > window.innerHeight - 64;

      // Direct DOM write for zero React re-renders during crosshair coordinate tracking
      if (nextMode === 'work' && coordRef.current) {
        const px = String(Math.max(0, Math.round(e.clientX))).padStart(4, '0');
        const py = String(Math.max(0, Math.round(e.clientY))).padStart(4, '0');
        coordRef.current.textContent = `X:${px} Y:${py}`;
        coordRef.current.style.left = nearRight ? 'auto' : '24px';
        coordRef.current.style.right = nearRight ? '24px' : 'auto';
        coordRef.current.style.top = nearBottom ? 'auto' : '24px';
        coordRef.current.style.bottom = nearBottom ? '24px' : 'auto';
      }

      if (labelWrapRef.current) {
        labelWrapRef.current.style.left = nearRight ? 'auto' : '28px';
        labelWrapRef.current.style.right = nearRight ? '28px' : 'auto';
        labelWrapRef.current.style.top = nearBottom ? '20px' : '-22px';
      }

      const labeledEl = target.closest('[data-cursor-label]');
      const interactiveEl = target.closest(
        'a, button, input[type="range"], [role="button"]'
      );

      let nextHover: 'default' | 'interactive' = 'default';
      let nextLabel = '';

      if (labeledEl) {
        nextHover = 'interactive';
        nextLabel = labeledEl.getAttribute('data-cursor-label') || '';
      } else if (interactiveEl) {
        nextHover = 'interactive';
        nextLabel = interactiveEl.tagName.toUpperCase() === 'A' ? 'OPEN' : '';
      }

      if (nextHover !== lastStateRef.current.hover) {
        lastStateRef.current.hover = nextHover;
        setHoverKind(nextHover);
      }
      if (nextLabel !== lastStateRef.current.label) {
        lastStateRef.current.label = nextLabel;
        setRawCursorLabel(nextLabel);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-2), { id, x: e.clientX, y: e.clientY }]);
      const tid = window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 340);
      timers.push(tid);
    };

    const handleLeave = () => {
      if (lastStateRef.current.visible) {
        lastStateRef.current.visible = false;
        setIsVisible(false);
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handleLeave);
      for (const tid of timers) {
        window.clearTimeout(tid);
      }
      timers.length = 0;
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) {
    return null;
  }

  const isInteractive = hoverKind === 'interactive';
  const cursorLabelMap = portfolioConfig.ui.cursorLabels as Record<
    string,
    { en: string; id: string }
  >;
  const displayLabel = rawCursorLabel
    ? cursorLabelMap[rawCursorLabel]
      ? pickText(cursorLabelMap[rawCursorLabel], language)
      : rawCursorLabel
    : '';

  return (
    <>
      {/* Subtle Click Feedback Laser Ring Ripples */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            aria-hidden="true"
            initial={{ opacity: 0.8, scale: 0.35 }}
            animate={{ opacity: 0, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            style={{ left: r.x, top: r.y }}
            className="pointer-events-none fixed z-50 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E63B2E]"
          >
            <span className="h-1 w-1 bg-[#E63B2E]" />
          </motion.span>
        ))}
      </AnimatePresence>

      {/* Main Section-Aware Desktop Reticle Cursor */}
      {isVisible && !isSuppressed && (
        <motion.div
          aria-hidden="true"
          style={{ x: smoothX, y: smoothY }}
          className="pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative flex items-center justify-center">
            {/* MODE: DEFAULT */}
            {cursorMode === 'default' && (
              <motion.div
                animate={{
                  scale: isInteractive ? 1.45 : 1,
                  borderColor: isInteractive
                    ? 'rgba(230, 59, 46, 0.95)'
                    : 'rgba(244, 241, 234, 0.7)',
                }}
                transition={{ duration: 0.14, ease: 'easeOut' }}
                className="flex h-7 w-7 items-center justify-center rounded-full border mix-blend-difference"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#E63B2E]" />
              </motion.div>
            )}

            {/* MODE: PHOTO — Camera Reticle */}
            {cursorMode === 'photo' && (
              <motion.div
                animate={{ scale: isInteractive ? 1.16 : 1 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="relative flex h-10 w-10 items-center justify-center"
              >
                <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l-[1.5px] border-t-[1.5px] border-[#E63B2E]" />
                <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r-[1.5px] border-t-[1.5px] border-[#E63B2E]" />
                <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-[1.5px] border-l-[1.5px] border-[#E63B2E]" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b-[1.5px] border-r-[1.5px] border-[#E63B2E]" />
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#F4F1EA]/70 mix-blend-difference">
                  <span className="h-1 w-1 rounded-full bg-[#E63B2E]" />
                </span>
              </motion.div>
            )}

            {/* MODE: WORK — Precision Crosshair + Edge-Aware X/Y Coordinates */}
            {cursorMode === 'work' && (
              <div className="relative flex h-10 w-10 items-center justify-center">
                <span className="absolute h-px w-10 bg-[#E63B2E]/85" />
                <span className="absolute h-10 w-px bg-[#E63B2E]/85" />
                <span
                  className={`h-3.5 w-3.5 border transition-transform duration-150 ${
                    isInteractive
                      ? 'scale-125 border-[#E63B2E]'
                      : 'scale-100 border-[#F4F1EA]/80 mix-blend-difference'
                  }`}
                />
                <span className="absolute h-1 w-1 bg-[#E63B2E]" />
                <span
                  ref={coordRef}
                  className="absolute whitespace-nowrap bg-[#0A0A0B]/92 px-1.5 py-0.5 font-mono-tabular text-[9px] tracking-wider text-[#F4F1EA] ring-1 ring-[#E63B2E]/70"
                  style={{ left: '24px', top: '24px' }}
                >
                  X:0000 Y:0000
                </span>
              </div>
            )}

            {/* MODE: SOUND — Equalizer Reticle */}
            {cursorMode === 'sound' && (
              <motion.div
                animate={{ scale: isInteractive ? 1.22 : 1 }}
                transition={{ duration: 0.14, ease: 'easeOut' }}
                className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#E63B2E]/80"
              >
                <div className="flex items-center gap-[2px]">
                  <span className="h-1.5 w-[1.5px] bg-[#F4F1EA]" />
                  <span className="h-3 w-[1.5px] bg-[#E63B2E]" />
                  <span className="h-2 w-[1.5px] bg-[#F4F1EA]" />
                </div>
              </motion.div>
            )}

            {/* Edge-Aware Localized Action Label */}
            <span
              ref={labelWrapRef}
              className="pointer-events-none absolute whitespace-nowrap"
              style={{ left: '28px', top: '-22px' }}
            >
              {displayLabel && (
                <motion.span
                  initial={{ opacity: 0, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-block border border-[#E63B2E] bg-[#0A0A0B]/95 px-1.5 py-0.5 font-mono-tabular text-[9px] font-semibold tracking-widest text-[#F4F1EA]"
                >
                  {displayLabel}
                </motion.span>
              )}
            </span>
          </div>
        </motion.div>
      )}
    </>
  );
}
