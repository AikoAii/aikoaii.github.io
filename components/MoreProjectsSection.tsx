'use client';

import { useState } from 'react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';
import ProjectMediaFrame from '@/components/ProjectMediaFrame';

export default function MoreProjectsSection() {
  const { moreProjects } = portfolioConfig;
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-[#0A0A0B] py-24 text-[#F4F1EA] md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Section Heading */}
        <div className="mb-16 grid grid-cols-1 gap-6 border-b border-[#F4F1EA]/12 pb-6 md:grid-cols-12 md:items-end">
          <h2 className="font-bitmap text-4xl tracking-tight text-[#F4F1EA] md:col-span-7 md:text-6xl">
            {moreProjects.sectionTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#8E8C86] md:col-span-5">
            {moreProjects.sectionIntro}
          </p>
        </div>

        {/* Asymmetric Staggered 2-Column Gallery */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12">
          {moreProjects.items.map((project, idx) => {
            const isRightColumn = idx % 2 === 1;
            const isExpanded = expandedId === project.id;
            const colSpanClass =
              project.aspectRatio === '3:4'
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 2) * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group ${colSpanClass} ${staggerOffsetClass}`}
              >
                <button
                  type="button"
                  onClick={() => toggleProject(project.id)}
                  aria-expanded={isExpanded}
                  className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                >
                  <ProjectMediaFrame
                    title={project.title}
                    slotLabel={project.slotLabel}
                    imageSrc={project.imageSrc}
                    aspectRatio={project.aspectRatio}
                    variant="dark"
                  />

                  <div className="mt-4 flex items-start justify-between gap-4 border-b border-[#F4F1EA]/12 pb-4">
                    <div>
                      <div className="flex items-center gap-2.5 font-mono-tabular text-xs text-[#8E8C86]">
                        <span className="text-[#E63B2E]">{project.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.discipline}</span>
                      </div>
                      <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#F4F1EA] transition-colors duration-200 group-hover:text-[#E63B2E] md:text-2xl">
                        {project.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#F4F1EA]/20 text-[#F4F1EA] transition-colors duration-200 group-hover:border-[#E63B2E] group-hover:text-[#E63B2E]"
                    >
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
                      <div className="pt-4 text-sm leading-relaxed text-[#C9C5BC]">
                        <p>{project.summary}</p>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 font-mono-tabular text-xs">
                          <div className="flex flex-wrap items-center gap-2 text-[#8E8C86]">
                            <span className="text-[#F4F1EA]">{project.role}</span>
                            <span aria-hidden="true">·</span>
                            {project.stack.map((tech, tIdx) => (
                              <span
                                key={tech}
                                className="inline-flex items-center gap-2"
                              >
                                <span>{tech}</span>
                                {tIdx < project.stack.length - 1 && (
                                  <span aria-hidden="true" className="text-[#E63B2E]">
                                    /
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
                              <span>Open Project</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="text-[#8E8C86]">
                              Add <code className="text-[#F4F1EA]">liveUrl</code> in config
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
