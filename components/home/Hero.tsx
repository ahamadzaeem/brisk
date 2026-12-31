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

// Filled tapered aerodynamic blade matching the exact silhouette of the reference orange swoop
const SWOOSH_BLADE_FILL_PATH =
  'M 22 965 C 215 745, 585 385, 1085 205 C 1270 138, 1455 112, 1525 148 C 1562 167, 1560 218, 1518 272 C 1435 375, 1270 505, 1095 628 C 940 735, 815 805, 765 825 C 885 710, 1145 480, 1345 300 C 1405 246, 1438 205, 1416 196 C 1388 184, 1275 215, 1125 278 C 720 448, 325 742, 48 968 Z';

const SWOOSH_UPPER_RIM_PATH =
  'M 24 964 C 216 744, 585 385, 1085 205 C 1270 138, 1455 112, 1525 148 C 1562 167, 1560 218, 1518 272 C 1435 375, 1270 505, 1095 628';

const SWOOSH_INNER_HIGHLIGHT_PATH =
  'M 75 935 C 295 705, 675 385, 1135 218 C 1285 162, 1425 140, 1472 160';

function InteractiveOrangeSwoosh({
  prefersReduced,
  springX,
  springY,
  glowId = 'hero-swoosh',
}: {
  prefersReduced: boolean | null;
  springX?: ReturnType<typeof useSpring>;
  springY?: ReturnType<typeof useSpring>;
  glowId?: string;
}) {
  return (
    <motion.div
      style={prefersReduced || !springX || !springY ? undefined : { x: springX, y: springY }}
      className="pointer-events-none absolute inset-0 z-[5] will-change-transform"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMax meet"
        className="h-full w-full overflow-visible"
      >
        <defs>
          {/* Deep flame orange -> vibrant amber body gradient matching reference */}
          <linearGradient id={`${glowId}-body`} x1="4%" y1="94%" x2="95%" y2="14%">
            <stop offset="0%" stopColor="#ff4500" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#ff6200" stopOpacity="1" />
            <stop offset="62%" stopColor="#ff7b00" stopOpacity="1" />
            <stop offset="88%" stopColor="#ff9d00" stopOpacity="1" />
            <stop offset="100%" stopColor="#ff5e00" stopOpacity="0.98" />
          </linearGradient>

          {/* Glossy specular sheen sweeping across the blade */}
          <linearGradient id={`${glowId}-rim`} x1="0%" y1="95%" x2="98%" y2="12%">
            <stop offset="0%" stopColor="#ffe566" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#ffb703" stopOpacity="0.92" />
            <stop offset="84%" stopColor="#ffeb3b" stopOpacity="1" />
            <stop offset="100%" stopColor="#ff6a00" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id={`${glowId}-pulse`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff8d6" stopOpacity="0" />
            <stop offset="45%" stopColor="#fff3b0" stopOpacity="1" />
            <stop offset="55%" stopColor="#ffea00" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ff5500" stopOpacity="0" />
          </linearGradient>

          <filter id={`${glowId}-outer`} x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="16" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id={`${glowId}-crisp`} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft Ambient Outer Flame Halo */}
        <motion.path
          d={SWOOSH_BLADE_FILL_PATH}
          fill={`url(#${glowId}-body)`}
          opacity="0.34"
          filter={`url(#${glowId}-outer)`}
          initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 0.34, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '50% 80%' }}
        />

        {/* Main Solid Tapered Glossy Orange Blade */}
        <motion.path
          d={SWOOSH_BLADE_FILL_PATH}
          fill={`url(#${glowId}-body)`}
          stroke={`url(#${glowId}-rim)`}
          strokeWidth="4.5"
          strokeLinejoin="round"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '50% 80%' }}
        />

        {/* Glossy Golden Inner Edge Highlight */}
        <motion.path
          d={SWOOSH_INNER_HIGHLIGHT_PATH}
          fill="none"
          stroke="#fff099"
          strokeOpacity="0.65"
          strokeWidth="6"
          strokeLinecap="round"
          filter={`url(#${glowId}-crisp)`}
          initial={prefersReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Razor-Sharp Traveling Energy Glint Along Top Curved Rim */}
        {!prefersReduced && (
          <motion.path
            d={SWOOSH_UPPER_RIM_PATH}
            fill="none"
            stroke={`url(#${glowId}-pulse)`}
            strokeWidth="6.5"
            strokeLinecap="round"
            filter={`url(#${glowId}-crisp)`}
            strokeDasharray="220 2100"
            initial={{ strokeDashoffset: 2320 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{
              duration: 3.1,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        )}
      </svg>
    </motion.div>
  );
}

export function Hero({ onOpenEnquiry }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Subtle interactive pointer parallax strictly for the orange swoosh behind the static player
  const swooshX = useMotionValue(0);
  const swooshY = useMotionValue(0);
  const springX = useSpring(swooshX, { stiffness: 75, damping: 20, mass: 0.55 });
  const springY = useSpring(swooshY, { stiffness: 75, damping: 20, mass: 0.55 });

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.playbackRate = 2;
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
      swooshX.set(nx * 26);
      swooshY.set(ny * 16);
    },
    [prefersReduced, swooshX, swooshY]
  );

  const handleMouseLeave = useCallback(() => {
    swooshX.set(0);
    swooshY.set(0);
  }, [swooshX, swooshY]);

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full lg:aspect-[16/9] min-h-[620px] bg-[#000000] flex flex-col justify-between pt-20 sm:pt-24 pb-2 overflow-hidden"
    >
      {/* Animated Stadium Video Background (2x Speed) + Lighter Left Black Text Overlay */}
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
          onLoadedMetadata={(e) => {
            e.currentTarget.playbackRate = 2;
          }}
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.62) 32%, rgba(0, 0, 0, 0.34) 54%, rgba(0, 0, 0, 0.14) 80%, rgba(0, 0, 0, 0.24) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0, 0, 0, 0.58) 0%, transparent 18%, transparent 84%, #000000 100%)',
          }}
        />
      </div>

      {/* Center-Right: Interactive Coded Orange Swoosh (Behind) + Static Player Cutout (Front) */}
      <div className="hidden md:flex items-end justify-end absolute right-[-2%] lg:right-[0%] bottom-[-22px] z-10 w-[74%] lg:w-[76%] max-w-[1220px] pointer-events-none">
        <div className="relative w-full aspect-[16/10]">
          <InteractiveOrangeSwoosh
            prefersReduced={prefersReduced}
            springX={springX}
            springY={springY}
            glowId="hero-swoosh-desktop"
          />
          <Image
            src="/images/hero/player-cutout-v2.png"
            alt={HERO_CONTENT.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 74vw, 1220px"
            className="relative z-10 object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
          />
        </div>
      </div>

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

          {/* Mobile Player Preview + Interactive Coded Orange Swoosh */}
          <div className="md:hidden relative w-full max-w-[360px] aspect-[16/10] mx-auto my-4">
            <InteractiveOrangeSwoosh
              prefersReduced={prefersReduced}
              glowId="hero-swoosh-mobile"
            />
            <Image
              src="/images/hero/player-cutout-v2.png"
              alt={HERO_CONTENT.imageAlt}
              fill
              priority
              sizes="90vw"
              className="relative z-10 object-contain"
            />
          </div>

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
