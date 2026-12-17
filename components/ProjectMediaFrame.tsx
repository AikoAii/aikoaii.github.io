'use client';

import Image from 'next/image';
import { SparkleBurst } from '@/components/EditorialGfx';

interface ProjectMediaFrameProps {
  title: string;
  slotLabel: string;
  imageSrc?: string;
  aspectRatio: '16:9' | '4:3' | '3:4' | '9:16';
  variant?: 'dark' | 'light';
}

const aspectClassMap: Record<'16:9' | '4:3' | '3:4' | '9:16', string> = {
  '16:9': 'aspect-video',
  '4:3': 'aspect-[4/3]',
  '3:4': 'aspect-[3/4]',
  '9:16': 'aspect-[9/16]',
};

export default function ProjectMediaFrame({
  title,
  slotLabel,
  imageSrc,
  aspectRatio,
  variant = 'dark',
}: ProjectMediaFrameProps) {
  const isLight = variant === 'light';
  const ratioClass = aspectClassMap[aspectRatio];

  if (imageSrc && imageSrc.trim().length > 0) {
    return (
      <div
        data-cursor-label="VIEW"
        className={`relative w-full overflow-hidden border ${
          isLight ? 'border-[#0E0E10]/20 bg-[#E7E2D6]' : 'border-[#F4F1EA]/15 bg-[#141416]'
        } ${ratioClass}`}
      >
        <Image
          src={imageSrc}
          alt={title}
          fill
          referrerPolicy="no-referrer"
          sizes="(max-width: 768px) 100vw, 66vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      data-cursor-label="VIEW"
      className={`relative flex w-full flex-col justify-between overflow-hidden border p-5 transition-colors duration-200 group-hover:border-[#E63B2E] md:p-7 ${ratioClass} ${
        isLight
          ? 'border-[#0E0E10]/20 bg-[#EAE4D7] text-[#0E0E10]'
          : 'border-[#F4F1EA]/15 bg-[#141416] text-[#F4F1EA]'
      }`}
    >
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: isLight
            ? 'linear-gradient(to right, #0E0E10 1px, transparent 1px), linear-gradient(to bottom, #0E0E10 1px, transparent 1px)'
            : 'linear-gradient(to right, #F4F1EA 1px, transparent 1px), linear-gradient(to bottom, #F4F1EA 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Halftone corner overlay */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 top-0 h-28 w-28 opacity-35 transition-opacity duration-300 group-hover:opacity-65 ${
          isLight ? 'manga-screentone-light' : 'manga-screentone-dark'
        }`}
      />

      {/* Decorative SVG Zine Geometry */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 260"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1="260"
          x2="400"
          y2="0"
          stroke={isLight ? '#0E0E10' : '#F4F1EA'}
          strokeWidth="0.75"
          strokeDasharray="4 4"
        />
        <circle
          cx="200"
          cy="130"
          r="56"
          fill="none"
          stroke="#E63B2E"
          strokeWidth="1"
        />
        <line x1="186" y1="130" x2="214" y2="130" stroke="#E63B2E" strokeWidth="1" />
        <line x1="200" y1="116" x2="200" y2="144" stroke="#E63B2E" strokeWidth="1" />
      </svg>

      {/* Corner Registration Marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t border-[#E63B2E]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r border-t border-[#E63B2E]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-[#E63B2E]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-[#E63B2E]"
      />

      {/* Slot Header */}
      <div className="relative z-10 flex items-center justify-between gap-4 font-mono-tabular text-[11px] tracking-wider">
        <span className={isLight ? 'text-[#0E0E10]/70' : 'text-[#8E8C86]'}>
          {slotLabel}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#E63B2E]">
          <SparkleBurst className="h-3 w-3 text-[#E63B2E] transition-transform duration-300 group-hover:rotate-45" />
          <span>{aspectRatio}</span>
        </span>
      </div>

      {/* Center Placeholder Label */}
      <div className="relative z-10 my-auto text-center">
        <p className="font-bitmap text-lg tracking-wide md:text-2xl">{title}</p>
        <p
          className={`mt-1.5 font-mono-tabular text-[11px] ${
            isLight ? 'text-[#0E0E10]/60' : 'text-[#8E8C86]'
          }`}
        >
          Replace via imageSrc in lib/portfolio-config.ts
        </p>
      </div>

      {/* Bottom Rule */}
      <div className="relative z-10 flex items-center justify-between font-mono-tabular text-[11px] tracking-wider">
        <span className={isLight ? 'text-[#0E0E10]/55' : 'text-[#8E8C86]'}>
          MEDIA PLACEHOLDER
        </span>
        <span className={isLight ? 'text-[#0E0E10]/55' : 'text-[#8E8C86]'}>
          READY FOR ASSET
        </span>
      </div>
    </div>
  );
}
