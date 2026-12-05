'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';

gsap.registerPlugin(ScrollTrigger);

const SPECIALIST_DISCIPLINES = [
  { num: '01', title: 'Professional Footballers', desc: 'Active and former pros bringing real matchday standards and mentorship.' },
  { num: '02', title: 'Experienced Coaches', desc: 'Technical and tactical coaches shaping structured player progression.' },
  { num: '03', title: 'Football Technical Experts', desc: 'Specialists focused on ball mastery, biomechanics and position craft.' },
  { num: '04', title: 'Performance Specialists', desc: 'Strength, conditioning, sports science, nutrition and recovery experts.' },
  { num: '05', title: 'Management Professionals', desc: 'Guiding career pathways, club exposure and professional readiness.' },
];

const PRO_PLAYERS = [
  { id: 'p1', name: 'Arjun Kuruniyan', badge: 'ISL Player', position: 'Winger' },
  { id: 'p2', name: 'Vishnu Kola', badge: 'ISL Player', position: 'Midfielder' },
  { id: 'p3', name: 'Danish Farooq', badge: 'ISL Player', position: 'Forward' },
  { id: 'p4', name: 'Rohan Sandhu', badge: 'ISL Player', position: 'Defender' },
  { id: 'p5', name: 'Karthik Nair', badge: 'ISL Player', position: 'Attacking Midfielder' },
  { id: 'p6', name: 'Kabir Thapa', badge: 'ISL Player', position: 'Full Back' },
];

export default function PeoplePage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to('.ppl-marquee', { xPercent: -50, duration: 32, repeat: -1, ease: 'none' });
      gsap.to('.ppl-ring-cw', { rotation: 360, duration: 48, repeat: -1, ease: 'none' });
      gsap.to('.ppl-ring-ccw', { rotation: -360, duration: 58, repeat: -1, ease: 'none' });
      gsap.to('.ppl-trail', { strokeDashoffset: -420, duration: 11, repeat: -1, ease: 'none' });

      gsap.from('.ppl-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <PageShell>
      <div ref={rootRef} className="relative overflow-hidden">
        {/* Kinetic Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 pitch-grid opacity-25" />
          <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[#ff5500]/12 blur-[150px] animate-float-slow" />
          <div className="absolute top-1/3 -right-24 w-[540px] h-[540px] rounded-full bg-[#ccff00]/10 blur-[150px] animate-float-reverse" />

          <svg viewBox="0 0 800 800" className="ppl-ring-cw absolute top-24 left-1/2 -translate-x-1/2 w-[780px] h-[780px] opacity-[0.08]">
            <circle cx="400" cy="400" r="350" fill="none" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="10 14" />
            <circle cx="400" cy="400" r="260" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 10" />
          </svg>
          <svg viewBox="0 0 800 800" className="ppl-ring-ccw absolute bottom-32 left-1/2 -translate-x-1/2 w-[620px] h-[620px] opacity-[0.07]">
            <circle cx="400" cy="400" r="280" fill="none" stroke="#ff5500" strokeWidth="1.5" strokeDasharray="14 12" />
          </svg>

          <svg viewBox="0 0 1440 800" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            <path className="ppl-trail" d="M -120 300 C 360 180, 960 400, 1560 160" fill="none" stroke="#ff5500" strokeOpacity="0.26" strokeWidth="2" strokeDasharray="180 260" />
            <path className="ppl-trail" d="M -100 680 C 420 520, 980 740, 1540 460" fill="none" stroke="#ccff00" strokeOpacity="0.2" strokeWidth="1.8" strokeDasharray="160 280" />
          </svg>

          <div className="absolute top-20 left-0 w-[200%] flex whitespace-nowrap opacity-[0.07] select-none">
            <div className="ppl-marquee flex items-center gap-12 font-display font-bold uppercase text-[90px] sm:text-[130px] leading-none tracking-tight">
              <span>ONE GAME · MANY EXPERTS · ONE PURPOSE · REAL PLAYERS ·</span>
              <span>ONE GAME · MANY EXPERTS · ONE PURPOSE · REAL PLAYERS ·</span>
            </div>
          </div>
        </div>

        {/* Section 1: Hero + Ecosystem */}
        <section className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-16">
          <div className="space-y-5 max-w-5xl">
            <p className="ppl-reveal text-xs sm:text-sm font-bold tracking-[0.24em] uppercase text-[#ff5500]">
              // THE PEOPLE BEHIND BRISK PRO FOOTBALL MASTERY
            </p>
            <h1 className="ppl-reveal font-display font-bold uppercase text-4xl sm:text-6xl lg:text-[74px] leading-[0.93] text-white">
              BUILT BY PEOPLE WHO <span className="text-[#ccff00]">KNOW THE GAME.</span>
              <span className="block mt-2 text-3xl sm:text-5xl lg:text-[52px] text-[#ff5500]">
                DRIVEN BY PEOPLE WHO WANT TO DEVELOP THE NEXT GENERATION.
              </span>
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 ppl-reveal relative min-h-[380px] sm:min-h-[460px] rounded-[28px] overflow-hidden border border-white/15 bg-[#090d12] shadow-2xl">
              <Image
                src="/images/people/people-ecosystem.jpg"
                alt="The football professionals, coaches, and performance specialists behind BRISK Pro Football Mastery"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
            </div>

            <div className="lg:col-span-5 ppl-reveal space-y-4 text-base sm:text-[17px] text-slate-200 leading-relaxed flex flex-col justify-center">
              <p>
                Brisk Pro Football Mastery is built around a wider community of football
                professionals, connected to the highest levels of the professional football
                ecosystem.
              </p>
              <p>
                Their experience and connections extend across the playing, coaching, technical,
                performance and management sides of football — bringing Brisk closer to the
                realities, standards and opportunities of the professional game.
              </p>
              <p className="border-l-4 border-[#ccff00] pl-4 text-white font-medium">
                Rather than being built around one individual or one area of expertise, Brisk brings
                together different professional perspectives around one common purpose: developing
                footballers to their highest potential.
              </p>
              <p>
                The people connected to Brisk contribute their experience, knowledge, guidance and
                professional perspective to help shape how players learn, train, develop and prepare
                for the demands of the modern game.
              </p>
            </div>
          </div>

          {/* 5 Connected Disciplines */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SPECIALIST_DISCIPLINES.map((d) => (
              <div
                key={d.num}
                className="ppl-reveal rounded-2xl bg-[#0a1017] border border-white/12 hover:border-[#ccff00]/55 p-5 space-y-2 transition-colors"
              >
                <span className="font-display font-bold text-2xl text-[#ccff00]">{d.num}</span>
                <h2 className="font-display font-bold uppercase text-lg text-white leading-tight">
                  {d.title}
                </h2>
                <p className="text-sm text-slate-300 leading-snug">{d.desc}</p>
              </div>
            ))}
          </div>

          {/* Triad Manifesto */}
          <div className="rounded-3xl bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent border border-white/15 p-7 sm:p-10 lg:p-12 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-white/12 items-center">
              <div className="flex items-baseline gap-3">
                <span className="font-display font-bold text-xl text-[#ff5500] whitespace-nowrap">01 //</span>
                <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl xl:text-5xl text-white whitespace-nowrap">ONE GAME.</h3>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display font-bold text-xl text-[#ccff00] whitespace-nowrap">02 //</span>
                <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl xl:text-5xl text-[#ccff00] whitespace-nowrap">MANY EXPERTS.</h3>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display font-bold text-xl text-[#ff5500] whitespace-nowrap">03 //</span>
                <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl xl:text-5xl text-white whitespace-nowrap">ONE PURPOSE.</h3>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <p className="lg:col-span-6 font-display font-bold uppercase text-2xl sm:text-3xl text-white">
                To help develop better footballers, better athletes and{' '}
                <span className="text-[#ccff00]">better-prepared professionals.</span>
              </p>
              <p className="lg:col-span-6 text-base sm:text-lg text-slate-200 lg:border-l lg:border-white/15 lg:pl-8">
                Because the journey to professional football should be guided by people who
                understand what the game demands at the highest level.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Learn From Real Players (White Editorial) */}
        <section className="relative z-10 bg-[#ffffff] text-[#000000] py-20 sm:py-24">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#ff5500] mb-2">
                  // PROFESSIONAL PLAYERS
                </p>
                <h2 className="font-display font-bold uppercase text-4xl sm:text-6xl leading-[0.92] text-[#000000]">
                  LEARN FROM <span className="text-[#ff5500]">REAL PLAYERS.</span>
                </h2>
              </div>
              <Link
                href="/stages"
                className="inline-flex items-center gap-2 bg-[#000000] hover:bg-[#ff5500] text-[#ccff00] hover:text-white font-display font-bold uppercase text-sm px-6 py-3 rounded-full transition-colors self-start"
              >
                <span>Explore Stages</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {PRO_PLAYERS.map((player) => (
                <article
                  key={player.id}
                  className="relative rounded-[24px] overflow-hidden bg-[#000000] shadow-xl min-h-[420px] flex flex-col justify-end"
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111923] via-[#0a0f14] to-[#000000]" aria-hidden="true">
                    <div className="absolute inset-0 pitch-grid opacity-20" />
                    <div className="absolute inset-x-0 top-1/3 flex flex-col items-center justify-center gap-2 opacity-30">
                      <span className="w-16 h-16 rounded-full border border-dashed border-white/40 flex items-center justify-center font-display font-bold text-lg text-[#ccff00]">
                        PRO
                      </span>
                      <span className="text-[11px] font-display font-bold uppercase tracking-[0.22em] text-slate-300">
                        PLAYER PHOTO SLOT
                      </span>
                    </div>
                  </div>
                  <div className="relative z-10 p-6 space-y-2.5">
                    <h3 className="text-2xl font-bold text-white">{player.name}</h3>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center rounded-full bg-[#ccff00] text-black font-bold text-xs px-3.5 py-1">
                        {player.badge}
                      </span>
                      <span className="text-sm font-semibold text-[#ff5500] uppercase tracking-wider">
                        {player.position}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

