'use client';

import React from 'react';

export function StadiumLighting() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Upper-right stadium floodlight bloom */}
      <div
        className="stadium-layer-lights absolute -top-28 -right-20 w-[620px] h-[620px] rounded-full blur-[130px] opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(220,235,255,0.22) 0%, rgba(204,255,0,0.08) 40%, transparent 72%)',
        }}
      />

      {/* Secondary upper-left subtle cool floodlight */}
      <div
        className="hidden md:block stadium-layer-lights absolute -top-36 -left-24 w-[480px] h-[480px] rounded-full blur-[140px] opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(180,210,255,0.16) 0%, transparent 70%)',
        }}
      />

      {/* Dramatic orange horizon glow near lower stadium bowl */}
      <div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 w-[90%] max-w-[1200px] h-[240px] blur-[110px] opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,85,0,0.32) 0%, rgba(255,85,0,0.08) 55%, transparent 80%)',
        }}
      />

      {/* Subtle atmospheric stadium haze */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            'linear-gradient(180deg, rgba(0, 0, 0,0.4) 0%, rgba(0, 0, 0,0) 45%, rgba(0, 0, 0,0.55) 100%)',
        }}
      />

      {/* Small floating atmospheric particles (hidden on mobile for performance) */}
      <div className="hidden md:block">
        <span className="absolute top-[22%] left-[18%] w-1 h-1 rounded-full bg-white/30 animate-float-slow" />
        <span className="absolute top-[36%] right-[14%] w-1.5 h-1.5 rounded-full bg-[#ccff00]/30 animate-float-reverse" />
        <span className="absolute top-[58%] left-[8%] w-1 h-1 rounded-full bg-[#ff5500]/35 animate-float-slow" />
        <span className="absolute top-[68%] right-[22%] w-1 h-1 rounded-full bg-white/25 animate-float-reverse" />
        <span className="absolute top-[16%] right-[32%] w-1 h-1 rounded-full bg-white/20 animate-float-slow" />
      </div>
    </div>
  );
}

