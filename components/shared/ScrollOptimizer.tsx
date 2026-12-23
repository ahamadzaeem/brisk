'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Configures GSAP & ScrollTrigger once globally for smooth, tear-free
 * 60fps scrolling across every page in the app.
 */
export function ScrollOptimizer() {
  useEffect(() => {
    gsap.config({ force3D: true, nullTargetWarn: false });
    ScrollTrigger.config({
      ignoreMobileResize: true,
      limitCallbacks: true,
    });

    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(refresh);
    }

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
