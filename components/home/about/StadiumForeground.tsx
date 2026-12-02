'use client';

import React from 'react';

export function StadiumForeground() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-40 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle dark stadium pitch grass gradient */}
      <div
        className="absolute inset-0 opacity-75"
        style={{
          background:
            'linear-gradient(180deg, rgba(0, 0, 0,0) 0%, rgba(12,30,24,0.45) 55%, rgba(14,38,28,0.85) 100%)',
        }}
      />

      {/* Realistic white football pitch marking crossing the foreground */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 w-full h-full opacity-20"
      >
        <path
          d="M -60 132 Q 720 88 1500 132"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
        />
        <path
          d="M 480 160 Q 720 98 960 160"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

