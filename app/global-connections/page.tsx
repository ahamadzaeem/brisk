'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe2, Compass, Plane } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';

gsap.registerPlugin(ScrollTrigger);

const GLOBAL_OPPORTUNITIES = [
  'International training environments',
  'Professional coaching',
  'High-level competitions',
  'Training camps',
  'Club showcases',
  'Professional trials',
  'International football networks',
  'Career opportunities',
];

const GLOBAL_PATHWAY_STEPS = [
  'A player may begin in a local ground in India.',
  'They may progress through Brisk’s development pathway.',
  'They may enter the residential development environment.',
  'They may earn an opportunity to trial with a professional club.',
  'They may eventually compete in another country.',
  'And one day, they may return to represent India on the biggest stage in world football.',
];

export default function GlobalConnectionsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gc-hero', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.gc-step', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.gc-steps-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#060608] text-white overflow-x-clip">
      <Header onOpenEnquiry={() => setModalOpen(true)} />

      {/* HERO */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#060608]">
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-24 left-1/4 h-96 w-96 rounded-full animate-pulse"
            style={{ background: 'radial-gradient(circle, rgba(204,255,0,0.14) 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 right-1/4 h-96 w-96 rounded-full animate-pulse"
            style={{ background: 'radial-gradient(circle, rgba(255,85,0,0.16) 0%, transparent 70%)', animationDelay: '1.2s' }}
          />
          <svg
            viewBox="0 0 600 600"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-20 animate-[spin_46s_linear_infinite]"
          >
            <circle cx="300" cy="300" r="250" fill="none" stroke="#ccff00" strokeWidth="1.2" strokeDasharray="10 14" />
            <circle cx="300" cy="300" r="175" fill="none" stroke="#ff5500" strokeWidth="1.2" strokeDasharray="6 10" />
          </svg>
          <div className="hidden md:block absolute top-28 right-12 w-24 h-24 rounded-full overflow-hidden opacity-25 border border-[#ccff00]/40 animate-football-drift">
            <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="96px" className="object-cover scale-[1.12]" />
          </div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <div className="gc-hero">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2 shadow-[0_0_24px_rgba(255,85,0,0.45)]">
              <Globe2 className="w-4 h-4" />
              OUR GLOBAL CONNECTIONS
            </span>
          </div>

          <h1 className="gc-hero font-display font-bold uppercase leading-[0.9] text-4xl sm:text-6xl lg:text-[82px] tracking-tight text-white">
            FROM INDIAN POTENTIAL{' '}
            <span className="text-[#ccff00]">TO THE GLOBAL GAME.</span>
          </h1>

          <p className="gc-hero max-w-3xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed">
            The ambition of Brisk is global. We want Indian players to be capable of competing
            wherever the highest levels of football are played.
          </p>
        </div>
      </section>

      {/* ECOSYSTEM & 8 OPPORTUNITIES */}
      <section className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#09090c] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              That requires more than training in India. It requires understanding the global game
              and creating meaningful connections with the wider football ecosystem. Brisk aims to
              develop relationships with football professionals, coaches, academies, clubs, scouts
              and other organizations across India and international football markets.
            </p>
            <p className="font-display font-bold uppercase text-sm tracking-[0.22em] text-[#ff5500] pt-2">
              THESE CONNECTIONS CAN CREATE OPPORTUNITIES FOR ELIGIBLE PLAYERS TO EXPERIENCE
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GLOBAL_OPPORTUNITIES.map((opp, idx) => (
              <div
                key={opp}
                className="rounded-2xl border border-white/10 bg-[#0d1016] p-5 sm:p-6 space-y-2 hover:border-[#ccff00]/45 transition-colors"
              >
                <span className="font-display font-bold text-xs text-[#ff5500] tabular-nums">
                  0{idx + 1}
                </span>
                <p className="font-display font-bold uppercase text-lg sm:text-xl text-white leading-snug">
                  {opp}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-[#ccff00]/25 bg-gradient-to-r from-[#0e140a] via-[#0c0c0f] to-[#140c08] p-7 sm:p-10 text-center space-y-3">
            <p className="font-display font-bold uppercase text-xl sm:text-2xl text-white">
              Our goal is not to move players abroad simply because an opportunity exists.
            </p>
            <p className="font-display font-bold uppercase text-xl sm:text-2xl text-[#ccff00]">
              Our goal is to identify the right opportunity for the right player at the right stage
              of development.
            </p>
          </div>
        </div>
      </section>

      {/* 6-STEP GLOBAL PATHWAY (Warm Cream Contrast) */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#f5f3ed] text-[#000000]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2 shadow-[0_0_20px_rgba(255,85,0,0.3)]">
              <Plane className="w-4 h-4" />
              THE GLOBAL JOURNEY
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[58px] text-[#000000]">
              FROM A LOCAL GROUND IN INDIA{' '}
              <span className="text-[#ff5500]">TO THE WORLD STAGE.</span>
            </h2>
          </div>

          <div className="gc-steps-grid grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GLOBAL_PATHWAY_STEPS.map((step, idx) => (
              <div
                key={step}
                className="gc-step rounded-3xl bg-white border border-black/10 p-7 shadow-sm space-y-3 hover:border-[#ff5500]/50 transition-colors"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#ff5500] text-white font-display font-bold text-xs tabular-nums">
                  0{idx + 1}
                </span>
                <p className="font-display font-bold uppercase text-xl sm:text-2xl text-[#000000] leading-snug">
                  {step}
                </p>
              </div>
            ))}
          </div>

          {/* CLOSING SPOTLIGHT */}
          <div className="rounded-[32px] bg-[#09090c] text-white p-8 sm:p-12 text-center border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.2)] space-y-4">
            <Compass className="w-8 h-8 text-[#ff5500] mx-auto" />
            <p className="font-display font-bold uppercase text-2xl sm:text-4xl lg:text-[44px] text-[#ccff00] leading-tight">
              THAT IS THE GLOBAL PATHWAY WE WANT TO HELP BUILD.
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
