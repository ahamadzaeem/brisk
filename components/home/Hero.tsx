'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { HERO_CONTENT } from '@/data/homepage';
import { BriskButton } from '@/components/shared/Button';
import { CapabilityBar } from '@/components/home/CapabilityBar';

interface HeroProps {
  onOpenEnquiry: () => void;
}

export function Hero({ onOpenEnquiry }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Subtle interactive pointer parallax so the cutout floats in front of the stadium video
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 65, damping: 20, mass: 0.6 });
  const springY = useSpring(pointerY, { stiffness: 65, damping: 20, mass: 0.6 });

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    if (prefersReduced) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
  }, [prefersReduced]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReduced) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      pointerX.set(nx * -18);
      pointerY.set(ny * -10);
    },
    [pointerX, pointerY, prefersReduced]
  );

  const handleMouseLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full lg:aspect-[16/9] min-h-[620px] bg-[#000000] flex flex-col justify-between pt-20 sm:pt-24 pb-2 overflow-hidden"
    >
      {/* Animated Stadium Video Background + Black Readability Overlay for Left Text */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          ref={videoRef}
          src="/videos/hero-stadium-bg.mp4"
          poster="/images/hero/stadium-bg.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.88) 36%, rgba(0, 0, 0, 0.52) 56%, rgba(0, 0, 0, 0.22) 80%, rgba(0, 0, 0, 0.35) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0, 0, 0, 0.75) 0%, transparent 18%, transparent 82%, #000000 100%)',
          }}
        />
      </div>

      {/* Center-Right: Large Player Cutout with Dynamic Zoom, Drift & Parallax Motion */}
      <motion.div
        style={prefersReduced ? undefined : { x: springX, y: springY }}
        initial={prefersReduced ? false : { opacity: 0, scale: 0.93, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:flex items-end justify-end absolute right-[-2%] lg:right-[0%] bottom-[-22px] z-10 w-[74%] lg:w-[76%] max-w-[1220px] pointer-events-none will-change-transform"
      >
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  scale: [1, 1.052, 1.024, 1],
                  y: [0, -13, -5, 0],
                  x: [0, -10, 6, 0],
                  rotate: [0, -0.55, 0.35, 0],
                }
          }
          transition={
            prefersReduced
              ? undefined
              : {
                  duration: 6.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          className="relative w-full aspect-[16/10] origin-bottom will-change-transform"
        >
          <Image
            src="/images/hero/player-cutout-v2.png"
            alt={HERO_CONTENT.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 74vw, 1220px"
            className="object-contain object-bottom drop-shadow-[0_22px_54px_rgba(0,0,0,0.88)]"
          />
        </motion.div>
      </motion.div>

      {/* Main Content Area */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 my-auto py-6 lg:pb-10">
        <div className="max-w-lg lg:max-w-[580px]">
          <div className="flex items-center gap-2.5 mb-3.5">
            <span className="text-[#ff5500] font-black text-xl leading-none" aria-hidden="true">
              //
            </span>
            <span className="font-display font-bold tracking-[0.24em] text-xs sm:text-sm text-slate-200 uppercase">
              {HERO_CONTENT.label}
            </span>
          </div>

          <h1 className="font-display font-extrabold italic uppercase tracking-tight text-white leading-[0.95] drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
            <span className="block text-[34px] sm:text-5xl lg:text-[50px] xl:text-[56px]">
              {HERO_CONTENT.headlineTop}
            </span>
            <span className="inline-block pr-2 sm:pr-4 text-[42px] sm:text-6xl lg:text-[66px] xl:text-[74px] text-gradient-orange">
              {HERO_CONTENT.headlineHighlight}
            </span>
            <span className="block text-[34px] sm:text-5xl lg:text-[50px] xl:text-[56px]">
              {HERO_CONTENT.headlineBottom}
            </span>
          </h1>

          <div className="mt-4 mb-7 inline-block">
            <p className="font-script italic text-2xl sm:text-3xl lg:text-[34px] text-slate-100 font-semibold">
              {HERO_CONTENT.supportingLine}
            </p>
            <svg className="w-44 sm:w-52 h-3 mt-1" viewBox="0 0 220 14" fill="none" aria-hidden="true">
              <path
                d="M4 9 C 60 12, 130 6, 216 4"
                stroke="#ccff00"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Mobile Player Preview with Smooth Zoom & Drift */}
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : {
                    scale: [1, 1.045, 1],
                    y: [0, -8, 0],
                  }
            }
            transition={
              prefersReduced
                ? undefined
                : { duration: 6.2, repeat: Infinity, ease: 'easeInOut' }
            }
            className="md:hidden relative w-full max-w-[360px] aspect-[16/10] mx-auto my-4 origin-bottom will-change-transform"
          >
            <Image
              src="/images/hero/player-cutout-v2.png"
              alt={HERO_CONTENT.imageAlt}
              fill
              priority
              sizes="90vw"
              className="object-contain"
            />
          </motion.div>

          <div className="flex flex-wrap items-center gap-3.5">
            <BriskButton variant="lime" onClick={onOpenEnquiry}>
              {HERO_CONTENT.primaryCta}
            </BriskButton>
            <BriskButton variant="story" href="#stories">
              {HERO_CONTENT.secondaryCta}
            </BriskButton>
          </div>
        </div>
      </div>

      {/* Bottom: Integrated Capability Bar inside the 16:9 Hero Frame */}
      <div className="relative z-20 w-full mt-2">
        <CapabilityBar />
      </div>
    </section>
  );
}
