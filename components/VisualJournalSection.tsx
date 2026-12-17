'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';

const photoAspectMap: Record<'3:4' | '4:3' | '16:10', string> = {
  '3:4': 'aspect-[3/4]',
  '4:3': 'aspect-[4/3]',
  '16:10': 'aspect-[16/10]',
};

export default function VisualJournalSection() {
  const { photography } = portfolioConfig;

  if (!photography.enabled) {
    return null;
  }

  return (
    <section
      id="journal"
      className="w-full bg-[#F3EFE6] py-24 text-[#0E0E10] zine-grain-light md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Contact-Sheet Zine Header */}
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#0E0E10]/20 pb-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 font-mono-tabular text-xs tracking-wider text-[#E63B2E]">
              <span>03</span>
              <span aria-hidden="true">·</span>
              <span>{photography.sectionSubtitle}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0E0E10]/65">{photography.rollLabel}</span>
            </div>
            <h2 className="mt-3 font-bitmap text-4xl tracking-tight text-[#0E0E10] md:text-6xl">
              {photography.sectionTitle}
            </h2>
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
                  : 'md:col-span-5';
            const offsetClass = idx === 1 || idx === 3 ? 'md:mt-10' : '';

            return (
              <motion.figure
                key={frame.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{
                  duration: 0.5,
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
                      <span className="text-[#E63B2E]">{frame.frameCode}</span> · FILM
                      FRAME
                    </span>
                    <span>{frame.aspectRatio}</span>
                  </div>

                  {/* Image / CSS-SVG Placeholder Slot */}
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
                      <div className="relative flex h-full w-full flex-col justify-between p-5 text-[#F4F1EA]">
                        {/* Viewfinder Crop Ticks */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-[#F4F1EA]/40 transition-colors duration-200 group-hover:border-[#E63B2E]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-[#F4F1EA]/40 transition-colors duration-200 group-hover:border-[#E63B2E]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#F4F1EA]/40 transition-colors duration-200 group-hover:border-[#E63B2E]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#F4F1EA]/40 transition-colors duration-200 group-hover:border-[#E63B2E]"
                        />

                        {/* Center Viewfinder Reticle */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-35 transition-opacity duration-200 group-hover:opacity-80"
                        >
                          <div className="relative h-12 w-12 rounded-full border border-[#F4F1EA]/30">
                            <span className="absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-[#E63B2E]" />
                            <span className="absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-[#E63B2E]" />
                          </div>
                        </div>

                        <div className="flex items-center justify-between font-mono-tabular text-[10px] text-[#8E8C86]">
                          <span>PHOTO SLOT</span>
                          <span>{frame.frameCode}</span>
                        </div>

                        <div className="relative z-10 text-center">
                          <p className="font-bitmap text-base tracking-wide text-[#F4F1EA]">
                            {frame.title}
                          </p>
                          <p className="mt-1 font-mono-tabular text-[11px] text-[#8E8C86]">
                            Set imageSrc in portfolio-config.ts
                          </p>
                        </div>

                        <div className="flex items-center justify-between font-mono-tabular text-[10px] text-[#8E8C86]">
                          <span>{frame.cameraMeta}</span>
                          <span>{frame.date}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Editorial Caption & Unboxed Metadata */}
                <figcaption className="mt-3.5 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-base font-semibold tracking-tight text-[#0E0E10]">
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
