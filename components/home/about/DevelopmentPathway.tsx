'use client';

import React from 'react';
import { PathwayCard, PathwayStage } from './PathwayCard';

const STAGES: PathwayStage[] = [
  {
    num: '01',
    label: 'STAGE 01',
    title: 'DEVELOP',
    desc: 'Identify individual potential and build technical, tactical, physical and mental foundations.',
  },
  {
    num: '02',
    label: 'STAGE 02',
    title: 'PREPARE',
    desc: 'Immersive residential training combining football, academics, sports science and professional exposure.',
  },
  {
    num: '03',
    label: 'STAGE 03',
    title: 'LAUNCH & ADVANCE',
    desc: 'Pathways towards club trials, professional opportunities and continued career support.',
  },
];

export function DevelopmentPathway() {
  return (
    <div className="relative">
      {/* Animated horizontal pathway line connecting Stage 1 -> Stage 3 on desktop */}
      <svg
        viewBox="0 0 1200 24"
        preserveAspectRatio="none"
        className="hidden md:block pointer-events-none absolute top-1/2 -translate-y-1/2 left-0 right-0 w-full h-6 z-0"
        aria-hidden="true"
      >
        <line
          x1="80"
          y1="12"
          x2="1120"
          y2="12"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <line
          className="pathway-progress-line"
          x1="80"
          y1="12"
          x2="1120"
          y2="12"
          stroke="url(#pathwayGrad)"
          strokeWidth="2"
        />
        <defs>
          <linearGradient id="pathwayGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff5500" />
            <stop offset="100%" stopColor="#ccff00" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
        {STAGES.map((stage) => (
          <PathwayCard key={stage.num} {...stage} />
        ))}
      </div>
    </div>
  );
}

