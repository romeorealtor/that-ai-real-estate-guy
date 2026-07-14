'use client';

import Image from 'next/image';

export type LogoVariant = 'full-color' | 'white' | 'black' | 'icon-only';

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  /** Height in px — width auto-scales from the 627:500 aspect ratio */
  height?: number;
}

// Brand colours — used by the programmatic icon-only mark and anywhere else on the site
export const BRAND_BLUE = '#1463D4';
export const BRAND_CYAN = '#00C8FF';

export function Logo({ variant = 'full-color', className = '', height = 44 }: LogoProps) {
  // New logo asset is 1536×1024 (3:2 landscape)
  const w = Math.round(height * 1.5);

  if (variant === 'icon-only') {
    return (
      <div className={className}>
        <LogoMark size={height} />
      </div>
    );
  }

  // Use the transparent SVG asset
  return (
    <div className={className}>
      <Image
        src="/logo.svg"
        alt="That AI Real Estate Guy"
        width={w}
        height={height}
        priority
        style={{ height, width: 'auto', mixBlendMode: 'screen' }}
      />
    </div>
  );
}

// ─── Programmatic icon-only mark ───────────────────────────────────────────
// Used for favicon and places where the full image asset can't be used.
// Geometry matched to the actual brand logo as closely as possible.

interface MarkProps {
  size?: number;
  blue?: string;
  cyan?: string;
  white?: string;
}

export function LogoMark({
  size  = 42,
  blue  = BRAND_BLUE,
  cyan  = BRAND_CYAN,
  white = '#FFFFFF',
}: MarkProps) {
  const bubbleFill = '#0B1220';
  return (
    <svg
      width={size}
      height={Math.round(size * 0.93)}
      viewBox="0 0 108 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Roof left slope — white */}
      <line x1="54" y1="5" x2="6"   y2="40" stroke={white} strokeWidth="5.5" strokeLinecap="round" />
      {/* Roof right slope — blue */}
      <line x1="54" y1="5" x2="102" y2="40" stroke={blue}  strokeWidth="5.5" strokeLinecap="round" />
      {/* Left wall — white */}
      <line x1="6"   y1="40" x2="6"   y2="92" stroke={white} strokeWidth="5" strokeLinecap="round" />
      {/* Right wall — blue */}
      <line x1="102" y1="40" x2="102" y2="92" stroke={blue}  strokeWidth="5" strokeLinecap="round" />
      {/* Circuit column left */}
      <line x1="26" y1="92" x2="26" y2="50" stroke={blue} strokeWidth="4" strokeLinecap="round" />
      <circle cx="26" cy="50" r="5.5" fill={cyan} />
      <circle cx="26" cy="71" r="3"   fill={blue} />
      {/* Circuit column right */}
      <line x1="44" y1="92" x2="44" y2="50" stroke={blue} strokeWidth="4" strokeLinecap="round" />
      <circle cx="44" cy="50" r="5.5" fill={cyan} />
      <circle cx="44" cy="71" r="3"   fill={blue} />
      {/* Horizontal trace */}
      <line x1="26" y1="71" x2="44" y2="71" stroke={blue} strokeWidth="3" strokeLinecap="round" />
      {/* Chat bubble */}
      <rect x="46" y="46" width="50" height="34" rx="8" fill={bubbleFill} stroke={blue} strokeWidth="3.5" />
      <path d="M56 80 L46 92 L66 80" fill={bubbleFill} stroke={blue} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="61" cy="63" r="3.5" fill={cyan} />
      <circle cx="71" cy="63" r="3.5" fill={cyan} />
      <circle cx="81" cy="63" r="3.5" fill={cyan} />
    </svg>
  );
}
