'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { HERO_CONTENT } from '@/data/homepage';
import { BriskButton } from '@/components/shared/Button';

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

function LoopingOrangeSwoosh({
  prefersReduced,
  glowId = 'hero-swoosh',
}: {
  prefersReduced: boolean | null;
  glowId?: string;
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[5] will-change-transform"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMax meet"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <clipPath id={`${glowId}-clip`}>
            <path d={SWOOSH_BLADE_FILL_PATH} />
          </clipPath>

          {/* Deep flame orange -> vibrant amber body gradient matching reference */}
          <linearGradient id={`${glowId}-body`} x1="4%" y1="94%" x2="95%" y2="14%">
            <stop offset="0%" stopColor="#ff3d00" stopOpacity="0.96" />
            <stop offset="28%" stopColor="#ff6200" stopOpacity="1" />
            <stop offset="62%" stopColor="#ff7b00" stopOpacity="1" />
            <stop offset="88%" stopColor="#ff9d00" stopOpacity="1" />
            <stop offset="100%" stopColor="#ff5e00" stopOpacity="0.98" />
          </linearGradient>

          {/* Golden-yellow glowing edge rim */}
          <linearGradient id={`${glowId}-rim`} x1="0%" y1="95%" x2="98%" y2="12%">
            <stop offset="0%" stopColor="#ffe566" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#ffb703" stopOpacity="0.92" />
            <stop offset="84%" stopColor="#ffeb3b" stopOpacity="1" />
            <stop offset="100%" stopColor="#ff6a00" stopOpacity="0.88" />
          </linearGradient>

          {/* Sweeping diagonal specular light reflection across blade body */}
          <linearGradient id={`${glowId}-sheen`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="35%" stopColor="#ffe88a" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="65%" stopColor="#ffea55" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#ff6a00" stopOpacity="0" />
          </linearGradient>

          {/* Bright traveling rim-highlight reflection */}
          <linearGradient id={`${glowId}-pulse`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff8d6" stopOpacity="0" />
            <stop offset="40%" stopColor="#ffe97f" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="65%" stopColor="#ffea00" stopOpacity="0.9" />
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

        {/* Soft Breathing Ambient Outer Flame Halo */}
        <motion.path
          d={SWOOSH_BLADE_FILL_PATH}
          fill={`url(#${glowId}-body)`}
          filter={`url(#${glowId}-outer)`}
          initial={prefersReduced ? false : { opacity: 0.28 }}
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.24, 0.46, 0.24] }
          }
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Main Solid Tapered Glossy Orange Blade */}
        <path
          d={SWOOSH_BLADE_FILL_PATH}
          fill={`url(#${glowId}-body)`}
          stroke={`url(#${glowId}-rim)`}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />

        {/* Continuous Looping Specular Gloss Reflection Sweeping Across Blade */}
        {!prefersReduced && (
          <g clipPath={`url(#${glowId}-clip)`}>
            <motion.g
              initial={{ x: -550 }}
              animate={{ x: 1850 }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                repeatDelay: 0.45,
                ease: 'easeInOut',
              }}
            >
              <polygon
                points="-140,0 200,0 40,1000 -300,1000"
                fill={`url(#${glowId}-sheen)`}
                opacity="0.9"
              />
              <polygon
                points="230,0 315,0 155,1000 70,1000"
                fill="#fff3b0"
                opacity="0.32"
              />
            </motion.g>
          </g>
        )}

        {/* Crisp Inner Highlight Line with Looping Reflection Flow */}
        <path
          d={SWOOSH_INNER_HIGHLIGHT_PATH}
          fill="none"
          stroke="#fff099"
          strokeOpacity="0.45"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {!prefersReduced && (
          <motion.path
            d={SWOOSH_INNER_HIGHLIGHT_PATH}
            fill="none"
            stroke="#ffffff"
            strokeWidth="5.5"
            strokeLinecap="round"
            filter={`url(#${glowId}-crisp)`}
            strokeDasharray="190 1550"
            initial={{ strokeDashoffset: 1740 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        )}

        {/* Primary Traveling Reflection Line Along Outer Curved Rim */}
        {!prefersReduced && (
          <motion.path
            d={SWOOSH_UPPER_RIM_PATH}
            fill="none"
            stroke={`url(#${glowId}-pulse)`}
            strokeWidth="7"
            strokeLinecap="round"
            filter={`url(#${glowId}-crisp)`}
            strokeDasharray="280 2050"
            initial={{ strokeDashoffset: 2330 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        )}

        {/* Secondary Counter-Timed Reflection Line Along Full Rim */}
        {!prefersReduced && (
          <motion.path
            d={SWOOSH_BLADE_FILL_PATH}
            fill="none"
            stroke="#fff3b0"
            strokeOpacity="0.88"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter={`url(#${glowId}-crisp)`}
            strokeDasharray="160 3200"
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: -3360 }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        )}
      </svg>
    </div>
  );
}

export function Hero({ onOpenEnquiry }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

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

  return (
    <section
      id="home"
      className="relative w-full lg:aspect-[16/9] min-h-[620px] bg-[#000000] flex flex-col justify-center pt-20 sm:pt-24 pb-10 overflow-hidden"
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

      {/* Center-Right: Continuous Looping Glossy Orange Blade (Behind) + Static Player Cutout (Front) */}
      <div className="hidden md:flex items-end justify-end absolute right-[-2%] lg:right-[0%] bottom-[-18px] z-10 w-[74%] lg:w-[76%] max-w-[1220px] pointer-events-none">
        <div className="relative w-full aspect-[16/10]">
          <LoopingOrangeSwoosh
            prefersReduced={prefersReduced}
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
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 py-6 lg:pb-10">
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

          {/* Mobile Player Preview + Continuous Looping Glossy Orange Blade */}
          <div className="md:hidden relative w-full max-w-[360px] aspect-[16/10] mx-auto my-4">
            <LoopingOrangeSwoosh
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
    </section>
  );
}
