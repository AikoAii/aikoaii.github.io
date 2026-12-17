'use client';

import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isSuppressed, setIsSuppressed] = useState(false);
  const [hoverKind, setHoverKind] = useState<'default' | 'interactive'>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 660, damping: 42, mass: 0.24 });
  const smoothY = useSpring(cursorY, { stiffness: 660, damping: 42, mass: 0.24 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches && !prefersReducedMotion);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);

      const rawTarget = e.target;
      const target =
        rawTarget instanceof Element
          ? rawTarget
          : rawTarget instanceof Node
            ? rawTarget.parentElement
            : null;

      if (!target) {
        setIsSuppressed(false);
        setHoverKind('default');
        setCursorLabel('');
        return;
      }

      const suppressed = Boolean(target.closest('[data-cursor-suppress="true"]'));
      setIsSuppressed(suppressed);

      if (suppressed) {
        setHoverKind('default');
        setCursorLabel('');
        return;
      }

      const labeledEl = target.closest('[data-cursor-label]');
      const interactiveEl = target.closest(
        'a, button, input[type="range"], [role="button"]'
      );

      if (labeledEl) {
        setHoverKind('interactive');
        setCursorLabel(labeledEl.getAttribute('data-cursor-label') || '');
      } else if (interactiveEl) {
        setHoverKind('interactive');
        setCursorLabel(interactiveEl.tagName.toUpperCase() === 'A' ? 'OPEN' : '');
      } else {
        setHoverKind('default');
        setCursorLabel('');
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 360);
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      {/* Subtle Click Feedback Graphic Ripples */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            aria-hidden="true"
            initial={{ opacity: 0.75, scale: 0.4 }}
            animate={{ opacity: 0, scale: 2.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            style={{ left: r.x, top: r.y }}
            className="pointer-events-none fixed z-50 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E63B2E]"
          />
        ))}
      </AnimatePresence>

      {/* Main Desktop Reticle Cursor */}
      {isVisible && !isSuppressed && (
        <motion.div
          aria-hidden="true"
          style={{ x: smoothX, y: smoothY }}
          className="pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{
                scale: hoverKind === 'interactive' ? 1.55 : 1,
                borderColor:
                  hoverKind === 'interactive'
                    ? 'rgba(230, 59, 46, 0.95)'
                    : 'rgba(244, 241, 234, 0.65)',
              }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="flex h-7 w-7 items-center justify-center rounded-full border mix-blend-difference"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E63B2E]" />
            </motion.div>

            {cursorLabel && (
              <motion.span
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                className="absolute left-9 whitespace-nowrap border border-[#E63B2E] bg-[#0A0A0B]/95 px-1.5 py-0.5 font-mono-tabular text-[9px] font-semibold tracking-widest text-[#F4F1EA]"
              >
                {cursorLabel}
              </motion.span>
            )}
          </div>
        </motion.div>
      )}
    </>
  );
}
