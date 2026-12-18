'use client';

import Image from 'next/image';
import type { AssetSource } from '@/lib/portfolio-config';
import { SparkleBurst } from '@/components/EditorialGfx';

interface ProjectMediaFrameProps {
  title: string;
  slotLabel: string;
  artworkKindLabel?: string;
  imageSrc?: AssetSource;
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
  artworkKindLabel = 'CONCEPT ART',
  imageSrc,
  aspectRatio,
  variant = 'dark',
}: ProjectMediaFrameProps) {
  const isLight = variant === 'light';
  const ratioClass = aspectClassMap[aspectRatio];
  const hasImage =
    typeof imageSrc === 'string'
      ? imageSrc.trim().length > 0
      : Boolean(imageSrc);

  if (hasImage && imageSrc) {
    return (
      <div
        data-cursor-label="VIEW"
        className={`relative w-full overflow-hidden border transition-colors duration-200 group-hover:border-[#E63B2E] ${
          isLight
            ? 'border-[#0E0E10]/20 bg-[#E7E2D6]'
            : 'border-[#F4F1EA]/15 bg-[#141416]'
        } ${ratioClass}`}
      >
        <Image
          src={imageSrc}
          alt={slotLabel || title}
          fill
          referrerPolicy="no-referrer"
          sizes="(max-width: 768px) 100vw, 66vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />

        {/* Editorial risograph registration corner ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2.5 top-2.5 z-10 h-2.5 w-2.5 border-l border-t border-[#E63B2E]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-2.5 z-10 h-2.5 w-2.5 border-r border-t border-[#E63B2E]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-2.5 w-2.5 border-b border-l border-[#E63B2E]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 h-2.5 w-2.5 border-b border-r border-[#E63B2E]"
        />

        {/* Honest Concept Art Label Stamp */}
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex items-center gap-1.5 border border-[#F4F1EA]/25 bg-[#0A0A0B]/85 px-2.5 py-1 font-mono-tabular text-[10px] tracking-widest text-[#F4F1EA]">
          <SparkleBurst className="h-2.5 w-2.5 text-[#E63B2E]" />
          <span>{artworkKindLabel}</span>
        </div>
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
      <svg
        aria-hidden="true"
        viewBox="0 0 400 260"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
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
        <circle cx="200" cy="130" r="56" fill="none" stroke="#E63B2E" strokeWidth="1" />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-4 font-mono-tabular text-[11px] tracking-wider">
        <span className={isLight ? 'text-[#0E0E10]/70' : 'text-[#8E8C86]'}>
          {slotLabel}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#E63B2E]">
          <SparkleBurst className="h-3 w-3 text-[#E63B2E]" />
          <span>{aspectRatio}</span>
        </span>
      </div>

      <div className="relative z-10 my-auto text-center">
        <p className="font-bitmap text-lg tracking-wide md:text-2xl">{title}</p>
        <p
          className={`mt-1.5 font-mono-tabular text-[11px] ${
            isLight ? 'text-[#0E0E10]/60' : 'text-[#8E8C86]'
          }`}
        >
          {artworkKindLabel}
        </p>
      </div>
    </div>
  );
}
