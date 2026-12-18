'use client';

import type { JournalGfxTheme } from '@/lib/portfolio-config';

interface JournalEditorialGfxProps {
  theme: JournalGfxTheme;
  frameCode: string;
}

export default function JournalEditorialGfx({
  theme,
  frameCode,
}: JournalEditorialGfxProps) {
  if (theme === 'urban') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#EFE8D8]">
        {/* Risograph Halftone Sky & Sun Layer */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 480"
          className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id={`halftone-urban-${frameCode}`}
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.15" fill="#0E0E10" fillOpacity="0.22" />
            </pattern>
            <pattern
              id={`halftone-dense-urban-${frameCode}`}
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1.8" cy="1.8" r="1.1" fill="#0E0E10" fillOpacity="0.4" />
            </pattern>
          </defs>

          {/* Warm Cream Ground + Upper Halftone Sky Band */}
          <rect width="360" height="480" fill="#EFE8D8" />
          <rect
            x="0"
            y="0"
            width="360"
            height="220"
            fill={`url(#halftone-urban-${frameCode})`}
          />

          {/* Risograph Misregistration Vermilion Sun & Offset Accent */}
          <circle
            cx="248"
            cy="118"
            r="44"
            fill="#E63B2E"
            className="transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
          />
          <circle
            cx="244"
            cy="122"
            r="44"
            fill="none"
            stroke="#0E0E10"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Distant Brutalist Tower */}
          <rect x="218" y="138" width="114" height="252" fill="#2A2A2D" />
          <rect
            x="218"
            y="138"
            width="114"
            height="252"
            fill={`url(#halftone-dense-urban-${frameCode})`}
          />
          {/* Window Slits on Distant Tower */}
          <g fill="#EFE8D8" opacity="0.88">
            <rect x="234" y="160" width="16" height="6" />
            <rect x="260" y="160" width="16" height="6" />
            <rect x="286" y="160" width="16" height="6" />
            <rect x="234" y="182" width="16" height="6" />
            <rect x="260" y="182" width="16" height="6" />
            <rect x="286" y="182" width="16" height="6" />
            <rect x="234" y="204" width="16" height="6" />
            <rect x="260" y="204" width="16" height="6" />
            <rect x="286" y="204" width="16" height="6" />
            <rect x="234" y="226" width="16" height="6" />
            <rect x="260" y="226" width="16" height="6" />
          </g>

          {/* Main Left Architectural Facade & Cantilevered Balconies */}
          <polygon points="18,92 178,128 178,410 18,410" fill="#111114" />
          <polygon
            points="178,128 212,142 212,410 178,410"
            fill="#EFE8D8"
            stroke="#0E0E10"
            strokeWidth="1.5"
          />
          <polygon
            points="178,128 212,142 212,410 178,410"
            fill={`url(#halftone-urban-${frameCode})`}
          />

          {/* Horizontal Concrete Balcony Ribs */}
          <g stroke="#EFE8D8" strokeWidth="2.5">
            <line x1="28" y1="154" x2="168" y2="178" />
            <line x1="28" y1="202" x2="168" y2="222" />
            <line x1="28" y1="250" x2="168" y2="266" />
            <line x1="28" y1="298" x2="168" y2="310" />
          </g>
          {/* Red Architectural Accent Stripe */}
          <line
            x1="28"
            y1="346"
            x2="168"
            y2="354"
            stroke="#E63B2E"
            strokeWidth="3"
          />

          {/* Overhead Utility Pole & Power Lines */}
          <line x1="308" y1="42" x2="308" y2="412" stroke="#0E0E10" strokeWidth="3.2" />
          <line x1="284" y1="68" x2="334" y2="68" stroke="#0E0E10" strokeWidth="2.2" />
          <line x1="288" y1="88" x2="330" y2="88" stroke="#0E0E10" strokeWidth="1.8" />
          <path
            d="M 0 58 Q 154 114 308 68"
            fill="none"
            stroke="#0E0E10"
            strokeWidth="1.15"
          />
          <path
            d="M 0 82 Q 160 138 308 88"
            fill="none"
            stroke="#0E0E10"
            strokeWidth="0.9"
          />
          <path
            d="M 308 68 Q 336 86 360 80"
            fill="none"
            stroke="#0E0E10"
            strokeWidth="1"
          />

          {/* Street Plane & Sharp Cast Geometric Shadow */}
          <rect x="0" y="390" width="360" height="90" fill="#E6DFCD" />
          <polygon points="0,390 250,390 120,480 0,480" fill="#121215" />
          <polygon
            points="250,390 360,390 360,480 120,480"
            fill={`url(#halftone-urban-${frameCode})`}
          />
          <line x1="0" y1="390" x2="360" y2="390" stroke="#0E0E10" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (theme === 'landscape') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#EDE6D5]">
        <svg
          aria-hidden="true"
          viewBox="0 0 640 400"
          className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id={`halftone-land-sky-${frameCode}`}
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.1" fill="#0E0E10" fillOpacity="0.14" />
            </pattern>
            <pattern
              id={`halftone-land-ridge-${frameCode}`}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.25" fill="#EFE8D8" fillOpacity="0.22" />
            </pattern>
          </defs>

          {/* Warm Paper Sky */}
          <rect width="640" height="400" fill="#EDE6D5" />
          <rect
            width="640"
            height="190"
            fill={`url(#halftone-land-sky-${frameCode})`}
          />

          {/* Graphic Cloud Strata */}
          <path
            d="M 52 94 H 238 M 96 112 H 204 M 412 78 H 588 M 448 96 H 556"
            stroke="#0E0E10"
            strokeOpacity="0.35"
            strokeWidth="1.4"
            strokeDasharray="6 4"
          />

          {/* Vermilion Horizon Sun */}
          <circle
            cx="458"
            cy="158"
            r="46"
            fill="#E63B2E"
            className="transition-transform duration-500 ease-out group-hover:-translate-y-1"
          />
          <circle
            cx="454"
            cy="161"
            r="46"
            fill="none"
            stroke="#0E0E10"
            strokeWidth="1"
            strokeOpacity="0.45"
          />

          {/* Distant Mountain Silhouette */}
          <path
            d="M 0 228 L 118 168 L 236 206 L 374 152 L 502 198 L 640 164 L 640 400 L 0 400 Z"
            fill="#3A3936"
          />
          <path
            d="M 0 228 L 118 168 L 236 206 L 374 152 L 502 198 L 640 164 L 640 400 L 0 400 Z"
            fill={`url(#halftone-land-ridge-${frameCode})`}
          />

          {/* Midground Rolling Hillside */}
          <path
            d="M 0 264 Q 140 218 296 254 T 640 232 L 640 400 L 0 400 Z"
            fill="#1D1D20"
          />

          {/* Quiet Lake / Mist Reflection Band */}
          <rect x="0" y="294" width="640" height="28" fill="#EFE8D8" opacity="0.88" />
          <line
            x1="382"
            y1="306"
            x2="528"
            y2="306"
            stroke="#E63B2E"
            strokeWidth="2"
            strokeDasharray="10 4"
          />
          <line
            x1="406"
            y1="314"
            x2="504"
            y2="314"
            stroke="#E63B2E"
            strokeWidth="1.2"
          />

          {/* Foreground Slope & Solitary Trees */}
          <path
            d="M 0 322 Q 210 340 410 320 T 640 334 L 640 400 L 0 400 Z"
            fill="#0E0E10"
          />

          {/* Wind-Bent Pine & Slender Tree Silhouettes */}
          <g fill="#0E0E10">
            {/* Left Tree */}
            <rect x="92" y="232" width="4" height="98" />
            <polygon points="94,186 70,248 118,248" />
            <polygon points="94,210 64,274 124,274" />
            <polygon points="94,236 58,298 130,298" />
            {/* Smaller Companion Tree */}
            <rect x="142" y="256" width="3" height="74" />
            <polygon points="143.5,222 126,268 161,268" />
            <polygon points="143.5,244 121,292 166,292" />
          </g>

          {/* Horizon Datum Rule */}
          <line
            x1="24"
            y1="294"
            x2="616"
            y2="294"
            stroke="#0E0E10"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
        </svg>
      </div>
    );
  }

  if (theme === 'everyday') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#F1EAD8]">
        <svg
          aria-hidden="true"
          viewBox="0 0 480 360"
          className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id={`halftone-everyday-${frameCode}`}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.15" fill="#0E0E10" fillOpacity="0.25" />
            </pattern>
          </defs>

          {/* Warm Cream Tabletop */}
          <rect width="480" height="360" fill="#F1EAD8" />

          {/* Diagonal Window Blind Shadow Bars */}
          <g opacity="0.16" fill="#0E0E10">
            <polygon points="-40,70 210,-20 245,15 -5,105" />
            <polygon points="-20,145 280,35 315,70 15,180" />
            <polygon points="20,220 380,85 415,120 55,255" />
            <polygon points="90,295 470,150 505,185 125,330" />
          </g>

          {/* Open Zine / Notebook Spread */}
          <g transform="translate(198, 126) rotate(-7)">
            {/* Cast Shadow */}
            <rect
              x="8"
              y="10"
              width="210"
              height="152"
              fill={`url(#halftone-everyday-${frameCode})`}
            />
            {/* Cover */}
            <rect
              x="0"
              y="0"
              width="210"
              height="152"
              fill="#FAF6EC"
              stroke="#0E0E10"
              strokeWidth="2"
            />
            {/* Center Spine */}
            <line x1="105" y1="0" x2="105" y2="152" stroke="#0E0E10" strokeWidth="1.5" />
            {/* Left Page Graphic Block */}
            <rect x="18" y="22" width="68" height="48" fill="#141416" />
            <circle cx="52" cy="46" r="12" fill="#E63B2E" />
            {/* Ruled Lines */}
            <g stroke="#0E0E10" strokeWidth="1.1" strokeOpacity="0.45">
              <line x1="18" y1="88" x2="86" y2="88" />
              <line x1="18" y1="102" x2="86" y2="102" />
              <line x1="18" y1="116" x2="70" y2="116" />
              <line x1="122" y1="28" x2="190" y2="28" />
              <line x1="122" y1="44" x2="190" y2="44" />
              <line x1="122" y1="60" x2="178" y2="60" />
              <line x1="122" y1="76" x2="188" y2="76" />
            </g>
            {/* Vermilion Bookmark Ribbon */}
            <polygon
              points="154,152 166,152 166,184 160,176 154,184"
              fill="#E63B2E"
              className="transition-transform duration-500 ease-out group-hover:translate-y-1"
            />
          </g>

          {/* Ceramic Pour-Over Cup & Cast Halftone Shadow */}
          <ellipse
            cx="154"
            cy="218"
            rx="62"
            ry="32"
            transform="rotate(24 154 218)"
            fill={`url(#halftone-everyday-${frameCode})`}
          />
          {/* Saucer */}
          <circle
            cx="118"
            cy="192"
            r="52"
            fill="#EAE2CE"
            stroke="#0E0E10"
            strokeWidth="1.8"
          />
          {/* Cup Handle */}
          <path
            d="M 150 184 Q 176 184 176 196 Q 176 208 150 206"
            fill="none"
            stroke="#0E0E10"
            strokeWidth="5"
          />
          {/* Cup Rim & Dark Coffee */}
          <circle
            cx="118"
            cy="192"
            r="34"
            fill="#FAF6EC"
            stroke="#0E0E10"
            strokeWidth="2.2"
          />
          <circle cx="118" cy="192" r="26" fill="#141416" />
          {/* Subtle Vermilion Ceramic Accent */}
          <path
            d="M 94 170 A 32 32 0 0 1 138 168"
            fill="none"
            stroke="#E63B2E"
            strokeWidth="2.5"
          />

          {/* Resting 35mm Film Canister Silhouette */}
          <g transform="translate(86, 82) rotate(-18)">
            <rect
              x="0"
              y="0"
              width="28"
              height="40"
              fill="#141416"
              stroke="#0E0E10"
              strokeWidth="1.5"
            />
            <rect x="7" y="-8" width="14" height="8" fill="#E63B2E" />
            <line x1="0" y1="14" x2="28" y2="14" stroke="#F1EAD8" strokeWidth="1.5" />
          </g>

          {/* Risograph Editorial Starburst & Registration Cross Accents */}
          <path
            d="M 420 56 C 421 68 426 73 438 74 C 426 75 421 80 420 92 C 419 80 414 75 402 74 C 414 73 419 68 420 56 Z"
            fill="#E63B2E"
            opacity="0.88"
          />
          <g stroke="#0E0E10" strokeWidth="1.2" opacity="0.45">
            <line x1="42" y1="286" x2="56" y2="286" />
            <line x1="49" y1="279" x2="49" y2="293" />
          </g>
        </svg>
      </div>
    );
  }

  // theme === 'human'
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#151518]">
      <svg
        aria-hidden="true"
        viewBox="0 0 360 480"
        className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id={`halftone-human-${frameCode}`}
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.15" fill="#F3EFE6" fillOpacity="0.18" />
          </pattern>
        </defs>

        {/* Deep Asphalt Monochrome Ground + Upper Mist */}
        <rect width="360" height="480" fill="#151518" />
        <rect x="0" y="0" width="360" height="196" fill="#EDE6D5" />
        <rect
          x="0"
          y="0"
          width="360"
          height="196"
          fill={`url(#halftone-human-${frameCode})`}
        />

        {/* Oblique Afternoon Light Shaft */}
        <polygon
          points="190,0 360,0 360,340 60,480 0,480 0,320"
          fill="#EFE8D8"
          fillOpacity="0.12"
        />

        {/* Perspective Crosswalk Zebra Stripes */}
        <g fill="#EFE8D8">
          <polygon points="-10,418 52,374 86,374 34,424" />
          <polygon points="74,426 122,374 156,374 120,432" />
          <polygon points="160,434 196,374 230,374 206,440" />
          <polygon points="246,442 272,374 306,374 294,448" />
          <polygon points="326,448 342,374 374,374 368,452" />
        </g>

        {/* Streetlight Pole & Vermilion Signal Orb */}
        <line x1="296" y1="36" x2="296" y2="340" stroke="#0E0E10" strokeWidth="3" />
        <circle
          cx="296"
          cy="74"
          r="14"
          fill="#E63B2E"
          className="transition-transform duration-500 ease-out group-hover:scale-110"
        />
        <circle cx="296" cy="74" r="20" fill="none" stroke="#E63B2E" strokeWidth="1" />

        {/* Waiting Silhouette on Curb */}
        <g fill="#2A2A2E" opacity="0.82">
          <circle cx="250" cy="202" r="10" />
          <path d="M 236 218 Q 250 214 264 220 L 266 292 L 254 292 L 252 346 L 242 346 L 240 292 L 234 292 Z" />
        </g>

        {/* Foreground Walking Silhouette — Vermilion Riso Echo Layer */}
        <g
          fill="#E63B2E"
          opacity="0.75"
          className="transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-0.5"
        >
          <circle cx="144" cy="182" r="14" />
          <path d="M 124 206 Q 144 198 164 208 L 172 288 L 188 378 L 172 380 L 150 302 L 122 384 L 106 378 L 130 288 Z" />
        </g>

        {/* Foreground Walking Silhouette — Primary Ink Layer */}
        <g fill="#0A0A0B">
          {/* Long Cast Ground Shadow */}
          <polygon points="108,382 184,382 88,472 16,456" fill="#09090B" opacity="0.85" />
          {/* Head */}
          <circle cx="140" cy="184" r="14" />
          {/* Coat & Stride */}
          <path d="M 120 208 Q 140 200 160 210 L 168 290 L 184 380 L 168 382 L 146 304 L 118 386 L 102 380 L 126 290 Z" />
          {/* Shoulder Bag Strap */}
          <rect x="114" y="246" width="22" height="28" fill="#1E1E22" stroke="#EFE8D8" strokeWidth="1.2" />
        </g>

        {/* Fine Curb Horizon Line */}
        <line x1="0" y1="340" x2="360" y2="340" stroke="#EFE8D8" strokeOpacity="0.45" strokeWidth="1" />
      </svg>
    </div>
  );
}
