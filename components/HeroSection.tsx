'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { portfolioConfig, pickText } from '@/lib/portfolio-config';
import {
  ChevronStreak,
  DoodleCrossCluster,
  EditorialSparkGrid,
  OrbitSwoosh,
  SparkleBurst,
} from '@/components/EditorialGfx';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

const SPOTLIGHT_RADIUS = 36;

const MUSTHOFA_SCRIPT_VARIANTS = [
  {
    key: 'sacramento',
    className:
      'font-script-sacramento font-normal italic text-[1.10em] tracking-[0.01em]',
  },
  {
    key: 'allura',
    className:
      'font-script-allura font-normal italic text-[1.06em] tracking-[0.01em]',
  },
  {
    key: 'parisienne',
    className:
      'font-script-parisienne font-normal italic text-[1.02em] tracking-[0.01em]',
  },
] as const;

export default function HeroSection() {
  const { identity, hero } = portfolioConfig;
  const { language, playClick, playHover } = usePortfolioExperience();
  const annurRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const [isSpotlightActive, setIsSpotlightActive] = useState(false);
  const [activeFontIdx, setActiveFontIdx] = useState(0);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const rawRadius = useMotionValue(0);

  const gfxRawX = useMotionValue(0);
  const gfxRawY = useMotionValue(0);
  const gfxX = useSpring(gfxRawX, { stiffness: 140, damping: 24 });
  const gfxY = useSpring(gfxRawY, { stiffness: 140, damping: 24 });

  const springX = useSpring(rawX, { stiffness: 560, damping: 42, mass: 0.24 });
  const springY = useSpring(rawY, { stiffness: 560, damping: 42, mass: 0.24 });
  const springRadius = useSpring(rawRadius, {
    stiffness: 420,
    damping: 34,
    mass: 0.3,
  });

  const vermilionClip = useMotionTemplate`circle(${springRadius}px at ${springX}px ${springY}px)`;

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateHoverSupport = () => {
      setCanHover(mq.matches);
      if (!mq.matches) {
        setIsSpotlightActive(false);
        rawRadius.set(0);
        gfxRawX.set(0);
        gfxRawY.set(0);
      }
    };
    updateHoverSupport();
    mq.addEventListener('change', updateHoverSupport);
    return () => mq.removeEventListener('change', updateHoverSupport);
  }, [rawRadius, gfxRawX, gfxRawY]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const intervalId = window.setInterval(() => {
      setActiveFontIdx(
        (prev) => (prev + 1) % MUSTHOFA_SCRIPT_VARIANTS.length
      );
    }, 2400);
    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  const updatePointerCoords = (clientX: number, clientY: number) => {
    const el = annurRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set(clientX - rect.left);
    rawY.set(clientY - rect.top);
  };

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canHover || prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gfxRawX.set(nx * 14);
    gfxRawY.set(ny * 10);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!canHover || e.pointerType !== 'mouse') return;
    updatePointerCoords(e.clientX, e.clientY);
    rawRadius.set(SPOTLIGHT_RADIUS);
    setIsSpotlightActive(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!canHover || e.pointerType !== 'mouse') return;
    updatePointerCoords(e.clientX, e.clientY);
    if (!isSpotlightActive) {
      rawRadius.set(SPOTLIGHT_RADIUS);
      setIsSpotlightActive(true);
    }
  };

  const handlePointerLeave = () => {
    if (!canHover) return;
    rawRadius.set(0);
    setIsSpotlightActive(false);
  };

  const firstLine = hero.headlineLines[0] ?? 'ANNUR';
  const rawSecondLine = hero.headlineLines[1] ?? 'MUSTHOFA';
  const secondLine =
    rawSecondLine.charAt(0).toUpperCase() + rawSecondLine.slice(1).toLowerCase();
  const activeScriptVariant = MUSTHOFA_SCRIPT_VARIANTS[activeFontIdx];

  return (
    <section
      id="top"
      onPointerMove={handleHeroPointerMove}
      className="relative min-h-[calc(100vh-4rem)] w-full scroll-mt-20 overflow-hidden bg-[#0A0A0B] text-[#F4F1EA] zine-grain"
    >
      {/* Subtle 6-string horizontal acoustic/editorial rhythm lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 hidden lg:block"
      >
        <div className="mx-auto max-w-[1440px] px-10">
          <div className="flex flex-col gap-[5px] opacity-20">
            {[0, 1, 2, 3, 4, 5].map((stringIdx) => (
              <div
                key={stringIdx}
                className="h-px w-full bg-[#F4F1EA]"
                style={{ opacity: 1 - stringIdx * 0.1 }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Pointer-Reactive Experimental GFX Layer (Desktop) */}
      <motion.div
        aria-hidden="true"
        style={canHover && !prefersReducedMotion ? { x: gfxX, y: gfxY } : undefined}
        className="pointer-events-none absolute inset-0 hidden select-none md:block"
      >
        <div className="relative mx-auto h-full max-w-[1440px]">
          <OrbitSwoosh className="absolute right-[26%] top-20 h-40 w-64 text-[#F4F1EA] opacity-40" />
          <SparkleBurst className="absolute left-[44%] top-28 h-5 w-5 text-[#E63B2E] opacity-75" />
          <DoodleCrossCluster className="absolute bottom-24 left-[52%] h-12 w-24 text-[#F4F1EA] opacity-55" />
          <EditorialSparkGrid className="absolute left-[38%] top-[52%] h-12 w-24 text-[#F4F1EA] opacity-30" />
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1440px] flex-col justify-between px-5 py-8 sm:px-6 md:px-10 md:py-14">
        {/* Top Metadata Row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F1EA]/12 pb-4 sm:gap-4 sm:pb-5"
        >
          <p className="font-mono-tabular text-[11px] tracking-wider text-[#8E8C86] sm:text-xs">
            {pickText(hero.kicker, language)}
          </p>
          <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-[11px] text-[#8E8C86] sm:text-xs">
            <span>{identity.location}</span>
            <span aria-hidden="true" className="text-[#E63B2E]">
              ·
            </span>
            <span className="text-[#F4F1EA]">
              {pickText(identity.availability, language)}
            </span>
          </div>
        </motion.div>

        {/* Asymmetric Main Composition */}
        <div className="relative z-10 my-auto grid grid-cols-1 items-end gap-8 py-8 sm:gap-10 sm:py-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <h1 className="max-w-full select-none text-[clamp(2.35rem,7.5vw,7.25rem)] leading-[1.02] text-[#F4F1EA]">
              {/* Line 1: ANNUR */}
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                <span
                  ref={annurRef}
                  data-cursor-suppress="true"
                  onPointerEnter={handlePointerEnter}
                  onPointerMove={handlePointerMove}
                  onPointerLeave={handlePointerLeave}
                  className="relative inline-block cursor-default"
                >
                  <span className="block font-sans font-bold leading-[1.02] tracking-[-0.03em] text-[#F4F1EA]">
                    {firstLine}
                  </span>

                  {canHover && (
                    <motion.span
                      aria-hidden="true"
                      style={{ clipPath: vermilionClip }}
                      className="pointer-events-none absolute inset-0 block font-sans font-bold leading-[1.02] tracking-[-0.03em] text-[#E63B2E]"
                    >
                      {firstLine}
                    </motion.span>
                  )}
                </span>
              </motion.span>

              {/* Line 2: Musthofa */}
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-1 flex h-[1.28em] items-baseline pl-[0.35em] sm:pl-[0.55em] md:pl-[0.72em]"
              >
                <span className="inline-grid items-baseline">
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={activeScriptVariant.key}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.22,
                        ease: 'easeInOut',
                      }}
                      className="col-start-1 row-start-1 inline-flex items-baseline"
                    >
                      <span
                        className={`whitespace-nowrap pr-1 leading-[1.15] text-[#F4F1EA] ${activeScriptVariant.className}`}
                      >
                        {secondLine}
                      </span>
                      <span
                        aria-hidden="true"
                        className="ml-2 inline-block h-2.5 w-2.5 shrink-0 bg-[#E63B2E] sm:ml-3 md:h-3.5 md:w-3.5"
                      />
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.span>
            </h1>

            {/* Small Japanese Editorial Typographic Accent */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="mt-3 inline-flex items-center gap-2.5 font-jp text-xs tracking-[0.22em] text-[#8E8C86] sm:text-[13px]"
            >
              <span aria-hidden="true" className="inline-block h-px w-5 bg-[#E63B2E]/70" />
              <span>{identity.jpName}</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-12"
            >
              <p className="max-w-xl text-base leading-relaxed text-[#C9C5BC] md:col-span-7 md:text-lg">
                {pickText(hero.introStatement, language)}
              </p>
              <div className="flex flex-col justify-end gap-1.5 font-mono-tabular text-xs tracking-wider md:col-span-5">
                <span className="inline-flex items-center gap-2 text-[#E63B2E]">
                  <SparkleBurst className="h-3 w-3 text-[#E63B2E]" />
                  <span>{pickText(hero.identityLabel, language)}</span>
                </span>
                <span className="text-[#F4F1EA]">{pickText(identity.role, language)}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Mascot Visual Anchor */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <div
              data-cursor-label="VIEW"
              className="relative mx-auto max-w-[270px] border border-[#F4F1EA]/15 bg-[#0A0A0B] p-3 sm:max-w-[330px] lg:ml-auto lg:mr-0 lg:max-w-[340px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -top-2.5 h-10 w-10 manga-screentone-dark"
              />
              <span
                aria-hidden="true"
                className="absolute -left-1.5 -top-1.5 h-3 w-3 border-l-2 border-t-2 border-[#E63B2E]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b-2 border-r-2 border-[#E63B2E]"
              />

              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0A0A0B]">
                <Image
                  src={hero.mascotImage}
                  alt={pickText(hero.mascotAlt, language)}
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 640px) 270px, (max-width: 1024px) 330px, 360px"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between font-mono-tabular text-[11px] tracking-wider text-[#8E8C86]">
                <span>{hero.mascotLabel}</span>
                <div className="flex items-center gap-2">
                  <SparkleBurst className="h-3 w-3 text-[#E63B2E]" />
                  <span className="text-[#E63B2E]">01</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Socials & Scroll Anchor */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.38 }}
          className="relative z-10 flex flex-wrap items-center justify-between gap-6 border-t border-[#F4F1EA]/12 pt-5"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono-tabular text-xs tracking-wider text-[#8E8C86]">
            {identity.socials.map((social, idx) => (
              <span key={social.label} className="inline-flex items-center gap-3">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  data-cursor-label="OPEN"
                  className="text-[#F4F1EA] transition-colors duration-200 hover:text-[#E63B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                >
                  {social.label}
                </a>
                {idx < identity.socials.length - 1 && (
                  <span aria-hidden="true" className="text-[#E63B2E]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <a
            href="#about"
            onMouseEnter={playHover}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              playClick();
              document.getElementById('about')?.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start',
              });
            }}
            data-cursor-label="SCROLL"
            className="group inline-flex items-center gap-2 font-mono-tabular text-xs tracking-wider text-[#F4F1EA] transition-colors duration-200 hover:text-[#E63B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
          >
            <ChevronStreak className="hidden h-3.5 w-10 text-[#E63B2E] sm:block" />
            <span>{pickText(hero.scrollLabel, language)}</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
