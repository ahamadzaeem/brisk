import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FOOTER_COLUMNS } from '@/data/navigation';

interface FooterProps {
  onOpenEnquiry?: () => void;
}

export function Footer({ onOpenEnquiry }: FooterProps) {
  return (
    <footer
      id="footer"
      className="bg-[#0b131b] border-t border-white/10 pt-14 pb-8 text-slate-300"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-3">
            <div className="relative h-14 w-[140px]">
              <Image
                src="/images/brisk-logo.png"
                alt="BRISK Pro Football Mastery"
                fill
                sizes="140px"
                className="object-contain object-left"
              />
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400 font-semibold">
              Player Development / Career Pathway
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              Your Journey. Your Development. Your Path to the Professional Game.
            </p>
          </div>

          {/* 4 Navigation Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="space-y-3">
              <h3 className="font-display font-bold text-xs tracking-[0.2em] uppercase text-white">
                {col.heading}
              </h3>
              <ul className="space-y-2 text-xs text-slate-400">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href === '#apply' && onOpenEnquiry ? (
                      <button
                        type="button"
                        onClick={onOpenEnquiry}
                        className="hover:text-[#ccff00] transition-colors cursor-pointer"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <Link href={link.href} className="hover:text-[#ccff00] transition-colors">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-5">
            <Link href="#footer" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#footer" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
          </div>
          <p>© 2026 BRISK Pro Football Mastery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
