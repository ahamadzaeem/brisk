'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const STEPS = ['TRAIN', 'DEVELOP', 'COMPETE', 'PROGRESS'] as const;

export function TrainFlowCapsule() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STEPS.length);
    }, 1150);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 rounded-full bg-[#07090e]/95 border border-white/15 px-3 sm:px-5 py-2 sm:py-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.55),0_0_24px_rgba(255,85,0,0.14)]"
      role="status"
      aria-label="Train, Develop, Compete, Progress"
    >
      {STEPS.map((step, idx) => {
        const isActive = idx === activeIdx;
        const isLast = idx === STEPS.length - 1;
        return (
          <React.Fragment key={step}>
            <span
              className={`relative rounded-full px-3 sm:px-4 py-1 font-display font-bold uppercase text-xs sm:text-sm tracking-[0.18em] transition-all duration-500 ${
                isActive
                  ? isLast
                    ? 'bg-[#ccff00] text-[#000000] scale-105 shadow-[0_0_22px_rgba(204,255,0,0.55)]'
                    : 'bg-[#ff5500] text-white scale-105 shadow-[0_0_22px_rgba(255,85,0,0.55)]'
                  : 'text-slate-300'
              }`}
            >
              {step}
            </span>
            {!isLast && (
              <ArrowRight
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-all duration-500 ${
                  idx === activeIdx
                    ? 'text-[#ccff00] translate-x-0.5 scale-110'
                    : idx < activeIdx
                    ? 'text-[#ff5500]/90'
                    : 'text-white/30'
                }`}
                aria-hidden="true"
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
