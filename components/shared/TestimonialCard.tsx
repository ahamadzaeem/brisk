'use client';

import React, { useId, useState } from 'react';
import Image from 'next/image';
import { Quote } from 'lucide-react';
import { PlayerTestimonial } from '@/data/testimonials';

interface TestimonialCardProps {
  item: PlayerTestimonial;
  accent?: 'lime' | 'orange';
  indexBadge?: string;
  size?: 'md' | 'lg';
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
  size?: 'md' | 'lg';
}) {
  const gradId = useId();
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(image) && !imgError;

  const dims =
    size === 'lg'
      ? 'h-16 w-16 sm:h-20 sm:w-20'
      : 'h-14 w-14 sm:h-16 sm:w-16';

  return (
    <div className="relative shrink-0">
      {/* Subtle Tactical Dashed Orbit Ring */}
      <span
        className={`pointer-events-none absolute -inset-1.5 rounded-full border border-dashed opacity-35 group-hover:opacity-85 group-hover:rotate-45 transition-all duration-700 ${
          isLime ? 'border-[#ccff00]/60' : 'border-[#ff5500]/60'
        }`}
        aria-hidden="true"
      />

      <div
        className={`relative ${dims} rounded-full p-[2px] transition-transform duration-500 group-hover:scale-105 ${
          isLime
            ? 'bg-gradient-to-br from-[#ccff00] via-[#ccff00]/45 to-[#ff5500]/60 shadow-[0_0_22px_rgba(204,255,0,0.26)]'
            : 'bg-gradient-to-br from-[#ff5500] via-[#ff5500]/45 to-[#ccff00]/60 shadow-[0_0_22px_rgba(255,85,0,0.26)]'
        }`}
      >
        <div className="relative h-full w-full rounded-full overflow-hidden bg-gradient-to-b from-[#172030] via-[#0d121b] to-[#07090e] flex items-end justify-center">
          {showImage && image ? (
            <Image
              src={image}
              alt={name}
              fill
              sizes={size === 'lg' ? '80px' : '64px'}
              onError={() => setImgError(true)}
              className="object-cover object-top"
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
 * testimony (strictly NO club name).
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
  const paragraphs = item.testimony.split('\n\n').filter(Boolean);

  const activeClasses = isActive
    ? isLime
      ? 'border-[#ccff00]/85 shadow-[0_24px_60px_rgba(204,255,0,0.18)]'
      : 'border-[#ff5500]/85 shadow-[0_24px_60px_rgba(255,85,0,0.2)]'
    : 'border-white/12';

  return (
    <article
      className={`group relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#0d131d] via-[#090d14] to-[#070a10] border ${activeClasses} p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.52)] ${
        isLime
          ? 'hover:border-[#ccff00]/85 hover:shadow-[0_22px_54px_rgba(204,255,0,0.16)]'
          : 'hover:border-[#ff5500]/85 hover:shadow-[0_22px_54px_rgba(255,85,0,0.18)]'
      } ${className}`}
    >
      {/* Top Accent Sweep Bar */}
      <span
        className={`pointer-events-none absolute top-0 inset-x-0 h-[3px] origin-left ${
          isActive ? 'scale-x-100' : 'scale-x-[0.22]'
        } group-hover:scale-x-100 transition-transform duration-500 ease-out ${
          isLime ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
        }`}
        aria-hidden="true"
      />

      {/* Subtle Corner Tactical Brackets */}
      <span
        className={`pointer-events-none absolute bottom-3.5 right-3.5 h-3 w-3 border-b-2 border-r-2 rounded-br-sm opacity-25 group-hover:opacity-80 transition-opacity ${
          isLime ? 'border-[#ccff00]' : 'border-[#ff5500]'
        }`}
        aria-hidden="true"
      />

      {/* Optional Squad Index Watermark + Quote Icon */}
      <div
        className="pointer-events-none absolute top-4 right-5 flex items-center gap-2.5"
        aria-hidden="true"
      >
        {indexBadge && (
          <span
            className={`font-display font-bold text-3xl sm:text-4xl leading-none tracking-tight transition-colors duration-300 ${
              isActive
                ? isLime
                  ? 'text-[#ccff00]/35'
                  : 'text-[#ff5500]/35'
                : 'text-white/[0.08] group-hover:text-white/20'
            }`}
          >
            {indexBadge}
          </span>
        )}
        <Quote
          className={`w-7 h-7 opacity-20 group-hover:opacity-45 transition-opacity ${
            isLime ? 'text-[#ccff00]' : 'text-[#ff5500]'
          }`}
        />
      </div>

      {/* Header: Small Circular Face Cutout + Player Name ONLY (No Club Name) */}
      <div className="relative z-10 flex items-center gap-4 pr-16">
        <PlayerFaceCutout
          name={item.name}
          image={item.image}
          isLime={isLime}
          size={size}
        />
        <div className="min-w-0">
          <h3 className="font-display font-bold uppercase text-xl sm:text-2xl text-white tracking-tight leading-tight group-hover:text-[#ccff00] transition-colors">
            {item.name}
          </h3>
          <span
            className={`mt-2 block h-[2px] ${
              isActive ? 'w-16' : 'w-9'
            } group-hover:w-16 rounded-full transition-all duration-500 ${
              isLime ? 'bg-[#ccff00]' : 'bg-[#ff5500]'
            }`}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Player Testimony */}
      <div className="relative z-10 space-y-3 text-sm sm:text-[15px] text-slate-200/95 leading-relaxed">
        {paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
    </article>
  );
}
