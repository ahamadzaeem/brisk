'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';

export function PageShell({ children }: { children: React.ReactNode }) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white relative overflow-x-clip">
      <Header onOpenEnquiry={() => setEnquiryOpen(true)} />
      <main className="flex-1 pt-20 sm:pt-24">{children}</main>
      <Footer onOpenEnquiry={() => setEnquiryOpen(true)} />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
}

