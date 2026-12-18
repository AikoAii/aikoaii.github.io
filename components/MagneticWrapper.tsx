'use client';

import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  withClickSound?: boolean;
  soundKind?: 'click' | 'zap';
}

export default function MagneticWrapper({
  children,
  className = 'inline-block',
  strength = 0.22,
  withClickSound = true,
  soundKind = 'click',
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const { playClick, playHover, playZap } = usePortfolioExperience();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches && !prefersReducedMotion);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      playHover();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canHover || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-6, Math.min(6, offsetX * strength)));
    rawY.set(Math.max(-5, Math.min(5, offsetY * strength)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={canHover ? { x, y } : undefined}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => {
        if (!withClickSound) return;
        if (soundKind === 'zap') {
          playZap();
        } else {
          playClick();
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
