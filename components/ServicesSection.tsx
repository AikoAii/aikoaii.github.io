'use client';

import { motion } from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';

export default function ServicesSection() {
  const { services } = portfolioConfig;

  return (
    <section
      id="services"
      className="w-full bg-[#0A0A0B] py-24 text-[#F4F1EA] md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="mb-14 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#F4F1EA]/12 pb-5">
          <h2 className="font-bitmap text-3xl tracking-tight text-[#F4F1EA] md:text-5xl">
            {services.sectionTitle}
          </h2>
          <span className="font-mono-tabular text-xs tracking-wider text-[#8E8C86]">
            02 · {services.sectionSubtitle}
          </span>
        </div>

        <div className="divide-y divide-[#F4F1EA]/12 border-b border-[#F4F1EA]/12">
          {services.items.map((service, idx) => (
            <motion.article
              key={service.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group grid grid-cols-1 gap-6 py-8 transition-colors duration-200 hover:bg-[#141416]/70 md:grid-cols-12 md:items-start md:px-4 md:py-10"
            >
              {/* Numbered Index */}
              <div className="flex items-baseline gap-4 md:col-span-4">
                <span className="font-mono-tabular text-sm font-medium text-[#8E8C86] transition-colors duration-200 group-hover:text-[#E63B2E]">
                  {service.index}.
                </span>
                <h3 className="text-xl font-semibold tracking-tight text-[#F4F1EA] md:text-2xl">
                  {service.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed text-[#A8A49C] md:col-span-5 md:text-base">
                {service.summary}
              </p>

              {/* Unboxed Deliverables */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tabular text-xs text-[#8E8C86] md:col-span-3 md:justify-end">
                {service.deliverables.map((item, dIdx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    <span>{item}</span>
                    {dIdx < service.deliverables.length - 1 && (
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
