'use client';

import React from 'react';
import Image from 'next/image';

export function StadiumBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#000000]"
      aria-hidden="true"
    >
      {/* Photorealistic Night Stadium Environment */}
      <div className="stadium-layer-bowl absolute inset-0 scale-105">
        <Image
          src="/images/about/stadium-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-100"
          priority={false}
        />
      </div>

      {/* Subtle readability vignette — keeps stadium lights, seating & pitch clearly visible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.18) 45%, rgba(0, 0, 0, 0.12) 78%, rgba(0, 0, 0, 0.45) 100%)',
        }}
      />

      {/* Oversized abstract BRISK-inspired swoosh shape (very low opacity) */}
      <svg
        viewBox="0 0 1200 600"
        className="stadium-layer-swoosh absolute -right-24 top-1/4 w-[900px] h-[450px] opacity-[0.06]"
      >
        <path
          d="M 80 460 C 320 420, 560 220, 1140 90 C 780 260, 480 450, 140 520 Z"
          fill="#ccff00"
        />
        <path
          d="M 220 500 C 460 450, 700 280, 1160 170 C 860 320, 580 480, 260 540 Z"
          fill="#ff5500"
        />
      </svg>
    </div>
  );
}
