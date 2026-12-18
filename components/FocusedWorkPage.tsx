'use client';

import { useState } from 'react';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioConfig, pickText } from '@/lib/portfolio-config';
import ProjectMediaFrame from '@/components/ProjectMediaFrame';
import MagneticWrapper from '@/components/MagneticWrapper';
import { ChevronStreak, CutoutStamp, SparkleBurst } from '@/components/EditorialGfx';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

export default function FocusedWorkPage() {
  const { featuredProject, moreProjects, ui } = portfolioConfig;
  const { language, playClick, playHover, playZap, exitFocusedMode } =
    usePortfolioExperience();
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeHint, setActiveHint] = useState<'live' | 'repo' | null>(null);

  const totalItems = 1 + moreProjects.items.length;
  const isFeatured = activeIndex === 0;
  const archiveItem = !isFeatured ? moreProjects.items[activeIndex - 1] : null;

  const selectIndex = (idx: number) => {
    playZap();
    setActiveHint(null);
    setActiveIndex(idx);
  };

  const hasLiveUrl = featuredProject.liveUrl.trim().length > 0;
  const hasRepoUrl = featuredProject.repoUrl.trim().length > 0;

  return (
    <section
      id="work"
      data-cursor-mode="work"
      className={`flex min-h-[calc(100dvh-4.125rem)] w-full flex-col justify-between overflow-x-hidden transition-colors duration-300 ${
        isFeatured
          ? 'bg-[#F3EFE6] text-[#0E0E10] zine-grain-light'
          : 'bg-[#0A0A0B] text-[#F4F1EA] zine-grain'
      }`}
    >
      {/* Compact Header Strip + Project Switcher Tabs */}
      <div
        className={`border-b py-3.5 md:py-4 ${
          isFeatured ? 'border-[#0E0E10]/15' : 'border-[#F4F1EA]/12'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 sm:px-6 md:px-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tabular text-xs text-[#E63B2E]">03</span>
            <h2 className="font-bitmap text-xl tracking-tight sm:text-2xl">
              {pickText(ui.workHeaderTitle, language)}
            </h2>
            <CutoutStamp
              code={
                isFeatured
                  ? pickText(ui.workFeaturedBadge, language)
                  : pickText(ui.workArchiveBadge, language)
              }
              label={isFeatured ? '01 / 02' : '02 / 02'}
              variant={isFeatured ? 'light' : 'dark'}
            />
          </div>

          {/* Interactive Tab Switcher */}
          <div
            role="tablist"
            aria-label="Work projects switcher"
            className="flex items-center gap-2 font-mono-tabular text-[11px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isFeatured}
              onClick={() => selectIndex(0)}
              onMouseEnter={playHover}
              data-cursor-label="VIEW"
              className={`min-h-[38px] whitespace-nowrap border px-3 py-1.5 tracking-wider transition-colors ${
                isFeatured
                  ? 'border-[#0E0E10] bg-[#0A0A0B] text-[#F4F1EA]'
                  : 'border-[#F4F1EA]/20 text-[#8E8C86] hover:border-[#E63B2E] hover:text-[#F4F1EA]'
              }`}
            >
              01 · {featuredProject.title}
            </button>
            {moreProjects.items.map((proj, pIdx) => {
              const selected = activeIndex === pIdx + 1;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectIndex(pIdx + 1)}
                  onMouseEnter={playHover}
                  data-cursor-label="VIEW"
                  className={`min-h-[38px] whitespace-nowrap border px-3 py-1.5 tracking-wider transition-colors ${
                    selected
                      ? 'border-[#E63B2E] bg-[#E63B2E] text-[#F4F1EA]'
                      : isFeatured
                        ? 'border-[#0E0E10]/25 text-[#0E0E10]/70 hover:border-[#E63B2E] hover:text-[#0E0E10]'
                        : 'border-[#F4F1EA]/20 text-[#8E8C86] hover:border-[#E63B2E] hover:text-[#F4F1EA]'
                  }`}
                >
                  0{pIdx + 2} · {proj.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Project Stage */}
      <div className="mx-auto my-auto w-full max-w-[1440px] px-5 py-6 sm:px-6 md:px-10 md:py-8">
        <AnimatePresence mode="wait">
          {isFeatured ? (
            <motion.div
              key="featured-nuroneko"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10"
            >
              <div className="group lg:col-span-7">
                <div className="mb-2.5 flex items-center gap-2 font-mono-tabular text-[10px] tracking-widest text-[#0E0E10]/65">
                  <SparkleBurst className="h-3 w-3 text-[#E63B2E]" />
                  <span className="truncate">
                    {pickText(featuredProject.marqueeText, language)}
                  </span>
                </div>
                <div className="mx-auto max-h-[380px] overflow-hidden">
                  <ProjectMediaFrame
                    title={featuredProject.title}
                    slotLabel={pickText(featuredProject.slotLabel, language)}
                    artworkKindLabel={pickText(featuredProject.artworkKindLabel, language)}
                    imageSrc={featuredProject.imageSrc}
                    aspectRatio="16:9"
                    variant="light"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="flex items-center gap-3 font-mono-tabular text-xs text-[#0E0E10]/65">
                    <span className="text-[#E63B2E]">{featuredProject.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pickText(featuredProject.discipline, language)}</span>
                  </div>

                  <h3 className="mt-3 font-bitmap text-3xl tracking-tight text-[#0E0E10] md:text-5xl">
                    {featuredProject.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#0E0E10]/85 md:text-base md:leading-[1.7]">
                    {pickText(featuredProject.summary, language)}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[#0E0E10]/15 pt-3.5 font-mono-tabular text-xs text-[#0E0E10]/75">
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

                <div className="mt-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <MagneticWrapper soundKind="zap">
                      {hasLiveUrl ? (
                        <a
                          href={featuredProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#0E0E10] bg-[#0A0A0B] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors hover:border-[#E63B2E] hover:bg-[#E63B2E]"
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
                          className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#0E0E10] bg-[#0A0A0B] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors hover:border-[#E63B2E] hover:bg-[#E63B2E]"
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
                          className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#0E0E10]/35 bg-transparent px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0E0E10] transition-colors hover:border-[#E63B2E] hover:text-[#E63B2E]"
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
                          className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#0E0E10]/35 bg-transparent px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0E0E10] transition-colors hover:border-[#E63B2E] hover:text-[#E63B2E]"
                        >
                          <span>{pickText(ui.githubRepo, language)}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </MagneticWrapper>
                  </div>

                  {activeHint && (
                    <p className="mt-2.5 font-mono-tabular text-[11px] text-[#0E0E10]/70">
                      {activeHint === 'live'
                        ? pickText(ui.previewPendingNotice, language)
                        : pickText(ui.repoPendingNotice, language)}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ) : archiveItem ? (
            <motion.div
              key={archiveItem.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10"
            >
              <div className="group flex justify-center lg:col-span-5">
                <div className="w-full max-w-[230px] sm:max-w-[260px]">
                  <ProjectMediaFrame
                    title={archiveItem.title}
                    slotLabel={pickText(archiveItem.slotLabel, language)}
                    artworkKindLabel={pickText(archiveItem.artworkKindLabel, language)}
                    imageSrc={archiveItem.imageSrc}
                    aspectRatio={archiveItem.aspectRatio}
                    variant="dark"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="flex items-center justify-between gap-4 border-b border-[#F4F1EA]/12 pb-3">
                  <div className="flex items-center gap-2.5 font-mono-tabular text-xs text-[#8E8C86]">
                    <span className="text-[#E63B2E]">{archiveItem.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{archiveItem.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pickText(archiveItem.discipline, language)}</span>
                  </div>
                  <ChevronStreak className="hidden h-3.5 w-12 text-[#E63B2E] sm:block" />
                </div>

                <h3 className="mt-4 font-bitmap text-3xl tracking-tight text-[#F4F1EA] md:text-5xl">
                  {archiveItem.title}
                </h3>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#C9C5BC] md:text-base md:leading-[1.7]">
                  {pickText(archiveItem.summary, language)}
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#F4F1EA]/12 pt-4 font-mono-tabular text-xs">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#F4F1EA]/10 pb-2.5">
                    <dt className="text-[#8E8C86]">{pickText(ui.workRoleLabel, language)}</dt>
                    <dd className="text-[#F4F1EA]">{pickText(archiveItem.role, language)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#F4F1EA]/10 pb-2.5">
                    <dt className="text-[#8E8C86]">
                      {pickText(ui.workResolutionLabel, language)}
                    </dt>
                    <dd className="text-[#F4F1EA]">540 × 960 (9:16)</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#8E8C86]">STACK</dt>
                    <dd className="text-right text-[#E63B2E]">
                      {archiveItem.stack.join(' · ')}
                    </dd>
                  </div>
                </dl>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Focused Footer Strip */}
      <div
        className={`border-t py-3.5 ${
          isFeatured ? 'border-[#0E0E10]/15' : 'border-[#F4F1EA]/12'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 font-mono-tabular text-[11px] sm:px-6 md:px-10">
          <button
            type="button"
            onClick={() => {
              playClick();
              exitFocusedMode();
            }}
            className={`inline-flex items-center gap-1.5 transition-colors hover:text-[#E63B2E] ${
              isFeatured ? 'text-[#0E0E10]/70' : 'text-[#8E8C86]'
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{pickText(ui.returnToFreeScroll, language)}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                selectIndex((activeIndex - 1 + totalItems) % totalItems)
              }
              aria-label={pickText(ui.prev, language)}
              className={`inline-flex min-h-[34px] items-center gap-1 border px-2.5 transition-colors hover:border-[#E63B2E] hover:text-[#E63B2E] ${
                isFeatured
                  ? 'border-[#0E0E10]/20 text-[#0E0E10]'
                  : 'border-[#F4F1EA]/20 text-[#F4F1EA]'
              }`}
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              <span>{pickText(ui.prev, language)}</span>
            </button>
            <button
              type="button"
              onClick={() => selectIndex((activeIndex + 1) % totalItems)}
              aria-label={pickText(ui.next, language)}
              className={`inline-flex min-h-[34px] items-center gap-1 border px-2.5 transition-colors hover:border-[#E63B2E] hover:text-[#E63B2E] ${
                isFeatured
                  ? 'border-[#0E0E10]/20 text-[#0E0E10]'
                  : 'border-[#F4F1EA]/20 text-[#F4F1EA]'
              }`}
            >
              <span>{pickText(ui.next, language)}</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
