'use client';

import React from 'react';

export function AboutHeading() {
  return (
    <div className="lg:col-span-7">
      <div className="about-eyebrow flex items-center gap-3 mb-4">
        <span className="inline-block w-8 h-[2px] bg-[#ff5500]" />
        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#ff5500]">
          ABOUT BRISK PRO FOOTBALL MASTERY
        </p>
      </div>

      <h2 className="font-display font-bold uppercase text-4xl sm:text-6xl lg:text-[74px] leading-[0.93] tracking-tight text-white">
        <span className="block overflow-hidden">
          <span className="about-headline-line block">YOUR ROADMAP TO</span>
        </span>
        <span className="block overflow-hidden">
          <span className="about-headline-line block text-[#ccff00]">
            PROFESSIONAL FOOTBALL
          </span>
        </span>
      </h2>

      <p className="about-subline mt-5 text-sm sm:text-lg lg:text-xl font-display uppercase tracking-[0.08em] text-slate-200">
        YOUR JOURNEY. YOUR DEVELOPMENT. YOUR PATH TO THE PROFESSIONAL GAME.
      </p>
    </div>
  );
}

