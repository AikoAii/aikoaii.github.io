'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';
import JournalEditorialGfx from '@/components/JournalEditorialGfx';
import { CutoutStamp, SparkleBurst } from '@/components/EditorialGfx';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

const photoAspectMap: Record<'3:4' | '4:3' | '16:10', string> = {
  '3:4': 'aspect-[3/4]',
  '4:3': 'aspect-[4/3]',
  '16:10': 'aspect-[16/10]',
};

export default function VisualJournalSection({
  isFocused = false,
}: {
  isFocused?: boolean;
}) {
  const { photography } = portfolioConfig;
  const { exitFocusedMode, playClick, playHover } = usePortfolioExperience();
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!photography.enabled) {
    return null;
  }

  const frames = photography.galleryItems;
  const activeFrame = frames[selectedIdx] ?? frames[0];

  // Focused Page Mode: Interactive Contact-Sheet Lightbox Composition
  if (isFocused && activeFrame) {
    const hasImage = activeFrame.imageSrc.trim().length > 0;

    return (
      <section
        id="journal"
        data-cursor-mode="photo"
        className="relative flex min-h-[calc(100dvh-4.125rem)] w-full flex-col justify-between overflow-x-hidden bg-[#F3EFE6] py-5 text-[#0E0E10] zine-grain-light md:py-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 hidden h-28 w-40 opacity-35 manga-screentone-light md:block"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-6 md:px-10">
          {/* Compact Top Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0E0E10]/20 pb-3.5">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono-tabular text-xs text-[#E63B2E]">04</span>
              <h2 className="font-bitmap text-2xl tracking-tight text-[#0E0E10] sm:text-3xl">
                {photography.sectionTitle}
              </h2>
              <CutoutStamp code="04" label="CONTACT SHEET" variant="light" />
            </div>
            <span className="font-mono-tabular text-xs text-[#0E0E10]/65">
              FRAME {activeFrame.frameCode} · {selectedIdx + 1} / {frames.length}
            </span>
          </div>

          {/* Center Interactive Frame + Contact-Sheet Selector */}
          <div className="my-auto grid grid-cols-1 items-center gap-6 py-4 lg:grid-cols-12 lg:gap-10">
            {/* Active Frame Plate */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFrame.id}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  data-cursor-label="VIEW"
                  className="mx-auto max-w-[540px] border border-[#0E0E10]/25 bg-[#0E0E10] p-2.5"
                >
                  <div className="mb-2 flex items-center justify-between px-1 font-mono-tabular text-[10px] tracking-widest text-[#F4F1EA]/65">
                    <span>
                      <span className="text-[#E63B2E]">{activeFrame.frameCode}</span> ·{' '}
                      {activeFrame.themeLabel}
                    </span>
                    <span className="flex items-center gap-2">
                      <SparkleBurst className="h-2.5 w-2.5 text-[#E63B2E]" />
                      <span>{activeFrame.aspectRatio}</span>
                    </span>
                  </div>

                  <div className="relative aspect-[4/3] max-h-[340px] w-full overflow-hidden bg-[#161618] sm:max-h-[380px]">
                    {hasImage ? (
                      <Image
                        src={activeFrame.imageSrc}
                        alt={activeFrame.title}
                        fill
                        referrerPolicy="no-referrer"
                        sizes="(max-width: 1024px) 100vw, 540px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="relative h-full w-full overflow-hidden">
                        <JournalEditorialGfx
                          theme={activeFrame.gfxTheme}
                          frameCode={activeFrame.frameCode}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply"
                          style={{
                            backgroundImage:
                              'radial-gradient(rgba(14, 14, 16, 0.22) 0.75px, transparent 0)',
                            backgroundSize: '6px 6px',
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-2.5 top-2.5 h-3 w-3 border-l border-t border-[#E63B2E]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-2.5 top-2.5 h-3 w-3 border-r border-t border-[#E63B2E]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#E63B2E]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#E63B2E]"
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Active Caption + 4-Frame Filmstrip Selector */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bitmap text-2xl tracking-tight text-[#0E0E10] md:text-3xl">
                    {activeFrame.title}
                  </h3>
                  <span className="font-mono-tabular text-xs text-[#0E0E10]/60">
                    {activeFrame.date} · {activeFrame.location}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#0E0E10]/80 md:text-base">
                  {activeFrame.caption}
                </p>
                <p className="mt-2 font-mono-tabular text-[11px] text-[#0E0E10]/55">
                  {activeFrame.cameraMeta}
                </p>
              </div>

              {/* Filmstrip Plate Switcher */}
              <div className="border-t border-[#0E0E10]/15 pt-4">
                <span className="mb-2.5 block font-mono-tabular text-[10px] tracking-widest text-[#0E0E10]/60">
                  SELECT PLATE · CONTACT SHEET
                </span>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
                  {frames.map((frame, idx) => {
                    const isSelected = idx === selectedIdx;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        onClick={() => {
                          playClick();
                          setSelectedIdx(idx);
                        }}
                        onMouseEnter={playHover}
                        data-cursor-label="VIEW"
                        className={`flex min-h-[46px] flex-col items-start justify-center border px-3 py-2 text-left transition-colors ${
                          isSelected
                            ? 'border-[#E63B2E] bg-[#0A0A0B] text-[#F4F1EA]'
                            : 'border-[#0E0E10]/20 bg-[#EAE4D7] text-[#0E0E10] hover:border-[#E63B2E]'
                        }`}
                      >
                        <span
                          className={`font-mono-tabular text-[10px] ${
                            isSelected ? 'text-[#E63B2E]' : 'text-[#0E0E10]/60'
                          }`}
                        >
                          {frame.frameCode}
                        </span>
                        <span className="mt-0.5 truncate font-bitmap text-xs tracking-tight">
                          {frame.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0E0E10]/15 pt-3 font-mono-tabular text-[11px] text-[#0E0E10]/65">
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

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setSelectedIdx((selectedIdx - 1 + frames.length) % frames.length);
                }}
                aria-label="Previous photo study"
                className="inline-flex min-h-[34px] items-center gap-1 border border-[#0E0E10]/25 px-2.5 text-[#0E0E10] transition-colors hover:border-[#E63B2E] hover:text-[#E63B2E]"
              >
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                <span>PREV</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setSelectedIdx((selectedIdx + 1) % frames.length);
                }}
                aria-label="Next photo study"
                className="inline-flex min-h-[34px] items-center gap-1 border border-[#0E0E10]/25 px-2.5 text-[#0E0E10] transition-colors hover:border-[#E63B2E] hover:text-[#E63B2E]"
              >
                <span>NEXT</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Default Free Scroll Mode: Mixed-Proportion Contact Sheet Grid
  return (
    <section
      id="journal"
      data-cursor-mode="photo"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#F3EFE6] py-20 text-[#0E0E10] zine-grain-light md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden h-32 w-44 opacity-35 manga-screentone-light md:block"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
        {/* Contact-Sheet Zine Header */}
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-[#0E0E10]/20 pb-6 md:mb-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-xs tracking-wider text-[#E63B2E]">
              <span>04</span>
              <span aria-hidden="true">·</span>
              <span>{photography.sectionSubtitle}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0E0E10]/65">{photography.rollLabel}</span>
            </div>
            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <h2 className="font-bitmap text-3xl tracking-tight text-[#0E0E10] sm:text-4xl md:text-6xl">
                {photography.sectionTitle}
              </h2>
              <CutoutStamp code="04" label="CONTACT SHEET" variant="light" />
            </div>
          </div>
          <p className="text-sm leading-relaxed text-[#0E0E10]/75 md:col-span-5">
            {photography.sectionDescription}
          </p>
        </div>

        {/* Mixed-Proportion Contact Sheet Grid */}
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10">
          {photography.galleryItems.map((frame, idx) => {
            const hasImage = frame.imageSrc.trim().length > 0;
            const spanClass =
              frame.aspectRatio === '16:10'
                ? 'md:col-span-7'
                : frame.aspectRatio === '4:3'
                  ? 'md:col-span-6'
                  : idx === 3
                    ? 'md:col-span-5 md:col-start-8'
                    : 'md:col-span-5';
            const offsetClass = idx === 1 || idx === 3 ? 'md:mt-10' : '';

            return (
              <motion.figure
                key={frame.id}
                initial={{ opacity: 0, y: 14, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group ${spanClass} ${offsetClass}`}
              >
                {/* Film Contact-Sheet Outer Frame */}
                <div
                  data-cursor-label="VIEW"
                  className="border border-[#0E0E10]/25 bg-[#0E0E10] p-2.5 transition-colors duration-200 group-hover:border-[#E63B2E]"
                >
                  {/* Film Edge Markings */}
                  <div className="mb-2 flex items-center justify-between px-1 font-mono-tabular text-[10px] tracking-widest text-[#F4F1EA]/65">
                    <span>
                      <span className="text-[#E63B2E]">{frame.frameCode}</span> ·{' '}
                      {frame.themeLabel}
                    </span>
                    <span className="flex items-center gap-2">
                      <SparkleBurst className="h-2.5 w-2.5 text-[#E63B2E] opacity-65 transition-transform duration-300 group-hover:rotate-45 group-hover:opacity-100" />
                      <span>{frame.aspectRatio}</span>
                    </span>
                  </div>

                  {/* Image or Editorial GFX Zine Print Slot */}
                  <div
                    className={`relative w-full overflow-hidden bg-[#161618] ${photoAspectMap[frame.aspectRatio]}`}
                  >
                    {hasImage ? (
                      <Image
                        src={frame.imageSrc}
                        alt={frame.title}
                        fill
                        referrerPolicy="no-referrer"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="relative h-full w-full overflow-hidden">
                        <JournalEditorialGfx
                          theme={frame.gfxTheme}
                          frameCode={frame.frameCode}
                        />

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply"
                          style={{
                            backgroundImage:
                              'radial-gradient(rgba(14, 14, 16, 0.22) 0.75px, transparent 0)',
                            backgroundSize: '6px 6px',
                          }}
                        />

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 border border-[#0E0E10]/15"
                        />

                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-2.5 top-2.5 h-3 w-3 border-l border-t border-[#0E0E10]/65 transition-colors duration-200 group-hover:border-[#E63B2E]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-2.5 top-2.5 h-3 w-3 border-r border-t border-[#0E0E10]/65 transition-colors duration-200 group-hover:border-[#E63B2E]"
                        />
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l transition-colors duration-200 group-hover:border-[#E63B2E] ${
                            frame.gfxTheme === 'everyday'
                              ? 'border-[#0E0E10]/65'
                              : 'border-[#F3EFE6]/75'
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r transition-colors duration-200 group-hover:border-[#E63B2E] ${
                            frame.gfxTheme === 'everyday'
                              ? 'border-[#0E0E10]/65'
                              : 'border-[#F3EFE6]/75'
                          }`}
                        />

                        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 font-mono-tabular text-[10px] tracking-wider">
                          <span className="bg-[#0E0E10]/85 px-2 py-0.5 text-[#F4F1EA]">
                            RISO PLATE · {frame.frameCode}
                          </span>
                          <span className="bg-[#F3EFE6]/90 px-2 py-0.5 text-[#0E0E10] transition-colors duration-200 group-hover:bg-[#E63B2E] group-hover:text-[#F4F1EA]">
                            GFX STUDY
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Editorial Caption & Unboxed Metadata */}
                <figcaption className="mt-3.5 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-base font-semibold tracking-tight text-[#0E0E10] transition-colors duration-200 group-hover:text-[#E63B2E]">
                      {frame.title}
                    </span>
                    <span className="font-mono-tabular text-xs text-[#0E0E10]/60">
                      {frame.date} · {frame.location}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#0E0E10]/75">
                    {frame.caption}
                  </p>
                  <p className="font-mono-tabular text-[11px] text-[#0E0E10]/55">
                    {frame.cameraMeta}
                  </p>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
