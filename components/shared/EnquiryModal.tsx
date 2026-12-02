'use client';

import React, { useState } from 'react';
import { X, ArrowUpRight, Info } from 'lucide-react';

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  defaultProgramme?: string;
}

export function EnquiryModal({
  open,
  onClose,
  defaultProgramme = 'Stage 01 — Online Development',
}: EnquiryModalProps) {
  const [age, setAge] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const numericAge = Number(age);
  const isUnder18 = age !== '' && !Number.isNaN(numericAge) && numericAge < 18;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div className="relative w-full max-w-xl bg-[#0b1521] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Close enquiry modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[#ff5500] font-black text-lg">//</span>
              <span className="font-display font-bold tracking-[0.2em] text-xs uppercase text-slate-300">
                PLAYER ENQUIRY
              </span>
            </div>
            <h3
              id="enquiry-modal-title"
              className="font-display font-extrabold italic uppercase text-3xl text-white mb-2"
            >
              Start Your <span className="text-[#ff5500]">BRISK Journey</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mb-5">
              Training schedules, fees and programme access details are shared following player
              enquiry.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-3.5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Player Full Name"
                  className="w-full bg-[#000000] border border-white/15 focus:border-[#ff5500] rounded-xl px-4 py-2.5 text-sm text-white outline-none"
                />
                <input
                  type="number"
                  required
                  min={6}
                  max={30}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Player Age"
                  className="w-full bg-[#000000] border border-white/15 focus:border-[#ff5500] rounded-xl px-4 py-2.5 text-sm text-white outline-none"
                />
              </div>

              {isUnder18 && (
                <div className="rounded-xl border border-[#ff5500]/40 bg-[#ff5500]/10 p-3.5 space-y-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Parent / Guardian Name & Contact"
                    className="w-full bg-[#000000] border border-white/15 focus:border-[#ff5500] rounded-lg px-3.5 py-2 text-sm text-white outline-none"
                  />
                  <label className="flex items-start gap-2 text-xs text-slate-200 cursor-pointer">
                    <input type="checkbox" required className="mt-0.5 accent-[#ccff00]" />
                    <span>
                      I confirm I am the parent/legal guardian and consent to this under-18 player
                      enquiry.
                    </span>
                  </label>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Primary Position (e.g. Midfielder)"
                  className="w-full bg-[#000000] border border-white/15 focus:border-[#ff5500] rounded-xl px-4 py-2.5 text-sm text-white outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="City / State"
                  className="w-full bg-[#000000] border border-white/15 focus:border-[#ff5500] rounded-xl px-4 py-2.5 text-sm text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Playing Experience (e.g. School / Academy)"
                  className="w-full bg-[#000000] border border-white/15 focus:border-[#ff5500] rounded-xl px-4 py-2.5 text-sm text-white outline-none"
                />
                <select
                  defaultValue={defaultProgramme}
                  className="w-full bg-[#000000] border border-white/15 focus:border-[#ff5500] rounded-xl px-4 py-2.5 text-sm text-white outline-none"
                >
                  <option>Stage 01 — Online Development</option>
                  <option>Stage 02 — Residential Development</option>
                  <option>Stage 03 — Professional Pathway</option>
                </select>
              </div>

              <textarea
                rows={3}
                placeholder="Development goals or message"
                className="w-full bg-[#000000] border border-white/15 focus:border-[#ff5500] rounded-xl px-4 py-2.5 text-sm text-white outline-none resize-none"
              />

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#ccff00] hover:bg-[#d8ff33] text-[#000000] font-display font-bold uppercase text-sm py-3.5 rounded-full cursor-pointer transition-all"
              >
                <span>Preview Enquiry Submission</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="py-5 space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-[#ff5500]/15 border border-[#ff5500]/50 text-[#ff5500] flex items-center justify-center mx-auto">
              <Info className="w-6 h-6" />
            </div>
            <h3 className="font-display font-extrabold italic uppercase text-2xl text-white">
              Front-End Enquiry Preview
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              This form is validated in the browser. No backend or email service is connected yet —
              wire this handler to your API route or CRM endpoint before production launch.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-6 py-2.5 rounded-full cursor-pointer"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

