'use client';

import React from 'react';

export function StadiumLighting() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Upper-right stadium floodlight bloom (pure radial gradient, zero GPU blur pass) */}
      <div
        className="stadium-layer-lights absolute -top-36 -right-28 w-[760px] h-[760px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(220,235,255,0.22) 0%, rgba(204,255,0,0.09) 34%, transparent 70%)',
        }}
      />

      {/* Secondary upper-left subtle cool floodlight */}
      <div
        className="hidden md:block stadium-layer-lights absolute -top-44 -left-32 w-[620px] h-[620px] rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(180,210,255,0.16) 0%, transparent 68%)',
        }}
      />

      {/* Dramatic orange horizon glow near lower stadium bowl */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[96%] max-w-[1320px] h-[340px] opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,85,0,0.34) 0%, rgba(255,85,0,0.09) 48%, transparent 74%)',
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

