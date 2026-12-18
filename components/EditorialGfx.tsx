interface GfxProps {
  className?: string;
}

/**
 * 4-point sharp experimental editorial starburst / sparkle vector
 */
export function SparkleBurst({ className = 'h-5 w-5 text-[#E63B2E]' }: GfxProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
    >
      <path
        d="M16 1 C16.6 10.8 21.2 15.4 31 16 C21.2 16.6 16.6 21.2 16 31 C15.4 21.2 10.8 16.6 1 16 C10.8 15.4 15.4 10.8 16 1 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Multi-ray geometric starburst + cross coordinate mark
 */
export function StarburstCross({ className = 'h-8 w-8 text-[#F4F1EA]' }: GfxProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <line x1="20" y1="2" x2="20" y2="38" stroke="currentColor" strokeWidth="1.2" />
      <line x1="2" y1="20" x2="38" y2="20" stroke="currentColor" strokeWidth="1.2" />
      <line
        x1="7"
        y1="7"
        x2="33"
        y2="33"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <line
        x1="33"
        y1="7"
        x2="7"
        y2="33"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <circle cx="20" cy="20" r="3" fill="#E63B2E" />
    </svg>
  );
}

/**
 * Tilted orbital ellipse & dynamic swoosh curve
 */
export function OrbitSwoosh({ className = 'h-36 w-56 text-[#F4F1EA]' }: GfxProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 150"
      fill="none"
      className={className}
    >
      <ellipse
        cx="120"
        cy="75"
        rx="106"
        ry="34"
        transform="rotate(-16 120 75)"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.28"
      />
      <ellipse
        cx="120"
        cy="75"
        rx="82"
        ry="24"
        transform="rotate(11 120 75)"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.18"
        strokeDasharray="4 4"
      />
      <circle cx="212" cy="48" r="3.5" fill="#E63B2E" />
      <circle cx="28" cy="102" r="2.2" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Forward directional graphic chevrons & speed streak
 */
export function ChevronStreak({ className = 'h-4 w-14 text-[#E63B2E]' }: GfxProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 16"
      fill="none"
      className={className}
    >
      <path
        d="M4 2 L11 8 L4 14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
      <path
        d="M16 2 L23 8 L16 14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeOpacity="0.7"
      />
      <path
        d="M28 2 L35 8 L28 14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeOpacity="0.45"
      />
      <line
        x1="42"
        y1="8"
        x2="62"
        y2="8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeOpacity="0.6"
      />
    </svg>
  );
}

/**
 * Plus / cross doodle grid cluster
 */
export function DoodleCrossCluster({
  className = 'h-12 w-24 text-[#F4F1EA]',
}: GfxProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 48"
      fill="none"
      className={className}
    >
      {[
        { x: 12, y: 12, red: false },
        { x: 36, y: 12, red: true },
        { x: 60, y: 12, red: false },
        { x: 24, y: 34, red: false },
        { x: 48, y: 34, red: false },
        { x: 76, y: 34, red: true },
      ].map((pt, idx) => (
        <g key={idx}>
          <line
            x1={pt.x - 4}
            y1={pt.y}
            x2={pt.x + 4}
            y2={pt.y}
            stroke={pt.red ? '#E63B2E' : 'currentColor'}
            strokeWidth="1.3"
            strokeOpacity={pt.red ? 0.9 : 0.45}
          />
          <line
            x1={pt.x}
            y1={pt.y - 4}
            x2={pt.x}
            y2={pt.y + 4}
            stroke={pt.red ? '#E63B2E' : 'currentColor'}
            strokeWidth="1.3"
            strokeOpacity={pt.red ? 0.9 : 0.45}
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Editorial laser ray / registration diagonal mark for visual accents
 */
export function EditorialSparkGrid({
  className = 'h-14 w-28 text-[#F4F1EA]',
}: GfxProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 112 56"
      fill="none"
      className={className}
    >
      <circle cx="14" cy="14" r="1.5" fill="currentColor" fillOpacity="0.4" />
      <circle cx="28" cy="14" r="1.5" fill="currentColor" fillOpacity="0.4" />
      <circle cx="42" cy="14" r="1.5" fill="#E63B2E" fillOpacity="0.85" />
      <circle cx="14" cy="28" r="1.5" fill="currentColor" fillOpacity="0.4" />
      <circle cx="28" cy="28" r="2.2" fill="#E63B2E" />
      <circle cx="42" cy="28" r="1.5" fill="currentColor" fillOpacity="0.4" />
      <path
        d="M84 8 C84.5 18 89 22.5 99 23 C89 23.5 84.5 28 84 38 C83.5 28 79 23.5 69 23 C79 22.5 83.5 18 84 8 Z"
        fill="#E63B2E"
      />
      <line
        x1="56"
        y1="44"
        x2="106"
        y2="44"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3"
        strokeOpacity="0.4"
      />
    </svg>
  );
}

interface CutoutStampProps {
  code: string;
  label?: string;
  variant?: 'dark' | 'light';
}

/**
 * Brutalist editorial sticker / cutout stamp with sharp graphic marker
 */
export function CutoutStamp({
  code,
  label,
  variant = 'dark',
}: CutoutStampProps) {
  const isLight = variant === 'light';
  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-0.5 font-mono-tabular text-[10px] tracking-widest uppercase ${
        isLight
          ? 'border-[#0E0E10]/30 bg-[#F3EFE6] text-[#0E0E10]'
          : 'border-[#F4F1EA]/25 bg-[#141416] text-[#F4F1EA]'
      }`}
    >
      <SparkleBurst className="h-2.5 w-2.5 text-[#E63B2E]" />
      <span className="font-semibold">{code}</span>
      {label && (
        <>
          <span
            aria-hidden="true"
            className={isLight ? 'text-[#0E0E10]/35' : 'text-[#F4F1EA]/35'}
          >
            {'//'}
          </span>
          <span className={isLight ? 'text-[#0E0E10]/70' : 'text-[#8E8C86]'}>
            {label}
          </span>
        </>
      )}
    </span>
  );
}
