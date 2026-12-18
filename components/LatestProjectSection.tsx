'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { portfolioConfig, pickText } from '@/lib/portfolio-config';
import ProjectMediaFrame from '@/components/ProjectMediaFrame';
import MagneticWrapper from '@/components/MagneticWrapper';
import { CutoutStamp, SparkleBurst } from '@/components/EditorialGfx';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

export default function LatestProjectSection() {
  const { featuredProject, ui } = portfolioConfig;
  const { language, playZap } = usePortfolioExperience();
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [enableParallax, setEnableParallax] = useState(false);
  const [isMarqueeInView, setIsMarqueeInView] = useState(true);
  const [activeHint, setActiveHint] = useState<'live' | 'repo' | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setEnableParallax(mq.matches && !prefersReducedMotion);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsMarqueeInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [22, -22]);

  const hasLiveUrl = featuredProject.liveUrl.trim().length > 0;
  const hasRepoUrl = featuredProject.repoUrl.trim().length > 0;

  return (
    <section
      id="work"
      ref={containerRef}
      data-cursor-mode="work"
      className="w-full scroll-mt-20 overflow-hidden bg-[#F3EFE6] pb-20 pt-8 text-[#0E0E10] zine-grain-light md:pb-32 md:pt-14"
    >
      {/* Full-Width Seamless Bitmap Marquee */}
      <div className="border-y border-[#0E0E10]/20 bg-[#F3EFE6] py-4 md:py-7">
        <div
          className="animate-marquee items-center"
          style={isMarqueeInView ? undefined : { animationPlayState: 'paused' }}
        >
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex items-center">
              <span className="font-bitmap text-3xl tracking-tight text-[#0E0E10] sm:text-5xl md:text-7xl">
                {pickText(featuredProject.marqueeText, language)}
              </span>
              <SparkleBurst className="mx-7 h-5 w-5 text-[#E63B2E] md:mx-12 md:h-6 md:w-6" />
            </div>
          ))}
        </div>
      </div>

      {/* Featured Project Content */}
      <div className="mx-auto mt-12 max-w-[1440px] px-5 sm:px-6 md:mt-20 md:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Parallax 16:9 Concept Key Art */}
          <motion.div
            style={enableParallax ? { y: parallaxY } : undefined}
            initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group lg:col-span-8"
          >
            <ProjectMediaFrame
              title={featuredProject.title}
              slotLabel={pickText(featuredProject.slotLabel, language)}
              artworkKindLabel={pickText(featuredProject.artworkKindLabel, language)}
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
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3 font-mono-tabular text-xs text-[#0E0E10]/65">
                  <span className="text-[#E63B2E]">{featuredProject.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pickText(featuredProject.discipline, language)}</span>
                </div>
                <CutoutStamp
                  code="03"
                  label={pickText(ui.workFeaturedBadge, language)}
                  variant="light"
                />
              </div>

              <h3 className="mt-4 font-bitmap text-3xl tracking-tight text-[#0E0E10] md:text-5xl">
                {featuredProject.title}
              </h3>

              <p className="mt-5 text-base leading-[1.7] text-[#0E0E10]/85">
                {pickText(featuredProject.summary, language)}
              </p>

              {/* Stack Metadata */}
              <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[#0E0E10]/15 pt-4 font-mono-tabular text-xs text-[#0E0E10]/75">
                {featuredProject.stack.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
                    <span>{tech}</span>
                    {idx < featuredProject.stack.length - 1 && (
                      <span aria-hidden="true" className="text-[#E63B2E]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Magnetic Action Buttons */}
            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <MagneticWrapper soundKind="zap">
                  {hasLiveUrl ? (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#0E0E10] bg-[#0A0A0B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors duration-200 hover:border-[#E63B2E] hover:bg-[#E63B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                    >
                      <span>{pickText(ui.viewProject, language)}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        playZap();
                        setActiveHint((prev) => (prev === 'live' ? null : 'live'));
                      }}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#0E0E10] bg-[#0A0A0B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors duration-200 hover:border-[#E63B2E] hover:bg-[#E63B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                    >
                      <span>{pickText(ui.viewProject, language)}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </MagneticWrapper>

                <MagneticWrapper soundKind="click">
                  {hasRepoUrl ? (
                    <a
                      href={featuredProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#0E0E10]/35 bg-transparent px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0E0E10] transition-colors duration-200 hover:border-[#E63B2E] hover:text-[#E63B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                    >
                      <span>{pickText(ui.githubRepo, language)}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveHint((prev) => (prev === 'repo' ? null : 'repo'))
                      }
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#0E0E10]/35 bg-transparent px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0E0E10] transition-colors duration-200 hover:border-[#E63B2E] hover:text-[#E63B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                    >
                      <span>{pickText(ui.githubRepo, language)}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </MagneticWrapper>
              </div>

              {activeHint && (
                <p className="mt-3 font-mono-tabular text-xs text-[#0E0E10]/70">
                  {activeHint === 'live'
                    ? pickText(ui.previewPendingNotice, language)
                    : pickText(ui.repoPendingNotice, language)}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
