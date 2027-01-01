'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ArrowUpRight, X } from 'lucide-react';

interface HeaderProps {
  onOpenEnquiry: () => void;
}

const DRAWER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About BRISK', href: '/about' },
  { label: 'Three Stage Pathway', href: '/journey' },
  { label: 'Learn From Real Players', href: '/learn-from-real-players' },
  { label: 'Voices from the World of Professional Football', href: '/testimonials' },
  { label: 'People Behind BRISK', href: '/people' },
  { label: 'Our DNA', href: '/mission' },
  { label: 'Impact', href: '/impact' },
  { label: 'Global Connections', href: '/global-connections' },
  { label: 'Community', href: '/community' },
  { label: 'Contact', href: '/contact' },
];

export function Header({ onOpenEnquiry }: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const ctx = gsap.context(() => {
      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: 'power2.out' }
        );
      }
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { x: '100%' },
          { x: '0%', duration: 0.45, ease: 'power3.out' }
        );
      }
      gsap.fromTo(
        '.drawer-nav-item',
        { x: 28, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, stagger: 0.055, delay: 0.15, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, [menuOpen]);

  const closeMenu = () => {
    if (!panelRef.current || !backdropRef.current) {
      setMenuOpen(false);
      return;
    }
    gsap.to(backdropRef.current, { opacity: 0, duration: 0.25, ease: 'power2.in' });
    gsap.to(panelRef.current, {
      x: '100%',
      duration: 0.32,
      ease: 'power3.in',
      onComplete: () => setMenuOpen(false),
    });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-transparent py-4 transition-all duration-300">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3.5">
            <div className="relative h-14 w-[145px] sm:h-16 sm:w-[175px] md:h-[72px] md:w-[195px] flex-shrink-0">
              <Image
                src="/images/brisk-logo.png"
                alt="BRISK Pro Football Mastery"
                fill
                priority
                sizes="195px"
                className="object-contain object-left"
              />
            </div>

            <div className="hidden sm:block h-7 w-px bg-white/15" aria-hidden="true" />

            <div className="hidden sm:flex flex-col text-[9px] leading-tight tracking-[0.14em] text-slate-300 uppercase font-medium">
              <span>PLAYER DEVELOPMENT</span>
              <span>CAREER PATHWAY</span>
            </div>
          </Link>

          {/* Right Corner: Apply CTA + 3-Line Menu Trigger */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={onOpenEnquiry}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#ccff00] hover:bg-[#ff5500] text-[#000000] hover:text-white font-display font-bold uppercase text-xs px-5 py-2.5 rounded-full transition-colors"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="group w-12 h-12 rounded-full bg-[#0b1521]/90 border border-white/20 hover:border-[#ccff00] backdrop-blur-md flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <span className="w-5 h-0.5 bg-white group-hover:bg-[#ccff00] transition-all" />
              <span className="w-5 h-0.5 bg-white group-hover:bg-[#ccff00] transition-all" />
              <span className="w-3.5 h-0.5 bg-[#ff5500] self-end mr-3.5 group-hover:w-5 transition-all" />
            </button>
          </div>
        </div>
      </header>

      {/* Half-Page Right-to-Left GSAP Side Panel */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop */}
          <div
            ref={backdropRef}
            onClick={closeMenu}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Side Panel (~half page on desktop) */}
          <aside
            ref={panelRef}
            aria-label="Site Navigation"
            className="relative z-10 w-full sm:w-[480px] lg:w-[48vw] max-w-[660px] h-full bg-[#05080d] border-l border-white/15 text-white flex flex-col justify-between p-5 sm:px-9 sm:py-5 lg:px-11 lg:py-6 overflow-y-auto shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 shrink-0">
              <span className="font-display font-bold uppercase tracking-[0.22em] text-xs text-[#ccff00]">
                BRISK NAVIGATION
              </span>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full border border-white/20 hover:border-[#ff5500] hover:text-[#ff5500] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Navigation Links — scales to fill the frame with zero scroll needed */}
            <nav className="flex-1 flex flex-col justify-center py-2">
              {DRAWER_LINKS.map((item, idx) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : !item.href.startsWith('/#') && pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className={`drawer-nav-item group flex items-center justify-between gap-3 py-[clamp(0.4rem,1.05vh,0.75rem)] border-b border-white/8 transition-colors ${
                      isActive ? 'text-[#ccff00]' : 'text-white hover:text-[#ccff00]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span className="font-display font-bold text-xs sm:text-sm text-[#ff5500] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className="font-display font-bold uppercase leading-[1.08] tracking-tight"
                        style={{ fontSize: 'clamp(1.05rem, 2.7vh, 1.62rem)' }}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </Link>
                );
              })}
            </nav>

            {/* Bottom CTA */}
            <div className="pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                From Potential to Professional
              </p>
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  onOpenEnquiry();
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#ccff00] hover:bg-[#ff5500] text-[#000000] hover:text-white font-display font-bold uppercase text-xs px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
