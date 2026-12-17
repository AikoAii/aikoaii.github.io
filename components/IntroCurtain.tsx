'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export default function IntroCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 520);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col justify-between bg-[#0A0A0B] px-6 py-8 text-[#F4F1EA] md:px-10 md:py-10"
        >
          <div className="flex items-center justify-between font-mono-tabular text-[11px] tracking-widest text-[#8E8C86]">
            <span>ISSUE 01 — 「AIKO」</span>
            <span className="font-jp text-[#E63B2E]">創刊号</span>
          </div>

          <div className="flex items-baseline justify-between gap-4 border-y border-[#F4F1EA]/15 py-6">
            <span className="font-bitmap text-3xl tracking-wider text-[#F4F1EA] sm:text-5xl">
              「AIKO」
            </span>
            <span className="font-jp text-xs tracking-[0.25em] text-[#8E8C86] sm:text-sm">
              創作 · 開発 · 写真 · 音楽
            </span>
          </div>

          <div className="flex items-center justify-between font-mono-tabular text-[10px] tracking-widest text-[#8E8C86]">
            <span>ANNUR MUSTHOFA</span>
            <span>LOADING PLATE</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
