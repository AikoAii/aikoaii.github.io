'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SparkleBurst, ChevronStreak } from '@/components/EditorialGfx';
import { portfolioConfig, pickText } from '@/lib/portfolio-config';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

export default function IntroCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const { language } = usePortfolioExperience();
  const { identity, ui } = portfolioConfig;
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
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col justify-between bg-[#0A0A0B] px-6 py-8 text-[#F4F1EA] photocopy-scanlines md:px-10 md:py-10"
        >
          <div className="flex items-center justify-between font-mono-tabular text-[11px] tracking-widest text-[#8E8C86]">
            <span>ISSUE // 01</span>
            <SparkleBurst className="h-4 w-4 text-[#E63B2E]" />
          </div>

          <div className="flex items-center justify-between gap-4 border-y border-[#F4F1EA]/15 py-6">
            <span className="font-bitmap text-3xl tracking-wider text-[#F4F1EA] sm:text-5xl">
              「{identity.brandMark}」
            </span>
            <div className="flex items-center gap-3">
              <span className="hidden font-mono-tabular text-xs tracking-widest text-[#8E8C86] sm:inline">
                {ui.introSubtitle}
              </span>
              <ChevronStreak className="h-4 w-14 text-[#E63B2E]" />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-tabular text-[10px] tracking-widest text-[#8E8C86]">
            <span>{identity.name}</span>
            <span>{pickText(ui.introPlate, language)}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
