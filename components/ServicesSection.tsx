'use client';

import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';
import {
  ChevronStreak,
  CutoutStamp,
  SparkleBurst,
} from '@/components/EditorialGfx';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

export default function ServicesSection({ isFocused = false }: { isFocused?: boolean }) {
  const { services } = portfolioConfig;
  const { exitFocusedMode, playClick, playHover } = usePortfolioExperience();
  const [mobileIdx, setMobileIdx] = useState(0);

  const activeMobileItem = services.items[mobileIdx] ?? services.items[0];

  return (
    <section
      id="services"
      className={`relative w-full scroll-mt-20 overflow-hidden bg-[#0A0A0B] text-[#F4F1EA] zine-grain ${
        isFocused
          ? 'flex min-h-[calc(100dvh-4.125rem)] flex-col justify-between py-6 md:py-8'
          : 'py-20 md:py-32'
      }`}
    >
      <div
        className={`mx-auto w-full max-w-[1440px] px-5 sm:px-6 md:px-10 ${
          isFocused ? 'flex flex-1 flex-col justify-between' : ''
        }`}
      >
        {/* Section Header */}
        <div
          className={`flex flex-wrap items-baseline justify-between gap-4 border-b border-[#F4F1EA]/12 ${
            isFocused ? 'mb-4 pb-4' : 'mb-12 pb-5 md:mb-14'
          }`}
        >
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="font-bitmap text-3xl tracking-tight text-[#F4F1EA] md:text-5xl">
              {services.sectionTitle}
            </h2>
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 bg-[#E63B2E]"
            />
            <CutoutStamp code="02" label="CAPABILITIES" />
          </div>
          <span className="font-mono-tabular text-xs tracking-wider text-[#8E8C86]">
            02 · {services.sectionSubtitle.toUpperCase()}
          </span>
        </div>

        {/* Mobile Focused Mode Interactive Index Tabs (< md only when focused) */}
        {isFocused && (
          <div className="my-auto py-3 md:hidden">
            <div
              role="tablist"
              aria-label="Explore capabilities index"
              className="mb-5 grid grid-cols-4 gap-2 font-mono-tabular text-xs"
            >
              {services.items.map((item, idx) => {
                const selected = mobileIdx === idx;
                return (
                  <button
                    key={item.index}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      playClick();
                      setMobileIdx(idx);
                    }}
                    className={`min-h-[42px] border py-2 tracking-wider transition-colors ${
                      selected
                        ? 'border-[#E63B2E] bg-[#E63B2E] text-[#F4F1EA]'
                        : 'border-[#F4F1EA]/20 bg-[#121215] text-[#8E8C86]'
                    }`}
                  >
                    {item.index}
                  </button>
                );
              })}
            </div>

            {activeMobileItem && (
              <div className="border border-[#F4F1EA]/15 bg-[#121215] p-5">
                <div className="flex items-center gap-2 font-mono-tabular text-xs text-[#E63B2E]">
                  <span>{activeMobileItem.index}.</span>
                  <SparkleBurst className="h-3 w-3" />
                  <span>FOCUS PRACTICE</span>
                </div>
                <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#F4F1EA]">
                  {activeMobileItem.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C9C5BC]">
                  {activeMobileItem.summary}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[#F4F1EA]/12 pt-3.5 font-mono-tabular text-xs text-[#8E8C86]">
                  {activeMobileItem.deliverables.map((tag, tagIdx) => (
                    <span key={tag} className="inline-flex items-center gap-2.5">
                      <span className="text-[#F4F1EA]/85">{tag}</span>
                      {tagIdx < activeMobileItem.deliverables.length - 1 && (
                        <span aria-hidden="true" className="text-[#E63B2E]">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Four-Row Editorial Index (Always visible on desktop, and on mobile in Free Scroll Mode) */}
        <div
          className={`divide-y divide-[#F4F1EA]/12 border-b border-[#F4F1EA]/12 ${
            isFocused ? 'my-auto hidden md:block' : ''
          }`}
        >
          {services.items.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseEnter={playHover}
              className={`group relative grid grid-cols-1 gap-4 transition-colors duration-200 hover:bg-[#121215] md:grid-cols-12 md:items-start md:gap-8 md:px-4 ${
                isFocused ? 'py-4 md:py-4.5' : 'py-7 md:py-10'
              }`}
            >
              {/* Subtle Vermilion Hover Accent Line */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-[1px] w-full origin-left scale-x-0 bg-[#E63B2E]/70 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />

              {/* Number, Hover Sparkle & Category Title */}
              <div className="flex items-baseline gap-4 md:col-span-5 md:gap-5">
                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-mono-tabular text-sm font-medium text-[#8E8C86] transition-colors duration-200 group-hover:text-[#E63B2E]">
                    {item.index}.
                  </span>
                  <SparkleBurst className="h-3 w-3 scale-75 text-[#E63B2E] opacity-0 transition-all duration-200 group-hover:rotate-45 group-hover:scale-100 group-hover:opacity-100" />
                </div>
                <div className="flex items-center gap-3">
                  <h3
                    className={`text-balance font-semibold tracking-tight text-[#F4F1EA] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 ${
                      isFocused ? 'text-lg md:text-xl' : 'text-xl md:text-2xl'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <ChevronStreak className="hidden h-3 w-8 shrink-0 text-[#E63B2E] opacity-0 transition-opacity duration-200 group-hover:opacity-100 lg:block" />
                </div>
              </div>

              {/* Honest Natural Description */}
              <p
                className={`max-w-[48ch] text-sm text-[#A8A49C] transition-colors duration-200 group-hover:text-[#D9D5CC] md:col-span-4 ${
                  isFocused ? 'leading-relaxed' : 'leading-[1.7] md:text-[15px]'
                }`}
              >
                {item.summary}
              </p>

              {/* Unboxed Related Fields & Technologies Metadata */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono-tabular text-xs text-[#8E8C86] md:col-span-3 md:justify-end md:text-right">
                {item.deliverables.map((tag, tagIdx) => (
                  <span key={tag} className="inline-flex items-center gap-2.5">
                    <span className="transition-colors duration-200 group-hover:text-[#F4F1EA]/85">
                      {tag}
                    </span>
                    {tagIdx < item.deliverables.length - 1 && (
                      <span aria-hidden="true" className="text-[#E63B2E]">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Focused Mode Footer Bar */}
        {isFocused && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2 font-mono-tabular text-[11px] text-[#8E8C86]">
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
            <span>04 DISCIPLINES · SYSTEM · GAME · PHOTO · SOUND</span>
          </div>
        )}
      </div>
    </section>
  );
}
