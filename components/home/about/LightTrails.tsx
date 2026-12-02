'use client';

import React from 'react';

export function LightTrails() {
  return (
    <svg
      viewBox="0 0 1440 960"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="orangeTrail" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff5500" stopOpacity="0" />
          <stop offset="35%" stopColor="#ff5500" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#ff8800" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#ff5500" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="limeTrail" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ccff00" stopOpacity="0" />
          <stop offset="50%" stopColor="#ccff00" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ccff00" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Outer upper-right sweeping orange trail */}
      <path
        className="light-trail-path"
        d="M 780 -40 C 1020 80, 1280 180, 1520 340"
        fill="none"
        stroke="url(#orangeTrail)"
        strokeWidth="1.8"
        strokeDasharray="240 160"
      />

      {/* Behind-cards diagonal orange light trail */}
      <path
        className="light-trail-path-slow hidden md:block"
        d="M -120 420 C 260 320, 680 560, 1560 380"
        fill="none"
        stroke="url(#orangeTrail)"
        strokeWidth="1.25"
        strokeDasharray="180 220"
        opacity="0.55"
      />

      {/* Subtle lime highlight arc near lower-right */}
      <path
        className="light-trail-path hidden md:block"
        d="M 860 880 C 1080 780, 1280 710, 1540 620"
        fill="none"
        stroke="url(#limeTrail)"
        strokeWidth="1.4"
        strokeDasharray="160 200"
      />

      {/* Lower-left elliptical orange trail */}
      <path
        className="light-trail-path-slow"
        d="M -100 760 C 180 680, 440 820, 740 890"
        fill="none"
        stroke="url(#orangeTrail)"
        strokeWidth="1.4"
        strokeDasharray="190 190"
        opacity="0.6"
      />
    </svg>
  );
}

