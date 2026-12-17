'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';
import {
  CutoutStamp,
  OrbitSwoosh,
  SparkleBurst,
  StarburstCross,
} from '@/components/EditorialGfx';

import { ArrowLeft } from 'lucide-react';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

export default function AboutSection({ isFocused = false }: { isFocused?: boolean }) {
  const { about } = portfolioConfig;
  const { exitFocusedMode, playClick } = usePortfolioExperience();
  const hasPortrait = about.portraitImageSrc.trim().length > 0;

  return (
    <section
      id="about"
      className={`relative w-full scroll-mt-20 overflow-hidden bg-[#F3EFE6] text-[#0E0E10] zine-grain-light ${
        isFocused
          ? 'flex min-h-[calc(100dvh-4.125rem)] flex-col justify-between py-6 md:py-8'
          : 'py-20 md:py-32'
      }`}
    >
      {/* Subtle Experimental Halftone Screentone Margin Strips */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-36 w-52 opacity-40 manga-screentone-light md:block"
      />

      {/* Restrained Experimental Editorial GFX Layer (Low-Opacity Technical Line Art) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <div className="relative mx-auto h-full max-w-[1440px]">
          {/* Upper Architectural Guitar-String & Fret Coordinate Rule */}
          <svg
            viewBox="0 0 1440 86"
            fill="none"
            className="absolute left-0 top-12 hidden w-full lg:block"
          >
            {[18, 26, 34, 42, 50, 58].map((y, idx) => (
              <line
                key={y}
                x1="40"
                y1={y}
                x2="1400"
                y2={y}
                stroke="#0E0E10"
                strokeWidth="0.7"
                strokeOpacity={0.055 - idx * 0.004}
              />
            ))}
            <line
              x1="540"
              y1="10"
              x2="540"
              y2="66"
              stroke="#0E0E10"
              strokeWidth="0.7"
              strokeOpacity="0.06"
            />
            <line
              x1="980"
              y1="10"
              x2="980"
              y2="66"
              stroke="#0E0E10"
              strokeWidth="0.7"
              strokeOpacity="0.06"
            />
            <circle cx="540" cy="38" r="2.8" fill="#E63B2E" fillOpacity="0.28" />
            <circle
              cx="980"
              cy="34"
              r="2.5"
              stroke="#E63B2E"
              strokeOpacity="0.3"
              strokeWidth="0.9"
            />
          </svg>

          {/* Top-Right Technical 35mm Rangefinder Camera Wireframe */}
          <svg
            viewBox="0 0 260 180"
            fill="none"
            className="absolute right-6 top-24 hidden w-56 md:block lg:right-10 lg:top-28 lg:w-64"
          >
            <rect
              x="28"
              y="46"
              width="204"
              height="108"
              rx="3"
              stroke="#0E0E10"
              strokeWidth="0.8"
              strokeOpacity="0.075"
            />
            <line
              x1="28"
              y1="72"
              x2="232"
              y2="72"
              stroke="#0E0E10"
              strokeWidth="0.7"
              strokeOpacity="0.06"
            />
            <rect
              x="54"
              y="34"
              width="28"
              height="12"
              stroke="#0E0E10"
              strokeWidth="0.75"
              strokeOpacity="0.065"
            />
            <rect
              x="164"
              y="37"
              width="34"
              height="9"
              stroke="#0E0E10"
              strokeWidth="0.75"
              strokeOpacity="0.065"
            />
            <rect
              x="44"
              y="53"
              width="24"
              height="14"
              stroke="#0E0E10"
              strokeWidth="0.75"
              strokeOpacity="0.07"
            />
            <circle
              cx="134"
              cy="104"
              r="38"
              stroke="#0E0E10"
              strokeWidth="0.8"
              strokeOpacity="0.075"
            />
            <circle
              cx="134"
              cy="104"
              r="27"
              stroke="#0E0E10"
              strokeWidth="0.7"
              strokeOpacity="0.055"
              strokeDasharray="3 3"
            />
            <circle
              cx="134"
              cy="104"
              r="14"
              stroke="#0E0E10"
              strokeWidth="0.7"
              strokeOpacity="0.06"
            />
            <line
              x1="84"
              y1="104"
              x2="184"
              y2="104"
              stroke="#0E0E10"
              strokeWidth="0.55"
              strokeOpacity="0.05"
            />
            <line
              x1="134"
              y1="56"
              x2="134"
              y2="152"
              stroke="#0E0E10"
              strokeWidth="0.55"
              strokeOpacity="0.05"
            />
            <circle cx="208" cy="59" r="2.8" fill="#E63B2E" fillOpacity="0.28" />
            <path
              d="M16 32 H26 M16 32 V42"
              stroke="#E63B2E"
              strokeWidth="0.9"
              strokeOpacity="0.28"
            />
          </svg>

          {/* Lower-Left Minimal Acoustic Guitar Contour Detail (Open Margin) */}
          <svg
            viewBox="0 0 180 120"
            fill="none"
            className="absolute bottom-8 left-6 hidden w-44 xl:block"
          >
            <circle
              cx="62"
              cy="60"
              r="28"
              stroke="#0E0E10"
              strokeWidth="0.75"
              strokeOpacity="0.065"
            />
            <circle
              cx="62"
              cy="60"
              r="22"
              stroke="#0E0E10"
              strokeWidth="0.6"
              strokeOpacity="0.05"
              strokeDasharray="2 3"
            />
            {[50, 54, 58, 62, 66, 70].map((y) => (
              <line
                key={y}
                x1="14"
                y1={y}
                x2="164"
                y2={y}
                stroke="#0E0E10"
                strokeWidth="0.55"
                strokeOpacity="0.055"
              />
            ))}
            <line
              x1="128"
              y1="42"
              x2="128"
              y2="78"
              stroke="#E63B2E"
              strokeWidth="0.9"
              strokeOpacity="0.25"
            />
          </svg>

          {/* Bottom-Right Technical Waveform & Code Bracket Drafting Plate */}
          <svg
            viewBox="0 0 420 130"
            fill="none"
            className="absolute bottom-6 right-6 hidden w-80 md:block lg:right-10 lg:bottom-8 lg:w-[400px]"
          >
            <line
              x1="10"
              y1="68"
              x2="410"
              y2="68"
              stroke="#0E0E10"
              strokeWidth="0.55"
              strokeOpacity="0.05"
              strokeDasharray="2 4"
            />
            <path
              d="M24 68 L44 68 L54 52 L64 84 L74 38 L86 96 L96 46 L108 88 L118 58 L128 76 L138 68 L158 68 L168 42 L180 94 L192 26 L204 106 L216 48 L228 84 L238 68 L260 68"
              stroke="#0E0E10"
              strokeWidth="0.8"
              strokeOpacity="0.07"
            />
            <circle cx="192" cy="26" r="2.4" fill="#E63B2E" fillOpacity="0.28" />
            <path
              d="M298 48 L280 68 L298 88"
              stroke="#0E0E10"
              strokeWidth="0.85"
              strokeOpacity="0.07"
            />
            <line
              x1="322"
              y1="44"
              x2="306"
              y2="92"
              stroke="#E63B2E"
              strokeWidth="0.9"
              strokeOpacity="0.24"
            />
            <path
              d="M330 48 L348 68 L330 88"
              stroke="#0E0E10"
              strokeWidth="0.85"
              strokeOpacity="0.07"
            />
            <path
              d="M372 44 C366 44 366 52 366 58 C366 64 360 68 360 68 C360 68 366 72 366 78 C366 84 366 92 372 92"
              stroke="#0E0E10"
              strokeWidth="0.8"
              strokeOpacity="0.065"
            />
            <path
              d="M388 44 C394 44 394 52 394 58 C394 64 400 68 400 68 C400 68 394 72 394 78 C394 84 394 92 388 92"
              stroke="#0E0E10"
              strokeWidth="0.8"
              strokeOpacity="0.065"
            />
          </svg>
        </div>
      </div>

      <div
        className={`relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-6 md:px-10 ${
          isFocused ? 'flex flex-1 flex-col justify-between' : ''
        }`}
      >
        {/* Section Kicker */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b border-[#0E0E10]/15 pb-4 ${
            isFocused ? 'mb-5' : 'mb-12 md:mb-14'
          }`}
        >
          <div className="flex items-center gap-3">
            <h2 className="font-bitmap text-2xl tracking-tight text-[#0E0E10] md:text-3xl">
              {about.sectionTitle}
            </h2>
            <CutoutStamp code="01" label="PROFILE" variant="light" />
          </div>
          <span className="font-mono-tabular text-xs tracking-wider text-[#0E0E10]/60">
            {about.sectionIndex}
          </span>
        </div>

        <div
          className={`relative grid grid-cols-1 items-center lg:grid-cols-12 ${
            isFocused ? 'my-auto gap-8 lg:gap-12' : 'gap-12 lg:gap-16'
          }`}
        >
          <OrbitSwoosh className="pointer-events-none absolute -top-8 left-[36%] hidden h-36 w-56 text-[#0E0E10] opacity-50 lg:block" />
          {/* Left Column: Clean Editorial Portrait Frame with Mask Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 20, clipPath: 'inset(6% 0% 0% 0%)' }}
            whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-5"
          >
            <div
              className={`relative mx-auto border border-[#0E0E10]/20 bg-[#F3EFE6] p-3 lg:mx-0 ${
                isFocused
                  ? 'max-w-[230px] sm:max-w-[260px] lg:max-w-[300px]'
                  : 'max-w-[360px] sm:max-w-[385px]'
              }`}
            >
              {/* Vermilion Registration & Crop Marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-1.5 -top-1.5 h-3 w-3 border-l-2 border-t-2 border-[#E63B2E]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-1.5 -top-1.5 h-3 w-3 border-r-2 border-t-2 border-[#E63B2E]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b-2 border-l-2 border-[#E63B2E]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b-2 border-r-2 border-[#E63B2E]"
              />

              {/* Editable personal photo frame (replace via about.portraitImageSrc in config) */}
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#0E0E10]/15 bg-[#E7E2D6]">
                {hasPortrait ? (
                  <Image
                    src={about.portraitImageSrc}
                    alt="Annur Musthofa personal portrait"
                    fill
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 1024px) 385px, 385px"
                    className="object-cover object-center grayscale contrast-105 sepia-[0.08]"
                  />
                ) : (
                  <div className="relative flex h-full w-full items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-50 zine-grain-light"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-6 border border-[#0E0E10]/12"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-8 top-8 h-3 w-3 border-l border-t border-[#E63B2E]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-8 top-8 h-3 w-3 border-r border-t border-[#E63B2E]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-8 left-8 h-3 w-3 border-b border-l border-[#E63B2E]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-8 right-8 h-3 w-3 border-b border-r border-[#E63B2E]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none flex items-center justify-center opacity-60"
                    >
                      <div className="relative h-14 w-14 rounded-full border border-[#0E0E10]/20">
                        <span className="absolute left-1/2 top-1/2 h-3.5 w-px -translate-x-1/2 -translate-y-1/2 bg-[#E63B2E]" />
                        <span className="absolute left-1/2 top-1/2 h-px w-3.5 -translate-x-1/2 -translate-y-1/2 bg-[#E63B2E]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-between font-mono-tabular text-[11px] tracking-wider text-[#0E0E10]/65">
                <span>{about.portraitLabel}</span>
                <span className="text-[#E63B2E]">02</span>
              </div>
            </div>

            {/* Floating Zine Plate */}
            <div className="mt-4 inline-block border border-[#0E0E10] bg-[#0A0A0B] px-4 py-2 font-mono-tabular text-xs text-[#F4F1EA] lg:absolute lg:-bottom-5 lg:right-8 lg:mt-0">
              {about.floatingLabel}
            </div>
          </motion.div>

          {/* Right Column: Balanced Editorial Headline + Readable Prose + Discreet Microcopy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7 lg:pl-6"
          >
            <div>
              <h3 className="font-bitmap text-3xl leading-[1.04] tracking-tight text-[#0E0E10] sm:text-4xl md:text-5xl">
                {about.headlineLines.map((line, idx) => (
                  <span key={line} className="block">
                    {idx === 1 ? (
                      <span className="inline-flex items-baseline gap-3">
                        <span>{line}</span>
                        <span
                          aria-hidden="true"
                          className="inline-block h-2.5 w-2.5 bg-[#E63B2E]"
                        />
                      </span>
                    ) : (
                      line
                    )}
                  </span>
                ))}
              </h3>

              <div
                className={`max-w-[56ch] text-base tracking-[0.012em] [word-spacing:0.03em] text-[#0E0E10]/85 md:text-[17px] ${
                  isFocused
                    ? 'mt-5 space-y-4 leading-[1.65]'
                    : 'mt-9 space-y-6 leading-[1.74]'
                }`}
              >
                {about.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Discreet Closing Microcopy with Thin Horizontal Divider & Graphic Starburst */}
            <div
              className={`flex flex-wrap items-center justify-between gap-4 border-t border-[#0E0E10]/15 pt-4 ${
                isFocused ? 'mt-6' : 'mt-10 md:mt-12 md:pt-5'
              }`}
            >
              <p className="inline-flex items-center gap-2 font-mono-tabular text-xs tracking-widest text-[#0E0E10]/65">
                <SparkleBurst className="h-3.5 w-3.5 shrink-0 text-[#E63B2E]" />
                <span>{about.closingMicrocopy}</span>
              </p>
              <StarburstCross className="h-7 w-7 text-[#0E0E10]" />
            </div>
          </motion.div>
        </div>

        {isFocused && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#0E0E10]/15 pt-3 font-mono-tabular text-[11px] text-[#0E0E10]/65">
            <button
              type="button"
              onClick={() => {
                playClick();
                exitFocusedMode();
              }}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#E63B2E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ESC · RETURN TO FREE SCROLL</span>
            </button>
            <span>PROFILE // ANNUR MUSTHOFA</span>
          </div>
        )}
      </div>
    </section>
  );
}
