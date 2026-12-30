'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Configures Lenis smooth-wheel inertia scrolling synced 1:1 with GSAP's ticker
 * and ScrollTrigger across every route in the app.
 */
export function ScrollOptimizer() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    gsap.config({ force3D: true, nullTargetWarn: false });
    ScrollTrigger.config({
      ignoreMobileResize: true,
      limitCallbacks: true,
    });

    const lenis = new Lenis({
      lerp: 0.088,
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      prevent: (node) =>
        Boolean(node.closest('[role="dialog"], [data-lenis-prevent]')),
    });

    lenisRef.current = lenis;

    // Keep GSAP ScrollTrigger perfectly synchronized with Lenis virtual scroll
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let cancelled = false;
    const refresh = () => {
      if (!cancelled) {
        lenis.resize();
        ScrollTrigger.refresh();
      }
    };

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(refresh);
    }

    return () => {
      cancelled = true;
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Ensure route transitions recalculate page height and refresh ScrollTrigger
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (typeof window !== 'undefined' && !window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }

    const timer = window.setTimeout(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    }, 120);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
