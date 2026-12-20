'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, HeartHandshake, Sparkles } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';

gsap.registerPlugin(ScrollTrigger);

const COMMUNITY_ROLES = [
  'Football coaches',
  'Professional footballers',
  'Experienced coaches',
  'Strength & conditioning specialists',
  'Sports nutritionists',
  'Physiotherapists',
  'Sports scientists',
  'Mental-performance professionals',
  'Academic educators',
  'Mentors',
  'Scouts and football professionals',
  'Clubs and football organizations',
  'Fellow Brisk athletes',
  'Parents and families',
];

const COMMUNITY_PILLARS = [
  { num: '01', text: 'ONE PLAYER.', accent: 'text-[#ccff00]', bar: 'bg-[#ccff00]' },
  { num: '02', text: 'ONE FAMILY.', accent: 'text-white', bar: 'bg-white' },
  { num: '03', text: 'ONE COMMUNITY.', accent: 'text-[#ff5500]', bar: 'bg-[#ff5500]' },
  { num: '04', text: 'ONE PATHWAY.', accent: 'text-[#ccff00]', bar: 'bg-[#ccff00]' },
];

export default function CommunityPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.com-hero', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.com-role', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.04,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.com-roles-grid',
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
          <div className="hidden md:block absolute top-28 right-12 w-24 h-24 rounded-full overflow-hidden opacity-25 border border-[#ccff00]/40 animate-football-drift">
            <Image src="/images/brisk-modern-ball.jpg" alt="" fill sizes="96px" className="object-cover scale-[1.12]" />
          </div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <div className="com-hero">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2 shadow-[0_0_24px_rgba(255,85,0,0.45)]">
              <Users className="w-4 h-4" />
              OUR COMMUNITY
            </span>
          </div>

          <h1 className="com-hero font-display font-bold uppercase leading-[0.9] text-4xl sm:text-6xl lg:text-[78px] tracking-tight text-white">
            BUILDING A FOOTBALL COMMUNITY{' '}
            <span className="text-[#ccff00]">AROUND THE PLAYER.</span>
          </h1>

          <p className="com-hero max-w-3xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed">
            Developing a footballer should never be the responsibility of one coach alone. It takes
            a community.
          </p>
        </div>
      </section>

      {/* OBJECTIVE BANNER */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#09090c] border-t border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <p className="text-base sm:text-xl text-slate-300 leading-relaxed">
            Brisk aims to bring together players, families, coaches, professional footballers,
            performance specialists, educators, mentors, clubs and football professionals around one
            common objective:
          </p>
          <p className="font-display font-bold uppercase text-3xl sm:text-5xl text-[#ccff00]">
            HELPING PLAYERS REACH THEIR POTENTIAL.
          </p>
        </div>
      </section>

      {/* 14-ROLE COMMUNITY NETWORK (Warm Cream Contrast) */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#f5f3ed] text-[#000000]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="inline-block rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-5 py-2 shadow-[0_0_20px_rgba(255,85,0,0.3)]">
              THE NETWORK
            </span>
            <h2 className="font-display font-bold uppercase leading-[0.94] text-4xl sm:text-5xl lg:text-[58px] text-[#000000]">
              OUR COMMUNITY CAN{' '}
              <span className="text-[#ff5500]">CONNECT PLAYERS WITH</span>
            </h2>
          </div>

          <div className="com-roles-grid grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {COMMUNITY_ROLES.map((role, idx) => (
              <div
                key={role}
                className="com-role flex items-center gap-3 rounded-2xl bg-white border border-black/10 px-5 py-4 shadow-sm hover:border-[#ff5500]/50 transition-colors"
              >
                <span className="font-display font-bold text-xs text-[#ff5500] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-display font-bold uppercase text-sm sm:text-base text-[#000000]">
                  {role}
                </span>
              </div>
            ))}
          </div>

          {/* FAMILY & ENVIRONMENT SPLIT */}
          <div className="grid lg:grid-cols-2 gap-6 pt-4">
            <div className="rounded-3xl bg-white border border-black/10 p-8 space-y-4 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#65a30d]/15 text-[#65a30d]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#000000]">
                LEARN, CHALLENGE &amp; GROW
              </h3>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                We want young players to grow in an environment where they can learn from people
                with experience, challenge themselves alongside ambitious teammates and understand
                what professional football really requires.
              </p>
            </div>

            <div className="rounded-3xl bg-[#09090c] text-white border border-white/10 p-8 space-y-4 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff5500]/15 text-[#ff5500]">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl text-[#ccff00]">
                THE FAMILY IS PART OF THE JOURNEY
              </h3>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                We also believe the family is an important part of a young player’s journey. Parents
                need education and guidance just as players do — particularly when it comes to
                development, education, professional opportunities and important career decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-PART CLOSING MANIFESTO */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#060608] text-white">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMMUNITY_PILLARS.map((m) => (
            <div
              key={m.num}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d11] p-6 space-y-3 hover:-translate-y-1 hover:border-[#ccff00]/45 transition-all duration-300"
            >
              <div className={`h-1 w-12 rounded-full ${m.bar}`} />
              <span className="pointer-events-none absolute -bottom-3 right-3 font-display font-bold text-6xl text-white/[0.04] tabular-nums">
                {m.num}
              </span>
              <p className={`font-display font-bold uppercase text-xl sm:text-2xl leading-tight ${m.accent}`}>
                {m.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
