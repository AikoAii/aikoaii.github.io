'use client';

import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';
import MagneticWrapper from '@/components/MagneticWrapper';

const MOBILE_JP_LABELS: Record<string, string> = {
  '#about': '私について',
  '#services': '開発領域',
  '#work': '制作実績',
  '#journal': '写真記録',
  '#sound': '音楽ノート',
};

const SECTION_IDS = ['about', 'services', 'work', 'journal', 'sound', 'contact'];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const { navigation } = portfolioConfig;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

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

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#F4F1EA]/12 bg-[#0A0A0B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 md:gap-8 md:px-10">
        {/* Zone 1: Compact Typographic Wordmark */}
        <a
          href="#top"
          className="inline-flex items-baseline gap-2 whitespace-nowrap shrink-0 font-bitmap text-lg tracking-wider text-[#F4F1EA] transition-colors duration-200 hover:text-[#E63B2E] sm:text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
        >
          <span>{navigation.brandLabel}</span>
          <span
            aria-hidden="true"
            className="hidden font-jp text-[10px] tracking-widest text-[#8E8C86] sm:inline"
          >
            創作誌
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links with Active Chapter Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navigation.links.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`group relative whitespace-nowrap shrink-0 py-1 font-mono-tabular text-xs font-medium tracking-widest transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E] ${
                  isActive
                    ? 'text-[#F4F1EA]'
                    : 'text-[#8E8C86] hover:text-[#F4F1EA]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[#E63B2E] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Magnetic Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <MagneticWrapper>
            <a
              href={navigation.ctaHref}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#F4F1EA]/25 bg-[#F4F1EA] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A0A0B] transition-colors duration-200 hover:border-[#E63B2E] hover:bg-[#E63B2E] hover:text-[#F4F1EA] sm:px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
            >
              <span>{navigation.ctaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </MagneticWrapper>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#F4F1EA]/20 text-[#F4F1EA] transition-colors duration-200 hover:border-[#E63B2E] hover:text-[#E63B2E] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Hairline Vermilion Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-[#E63B2E]"
      />

      {/* Touch-Friendly Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#F4F1EA]/12 bg-[#0A0A0B] px-5 py-4 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#F4F1EA]/10">
              {navigation.links.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`flex min-h-[46px] items-center justify-between py-2.5 text-sm font-medium tracking-wider transition-colors ${
                      isActive ? 'text-[#E63B2E]' : 'text-[#F4F1EA] hover:text-[#E63B2E]'
                    }`}
                  >
                    <span className="font-mono-tabular">{link.label}</span>
                    <span className="font-jp text-xs text-[#8E8C86]">
                      {MOBILE_JP_LABELS[link.href] ?? ''}
                    </span>
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
