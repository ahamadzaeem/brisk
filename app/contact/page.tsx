'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Country, State } from 'country-state-city';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Trophy,
  User,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { EnquiryModal } from '@/components/shared/EnquiryModal';
import { StadiumLighting } from '@/components/home/about/StadiumLighting';
import { LightTrails } from '@/components/home/about/LightTrails';
import { drawGlowDot, startVisibleCanvasLoop } from '@/components/shared/canvasPerf';
import {
  BRISK_CONTACT,
  FOOTBALL_LEVELS,
  GENDER_OPTIONS,
  PlayerContactFormData,
  QUICK_POSITIONS,
  WEB3FORMS_ACCESS_KEY,
  formatPlayerEnquiryPlainEmail,
  formatPlayerEnquiryText,
} from '@/data/contact';

function ContactTacticalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    const arcs = [
      { x0: 0.05, y0: 0.78, cx: 0.34, cy: 0.2, x1: 0.94, y1: 0.26, orange: false, phase: 0.0 },
      { x0: 0.08, y0: 0.24, cx: 0.52, cy: 0.84, x1: 0.92, y1: 0.68, orange: true, phase: 0.42 },
      { x0: 0.2, y0: 0.92, cx: 0.5, cy: 0.38, x1: 0.82, y1: 0.14, orange: false, phase: 0.74 },
    ];

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.52;
      const r = Math.min(w, h) * 0.34;

      // Center circle & halfway line
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx, 24);
      ctx.lineTo(cx, h - 24);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(204,255,0,0.16)';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      arcs.forEach((a) => {
        const x0 = a.x0 * w;
        const y0 = a.y0 * h;
        const qx = a.cx * w;
        const qy = a.cy * h;
        const x1 = a.x1 * w;
        const y1 = a.y1 * h;
        const col = a.orange ? '#ff5500' : '#ccff00';

        ctx.save();
        ctx.setLineDash([6, 10]);
        ctx.lineDashOffset = -time * 0.02;
        ctx.strokeStyle = a.orange ? 'rgba(255,85,0,0.28)' : 'rgba(204,255,0,0.26)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(qx, qy, x1, y1);
        ctx.stroke();
        ctx.restore();

        const t = (time * 0.00018 + a.phase) % 1;
        const inv = 1 - t;
        const px = inv * inv * x0 + 2 * inv * t * qx + t * t * x1;
        const py = inv * inv * y0 + 2 * inv * t * qy + t * t * y1;
        drawGlowDot(ctx, px, py, 3.5, col, 0.85);
      });
    };

    return startVisibleCanvasLoop(canvas, draw, resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      aria-hidden="true"
    />
  );
}

const INITIAL_FORM: PlayerContactFormData = {
  fullName: '',
  age: '',
  dob: '',
  gender: 'Male',
  country: 'India',
  state: '',
  city: '',
  guardianName: '',
  contactNumber: '',
  whatsappNumber: '',
  email: '',
  footballLevel: 'Academy Player',
  yearsOfExperience: '',
  currentClubOrAcademy: '',
  playingPosition: '',
};

export default function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<PlayerContactFormData>(INITIAL_FORM);
  const [selectedCountryIso, setSelectedCountryIso] = useState('IN');
  const [sameAsContact, setSameAsContact] = useState(false);

  const allCountries = useMemo(() => Country.getAllCountries(), []);
  const availableStates = useMemo(
    () => (selectedCountryIso ? State.getStatesOfCountry(selectedCountryIso) : []),
    [selectedCountryIso]
  );
  const [submittedLinks, setSubmittedLinks] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
    rawText: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [emailFeedback, setEmailFeedback] = useState('');

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.ct-hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const updateField = <K extends keyof PlayerContactFormData>(
    key: K,
    value: PlayerContactFormData[K]
  ) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'contactNumber' && sameAsContact) {
        next.whatsappNumber = String(value);
      }
      return next;
    });
  };

  const handleDobChange = (dobValue: string) => {
    setForm((prev) => {
      const next = { ...prev, dob: dobValue };
      if (dobValue) {
        const birth = new Date(dobValue);
        if (!Number.isNaN(birth.getTime())) {
          const today = new Date();
          let calcAge = today.getFullYear() - birth.getFullYear();
          const m = today.getMonth() - birth.getMonth();
          if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
            calcAge--;
          }
          if (calcAge >= 4 && calcAge <= 60) {
            next.age = String(calcAge);
          }
        }
      }
      return next;
    });
  };

  const toggleSameAsContact = () => {
    setSameAsContact((prev) => {
      const next = !prev;
      if (next) {
        setForm((f) => ({ ...f, whatsappNumber: f.contactNumber }));
      }
      return next;
    });
  };

  const numericAge = Number(form.age);
  const isUnder18 = form.age !== '' && !Number.isNaN(numericAge) && numericAge < 18;

  const buildRedirectLinks = (data: PlayerContactFormData) => {
    const waText = formatPlayerEnquiryText(data);
    const emailBody = formatPlayerEnquiryPlainEmail(data);
    const subject = `BRISK Player Enquiry — ${data.fullName.trim()} (${data.footballLevel})`;

    const whatsappUrl = `https://wa.me/${BRISK_CONTACT.whatsapp.digits}?text=${encodeURIComponent(
      waText
    )}`;
    const mailtoUrl = `mailto:${BRISK_CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(emailBody)}`;

    return { whatsappUrl, mailtoUrl, rawText: emailBody };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const links = buildRedirectLinks(form);
    setSubmittedLinks(links);
    setSubmitting(true);
    setEmailStatus('idle');
    setEmailFeedback('');

    // 1. Open WhatsApp with the complete formatted player details
    window.open(links.whatsappUrl, '_blank', 'noopener,noreferrer');

    // 2. Submit all player details directly to email via Web3Forms
    try {
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append(
        'subject',
        `BRISK Player Enquiry — ${form.fullName.trim()} (${form.footballLevel})`
      );
      formData.append('from_name', form.fullName.trim() || 'BRISK Website Player Enquiry');
      formData.append('name', form.fullName.trim());
      formData.append('email', form.email.trim());
      formData.append('Age', form.age.trim());
      formData.append('Date of Birth', form.dob.trim());
      formData.append('Gender', form.gender.trim());
      formData.append('Country', form.country.trim());
      formData.append('State', form.state.trim());
      formData.append('City', form.city.trim());
      formData.append('Parent / Guardian Name', form.guardianName.trim() || 'Not Applicable');
      formData.append('Contact Number', form.contactNumber.trim());
      formData.append('WhatsApp Number', form.whatsappNumber.trim());
      formData.append('Current Football Level', form.footballLevel.trim());
      formData.append('Years of Football Experience', form.yearsOfExperience.trim());
      formData.append(
        'Current Club / Academy',
        form.currentClubOrAcademy.trim() || 'Not Applicable'
      );
      formData.append('Current Playing Position', form.playingPosition.trim());
      formData.append('message', links.rawText);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setEmailStatus('success');
        setEmailFeedback(
          'Your player enquiry has been sent directly to our team via email and opened in WhatsApp.'
        );
      } else {
        setEmailStatus('error');
        setEmailFeedback(
          data.message || 'Could not deliver automatically via email. Please use the Send via Email button below.'
        );
      }
    } catch {
      setEmailStatus('error');
      setEmailFeedback(
        'Network error while sending via email. Please use the direct Send via Email button below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyDetails = async () => {
    if (!submittedLinks) return;
    try {
      await navigator.clipboard.writeText(submittedLinks.rawText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const directWaUrl = `https://wa.me/${BRISK_CONTACT.whatsapp.digits}?text=${encodeURIComponent(
    'Hello BRISK Pro Football Mastery, I would like to enquire about your player development pathway.'
  )}`;

  const inputCls =
    'w-full rounded-2xl bg-[#05070b] border border-white/15 focus:border-[#ccff00] focus:ring-2 focus:ring-[#ccff00]/20 px-4 py-3 text-sm sm:text-base text-white placeholder:text-slate-500 outline-none transition-all';
  const labelCls =
    'block font-display font-bold uppercase text-xs tracking-[0.16em] text-slate-300 mb-2';

  return (
    <div ref={pageRef} className="min-h-screen bg-[#050608] text-white overflow-x-clip">
      <Header onOpenEnquiry={() => setModalOpen(true)} />

      {/* =================================================================== */}
      {/* HERO SECTION                                                        */}
      {/* =================================================================== */}
      <section className="relative pt-28 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#080b12] via-[#06090f] to-[#050608]">
        <StadiumLighting />
        <LightTrails />
        <ContactTacticalCanvas />

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-5">
          <div className="ct-hero-stagger">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] text-white font-display font-bold uppercase text-xs sm:text-sm tracking-[0.22em] px-6 py-2 shadow-[0_0_24px_rgba(255,85,0,0.42)]">
              <Sparkles className="w-4 h-4" />
              CONTACT &amp; PLAYER ENQUIRY
            </span>
          </div>

          <h1 className="ct-hero-stagger font-display font-bold uppercase leading-[0.92] text-4xl sm:text-6xl lg:text-[74px] tracking-tight">
            <span className="block text-white">START YOUR</span>
            <span className="block text-[#ccff00] mt-1">BRISK JOURNEY.</span>
          </h1>

          <p className="ct-hero-stagger max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed">
            Submit your complete player profile below to connect directly with the BRISK admissions
            team via WhatsApp and Email, or reach out through our official channels.
          </p>

          <div className="ct-hero-stagger pt-1 flex flex-wrap items-center justify-center gap-2.5 font-display font-bold uppercase text-xs tracking-[0.18em]">
            <span className="rounded-full bg-white/[0.06] border border-white/12 px-4 py-1.5 text-white">
              PLAYER PROFILE
            </span>
            <span className="text-[#ff5500]">→</span>
            <span className="rounded-full bg-[#ccff00]/15 border border-[#ccff00]/45 px-4 py-1.5 text-[#ccff00]">
              WHATSAPP
            </span>
            <span className="text-[#ff5500]">+</span>
            <span className="rounded-full bg-[#ff5500]/15 border border-[#ff5500]/45 px-4 py-1.5 text-[#ff5500]">
              OFFICIAL EMAIL
            </span>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* MAIN CONTENT: DIRECT CONTACT DIRECTORY + FULL PLAYER FORM           */}
      {/* =================================================================== */}
      <section className="relative pb-24 sm:pb-32 pt-4 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* =============================================================== */}
          {/* LEFT COLUMN: CONTACT NUMBERS, WHATSAPP, EMAIL & ADDRESS         */}
          {/* =============================================================== */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            {/* 1. Contact Numbers Card */}
            <div className="group relative overflow-hidden rounded-3xl bg-[#0a0d13] border border-white/12 hover:border-[#ff5500]/75 p-6 sm:p-7 transition-all duration-300 shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
              <span
                className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-[#ff5500] origin-left scale-x-[0.25] group-hover:scale-x-100 transition-transform duration-500"
                aria-hidden="true"
              />
              <div className="flex items-center gap-3.5 mb-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ff5500]/15 border border-[#ff5500]/45 text-[#ff5500]">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <span className="block font-display font-bold uppercase text-[11px] tracking-[0.22em] text-[#ff5500]">
                    DIRECT LINES
                  </span>
                  <h2 className="font-display font-bold uppercase text-xl text-white">
                    Contact Numbers
                  </h2>
                </div>
              </div>

              <div className="space-y-3">
                {BRISK_CONTACT.contactNumbers.map((item) => (
                  <a
                    key={item.tel}
                    href={`tel:${item.tel}`}
                    className="flex items-center justify-between rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 px-4 py-3 transition-colors"
                  >
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.14em] text-slate-400">
                        {item.label}
                      </span>
                      <span className="font-display font-bold text-base sm:text-lg text-white tracking-wide">
                        {item.display}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#ff5500]" />
                  </a>
                ))}
              </div>
            </div>

            {/* 2. WhatsApp Number Card */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#101a09] via-[#0a0e12] to-[#080a0e] border border-[#ccff00]/35 hover:border-[#ccff00] p-6 sm:p-7 transition-all duration-300 shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
              <span
                className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-[#ccff00] origin-left scale-x-[0.3] group-hover:scale-x-100 transition-transform duration-500"
                aria-hidden="true"
              />
              <div className="flex items-center gap-3.5 mb-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ccff00]/15 border border-[#ccff00]/50 text-[#ccff00]">
                  <MessageCircle className="w-5 h-5" />
                </span>
                <div>
                  <span className="block font-display font-bold uppercase text-[11px] tracking-[0.22em] text-[#ccff00]">
                    INSTANT MESSAGING
                  </span>
                  <h2 className="font-display font-bold uppercase text-xl text-white">
                    WhatsApp Number
                  </h2>
                </div>
              </div>

              <p className="font-display font-bold text-2xl text-white tracking-wide mb-4">
                {BRISK_CONTACT.whatsapp.display}
              </p>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#ccff00] hover:bg-[#ff5500] text-black hover:text-white font-display font-bold uppercase text-xs tracking-[0.18em] px-5 py-3 transition-colors shadow-[0_0_22px_rgba(204,255,0,0.28)]"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* 3. Official Email Card */}
            <div className="group relative overflow-hidden rounded-3xl bg-[#0a0d13] border border-white/12 hover:border-[#ff5500]/75 p-6 sm:p-7 transition-all duration-300 shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-3.5 mb-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff5500]/15 border border-[#ff5500]/45 text-[#ff5500]">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <span className="block font-display font-bold uppercase text-[11px] tracking-[0.22em] text-[#ff5500]">
                    OFFICIAL MAIL
                  </span>
                  <h2 className="font-display font-bold uppercase text-xl text-white">
                    Email Enquiries
                  </h2>
                </div>
              </div>

              <a
                href={`mailto:${BRISK_CONTACT.email}`}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-slate-200 hover:text-[#ccff00] break-all transition-colors"
              >
                <span>{BRISK_CONTACT.email}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            {/* 4. Address Card */}
            <div className="group relative overflow-hidden rounded-3xl bg-[#0a0d13] border border-white/12 hover:border-[#ccff00]/65 p-6 sm:p-7 transition-all duration-300 shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
              <span
                className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#ff5500] to-[#ccff00] origin-left scale-x-[0.25] group-hover:scale-x-100 transition-transform duration-500"
                aria-hidden="true"
              />
              <div className="flex items-center gap-3.5 mb-3.5">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ccff00]/15 border border-[#ccff00]/45 text-[#ccff00]">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <span className="block font-display font-bold uppercase text-[11px] tracking-[0.22em] text-[#ccff00]">
                    LOCATION
                  </span>
                  <h2 className="font-display font-bold uppercase text-xl text-white">
                    Our Address
                  </h2>
                </div>
              </div>

              <div className="space-y-1 text-sm sm:text-base text-slate-300 leading-relaxed">
                <p className="font-semibold text-white">{BRISK_CONTACT.address.heading}</p>
                {BRISK_CONTACT.address.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* RIGHT COLUMN: COMPLETE PLAYER DETAILS COLLECTION FORM           */}
          {/* =============================================================== */}
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-[32px] bg-[#0a0d13] border border-white/15 p-6 sm:p-9 lg:p-11 shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
              {/* Top Dual-Tone Rim */}
              <div
                className="pointer-events-none absolute top-0 inset-x-0 h-1"
                style={{ background: 'linear-gradient(90deg, #ff5500 0%, #ccff00 100%)' }}
                aria-hidden="true"
              />

              <div className="space-y-2 pb-7 border-b border-white/10">
                <span className="inline-flex items-center gap-2 font-display font-bold uppercase text-xs tracking-[0.22em] text-[#ccff00]">
                  <ShieldCheck className="w-4 h-4 text-[#ff5500]" />
                  PLAYER REGISTRATION &amp; ASSESSMENT PROFILE
                </span>
                <h2 className="font-display font-bold uppercase text-2xl sm:text-4xl text-white">
                  Submit Player <span className="text-[#ff5500]">Details</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300">
                  Fill out all details below. Upon submission, your complete player profile is
                  formatted and sent directly to our WhatsApp and official Email.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="pt-8 space-y-9">
                {/* --------------------------------------------------------- */}
                {/* SECTION 1: PERSONAL & LOCATION DETAILS                    */}
                {/* --------------------------------------------------------- */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff5500] font-display font-bold text-xs text-white">
                      01
                    </span>
                    <h3 className="font-display font-bold uppercase text-lg sm:text-xl tracking-wide text-white">
                      Player Personal &amp; Location Details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="player-full-name" className={labelCls}>
                        Player’s Full Name <span className="text-[#ff5500]">*</span>
                      </label>
                      <input
                        id="player-full-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Enter player's full name"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label htmlFor="player-dob" className={labelCls}>
                        Date of Birth <span className="text-[#ff5500]">*</span>
                      </label>
                      <input
                        id="player-dob"
                        type="date"
                        required
                        value={form.dob}
                        onChange={(e) => handleDobChange(e.target.value)}
                        className={`${inputCls} [color-scheme:dark]`}
                      />
                    </div>

                    <div>
                      <label htmlFor="player-age" className={labelCls}>
                        Age <span className="text-[#ff5500]">*</span>
                      </label>
                      <input
                        id="player-age"
                        type="number"
                        required
                        min={4}
                        max={50}
                        value={form.age}
                        onChange={(e) => updateField('age', e.target.value)}
                        placeholder="e.g. 16"
                        className={inputCls}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <span className={labelCls}>
                        Gender <span className="text-[#ff5500]">*</span>
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        {GENDER_OPTIONS.map((g) => {
                          const active = form.gender === g;
                          return (
                            <button
                              key={g}
                              type="button"
                              onClick={() => updateField('gender', g)}
                              className={`rounded-2xl py-3 px-4 font-display font-bold uppercase text-xs sm:text-sm tracking-[0.16em] border transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#ccff00] text-black border-[#ccff00] shadow-[0_0_20px_rgba(204,255,0,0.28)]'
                                  : 'bg-[#05070b] text-slate-300 border-white/15 hover:border-white/35'
                              }`}
                            >
                              {g}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="player-country" className={labelCls}>
                        Country <span className="text-[#ff5500]">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="player-country"
                          required
                          value={selectedCountryIso}
                          onChange={(e) => {
                            const iso = e.target.value;
                            setSelectedCountryIso(iso);
                            const match = allCountries.find((c) => c.isoCode === iso);
                            setForm((prev) => ({
                              ...prev,
                              country: match ? match.name : '',
                              state: '',
                            }));
                          }}
                          className={`${inputCls} appearance-none pr-10 cursor-pointer`}
                        >
                          <option value="" className="bg-[#0a0e16] text-slate-400">
                            Select country
                          </option>
                          {allCountries.map((c) => (
                            <option
                              key={c.isoCode}
                              value={c.isoCode}
                              className="bg-[#0a0e16] text-white"
                            >
                              {c.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="player-state" className={labelCls}>
                        State / Province <span className="text-[#ff5500]">*</span>
                      </label>
                      {availableStates.length > 0 ? (
                        <div className="relative">
                          <select
                            id="player-state"
                            required
                            value={form.state}
                            onChange={(e) => updateField('state', e.target.value)}
                            className={`${inputCls} appearance-none pr-10 cursor-pointer`}
                          >
                            <option value="" className="bg-[#0a0e16] text-slate-400">
                              Select state / province
                            </option>
                            {availableStates.map((s) => (
                              <option
                                key={`${selectedCountryIso}-${s.isoCode}`}
                                value={s.name}
                                className="bg-[#0a0e16] text-white"
                              >
                                {s.name}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                            aria-hidden="true"
                          />
                        </div>
                      ) : (
                        <input
                          id="player-state"
                          type="text"
                          required
                          value={form.state}
                          onChange={(e) => updateField('state', e.target.value)}
                          placeholder="Enter state / region"
                          className={inputCls}
                        />
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="player-city" className={labelCls}>
                        City <span className="text-[#ff5500]">*</span>
                      </label>
                      <input
                        id="player-city"
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        placeholder="Enter city / town"
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>

                {/* --------------------------------------------------------- */}
                {/* SECTION 2: GUARDIAN & CONTACT DETAILS                     */}
                {/* --------------------------------------------------------- */}
                <div className="space-y-5 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#ccff00] font-display font-bold text-xs text-black">
                      02
                    </span>
                    <h3 className="font-display font-bold uppercase text-lg sm:text-xl tracking-wide text-white">
                      Guardian &amp; Contact Information
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="sm:col-span-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <label htmlFor="guardian-name" className="font-display font-bold uppercase text-xs tracking-[0.16em] text-slate-300">
                          Parent / Guardian Name{' '}
                          <span className="text-slate-400 font-normal normal-case tracking-normal">
                            (if applicable)
                          </span>
                          {isUnder18 && <span className="text-[#ff5500] ml-1">*</span>}
                        </label>
                        {isUnder18 && (
                          <span className="rounded-full bg-[#ff5500]/15 border border-[#ff5500]/45 px-3 py-0.5 text-[11px] font-semibold text-[#ff5500]">
                            Required for under-18 players
                          </span>
                        )}
                      </div>
                      <input
                        id="guardian-name"
                        type="text"
                        required={isUnder18}
                        value={form.guardianName}
                        onChange={(e) => updateField('guardianName', e.target.value)}
                        placeholder="Parent or legal guardian's full name"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-number" className={labelCls}>
                        Contact Number <span className="text-[#ff5500]">*</span>
                      </label>
                      <input
                        id="contact-number"
                        type="tel"
                        required
                        value={form.contactNumber}
                        onChange={(e) => updateField('contactNumber', e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <label
                          htmlFor="whatsapp-number"
                          className="font-display font-bold uppercase text-xs tracking-[0.16em] text-slate-300"
                        >
                          WhatsApp Number <span className="text-[#ff5500]">*</span>
                        </label>
                        <button
                          type="button"
                          onClick={toggleSameAsContact}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                            sameAsContact
                              ? 'bg-[#ccff00]/20 border-[#ccff00] text-[#ccff00]'
                              : 'bg-white/5 border-white/15 text-slate-400 hover:text-white'
                          }`}
                        >
                          {sameAsContact && <Check className="w-3 h-3" />}
                          <span>Same as Contact</span>
                        </button>
                      </div>
                      <input
                        id="whatsapp-number"
                        type="tel"
                        required
                        value={form.whatsappNumber}
                        onChange={(e) => {
                          if (sameAsContact) setSameAsContact(false);
                          updateField('whatsappNumber', e.target.value);
                        }}
                        placeholder="+91 XXXXX XXXXX"
                        className={inputCls}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="email-address" className={labelCls}>
                        Email Address <span className="text-[#ff5500]">*</span>
                      </label>
                      <input
                        id="email-address"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="player@example.com"
                        className={inputCls}
                      />
                    </div>
                  </div>
                </div>

                {/* --------------------------------------------------------- */}
                {/* SECTION 3: FOOTBALL BACKGROUND & PLAYING PROFILE          */}
                {/* --------------------------------------------------------- */}
                <div className="space-y-5 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#ff5500] font-display font-bold text-xs text-white">
                      03
                    </span>
                    <h3 className="font-display font-bold uppercase text-lg sm:text-xl tracking-wide text-white">
                      Football Level &amp; Playing Profile
                    </h3>
                  </div>

                  {/* Current Football Level (All 8 Exact Options) */}
                  <div>
                    <span className={labelCls}>
                      Current Football Level <span className="text-[#ff5500]">*</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {FOOTBALL_LEVELS.map((level) => {
                        const selected = form.footballLevel === level;
                        return (
                          <button
                            key={level}
                            type="button"
                            onClick={() => updateField('footballLevel', level)}
                            className={`text-left rounded-2xl px-4 py-3 border text-xs sm:text-[13px] font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                              selected
                                ? 'bg-[#ff5500] text-white border-[#ff5500] shadow-[0_0_22px_rgba(255,85,0,0.35)]'
                                : 'bg-[#05070b] text-slate-300 border-white/15 hover:border-[#ccff00]/60 hover:text-white'
                            }`}
                          >
                            <span>{level}</span>
                            {selected && <Check className="w-4 h-4 shrink-0 text-[#ccff00]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label htmlFor="years-experience" className={labelCls}>
                        Years of Football Experience <span className="text-[#ff5500]">*</span>
                      </label>
                      <input
                        id="years-experience"
                        type="text"
                        required
                        value={form.yearsOfExperience}
                        onChange={(e) => updateField('yearsOfExperience', e.target.value)}
                        placeholder="e.g. 4 Years"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label htmlFor="current-club" className={labelCls}>
                        Current Club / Academy{' '}
                        <span className="text-slate-400 font-normal normal-case tracking-normal">
                          (if applicable)
                        </span>
                      </label>
                      <input
                        id="current-club"
                        type="text"
                        value={form.currentClubOrAcademy}
                        onChange={(e) => updateField('currentClubOrAcademy', e.target.value)}
                        placeholder="Club, school or academy name"
                        className={inputCls}
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-2.5">
                      <label htmlFor="playing-position" className={labelCls}>
                        Current Playing Position <span className="text-[#ff5500]">*</span>
                      </label>
                      <input
                        id="playing-position"
                        type="text"
                        required
                        value={form.playingPosition}
                        onChange={(e) => updateField('playingPosition', e.target.value)}
                        placeholder="e.g. Central Midfielder / Right Winger"
                        className={inputCls}
                      />
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="text-[11px] text-slate-400 mr-1">Quick select:</span>
                        {QUICK_POSITIONS.map((pos) => {
                          const active = form.playingPosition === pos;
                          return (
                            <button
                              key={pos}
                              type="button"
                              onClick={() => updateField('playingPosition', pos)}
                              className={`rounded-full px-3 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#ccff00] text-black border-[#ccff00] font-bold'
                                  : 'bg-white/[0.04] text-slate-300 border-white/12 hover:border-white/30'
                              }`}
                            >
                              {pos}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* --------------------------------------------------------- */}
                {/* SUBMIT & DUAL REDIRECT (WHATSAPP + MAIL)                  */}
                {/* --------------------------------------------------------- */}
                <div className="pt-4 space-y-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-[#ccff00] hover:bg-[#ff5500] disabled:opacity-70 disabled:cursor-not-allowed text-black hover:text-white font-display font-bold uppercase text-sm sm:text-base tracking-[0.18em] py-4 px-8 transition-all duration-300 cursor-pointer shadow-[0_0_30px_rgba(204,255,0,0.32)]"
                  >
                    <Trophy className="w-5 h-5" />
                    <span>
                      {submitting
                        ? 'Sending Player Details...'
                        : 'Send Player Details to WhatsApp & Email'}
                    </span>
                    <ArrowUpRight className="w-5 h-5" />
                  </button>

                  <p className="text-center text-xs text-slate-400">
                    Submitting sends your complete player profile directly to our{' '}
                    <span className="text-[#ff5500] font-semibold">Email</span> and opens{' '}
                    <span className="text-[#ccff00] font-semibold">WhatsApp</span> simultaneously.
                  </p>
                </div>

                {/* Instant Confirmation / Direct Channel Action Panel */}
                {submittedLinks && (
                  <div className="rounded-3xl bg-gradient-to-br from-[#111c09] via-[#0b1017] to-[#170d08] border border-[#ccff00]/50 p-6 sm:p-7 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className={`w-6 h-6 shrink-0 mt-0.5 ${
                          emailStatus === 'error' ? 'text-[#ff5500]' : 'text-[#ccff00]'
                        }`}
                      />
                      <div className="space-y-1">
                        <h4 className="font-display font-bold uppercase text-lg sm:text-xl text-white">
                          {emailStatus === 'success'
                            ? 'Player Enquiry Submitted Successfully'
                            : emailStatus === 'error'
                            ? 'Email Delivery Issue — Use Direct Links'
                            : 'Player Profile Ready — Submitting to Email & WhatsApp'}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {emailFeedback ||
                            'Sending your complete details directly to our email inbox and WhatsApp:'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={submittedLinks.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#ccff00] hover:bg-[#d9ff33] text-black font-display font-bold uppercase text-xs tracking-[0.16em] px-6 py-3 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>

                      <a
                        href={submittedLinks.mailtoUrl}
                        className="inline-flex items-center gap-2 rounded-full bg-[#ff5500] hover:bg-[#ff6a1f] text-white font-display font-bold uppercase text-xs tracking-[0.16em] px-6 py-3 transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Send via Email</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyDetails}
                        className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-display font-bold uppercase text-xs tracking-[0.16em] px-5 py-3 transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-[#ccff00]" />
                            <span className="text-[#ccff00]">Copied Details</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copy Details</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer onOpenEnquiry={() => setModalOpen(true)} />
      <EnquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
