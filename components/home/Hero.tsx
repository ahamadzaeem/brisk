'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { HERO_CONTENT } from '@/data/homepage';
import { BriskButton } from '@/components/shared/Button';
import { CapabilityBar } from '@/components/home/CapabilityBar';

interface HeroProps {
  onOpenEnquiry: () => void;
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
      className="relative w-full lg:aspect-[16/9] min-h-[620px] bg-[#000000] flex flex-col justify-between pt-20 sm:pt-24 pb-2 overflow-hidden"
    >
      {/* Animated Stadium Video Background + Lighter Left Black Text Overlay */}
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

      {/* Center-Right: Static Player Cutout Anchored to the Bottom of the Hero */}
      <div className="hidden md:flex items-end justify-end absolute right-[-2%] lg:right-[0%] bottom-[-22px] z-10 w-[74%] lg:w-[76%] max-w-[1220px] pointer-events-none">
        <div className="relative w-full aspect-[16/10]">
          <Image
            src="/images/hero/player-cutout-v2.png"
            alt={HERO_CONTENT.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 74vw, 1220px"
            className="object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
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

          {/* Mobile Player Preview (Static) */}
          <div className="md:hidden relative w-full max-w-[360px] aspect-[16/10] mx-auto my-4">
            <Image
              src="/images/hero/player-cutout-v2.png"
              alt={HERO_CONTENT.imageAlt}
              fill
              priority
              sizes="90vw"
              className="object-contain"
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
