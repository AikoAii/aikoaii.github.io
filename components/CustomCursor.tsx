'use client';

import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isSuppressed, setIsSuppressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 620, damping: 42, mass: 0.25 });
  const smoothY = useSpring(cursorY, { stiffness: 620, damping: 42, mass: 0.25 });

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

      const target = e.target as HTMLElement | null;
      if (!target) return;

      setIsSuppressed(Boolean(target.closest('[data-cursor-suppress="true"]')));
      setIsInteractive(
        Boolean(target.closest('a, button, input[type="range"], [role="button"]'))
      );
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !isVisible || isSuppressed) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      className="pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
    >
      <motion.div
        animate={{
          scale: isInteractive ? 1.55 : 1,
          borderColor: isInteractive
            ? 'rgba(230, 59, 46, 0.95)'
            : 'rgba(244, 241, 234, 0.65)',
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="flex h-7 w-7 items-center justify-center rounded-full border"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#E63B2E]" />
      </motion.div>
    </motion.div>
  );
}
