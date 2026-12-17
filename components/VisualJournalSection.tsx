'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { portfolioConfig, type JournalGfxTheme } from '@/lib/portfolio-config';
import JournalEditorialGfx from '@/components/JournalEditorialGfx';
import { JapaneseZineStamp } from '@/components/EditorialMotifs';

const photoAspectMap: Record<'3:4' | '4:3' | '16:10', string> = {
  '3:4': 'aspect-[3/4]',
  '4:3': 'aspect-[4/3]',
  '16:10': 'aspect-[16/10]',
};

const THEME_JP_TAG: Record<JournalGfxTheme, string> = {
  urban: '都市',
  landscape: '風景',
  everyday: '日常',
  human: '人物',
};

export default function VisualJournalSection() {
  const { photography } = portfolioConfig;

  if (!photography.enabled) {
    return null;
  }

  return (
    <section
      id="journal"
      className="relative w-full scroll-mt-16 overflow-hidden bg-[#F3EFE6] py-20 text-[#0E0E10] zine-grain-light md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 kawung-mesh-light opacity-70"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
        {/* Contact-Sheet Zine Header */}
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-[#0E0E10]/20 pb-6 md:mb-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-xs tracking-wider text-[#E63B2E]">
              <span>03</span>
              <span aria-hidden="true">·</span>
              <span>{photography.sectionSubtitle}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0E0E10]/65">{photography.rollLabel}</span>
            </div>
            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <h2 className="font-bitmap text-3xl tracking-tight text-[#0E0E10] sm:text-4xl md:text-6xl">
                {photography.sectionTitle}
              </h2>
              <JapaneseZineStamp kanji="写真 · 記録" variant="light" />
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
                initial={{ opacity: 0, y: 18, clipPath: 'inset(6% 0% 0% 0%)' }}
                whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group ${spanClass} ${offsetClass}`}
              >
                {/* Film Contact-Sheet Outer Frame */}
                <div className="border border-[#0E0E10]/25 bg-[#0E0E10] p-2.5 transition-colors duration-200 group-hover:border-[#E63B2E]">
                  {/* Film Edge Markings */}
                  <div className="mb-2 flex items-center justify-between px-1 font-mono-tabular text-[10px] tracking-widest text-[#F4F1EA]/65">
                    <span>
                      <span className="text-[#E63B2E]">{frame.frameCode}</span> ·{' '}
                      {frame.themeLabel}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="font-jp text-[#F4F1EA]/50">
                        {THEME_JP_TAG[frame.gfxTheme]}
                      </span>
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
                        {/* Theme-Specific Editorial Risograph / Halftone Artwork */}
                        <JournalEditorialGfx
                          theme={frame.gfxTheme}
                          frameCode={frame.frameCode}
                        />

                        {/* CSS Risograph Grain & Halftone Texture Overlay */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply"
                          style={{
                            backgroundImage:
                              'radial-gradient(rgba(14, 14, 16, 0.22) 0.75px, transparent 0)',
                            backgroundSize: '6px 6px',
                          }}
                        />

                        {/* Subtle Paper Vignette Edge */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 border border-[#0E0E10]/15"
                        />

                        {/* Viewfinder Crop Marks */}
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

                        {/* Editorial Zine Plate Index Stamp */}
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
