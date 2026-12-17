'use client';

import { motion } from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';
import {
  ChevronStreak,
  CutoutStamp,
  SparkleBurst,
} from '@/components/EditorialGfx';

export default function ServicesSection() {
  const { services } = portfolioConfig;

  return (
    <section
      id="services"
      className="relative w-full scroll-mt-16 overflow-hidden bg-[#0A0A0B] py-20 text-[#F4F1EA] zine-grain md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#F4F1EA]/12 pb-5 md:mb-14">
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

        {/* Four-Row Editorial Index */}
        <div className="divide-y divide-[#F4F1EA]/12 border-b border-[#F4F1EA]/12">
          {services.items.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative grid grid-cols-1 gap-4 py-7 transition-colors duration-200 hover:bg-[#121215] md:grid-cols-12 md:items-start md:gap-8 md:px-4 md:py-10"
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
                  <h3 className="text-balance text-xl font-semibold tracking-tight text-[#F4F1EA] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 md:text-2xl">
                    {item.title}
                  </h3>
                  <ChevronStreak className="hidden h-3 w-8 shrink-0 text-[#E63B2E] opacity-0 transition-opacity duration-200 group-hover:opacity-100 lg:block" />
                </div>
              </div>

              {/* Honest Natural Description */}
              <p className="max-w-[48ch] text-sm leading-[1.7] text-[#A8A49C] transition-colors duration-200 group-hover:text-[#D9D5CC] md:col-span-4 md:text-[15px]">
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
      </div>
    </section>
  );
}
