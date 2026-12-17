'use client';

import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';
import MagneticWrapper from '@/components/MagneticWrapper';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

const SECTION_NUMBERS: Record<string, string> = {
  '#about': '01',
  '#services': '02',
  '#work': '03',
  '#journal': '04',
  '#sound': '05',
};

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { navigation } = portfolioConfig;
  const {
    isMuted,
    toggleMute,
    activeSection,
    focusedPage,
    navigateToSection,
    playHover,
    playClick,
  } = usePortfolioExperience();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileOpen(false);
    playClick();
    navigateToSection(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#F4F1EA]/12 bg-[#0A0A0B]/94 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 md:gap-8 md:px-10">
        {/* Zone 1: Compact Typographic Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          onMouseEnter={playHover}
          aria-label={
            focusedPage !== null
              ? `${navigation.brandLabel} — Return to Free Scroll Mode`
              : `${navigation.brandLabel} — Back to top`
          }
          data-cursor-label={focusedPage !== null ? 'FREE' : 'TOP'}
          className="inline-flex shrink-0 items-baseline gap-2 whitespace-nowrap font-bitmap text-lg tracking-wider text-[#F4F1EA] transition-colors duration-200 hover:text-[#E63B2E] sm:text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
        >
          <span>{navigation.brandLabel}</span>
          <span
            aria-hidden="true"
            className="hidden font-mono-tabular text-[10px] tracking-widest text-[#8E8C86] sm:inline"
          >
            {focusedPage !== null ? 'FOCUSED' : 'ISSUE.01'}
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links with Page-Like Transitions */}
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
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={playHover}
                data-cursor-label="GO"
                className={`group relative shrink-0 whitespace-nowrap py-1 font-mono-tabular text-xs font-medium tracking-widest transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E] ${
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

        {/* Zone 3: Optional UI SFX Mute Toggle + Magnetic Contact CTA + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleMute}
            onMouseEnter={playHover}
            aria-pressed={!isMuted}
            aria-label={isMuted ? 'Enable UI sound effects' : 'Mute UI sound effects'}
            title={isMuted ? 'UI Sound: Muted (Click to enable)' : 'UI Sound: On'}
            data-cursor-label={isMuted ? 'SFX ON' : 'MUTE'}
            className={`inline-flex h-10 items-center gap-1.5 border px-2.5 font-mono-tabular text-[10px] tracking-wider transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E] ${
              isMuted
                ? 'border-[#F4F1EA]/18 text-[#8E8C86] hover:border-[#E63B2E] hover:text-[#F4F1EA]'
                : 'border-[#E63B2E] bg-[#E63B2E]/15 text-[#F4F1EA]'
            }`}
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#E63B2E]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isMuted ? 'SFX OFF' : 'SFX ON'}</span>
          </button>

          <MagneticWrapper>
            <a
              href={navigation.ctaHref}
              onClick={(e) => handleNavClick(e, navigation.ctaHref)}
              data-cursor-label="OPEN"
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
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F4F1EA]/20 text-[#F4F1EA] transition-colors duration-200 hover:border-[#E63B2E] hover:text-[#E63B2E] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Hairline Vermilion Scroll / Mode Progress Bar */}
      {focusedPage !== null ? (
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-[#E63B2E]"
        />
      ) : (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-[#E63B2E]"
        />
      )}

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
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col divide-y divide-[#F4F1EA]/10"
            >
              {navigation.links.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`flex min-h-[46px] items-center justify-between py-2.5 font-mono-tabular text-sm font-medium tracking-wider transition-colors ${
                      isActive ? 'text-[#E63B2E]' : 'text-[#F4F1EA] hover:text-[#E63B2E]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-xs text-[#8E8C86]">
                      {SECTION_NUMBERS[link.href] ?? ''}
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
