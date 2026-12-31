'use client';

import React, { useCallback, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { PlayerTestimonial } from '@/data/testimonials';

interface TestimonialCardProps {
  item: PlayerTestimonial;
  accent?: 'lime' | 'orange';
  indexBadge?: string;
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  className?: string;
}

export function PlayerFaceCutout({
  name,
  image,
  isLime,
  size = 'md',
}: {
  name: string;
  image?: string;
  isLime: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const gradId = useId();
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(image) && !imgError;

  const dims =
    size === 'lg'
      ? 'h-[108px] w-[108px] sm:h-[124px] sm:w-[124px]'
      : size === 'sm'
      ? 'h-[52px] w-[52px] sm:h-[58px] sm:w-[58px]'
      : 'h-[92px] w-[92px] sm:h-[104px] sm:w-[104px]';

  const imgSizes = size === 'lg' ? '124px' : size === 'sm' ? '58px' : '104px';

  return (
    <div className="relative shrink-0">
      {/* Subtle Tactical Orbit Ring */}
      <span
        className={`pointer-events-none absolute -inset-1 rounded-full border border-dashed opacity-30 group-hover:opacity-85 group-hover:rotate-45 transition-all duration-700 ${
          isLime ? 'border-[#ccff00]/65' : 'border-[#ff5500]/65'
        }`}
        aria-hidden="true"
      />

      <div
        className={`relative ${dims} rounded-full p-[2px] transition-transform duration-500 group-hover:scale-105 ${
          isLime
            ? 'bg-gradient-to-br from-[#ccff00] via-[#ccff00]/45 to-[#ff5500]/55 shadow-[0_0_18px_rgba(204,255,0,0.24)]'
            : 'bg-gradient-to-br from-[#ff5500] via-[#ff5500]/45 to-[#ccff00]/55 shadow-[0_0_18px_rgba(255,85,0,0.24)]'
        }`}
      >
        <div className="relative h-full w-full rounded-full overflow-hidden bg-gradient-to-b from-[#172030] via-[#0d121b] to-[#07090e] flex items-end justify-center">
          {showImage && image ? (
            <Image
              src={image}
              alt={name}
              fill
              sizes={imgSizes}
              onError={() => setImgError(true)}
              className="object-cover object-center"
            />
          ) : (
            /* Clean Circular Player Face Cutout Silhouette Slot */
            <svg
              viewBox="0 0 64 64"
              className="h-[88%] w-[88%] translate-y-[3px]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={isLime ? '#d9ff4d' : '#ff7833'}
                    stopOpacity="0.46"
                  />
                  <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.22" />
                </linearGradient>
              </defs>
              {/* Head */}
              <circle
                cx="32"
                cy="22"
                r="11.5"
                fill={`url(#${gradId})`}
                stroke={isLime ? 'rgba(204,255,0,0.5)' : 'rgba(255,85,0,0.5)'}
                strokeWidth="1.2"
              />
              {/* Athletic Jersey Shoulders Cutout */}
              <path
                d="M11 60 C12 44, 21 38, 32 38 C43 38, 52 44, 53 60 Z"
                fill={`url(#${gradId})`}
                stroke={isLime ? 'rgba(204,255,0,0.38)' : 'rgba(255,85,0,0.38)'}
                strokeWidth="1.2"
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Displays ONLY the player's small circular face cutout, player name, and
 * quoted testimony (strictly NO club name), with zero-re-render floodlight
 * cursor sheen and scroll-focus illumination support.
 */
export function TestimonialCard({
  item,
  accent = 'lime',
  indexBadge,
  size = 'md',
  isActive = false,
  className = '',
}: TestimonialCardProps) {
  const isLime = accent === 'lime';
  const cardRef = useRef<HTMLElement>(null);
  const paragraphs = item.testimony.split('\n\n').filter(Boolean);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  }, []);

  const borderState = isActive
    ? isLime
      ? 'border-[#ccff00]/75 shadow-[0_22px_54px_rgba(204,255,0,0.14)]'
      : 'border-[#ff5500]/75 shadow-[0_22px_54px_rgba(255,85,0,0.16)]'
    : 'border-white/[0.1]';

  return (
    <article
      ref={cardRef}
      data-accent={accent}
      onMouseMove={handleMouseMove}
      className={`testimonial-wall-card group relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#0e131d]/92 via-[#090d14]/90 to-[#070a10]/92 border ${borderState} p-6 sm:p-7 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_18px_44px_rgba(0,0,0,0.62)] ${
        isLime
          ? 'hover:border-[#ccff00]/80 hover:shadow-[0_24px_56px_rgba(204,255,0,0.16)]'
          : 'hover:border-[#ff5500]/80 hover:shadow-[0_24px_56px_rgba(255,85,0,0.18)]'
      } ${className}`}
    >
      {/* Interactive Stadium Floodlight Cursor Sheen (Zero React Re-renders) */}
      <span
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: isLime
            ? 'radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 0%), rgba(204,255,0,0.09), transparent 70%)'
            : 'radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 0%), rgba(255,85,0,0.1), transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Top Neon Sweep Hairline */}
      <span
        className={`testimonial-top-sweep pointer-events-none absolute top-0 inset-x-0 h-[2px] origin-left ${
          isActive ? 'scale-x-100' : 'scale-x-0'
        } group-hover:scale-x-100 transition-transform duration-500 ease-out ${
          isLime
            ? 'bg-gradient-to-r from-[#ccff00] via-[#ccff00]/75 to-transparent'
            : 'bg-gradient-to-r from-[#ff5500] via-[#ff5500]/75 to-transparent'
        }`}
        aria-hidden="true"
      />

      {/* Optional Subtle Number Watermark */}
      {indexBadge && (
        <span
          className="pointer-events-none absolute top-5 right-6 font-display font-bold text-xl tracking-[0.08em] text-white/[0.08] group-hover:text-white/25 transition-colors select-none"
          aria-hidden="true"
        >
          {indexBadge}
        </span>
      )}

      {/* Header: Circular Player Face Cutout + Bold Uppercase Player Name ONLY */}
      <div className="relative z-10 flex items-center gap-4 pr-8">
        <PlayerFaceCutout
          name={item.name}
          image={item.image}
          isLime={isLime}
          size={size}
        />
        <div className="min-w-0">
          <h3
            className={`font-display font-bold uppercase text-lg sm:text-[21px] text-white tracking-[0.03em] leading-tight transition-colors ${
              isLime ? 'group-hover:text-[#ccff00]' : 'group-hover:text-[#ff5500]'
            }`}
          >
            {item.name}
          </h3>
          <span
            className={`testimonial-name-bar mt-1.5 block h-[2px] w-7 group-hover:w-14 rounded-full transition-all duration-500 ${
              isLime ? 'bg-[#ccff00]/85' : 'bg-[#ff5500]/85'
            }`}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Quoted Testimony */}
      <div className="relative z-10 space-y-3 text-[14.5px] sm:text-[15px] italic text-slate-200/90 leading-[1.68]">
        {paragraphs.map((para, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === paragraphs.length - 1;
          return (
            <p key={idx}>
              {isFirst && (
                <span
                  className={`not-italic font-semibold mr-0.5 ${
                    isLime ? 'text-[#ccff00]' : 'text-[#ff5500]'
                  }`}
                >
                  &ldquo;
                </span>
              )}
              {para}
              {isLast && (
                <span
                  className={`not-italic font-semibold ml-0.5 ${
                    isLime ? 'text-[#ccff00]' : 'text-[#ff5500]'
                  }`}
                >
                  &rdquo;
                </span>
              )}
            </p>
          );
        })}
      </div>
    </article>
  );
}
