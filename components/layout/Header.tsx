'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, Play, ArrowUpRight, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/navigation';

interface HeaderProps {
  onOpenEnquiry: () => void;
}

export function Header({ onOpenEnquiry }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent py-4 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="#home" className="flex items-center gap-3.5">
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

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1.5 bg-[#0b1521]/85 border border-white/15 rounded-full px-5 py-2 backdrop-blur-md"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : !item.href.startsWith('/#') && pathname.startsWith(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && <span className="w-2 h-2 rounded-full bg-[#ff5500]" />}
                <span>{item.label}</span>
                {item.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
                {isActive && (
                  <span className="absolute bottom-0.5 left-4 right-4 h-[2px] bg-[#ccff00] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="#stories"
            className="flex items-center gap-2 text-xs font-medium text-slate-200 hover:text-white transition-colors"
          >
            <span className="w-7 h-7 rounded-full border border-white/35 flex items-center justify-center">
              <Play className="w-3 h-3 fill-white ml-0.5" />
            </span>
            <span>Watch Our Story</span>
          </Link>

          <button
            type="button"
            onClick={onOpenEnquiry}
            className="inline-flex items-center gap-1.5 bg-[#ccff00] hover:bg-[#d9ff3d] text-[#000000] font-display font-bold uppercase text-xs sm:text-sm px-5 py-2.5 rounded-full cursor-pointer transition-all shadow-[0_0_20px_rgba(204,255,0,0.35)] hover:-translate-y-0.5"
          >
            <span>Apply Now</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-lg border border-white/15 text-white cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#000000]/95 backdrop-blur-lg border-b border-white/10 px-6 py-5 space-y-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-slate-200 hover:text-[#ccff00]"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="inline-flex items-center gap-1.5 bg-[#ccff00] text-[#000000] font-display font-bold uppercase text-sm px-5 py-2.5 rounded-full cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

