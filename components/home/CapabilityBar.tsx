'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const STEPS = ['TRAIN', 'DEVELOP', 'COMPETE', 'PROGRESS'] as const;

export function CapabilityBar() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STEPS.length);
    }, 1150);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div aria-label="BRISK Development Flow" className="relative z-20 pt-2 pb-10 sm:pb-11">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex justify-center">
        <div
          className="w-full max-w-4xl bg-[#0b1521]/92 border border-white/15 rounded-2xl lg:rounded-full px-4 sm:px-8 py-3.5 sm:py-4 flex flex-wrap items-center justify-center sm:justify-between gap-2.5 sm:gap-4 shadow-[0_14px_40px_rgba(0,0,0,0.55),0_0_28px_rgba(255,85,0,0.12)]"
          role="status"
          aria-label="Train, Develop, Compete, Progress"
        >
          {STEPS.map((step, idx) => {
            const isActive = idx === activeIdx;
            const isLast = idx === STEPS.length - 1;
            return (
              <React.Fragment key={step}>
                <span
                  className={`relative rounded-full px-4 sm:px-6 py-1.5 font-display font-bold uppercase text-sm sm:text-base lg:text-lg tracking-[0.2em] transition-all duration-500 ${
                    isActive
                      ? isLast
                        ? 'bg-[#ccff00] text-[#000000] scale-105 shadow-[0_0_26px_rgba(204,255,0,0.55)]'
                        : 'bg-[#ff5500] text-white scale-105 shadow-[0_0_26px_rgba(255,85,0,0.55)]'
                      : 'text-slate-200'
                  }`}
                >
                  {step}
                </span>
                {!isLast && (
                  <ArrowRight
                    className={`w-4 h-4 sm:w-5 sm:h-5 transition-all duration-500 flex-shrink-0 ${
                      idx === activeIdx
                        ? 'text-[#ccff00] translate-x-1 scale-110'
                        : idx < activeIdx
                        ? 'text-[#ff5500]'
                        : 'text-white/35'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
