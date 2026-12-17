interface KawungSealProps {
  className?: string;
}

/**
 * Minimalist geometric Batik Kawung seal — subtle Indonesian heritage accent
 * engineered to harmonize with Japanese indie editorial registration marks.
 */
export function KawungSeal({ className = 'h-9 w-9 text-[#0E0E10]' }: KawungSealProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      <circle
        cx="24"
        cy="24"
        r="21"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.32"
        strokeDasharray="2 2.5"
      />
      {/* Four symmetrical Kawung elliptical petals */}
      <ellipse
        cx="24"
        cy="13.5"
        rx="5"
        ry="8"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeOpacity="0.55"
      />
      <ellipse
        cx="24"
        cy="34.5"
        rx="5"
        ry="8"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeOpacity="0.55"
      />
      <ellipse
        cx="13.5"
        cy="24"
        rx="8"
        ry="5"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeOpacity="0.55"
      />
      <ellipse
        cx="34.5"
        cy="24"
        rx="8"
        ry="5"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeOpacity="0.55"
      />
      {/* Subtle center registration dot */}
      <circle cx="24" cy="24" r="2.4" fill="#E63B2E" />
    </svg>
  );
}

/**
 * Abstract geometric Gunungan (Wayang mountain contour) architectural watermark.
 * Strictly low-opacity background graphic line art.
 */
export function GununganWatermark({
  className = 'h-72 w-52 text-[#F4F1EA]',
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 280"
      fill="none"
      className={className}
    >
      {/* Outer stepped silhouette */}
      <path
        d="M100 14 C122 52 158 96 168 158 C174 198 156 232 138 248 L138 264 L62 264 L62 248 C44 232 26 198 32 158 C42 96 78 52 100 14 Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.1"
      />
      <path
        d="M100 36 C116 68 144 106 150 158 C154 190 140 218 124 232 L76 232 C60 218 46 190 50 158 C56 106 84 68 100 36 Z"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.075"
        strokeDasharray="3 4"
      />
      {/* Central axis & Kawung node */}
      <line
        x1="100"
        y1="14"
        x2="100"
        y2="264"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.08"
      />
      <circle cx="100" cy="148" r="14" stroke="currentColor" strokeOpacity="0.08" />
      <circle cx="100" cy="148" r="3" fill="#E63B2E" fillOpacity="0.28" />
    </svg>
  );
}

interface JapaneseZineStampProps {
  kanji: string;
  label?: string;
  variant?: 'dark' | 'light';
}

export function JapaneseZineStamp({
  kanji,
  label,
  variant = 'dark',
}: JapaneseZineStampProps) {
  const isLight = variant === 'light';
  return (
    <span
      className={`inline-flex items-center gap-2 border px-2 py-0.5 font-mono-tabular text-[10px] tracking-wider ${
        isLight
          ? 'border-[#0E0E10]/25 bg-[#F3EFE6] text-[#0E0E10]/80'
          : 'border-[#F4F1EA]/20 bg-[#141416] text-[#F4F1EA]/85'
      }`}
    >
      <span className="h-1.5 w-1.5 bg-[#E63B2E]" aria-hidden="true" />
      <span className="font-jp font-medium">{kanji}</span>
      {label && (
        <>
          <span
            aria-hidden="true"
            className={isLight ? 'text-[#0E0E10]/35' : 'text-[#F4F1EA]/35'}
          >
            ·
          </span>
          <span>{label}</span>
        </>
      )}
    </span>
  );
}
