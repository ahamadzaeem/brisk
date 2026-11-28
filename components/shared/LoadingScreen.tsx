'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1100;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFading(true);
        setTimeout(() => setDone(true), 400);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0b131b] transition-opacity duration-400 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-live="polite"
      aria-label="Loading BRISK Pro Football Mastery"
    >
      <div className="flex flex-col items-center gap-7 px-6">
        <div className="relative h-24 w-56 sm:h-28 sm:w-64">
          <Image
            src="/images/brisk-logo.png"
            alt="BRISK Pro Football Mastery"
            fill
            priority
            sizes="256px"
            className="object-contain"
          />
        </div>

        <div className="w-64 sm:w-72 space-y-2.5">
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#ff5500] to-[#ccff00] transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.2em] uppercase text-slate-400">
            <span>Loading</span>
            <span className="text-[#ccff00] tabular-nums">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

