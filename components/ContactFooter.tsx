'use client';

import { useState } from 'react';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig } from '@/lib/portfolio-config';

export default function ContactFooter() {
  const { identity, contact } = portfolioConfig;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="w-full border-t border-[#F4F1EA]/12 bg-[#0A0A0B] pb-12 pt-24 text-[#F4F1EA] zine-grain md:pt-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 border-b border-[#F4F1EA]/12 pb-20 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <span className="font-mono-tabular text-xs tracking-wider text-[#E63B2E]">
              05 · CONTACT
            </span>
            <h2 className="mt-4 text-balance font-bitmap text-4xl leading-[0.98] tracking-tight text-[#F4F1EA] sm:text-6xl md:text-7xl">
              {contact.headline}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#8E8C86]">
              {contact.subtext}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <span className="font-mono-tabular text-xs text-[#8E8C86]">
              DIRECT INQUIRIES
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${identity.email}`}
                className="font-bitmap text-xl text-[#F4F1EA] underline decoration-[#E63B2E] decoration-2 underline-offset-4 transition-colors hover:text-[#E63B2E] md:text-2xl"
              >
                {identity.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-10 items-center gap-1.5 border border-[#F4F1EA]/25 px-3 font-mono-tabular text-xs text-[#F4F1EA] transition-colors duration-200 hover:border-[#E63B2E] hover:text-[#E63B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63B2E]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#E63B2E]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Footer Bottom Row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 font-mono-tabular text-xs text-[#8E8C86]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#F4F1EA]">
              © {identity.copyrightYear} {identity.name}
            </span>
            <span aria-hidden="true" className="text-[#E63B2E]">
              ·
            </span>
            <span>{identity.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {identity.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-[#F4F1EA]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3 w-3 text-[#E63B2E]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
