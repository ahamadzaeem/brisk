import React from 'react';

export type DividerVariant =
  | 'torn'
  | 'torn-dark'
  | 'diagonal'
  | 'stadium-line'
  | 'curve'
  | 'slash'
  | 'image-mask';

interface SectionDividerProps {
  variant: DividerVariant;
  topBg?: string;
  bottomBg?: string;
  flip?: boolean;
}

export function SectionDivider({
  variant,
  topBg = '#000000',
  bottomBg = '#000000',
  flip = false,
}: SectionDividerProps) {
  if (variant === 'torn' || variant === 'torn-dark' || variant === 'diagonal') {
    const accent = variant === 'torn' ? '#ccff00' : '#ff5500';
    return (
      <div
        className="relative w-full h-10 sm:h-14 overflow-hidden select-none pointer-events-none z-20 -my-px"
        style={{ backgroundColor: topBg }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className={`w-full h-full block ${flip ? 'scale-x-[-1]' : ''}`}
        >
          <path d="M0,48 L1440,10 L1440,60 L0,60 Z" fill={bottomBg} />
          <path
            d="M0,48 L1440,10"
            fill="none"
            stroke={accent}
            strokeWidth="2"
            opacity="0.55"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'stadium-line') {
    return (
      <div
        className="relative w-full py-5 sm:py-6 flex items-center justify-center overflow-hidden pointer-events-none z-20"
        style={{ backgroundColor: topBg }}
        aria-hidden="true"
      >
        <div className="relative w-full max-w-[1440px] mx-auto px-6 flex items-center">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-[#ff5500]/70" />
          <div className="relative mx-3 flex items-center justify-center">
            <span className="w-7 h-7 rounded-full border border-[#ff5500]/60 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
            </span>
          </div>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/15 to-[#ff5500]/70" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full py-4 flex items-center justify-center overflow-hidden pointer-events-none z-20"
      style={{ backgroundColor: topBg }}
      aria-hidden="true"
    >
      <div className="flex items-center gap-2">
        <span className="w-8 h-1.5 bg-[#ff5500] -skew-x-12 rounded-sm" />
        <span className="w-5 h-1.5 bg-[#ff5500]/70 -skew-x-12 rounded-sm" />
        <span className="w-3 h-1.5 bg-[#ccff00]/80 -skew-x-12 rounded-sm" />
      </div>
    </div>
  );
}
