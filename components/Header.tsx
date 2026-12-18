'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
  Volume2,
  VolumeX,
  SlidersHorizontal,
} from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from 'motion/react';
import { portfolioConfig, pickText } from '@/lib/portfolio-config';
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
  const [mixerOpen, setMixerOpen] = useState(false);
  const mixerContainerRef = useRef<HTMLDivElement>(null);

  const { navigation, ui } = portfolioConfig;
  const {
    language,
    setLanguage,
    uiMuted,
    uiVolume,
    setUiVolume,
    toggleUiMute,
    pianoMuted,
    pianoVolume,
    setPianoVolume,
    togglePianoMute,
    catMuted,
    catVolume,
    setCatVolume,
    toggleCatMute,
    activeSection,
    focusedPage,
    navigateToSection,
    playHover,
    playClick,
    playZap,
  } = usePortfolioExperience();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileOpen && !mixerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        setMixerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, mixerOpen]);

  useEffect(() => {
    if (!mixerOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        mixerContainerRef.current &&
        !mixerContainerRef.current.contains(e.target as Node)
      ) {
        setMixerOpen(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [mixerOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileOpen(false);
    setMixerOpen(false);
    playClick();
    navigateToSection(href);
  };

  const anyChannelActive = !uiMuted || !pianoMuted || !catMuted;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#F4F1EA]/12 bg-[#0A0A0B]/94 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-6 md:gap-4 lg:gap-8 md:px-10">
        {/* Zone 1: Compact Typographic Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          onMouseEnter={playHover}
          aria-label={
            focusedPage !== null
              ? `${navigation.brandLabel} — ${pickText(ui.brandReturnTooltip, language)}`
              : `${navigation.brandLabel} — ${pickText(ui.brandTopTooltip, language)}`
          }
          data-cursor-label={focusedPage !== null ? 'FREE' : 'TOP'}
          className="inline-flex shrink-0 items-baseline gap-2 whitespace-nowrap font-bitmap text-base tracking-wider text-[#F4F1EA] transition-colors duration-200 hover:text-[#E63B2E] sm:text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
        >
          <span>{navigation.brandLabel}</span>
          <span
            aria-hidden="true"
            className="hidden font-mono-tabular text-[10px] tracking-widest text-[#8E8C86] sm:inline"
          >
            {focusedPage !== null ? pickText(ui.focusedBadge, language) : 'ISSUE.01'}
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 lg:gap-6 md:flex"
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
                <span>{pickText(link.label, language)}</span>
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

        {/* Zone 3: ID | EN Switch + Audio Channels Popover + Contact CTA + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Language Switcher: ID | EN */}
          <div
            role="group"
            aria-label={pickText(ui.langSwitchAria, language)}
            className="inline-flex h-9 shrink-0 items-center border border-[#F4F1EA]/20 bg-[#111114] p-0.5 font-mono-tabular text-[10px] tracking-wider sm:h-10"
          >
            <button
              type="button"
              onClick={() => {
                setLanguage('id');
                playZap();
              }}
              onMouseEnter={playHover}
              aria-pressed={language === 'id'}
              data-cursor-label="GO"
              className={`h-full px-2 font-semibold transition-colors ${
                language === 'id'
                  ? 'bg-[#E63B2E] text-[#F4F1EA]'
                  : 'text-[#8E8C86] hover:text-[#F4F1EA]'
              }`}
            >
              ID
            </button>
            <span aria-hidden="true" className="px-0.5 text-[#8E8C86]/40">
              |
            </span>
            <button
              type="button"
              onClick={() => {
                setLanguage('en');
                playZap();
              }}
              onMouseEnter={playHover}
              aria-pressed={language === 'en'}
              data-cursor-label="GO"
              className={`h-full px-2 font-semibold transition-colors ${
                language === 'en'
                  ? 'bg-[#F4F1EA] text-[#0A0A0B]'
                  : 'text-[#8E8C86] hover:text-[#F4F1EA]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Independent Audio Channels Popover Controller */}
          <div ref={mixerContainerRef} className="relative">
            <div className="flex h-9 items-center border border-[#F4F1EA]/20 sm:h-10">
              <button
                type="button"
                onClick={toggleUiMute}
                onMouseEnter={playHover}
                aria-pressed={!uiMuted}
                aria-label={
                  uiMuted ? pickText(ui.audioOn, language) : pickText(ui.audioOff, language)
                }
                data-cursor-label="PLAY"
                className={`inline-flex h-full items-center gap-1.5 px-2 font-mono-tabular text-[10px] tracking-wider whitespace-nowrap transition-colors sm:px-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E] ${
                  !uiMuted
                    ? 'bg-[#E63B2E]/18 text-[#F4F1EA]'
                    : 'text-[#8E8C86] hover:text-[#F4F1EA]'
                }`}
              >
                {anyChannelActive ? (
                  <Volume2 className="h-3.5 w-3.5 text-[#E63B2E]" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span className="hidden lg:inline">
                  {uiMuted ? pickText(ui.audioOff, language) : pickText(ui.audioOn, language)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMixerOpen((prev) => !prev);
                  playClick();
                }}
                onMouseEnter={playHover}
                aria-expanded={mixerOpen}
                aria-label={pickText(ui.audioMixerTitle, language)}
                data-cursor-label="OPEN"
                className={`inline-flex h-full w-8 items-center justify-center border-l border-[#F4F1EA]/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E] ${
                  mixerOpen
                    ? 'bg-[#F4F1EA] text-[#0A0A0B]'
                    : 'text-[#8E8C86] hover:text-[#F4F1EA]'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <AnimatePresence>
              {mixerOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 top-full mt-2 w-72 border border-[#F4F1EA]/25 bg-[#0A0A0B] p-4 text-[#F4F1EA] shadow-xl z-50"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-[#F4F1EA]/15 pb-2">
                    <span className="font-mono-tabular text-[10px] tracking-widest text-[#E63B2E]">
                      {pickText(ui.audioMixerTitle, language)}
                    </span>
                    <span className="font-mono-tabular text-[10px] text-[#8E8C86]">
                      03 CH
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {/* Channel 1: UI SFX */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono-tabular text-[10px] tracking-wider">
                        <span>{pickText(ui.audioUiSfx, language)}</span>
                        <button
                          type="button"
                          onClick={toggleUiMute}
                          className={`border px-2 py-0.5 transition-colors ${
                            !uiMuted
                              ? 'border-[#E63B2E] bg-[#E63B2E] text-[#F4F1EA]'
                              : 'border-[#F4F1EA]/20 text-[#8E8C86] hover:text-[#F4F1EA]'
                          }`}
                        >
                          {!uiMuted ? 'ON' : 'MUTED'}
                        </button>
                      </div>
                      <input
                        type="range"
                        min={0.1}
                        max={1}
                        step={0.05}
                        value={uiVolume}
                        aria-label={pickText(ui.audioUiSfx, language)}
                        onChange={(e) => setUiVolume(Number(e.target.value))}
                        className="h-1.5 w-full cursor-pointer accent-[#E63B2E]"
                      />
                    </div>

                    {/* Channel 2: Piano & Loops */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono-tabular text-[10px] tracking-wider">
                        <span>{pickText(ui.audioPianoTracks, language)}</span>
                        <button
                          type="button"
                          onClick={togglePianoMute}
                          className={`border px-2 py-0.5 transition-colors ${
                            !pianoMuted
                              ? 'border-[#E63B2E] bg-[#E63B2E] text-[#F4F1EA]'
                              : 'border-[#F4F1EA]/20 text-[#8E8C86] hover:text-[#F4F1EA]'
                          }`}
                        >
                          {!pianoMuted ? 'ON' : 'MUTED'}
                        </button>
                      </div>
                      <input
                        type="range"
                        min={0.1}
                        max={1}
                        step={0.05}
                        value={pianoVolume}
                        aria-label={pickText(ui.audioPianoTracks, language)}
                        onChange={(e) => setPianoVolume(Number(e.target.value))}
                        className="h-1.5 w-full cursor-pointer accent-[#E63B2E]"
                      />
                    </div>

                    {/* Channel 3: Cat Runner */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono-tabular text-[10px] tracking-wider">
                        <span>{pickText(ui.audioCatRunner, language)}</span>
                        <button
                          type="button"
                          onClick={toggleCatMute}
                          className={`border px-2 py-0.5 transition-colors ${
                            !catMuted
                              ? 'border-[#E63B2E] bg-[#E63B2E] text-[#F4F1EA]'
                              : 'border-[#F4F1EA]/20 text-[#8E8C86] hover:text-[#F4F1EA]'
                          }`}
                        >
                          {!catMuted ? 'ON' : 'MUTED'}
                        </button>
                      </div>
                      <input
                        type="range"
                        min={0.1}
                        max={1}
                        step={0.05}
                        value={catVolume}
                        aria-label={pickText(ui.audioCatRunner, language)}
                        onChange={(e) => setCatVolume(Number(e.target.value))}
                        className="h-1.5 w-full cursor-pointer accent-[#E63B2E]"
                      />
                    </div>
                  </div>

                  <p className="mt-3 border-t border-[#F4F1EA]/12 pt-2 font-mono-tabular text-[10px] text-[#8E8C86]">
                    {pickText(ui.audioMutedHint, language)}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <MagneticWrapper soundKind="zap">
            <a
              href={navigation.ctaHref}
              onClick={(e) => handleNavClick(e, navigation.ctaHref)}
              data-cursor-label="OPEN"
              className="inline-flex min-h-[36px] sm:min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap border border-[#F4F1EA]/25 bg-[#F4F1EA] px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0A0A0B] transition-colors duration-200 hover:border-[#E63B2E] hover:bg-[#E63B2E] hover:text-[#F4F1EA] sm:px-4 sm:py-2 sm:text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
            >
              <span>{pickText(navigation.ctaLabel, language)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </MagneticWrapper>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              playClick();
            }}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? pickText(ui.closeMenuAria, language)
                : pickText(ui.openMenuAria, language)
            }
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center border border-[#F4F1EA]/20 text-[#F4F1EA] transition-colors duration-200 hover:border-[#E63B2E] hover:text-[#E63B2E] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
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
                    <span>{pickText(link.label, language)}</span>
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
