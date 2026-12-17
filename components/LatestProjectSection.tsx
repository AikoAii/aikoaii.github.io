'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';
import ProjectMediaFrame from '@/components/ProjectMediaFrame';

export default function LatestProjectSection() {
  const { featuredProject } = portfolioConfig;
  const containerRef = useRef<HTMLDivElement>(null);
  const [showSlotTip, setShowSlotTip] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const hasLiveUrl = featuredProject.liveUrl.trim().length > 0;

  return (
    <section
      id="work"
      ref={containerRef}
      className="w-full overflow-hidden bg-[#F3EFE6] pb-24 pt-10 text-[#0E0E10] zine-grain-light md:pb-32 md:pt-14"
    >
      {/* Full-Width Seamless Bitmap Marquee */}
      <div className="border-y border-[#0E0E10]/20 bg-[#F3EFE6] py-5 md:py-7">
        <div className="animate-marquee items-center">
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex items-center">
              <span className="font-bitmap text-4xl tracking-tight text-[#0E0E10] sm:text-6xl md:text-7xl">
                {featuredProject.marqueeText}
              </span>
              <span
                aria-hidden="true"
                className="mx-8 inline-block h-3.5 w-3.5 bg-[#E63B2E] md:mx-12 md:h-4 md:w-4"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Featured Project Content */}
      <div className="mx-auto mt-16 max-w-[1440px] px-6 md:mt-20 md:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Parallax Visual Frame */}
          <motion.div style={{ y: parallaxY }} className="group lg:col-span-8">
            <ProjectMediaFrame
              title={featuredProject.title}
              slotLabel={featuredProject.slotLabel}
              imageSrc={featuredProject.imageSrc}
              aspectRatio="16:9"
              variant="light"
            />
          </motion.div>

          {/* Editorial Project Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-4"
          >
            <div>
              <div className="flex items-center gap-3 font-mono-tabular text-xs text-[#0E0E10]/65">
                <span className="text-[#E63B2E]">{featuredProject.year}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredProject.discipline}</span>
              </div>

              <h3 className="mt-4 font-bitmap text-3xl tracking-tight text-[#0E0E10] md:text-4xl">
                {featuredProject.title}
              </h3>

              <p className="mt-5 text-base leading-relaxed text-[#0E0E10]/80">
                {featuredProject.summary}
              </p>

              {/* Clean Unboxed Stack Metadata */}
              <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#0E0E10]/15 pt-4 font-mono-tabular text-xs text-[#0E0E10]/70">
                {featuredProject.stack.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
                    <span>{tech}</span>
                    {idx < featuredProject.stack.length - 1 && (
                      <span aria-hidden="true" className="text-[#E63B2E]">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              {hasLiveUrl ? (
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#0E0E10] bg-[#0A0A0B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors duration-200 hover:border-[#E63B2E] hover:bg-[#E63B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                >
                  <span>Inspect Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowSlotTip((prev) => !prev)}
                    className="inline-flex items-center gap-2 border border-[#0E0E10] bg-[#0A0A0B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors duration-200 hover:border-[#E63B2E] hover:bg-[#E63B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                  >
                    <span>Project Link Slot</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {showSlotTip && (
                    <p className="mt-3 font-mono-tabular text-xs text-[#0E0E10]/70">
                      Set <code className="text-[#E63B2E]">featuredProject.liveUrl</code> in{' '}
                      <code>lib/portfolio-config.ts</code> to link this case study.
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
