'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Global uniform scroll-down cue rendered directly under <body> so no parent
 * transform can trap position:fixed mid-screen. Positioned near the very
 * bottom edge (bottom-3 = 12px gap) on every page and fades out at the bottom.
 */
export function ScrollDownCue() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      // Hide only if page cannot scroll or user has reached the very bottom
      const nearBottom = maxScroll < 80 || window.scrollY >= maxScroll - 120;
      setVisible(!nearBottom);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return (
    <div
      className={`fixed bottom-3 left-1/2 -translate-x-1/2 z-40 pointer-events-none flex items-center gap-2 rounded-full bg-[#09090b]/90 border border-[#ccff00]/45 px-3.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
      aria-hidden="true"
    >
      <div className="w-4 h-6 rounded-full border-2 border-[#ccff00] flex items-start justify-center p-0.5">
        <span className="w-1 h-1.5 rounded-full bg-[#ccff00] animate-bounce" />
      </div>
      <span className="text-[11px] font-display font-bold uppercase tracking-[0.2em] text-white whitespace-nowrap">
        SCROLL DOWN
      </span>
    </div>
  );
}
