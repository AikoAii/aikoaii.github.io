'use client';

import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig, pickText } from '@/lib/portfolio-config';
import {
  CutoutStamp,
  EditorialSparkGrid,
  OrbitSwoosh,
  SparkleBurst,
  StarburstCross,
} from '@/components/EditorialGfx';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

export default function AboutSection({ isFocused = false }: { isFocused?: boolean }) {
  const { about, ui } = portfolioConfig;
  const { language, exitFocusedMode, playClick } = usePortfolioExperience();
  const hasPortrait =
    typeof about.portraitImageSrc === 'string'
      ? about.portraitImageSrc.trim().length > 0
      : Boolean(about.portraitImageSrc);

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

          {/* Bottom-Right Editorial Spark Grid */}
          <EditorialSparkGrid className="absolute bottom-8 right-8 hidden h-16 w-32 text-[#0E0E10] opacity-25 md:block" />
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
              {pickText(about.sectionTitle, language)}
            </h2>
            <CutoutStamp code="01" label={pickText(about.sectionTitle, language).toUpperCase()} variant="light" />
          </div>
          <span className="font-mono-tabular text-xs tracking-wider text-[#0E0E10]/60">
            {pickText(about.sectionIndex, language)}
          </span>
        </div>

        <div
          className={`relative grid grid-cols-1 items-center lg:grid-cols-12 ${
            isFocused ? 'my-auto gap-8 lg:gap-12' : 'gap-12 lg:gap-16'
          }`}
        >
          <OrbitSwoosh className="pointer-events-none absolute -top-8 left-[36%] hidden h-36 w-56 text-[#0E0E10] opacity-50 lg:block" />

          {/* Left Column: Risograph Editorial Concept Portrait Frame */}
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

              <div
                data-cursor-label="VIEW"
                className="relative aspect-[3/4] w-full overflow-hidden border border-[#0E0E10]/15 bg-[#E7E2D6]"
              >
                {hasPortrait ? (
                  <>
                    <Image
                      src={about.portraitImageSrc}
                      alt={pickText(about.portraitAlt, language)}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 1024px) 385px, 385px"
                      className="object-cover object-center contrast-105"
                    />
                    <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 border border-[#0E0E10]/20 bg-[#F3EFE6]/90 px-2 py-0.5 font-mono-tabular text-[9px] tracking-widest text-[#0E0E10]">
                      <SparkleBurst className="h-2.5 w-2.5 text-[#E63B2E]" />
                      <span>{pickText(about.portraitKindLabel, language)}</span>
                    </div>
                  </>
                ) : (
                  <div className="relative flex h-full w-full items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-50 zine-grain-light"
                    />
                  </div>
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 font-mono-tabular text-[11px] tracking-wider text-[#0E0E10]/65">
                <span className="truncate">{pickText(about.portraitLabel, language)}</span>
                <span className="shrink-0 text-[#E63B2E]">02</span>
              </div>
            </div>

            {/* Floating Zine Plate */}
            <div className="mt-4 inline-block border border-[#0E0E10] bg-[#0A0A0B] px-4 py-2 font-mono-tabular text-xs text-[#F4F1EA] lg:absolute lg:-bottom-5 lg:right-8 lg:mt-0">
              {pickText(about.floatingLabel, language)}
            </div>
          </motion.div>

          {/* Right Column: Editorial Headline + Readable Prose */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7 lg:pl-6"
          >
            <div>
              <h3 className="font-bitmap text-3xl leading-[1.06] tracking-tight text-[#0E0E10] sm:text-4xl md:text-5xl">
                {about.headlineLines.map((lineObj, idx) => {
                  const line = pickText(lineObj, language);
                  return (
                    <span key={idx} className="block">
                      {idx === 1 ? (
                        <span className="inline-flex items-baseline gap-3">
                          <span>{line}</span>
                          <span
                            aria-hidden="true"
                            className="inline-block h-2.5 w-2.5 shrink-0 bg-[#E63B2E]"
                          />
                        </span>
                      ) : (
                        line
                      )}
                    </span>
                  );
                })}
              </h3>

              <div
                className={`max-w-[56ch] text-base tracking-[0.012em] [word-spacing:0.03em] text-[#0E0E10]/85 md:text-[17px] ${
                  isFocused
                    ? 'mt-5 space-y-4 leading-[1.65]'
                    : 'mt-9 space-y-6 leading-[1.74]'
                }`}
              >
                {about.paragraphs.map((paraObj, idx) => (
                  <p key={idx}>{pickText(paraObj, language)}</p>
                ))}
              </div>
            </div>

            <div
              className={`flex flex-wrap items-center justify-between gap-4 border-t border-[#0E0E10]/15 pt-4 ${
                isFocused ? 'mt-6' : 'mt-10 md:mt-12 md:pt-5'
              }`}
            >
              <p className="inline-flex items-center gap-2 font-mono-tabular text-xs tracking-widest text-[#0E0E10]/65">
                <SparkleBurst className="h-3.5 w-3.5 shrink-0 text-[#E63B2E]" />
                <span>{pickText(about.closingMicrocopy, language)}</span>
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
              <span>{pickText(ui.returnToFreeScroll, language)}</span>
            </button>
            <span>{about.footerTag}</span>
          </div>
        )}
      </div>
    </section>
  );
}
