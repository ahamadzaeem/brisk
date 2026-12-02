'use client';

import React from 'react';

export interface PathwayStage {
  num: string;
  label: string;
  title: string;
  desc: string;
}

export function PathwayCard({ num, label, title, desc }: PathwayStage) {
  return (
    <div className="pathway-stage-card group relative rounded-2xl bg-[#0e1722]/80 backdrop-blur-md border border-white/10 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ccff00]/45 overflow-hidden">
      {/* Subtle sweeping hover sheen */}
      <div
        className="pointer-events-none absolute -inset-x-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#ccff00]/[0.07] to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[300%] transition-all duration-700"
        aria-hidden="true"
      />

      {/* Large translucent stage number */}
      <span className="font-display font-bold text-6xl text-white/[0.06] group-hover:text-[#ccff00]/20 transition-colors duration-300 absolute top-3 right-5 select-none">
        {num}
      </span>

      <div className="relative z-10">
        <p className="text-[11px] font-display font-bold uppercase tracking-[0.2em] text-[#ccff00] mb-1.5">
          {label}
        </p>
        <h4 className="font-display font-bold uppercase text-xl sm:text-2xl text-white mb-2.5">
          {title}
        </h4>
        <p className="text-base text-slate-200 leading-relaxed transition-transform duration-300 group-hover:-translate-y-0.5">
          {desc}
        </p>
      </div>

      {/* Bottom accent bar */}
      <div
        className="mt-5 h-[2px] w-10 bg-gradient-to-r from-[#ff5500] to-[#ccff00] rounded-full opacity-70 group-hover:w-16 group-hover:opacity-100 transition-all duration-300"
        aria-hidden="true"
      />
    </div>
  );
}

