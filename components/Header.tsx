'use client';

import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { identity, navigation } = portfolioConfig;

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#F4F1EA]/12 bg-[#0A0A0B]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#top"
          className="font-bitmap text-xl tracking-wider text-[#F4F1EA] transition-colors duration-200 hover:text-[#E63B2E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
        >
          {navigation.brandLabel}
        </a>

        {/* Zone 2: 5 Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 font-mono-tabular text-xs font-medium tracking-widest text-[#8E8C86] transition-colors duration-200 hover:text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E63B2E] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={navigation.ctaHref}
            className="inline-flex items-center gap-1.5 border border-[#F4F1EA]/25 bg-[#F4F1EA] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0A0A0B] transition-colors duration-200 hover:border-[#E63B2E] hover:bg-[#E63B2E] hover:text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
          >
            <span>{navigation.ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F4F1EA]/20 text-[#F4F1EA] transition-colors duration-200 hover:border-[#E63B2E] hover:text-[#E63B2E] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#F4F1EA]/12 bg-[#0A0A0B] px-6 py-4 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {navigation.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="py-2 text-base font-medium text-[#F4F1EA] transition-colors hover:text-[#E63B2E]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
