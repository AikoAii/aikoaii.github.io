'use client';

import { useState } from 'react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioConfig, pickText } from '@/lib/portfolio-config';
import ProjectMediaFrame from '@/components/ProjectMediaFrame';
import { ChevronStreak, CutoutStamp } from '@/components/EditorialGfx';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

export default function MoreProjectsSection() {
  const { moreProjects, ui } = portfolioConfig;
  const { language, playClick, playHover } = usePortfolioExperience();
  const [expandedId, setExpandedId] = useState<string | null>(
    moreProjects.items[0]?.id ?? null
  );

  const toggleProject = (id: string) => {
    playClick();
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      data-cursor-mode="work"
      className="w-full bg-[#0A0A0B] py-20 text-[#F4F1EA] zine-grain md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
        {/* Section Heading */}
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-[#F4F1EA]/12 pb-6 md:mb-16 md:grid-cols-12 md:items-end">
          <div className="flex flex-wrap items-baseline gap-3 md:col-span-7">
            <h2 className="font-bitmap text-3xl tracking-tight text-[#F4F1EA] sm:text-4xl md:text-6xl">
              {pickText(moreProjects.sectionTitle, language)}
            </h2>
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 bg-[#E63B2E]"
            />
            <CutoutStamp code="EXP" label={pickText(ui.workArchiveBadge, language)} />
          </div>
          <p className="text-sm leading-relaxed text-[#8E8C86] md:col-span-5">
            {pickText(moreProjects.sectionIntro, language)}
          </p>
        </div>

        {/* Asymmetric Gallery */}
        <div className="grid grid-cols-1 items-start gap-x-12 gap-y-16 md:grid-cols-12">
          {moreProjects.items.map((project, idx) => {
            const isRightColumn = idx % 2 === 1;
            const isExpanded = expandedId === project.id;
            const isPortrait =
              project.aspectRatio === '9:16' || project.aspectRatio === '3:4';

            const colSpanClass =
              project.aspectRatio === '9:16'
                ? 'md:col-span-5'
                : project.aspectRatio === '3:4'
                  ? 'md:col-span-5'
                  : project.aspectRatio === '16:9'
                    ? 'md:col-span-7'
                    : 'md:col-span-6';
            const staggerOffsetClass = isRightColumn
              ? 'md:mt-20 md:col-start-7'
              : '';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20, clipPath: 'inset(6% 0% 0% 0%)' }}
                whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 2) * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group ${colSpanClass} ${staggerOffsetClass}`}
              >
                <div
                  className={
                    isPortrait ? 'mx-auto max-w-[320px] sm:max-w-[360px] md:mx-0' : 'w-full'
                  }
                >
                  <button
                    type="button"
                    onClick={() => toggleProject(project.id)}
                    onMouseEnter={playHover}
                    aria-expanded={isExpanded}
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                  >
                    <ProjectMediaFrame
                      title={project.title}
                      slotLabel={pickText(project.slotLabel, language)}
                      artworkKindLabel={pickText(project.artworkKindLabel, language)}
                      imageSrc={project.imageSrc}
                      aspectRatio={project.aspectRatio}
                      variant="dark"
                    />

                    <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#F4F1EA]/12 pb-4">
                      <div>
                        <div className="flex items-center gap-2.5 font-mono-tabular text-xs text-[#8E8C86]">
                          <span className="text-[#E63B2E]">{project.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{pickText(project.discipline, language)}</span>
                        </div>
                        <h3 className="mt-1.5 font-bitmap text-2xl tracking-tight text-[#F4F1EA] transition-colors duration-200 group-hover:text-[#E63B2E] md:text-3xl">
                          {project.title}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className="mt-1 inline-flex shrink-0 items-center gap-1.5 border border-[#F4F1EA]/20 px-2.5 py-1.5 font-mono-tabular text-[11px] uppercase tracking-wider text-[#F4F1EA] transition-colors duration-200 group-hover:border-[#E63B2E] group-hover:text-[#E63B2E]"
                      >
                        <span>
                          {isExpanded
                            ? pickText(ui.hide, language)
                            : pickText(ui.details, language)}
                        </span>
                        {isExpanded ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>
                  </button>

                  {/* Inline Expandable Case Details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 text-sm leading-[1.7] text-[#C9C5BC]">
                          <p>{pickText(project.summary, language)}</p>
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F4F1EA]/10 pt-3 font-mono-tabular text-xs">
                            <div className="flex flex-wrap items-center gap-2 text-[#8E8C86]">
                              {project.stack.map((tech, tIdx) => (
                                <span
                                  key={tech}
                                  className="inline-flex items-center gap-2"
                                >
                                  <span className="text-[#F4F1EA]/85">{tech}</span>
                                  {tIdx < project.stack.length - 1 && (
                                    <span aria-hidden="true" className="text-[#E63B2E]">
                                      ·
                                    </span>
                                  )}
                                </span>
                              ))}
                            </div>

                            {project.liveUrl.trim().length > 0 ? (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[#E63B2E] hover:underline"
                              >
                                <span>{pickText(ui.viewProject, language)}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            ) : project.repoUrl && project.repoUrl.trim().length > 0 ? (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[#E63B2E] hover:underline"
                              >
                                <span>{pickText(ui.githubRepo, language)}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            ) : (
                              <span className="text-[#8E8C86]">
                                {pickText(project.role, language)}
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}

          {/* Editorial Asymmetric Spec Column */}
          {moreProjects.items.length === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="hidden border-t border-[#F4F1EA]/12 pt-6 md:col-span-5 md:col-start-8 md:mt-24 md:block"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-xs tracking-wider text-[#E63B2E]">
                  {pickText(ui.workArchiveBadge, language)} · 01
                </span>
                <ChevronStreak className="h-3.5 w-12 text-[#E63B2E]" />
              </div>
              <dl className="mt-5 space-y-4 font-mono-tabular text-xs">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#F4F1EA]/10 pb-3">
                  <dt className="text-[#8E8C86]">{pickText(ui.workFormatLabel, language)}</dt>
                  <dd className="text-[#F4F1EA]">{pickText(ui.workFormatValue, language)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#F4F1EA]/10 pb-3">
                  <dt className="text-[#8E8C86]">{pickText(ui.workResolutionLabel, language)}</dt>
                  <dd className="text-[#F4F1EA]">540 × 960 (9:16)</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#F4F1EA]/10 pb-3">
                  <dt className="text-[#8E8C86]">{pickText(ui.workFocusLabel, language)}</dt>
                  <dd className="text-right text-[#F4F1EA]">
                    {pickText(ui.workFocusValue, language)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 pb-1">
                  <dt className="text-[#8E8C86]">{pickText(ui.workSourceLabel, language)}</dt>
                  <dd className="text-right text-[#8E8C86]">
                    {pickText(ui.workSourceValue, language)}
                  </dd>
                </div>
              </dl>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
