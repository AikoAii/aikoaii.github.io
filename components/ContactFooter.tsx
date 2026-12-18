'use client';

import { useState } from 'react';
import { Copy, Check, ArrowUpRight, ArrowLeft, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig, pickText } from '@/lib/portfolio-config';
import CatRunnerGame from '@/components/CatRunnerGame';
import MagneticWrapper from '@/components/MagneticWrapper';
import {
  CutoutStamp,
  DoodleCrossCluster,
  OrbitSwoosh,
  SparkleBurst,
} from '@/components/EditorialGfx';
import { usePortfolioExperience } from '@/components/PortfolioExperienceProvider';

export default function ContactFooter({ isFocused = false }: { isFocused?: boolean }) {
  const { identity, contact, ui } = portfolioConfig;
  const { language, playClick, playHover, playZap, exitFocusedMode } =
    usePortfolioExperience();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    playZap();
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const tempInput = document.createElement('input');
        tempInput.value = identity.email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`relative flex w-full scroll-mt-20 flex-col justify-between overflow-hidden border-t border-[#F4F1EA]/20 bg-[#0A0A0B] text-[#F4F1EA] zine-grain ${
        isFocused
          ? 'min-h-[calc(100dvh-4.125rem)] pb-5 pt-6 md:pb-6 md:pt-8'
          : 'min-h-screen pb-10 pt-20 md:pt-28'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[2px] w-24 bg-[#E63B2E]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden select-none lg:block"
      >
        <div className="relative mx-auto h-full max-w-[1440px]">
          <OrbitSwoosh className="absolute right-8 top-28 h-36 w-60 text-[#F4F1EA] opacity-30" />
          <DoodleCrossCluster className="absolute bottom-20 right-12 h-12 w-24 text-[#F4F1EA] opacity-40" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-6 md:px-10">
        {/* Top Editorial Meta Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F1EA]/12 pb-4 font-mono-tabular text-xs tracking-wider text-[#8E8C86]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#E63B2E]">06</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F4F1EA]">
              {pickText(contact.sectionLabel, language)}
            </span>
            <CutoutStamp code="06" label={pickText(contact.stampLabel, language)} />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span>{pickText(identity.availability, language)}</span>
            <span aria-hidden="true" className="text-[#E63B2E]">
              ·
            </span>
            <span>{identity.location}</span>
          </div>
        </div>

        {/* Main Full-Viewport Contact & Compact Mini-Game Composition */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={`my-auto grid grid-cols-1 items-center lg:grid-cols-12 ${
            isFocused
              ? 'gap-8 py-5 md:py-6 lg:gap-10'
              : 'gap-10 py-10 sm:py-14 lg:gap-12'
          }`}
        >
          {/* Left: Contact Headline, Copy & Email Actions */}
          <div className="min-w-0 lg:col-span-7">
            <h2
              id="contact-heading"
              className={`text-balance font-bitmap leading-[1.04] tracking-tight text-[#F4F1EA] ${
                isFocused
                  ? 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl'
                  : 'text-3xl sm:text-5xl md:text-6xl lg:text-7xl'
              }`}
            >
              {pickText(contact.headline, language)}
            </h2>

            <p
              className={`max-w-xl text-base leading-[1.7] text-[#C9C5BC] md:text-lg ${
                isFocused ? 'mt-4' : 'mt-6'
              }`}
            >
              {pickText(contact.subtext, language)}
            </p>

            {/* Direct Email Display */}
            <div className={`border-l-2 border-[#E63B2E] pl-4 ${isFocused ? 'mt-5' : 'mt-8'}`}>
              <span className="block font-mono-tabular text-[11px] tracking-wider text-[#8E8C86]">
                {pickText(contact.directInboxLabel, language)}
              </span>
              <a
                href={`mailto:${identity.email}`}
                onMouseEnter={playHover}
                data-cursor-label="OPEN"
                className="mt-1 inline-block break-all font-mono-tabular text-base text-[#F4F1EA] transition-colors hover:text-[#E63B2E] sm:text-xl"
              >
                {identity.email}
              </a>
            </div>

            {/* Magnetic Primary Email Actions */}
            <div className={`flex flex-wrap items-center gap-3.5 ${isFocused ? 'mt-5' : 'mt-7'}`}>
              <MagneticWrapper soundKind="zap">
                <a
                  href={`mailto:${identity.email}`}
                  data-cursor-label="OPEN"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#E63B2E] bg-[#E63B2E] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors duration-200 hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#0A0A0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{pickText(contact.sendEmailLabel, language)}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper withClickSound={false}>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={pickText(contact.copyEmailLabel, language)}
                  data-cursor-label="COPY"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border border-[#F4F1EA]/25 bg-transparent px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] transition-colors duration-200 hover:border-[#E63B2E] hover:text-[#E63B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#E63B2E]" aria-hidden="true" />
                      <span>{pickText(contact.emailCopiedLabel, language)}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{pickText(contact.copyEmailLabel, language)}</span>
                    </>
                  )}
                </button>
              </MagneticWrapper>
            </div>

            {/* Social Links Strip */}
            <div className={`border-t border-[#F4F1EA]/12 pt-4 ${isFocused ? 'mt-6' : 'mt-10 pt-5'}`}>
              <span className="mb-2.5 block font-mono-tabular text-[11px] tracking-wider text-[#8E8C86]">
                {pickText(contact.elsewhereLabel, language)}
              </span>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tabular text-xs">
                {identity.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={playHover}
                    onClick={playClick}
                    data-cursor-label="OPEN"
                    className="inline-flex min-h-[36px] items-center gap-1 text-[#C9C5BC] transition-colors duration-200 hover:text-[#E63B2E]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#E63B2E]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Compact Experimental Pixel-Art Cat Runner */}
          <div className="min-w-0 lg:col-span-5">
            <CatRunnerGame />
          </div>
        </motion.div>

        {/* Minimal Editorial Footer */}
        <footer className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F1EA]/12 pt-4 font-mono-tabular text-xs text-[#8E8C86]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#F4F1EA]">
              © {identity.copyrightYear} {identity.name}
            </span>
            <span aria-hidden="true" className="text-[#E63B2E]">
              ·
            </span>
            <span>{identity.location}</span>
          </div>

          <div className="flex items-center gap-3">
            {isFocused && (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  exitFocusedMode();
                }}
                className="inline-flex items-center gap-1.5 text-[11px] text-[#8E8C86] transition-colors hover:text-[#E63B2E]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{pickText(ui.freeScrollShort, language)}</span>
              </button>
            )}
            <SparkleBurst className="h-3 w-3 text-[#E63B2E]" />
            <span className="text-[11px] tracking-wider text-[#8E8C86]/85">
              {portfolioConfig.navigation.brandLabel} ·{' '}
              {pickText(contact.endOfIssueLabel, language)}
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
