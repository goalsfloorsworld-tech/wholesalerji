'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { PanelProduct } from '@/data/types';
import {
  CONTOUR_WALL_PANELS,
  CONTOUR_ROOM_SCENES,
  CONTOUR_PROFILES,
  CONTOUR_FAQS,
} from '@/data/contourPanelsData';
import ProductShowcase from '@/components/ProductShowcase';
import FAQ from '@/components/FAQ';
import GetQuoteModal from '@/components/GetQuoteModal';
import QuickInquiryModal from '@/components/QuickInquiryModal';
import { ArrowDown, ArrowUpRight, Maximize2, X } from 'lucide-react';

interface ContourSeriesTemplateProps {
  allShades?: PanelProduct[];
}

export default function ContourSeriesTemplate({
  allShades = CONTOUR_WALL_PANELS,
}: ContourSeriesTemplateProps) {
  const shades = allShades.length > 0 ? allShades : CONTOUR_WALL_PANELS;
  const [selectedPanel, setSelectedPanel] = useState<PanelProduct>(shades[0]);
  const [heroIndex, setHeroIndex] = useState<number>(0);
  const [introDone, setIntroDone] = useState<boolean>(false);
  const [surgeKey, setSurgeKey] = useState<number>(0);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<{ url: string; alt: string } | null>(null);
  const [wallSqFt, setWallSqFt] = useState<number>(120);

  const heroRef = useRef<HTMLElement | null>(null);
  const cWrapRef = useRef<HTMLSpanElement | null>(null);
  const restLettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const topBarRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const subtitleRef = useRef<HTMLDivElement | null>(null);
  const capsuleRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  const heroPanel = shades[heroIndex] || shades[0];
  const boxesNeeded = Math.max(1, Math.ceil((wallSqFt || 30) / 30));
  const totalPieces = boxesNeeded * 6;
  const estimatedTotal = boxesNeeded * 7200; // 2*1800 + 2*1200 + 2*600 = ₹7,200/box

  // ── Intro GSAP Choreography ──────────────────────────────────────
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const cWrap = cWrapRef.current;
      const restEls = restLettersRef.current.filter(Boolean) as HTMLSpanElement[];
      const tLetter = restEls[2]; // 'T' in O-N-T-O-U-R

      if (prefersReducedMotion) {
        gsap.set(
          [bgRef.current, topBarRef.current, eyebrowRef.current, subtitleRef.current, ctaRef.current, ...restEls],
          { opacity: 1, y: 0 }
        );
        gsap.set(capsuleRef.current, { xPercent: 0, opacity: 1 });
        if (cWrap) gsap.set(cWrap, { x: 0, '--c-sweep': '100%' } as gsap.TweenVars);
        if (tLetter) gsap.set(tLetter, { rotation: -12, x: -1 });
        setIntroDone(true);
        return;
      }

      // Initial hidden states
      gsap.set([bgRef.current, topBarRef.current, eyebrowRef.current, subtitleRef.current, ctaRef.current], {
        opacity: 0,
      });
      gsap.set(capsuleRef.current, { xPercent: -105, opacity: 0 });
      gsap.set(restEls, { opacity: 0, y: 18 });

      // Position real HTML 'C' in the exact horizontal center & hide with pencil-sweep mask
      if (cWrap) {
        gsap.set(cWrap, { x: '2.6em', '--c-sweep': '0%' } as gsap.TweenVars);
      }

      const tl = gsap.timeline({
        onComplete: () => setIntroDone(true),
      });

      // 1. Draw 'C' from top to bottom like a pencil (using real font 'C')
      if (cWrap) {
        tl.to(cWrap, {
          '--c-sweep': '100%',
          duration: 1.0,
          ease: 'power2.inOut',
        } as gsap.TweenVars);
      }

      // 2. Slide 'C' from center to left & reveal ONTOUR
      if (cWrap) {
        tl.to(cWrap, {
          x: 0,
          duration: 0.7,
          ease: 'power3.inOut',
        });
      }

      tl.to(
        restEls,
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.055,
          ease: 'power2.out',
        },
        '-=0.4'
      );

      // 3. 'T' leans left until its top-left corner rests right against 'N's right border (responsive so it never overlaps N on small phones)
      if (tLetter) {
        const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 640;
        tl.to(tLetter, {
          rotation: isSmallScreen ? -7 : -14,
          x: isSmallScreen ? 2 : -2,
          y: 0,
          transformOrigin: 'bottom center',
          duration: 0.36,
          ease: 'power2.in',
        }).to(tLetter, {
          rotation: isSmallScreen ? -5 : -12,
          x: isSmallScreen ? 2 : -1,
          y: 0,
          duration: 0.22,
          ease: 'power2.out',
        });
      }

      // 4. Reveal background room image, text, and slide-in left-docked capsule
      tl.to(
        bgRef.current,
        {
          opacity: 1,
          duration: 0.9,
          ease: 'power2.out',
        },
        '-=0.15'
      )
        .to(
          [topBarRef.current, eyebrowRef.current, subtitleRef.current, ctaRef.current],
          {
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '-=0.6'
        )
        .to(
          capsuleRef.current,
          {
            xPercent: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
          },
          '-=0.55'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // ── Auto-cycle Hero Background & Sync Active Swatch ──────────────
  useEffect(() => {
    if (!introDone) return;
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % shades.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [introDone, shades.length]);

  // ── 0.5s Left-to-Right Light Sweep on Circle Change ─────────────
  useEffect(() => {
    if (!introDone) return;
    setSurgeKey((k) => k + 1);
  }, [heroIndex, introDone]);

  const restChars = ['O', 'N', 'T', 'O', 'U', 'R'];

  return (
    <div className="w-full min-h-screen bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 overflow-x-hidden selection:bg-[var(--color-amber-500)] selection:text-white transition-colors">
      {/* ───────────────────────────────────────────────────────────── */}
      {/* HERO — PENCIL-STROKE INTRO + AUTO-SYNCED STAGE                */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative w-full h-[100dvh] min-h-[640px] flex flex-col justify-between overflow-hidden bg-stone-950 text-white"
      >
        {/* Full-Bleed Auto-Scrolling Installed Room Backdrop */}
        <div ref={bgRef} className="absolute inset-0 z-0 opacity-0">
          {shades.map((shade, idx) => (
            <div
              key={shade.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === heroIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <Image
                src={shade.installedImage || shade.imageUrl}
                alt={shade.installedImageAlt || shade.name}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover transition-transform duration-[4500ms] ease-out ${
                  idx === heroIndex ? 'scale-105' : 'scale-100'
                }`}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/50 via-stone-950/15 to-stone-950/70" />
        </div>

        {/* Top Bar: Edge-to-Edge like Navbar */}
        <div
          ref={topBarRef}
          className="relative z-10 w-full pt-20 sm:pt-24 px-4 sm:px-8 lg:px-12 flex items-center justify-between opacity-0"
        >
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs tracking-widest uppercase text-white/60"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/wall-panels" className="hover:text-white transition-colors">
              Panels
            </Link>
            <span>/</span>
            <span className="text-[var(--color-amber-400)] font-bold">Contour</span>
          </nav>

          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/80">
            25MM CPC
          </span>
        </div>

        {/* Centerpiece: Visual Pencil-Stroke 'CONTOUR' + Clean Semantic H1 */}
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 my-auto text-center select-none">
          <p
            ref={eyebrowRef}
            className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.4em] text-[var(--color-amber-400)] mb-4 opacity-0"
          >
            {heroPanel.name}
          </p>

          <div
            aria-hidden="true"
            className="inline-flex items-center justify-center text-5xl sm:text-8xl lg:text-[9.5rem] font-black tracking-[0.08em] uppercase leading-none text-white drop-shadow-[0_18px_36px_rgba(0,0,0,0.8)]"
            style={{
              WebkitTextStroke: '2.5px rgba(12, 10, 9, 0.85)',
              paintOrder: 'stroke fill',
            }}
          >
            {/* Exact Real-Font 'C' — starts hidden at center (zero SSR flash) & reveals via pencil sweep */}
            <span
              ref={cWrapRef}
              className="inline-block"
              style={
                {
                  transform: 'translateX(2.6em)',
                  '--c-sweep': '0%',
                  WebkitMaskImage:
                    'conic-gradient(from 60deg at 58% 50%, transparent calc(100% - var(--c-sweep, 0%)), #000 calc(100% - var(--c-sweep, 0%)))',
                  maskImage:
                    'conic-gradient(from 60deg at 58% 50%, transparent calc(100% - var(--c-sweep, 0%)), #000 calc(100% - var(--c-sweep, 0%)))',
                } as React.CSSProperties
              }
            >
              C
            </span>

            {/* Remaining Letters: O N T O U R ('T' tilts/falls left) */}
            {restChars.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                ref={(el) => {
                  restLettersRef.current[idx] = el;
                }}
                className="inline-block opacity-0"
              >
                {char}
              </span>
            ))}
          </div>

          {/* Visible, UI-Clean Semantic H1 for Google & Accessibility */}
          <div ref={subtitleRef} className="mt-4 sm:mt-6 space-y-1.5 opacity-0">
            <h1 className="text-[10px] sm:text-base font-semibold tracking-[0.13em] sm:tracking-[0.22em] uppercase text-white/90 drop-shadow-sm">
              Contour Wall Panel Wholesale in India <span className="mx-1 sm:mx-1.5 text-[var(--color-amber-400)]">·</span> 25mm Curved CPC
            </h1>
            <p className="text-[11px] sm:text-sm font-light tracking-[0.2em] uppercase text-white/65">
              Curved. Architectural. Timeless.
            </p>
          </div>
        </div>

        {/* Bottom Bar: Full-Width Stretch — Left-Attached Capsule + Right Action Pills */}
        <div className="relative z-10 w-full pb-7 sm:pb-10 flex items-center justify-between gap-4">
          <style>{`
            @keyframes contourLightSweep {
              0% { transform: translateX(-120%) skewX(-20deg); opacity: 0; }
              20% { opacity: 0.95; }
              80% { opacity: 0.95; }
              100% { transform: translateX(260%) skewX(-20deg); opacity: 0; }
            }
          `}</style>

          {/* Capsule Stuck Flush to the Left Screen Edge with L→R Light Sweep */}
          <div
            ref={capsuleRef}
            className="relative overflow-hidden opacity-0 flex items-center gap-2 sm:gap-2.5 pl-4 sm:pl-8 lg:pl-12 pr-4 py-2.5 rounded-r-full bg-stone-950/80 backdrop-blur-xl border-y border-r border-white/15 shadow-2xl"
          >
            {/* Left-to-Right Light Beam Sweep (0.5s on circle change) */}
            {surgeKey > 0 && (
              <div
                key={surgeKey}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, var(--color-amber-500) 50%, transparent 100%)',
                  opacity: 0.65,
                  animation: 'contourLightSweep 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                }}
              />
            )}

            {shades.map((shade, idx) => {
              const active = idx === heroIndex;
              return (
                <button
                  key={shade.id}
                  type="button"
                  onClick={() => setHeroIndex(idx)}
                  aria-label={`Preview ${shade.name}`}
                  title={shade.name}
                  className={`relative z-10 w-6 h-6 sm:w-8 sm:h-8 rounded-full transition-all duration-300 cursor-pointer border-2 ${
                    active
                      ? 'scale-115 border-[var(--color-amber-500)] ring-2 ring-[var(--color-amber-500)]/50'
                      : 'border-white/30 opacity-75 hover:opacity-100 hover:scale-105'
                  }`}
                  style={{ backgroundColor: shade.colorSwatch }}
                />
              );
            })}
          </div>

          {/* Right Action Pills Aligned with Navbar Right Edge */}
          <div
            ref={ctaRef}
            className="opacity-0 pr-4 sm:pr-8 lg:pr-12 flex items-center gap-2.5 sm:gap-3"
          >
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white text-stone-950 hover:bg-[var(--color-amber-500)] hover:text-white text-[11px] sm:text-xs font-bold uppercase tracking-widest transition-colors"
            >
              <span>Explore</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setIsInquiryModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[var(--color-amber-500)] hover:bg-[var(--color-amber-600)] text-white text-[11px] sm:text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
            >
              <span>Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* REUSED PRODUCT SHOWCASE COMPONENT                             */}
      {/* ───────────────────────────────────────────────────────────── */}
      <ProductShowcase
        series="contour"
        allShades={shades}
        roomScenes={CONTOUR_ROOM_SCENES}
        sectionId="showcase"
        onShadeChange={(shade) => setSelectedPanel(shade)}
      />

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 3-WIDTH GEOMETRY STRIP (CL / CM / CS) + BOX CALCULATOR        */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="py-10 px-5 sm:px-10 bg-stone-50 dark:bg-stone-900/40 border-y border-stone-200 dark:border-stone-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--color-amber-500)] block mb-2">
                Three Interlocking Widths
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white">
                CL · CM · CS
              </h2>
            </div>
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
              2900mm × 25mm · 6 PCS / Box (30 SQF)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-stone-200 dark:bg-stone-800 rounded-3xl overflow-hidden border border-stone-200 dark:border-stone-800">
            {CONTOUR_PROFILES.map((profile) => (
              <div
                key={profile.code}
                className="bg-white dark:bg-stone-950 p-8 sm:p-10 flex flex-col justify-between gap-8 hover:bg-stone-50 dark:hover:bg-stone-900/70 transition-colors"
              >
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl sm:text-4xl font-black text-[var(--color-amber-500)]">
                      {profile.code}
                    </span>
                    <span className="text-2xl font-black text-stone-900 dark:text-white">
                      {profile.price}
                    </span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300 mt-2">
                    {profile.label}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1.5 leading-relaxed">
                    {profile.role}
                  </p>
                </div>

                {/* Proportional Visual Bar */}
                <div className="space-y-3">
                  <div
                    className="h-3 rounded-full bg-stone-900 dark:bg-white transition-all"
                    style={{
                      width:
                        profile.code === 'CL'
                          ? '100%'
                          : profile.code === 'CM'
                          ? '62%'
                          : '30%',
                    }}
                  />
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                    <span>{profile.width}</span>
                    <span>{profile.coverage}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Wall Area & Box Calculator */}
          <div className="mt-8 rounded-3xl bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--color-amber-500)] block">
                Quick Box Estimator
              </span>
              <h3 className="text-lg sm:text-xl font-black text-stone-900 dark:text-white">
                Calculate Contour Boxes for Your Wall Area
              </h3>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <label htmlFor="contour-sqft-input" className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                  Wall Area (Sq.Ft):
                </label>
                <input
                  id="contour-sqft-input"
                  type="number"
                  min={10}
                  max={10000}
                  value={wallSqFt}
                  onChange={(e) => setWallSqFt(Math.max(1, Number(e.target.value) || 0))}
                  className="w-24 px-3 py-1.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-sm font-bold text-stone-900 dark:text-white focus:outline-none focus:border-[var(--color-amber-500)]"
                />
                <div className="flex items-center gap-1.5">
                  {[60, 120, 240, 500].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setWallSqFt(preset)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                        wallSqFt === preset
                          ? 'bg-[var(--color-amber-500)] text-white'
                          : 'bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 sm:gap-8">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">Boxes Required</p>
                <p className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white">
                  {boxesNeeded} <span className="text-xs font-semibold text-stone-500">({totalPieces} pcs)</span>
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">Est. Material Value</p>
                <p className="text-2xl sm:text-3xl font-black text-[var(--color-amber-500)]">
                  ₹{estimatedTotal.toLocaleString('en-IN')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsInquiryModalOpen(true)}
                className="px-6 py-3 rounded-full bg-[var(--color-amber-500)] hover:bg-[var(--color-amber-600)] text-white text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
              >
                Get Bulk Rate
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* EDITORIAL INSTALLED GALLERY — ZERO CLUTTER                    */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="py-10 px-5 sm:px-10 bg-white dark:bg-stone-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--color-amber-500)] block mb-2">
                Spaces
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white">
                In Architecture
              </h2>
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-stone-400 hidden sm:inline">
              01 — 06
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shades.map((panel, idx) => {
              const imgUrl = panel.installedImage || panel.imageUrl;
              const imgAlt = panel.installedImageAlt || panel.name;
              return (
                <button
                  key={panel.id}
                  type="button"
                  onClick={() => setZoomedImage({ url: imgUrl, alt: imgAlt })}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-900 text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber-500)]"
                >
                  <Image
                    src={imgUrl}
                    alt={imgAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-transparent to-transparent" />
                  <div className="absolute top-3.5 right-3.5 p-2 rounded-full bg-stone-950/50 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 flex items-baseline justify-between">
                    <span className="text-white font-bold text-base">
                      {panel.colorName}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-amber-400)]">
                      0{idx + 1}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* PURE NUMBERS — 4-METRIC STRIP                                 */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="py-10 px-5 sm:px-10 bg-stone-50 dark:bg-stone-900/40 border-y border-stone-200 dark:border-stone-800">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { num: '25 MM', label: 'CPC Depth' },
            { num: '2900 MM', label: 'Panel Length' },
            { num: '100%', label: 'Waterproof' },
            { num: '15 YRS', label: 'Warranty' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <div className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white">
                {stat.num}
              </div>
              <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--color-amber-500)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* SEO SECTION 1 — PAN-INDIA CONTOUR PANELS ARCHITECTURE         */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="py-10 px-5 sm:px-10 bg-white dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--color-amber-500)] block">
                Pan-India Wholesale Supply
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900 dark:text-white leading-tight">
                Contour 25mm Curved CPC Wall Panels in India
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-stone-600 dark:text-stone-300 font-light leading-relaxed">
              <p>
                <strong className="font-semibold text-stone-900 dark:text-white">Contour Wall Panels</strong> are next-generation <strong className="font-semibold text-stone-900 dark:text-white">25mm Calcium Polymer Composite (CPC)</strong> curved wall and ceiling panels engineered for luxury homes, TV unit backdrops, living room feature walls, bedroom headboards, and hotel lobbies across India. Unlike flat 9mm WPC louvers, a <strong className="font-semibold text-stone-900 dark:text-white">contour panel</strong> combines three interlocking curved widths—<strong className="font-semibold text-stone-900 dark:text-white">CL (253mm)</strong>, <strong className="font-semibold text-stone-900 dark:text-white">CM (152mm)</strong>, and <strong className="font-semibold text-stone-900 dark:text-white">CS (72mm)</strong>—in a full <strong className="font-semibold text-stone-900 dark:text-white">2900mm (9.5 ft)</strong> height.
              </p>
              <p>
                Available in 6 signature architectural finishes (<strong className="font-semibold text-stone-900 dark:text-white">Contour Bronze Jute, Windsor Oak, Antique Gold, Silver Jute, Antique Copper, and Tuscan Brown</strong>), every panel is 100% waterproof against wall dampness (seelan), termite-proof, pre-finished, and backed by a 15-year structural warranty. WholesalerJi dispatches factory-direct Contour boxes to dealers, distributors, builders and contractors across India — Mumbai, Bengaluru, Hyderabad, Pune, Ahmedabad, Jaipur, Chandigarh, Kolkata and all states — at wholesale rates (CS ₹600, CM ₹1,200, CL ₹1,800 per pc, MOQ 50 boxes).
              </p>
            </div>
          </div>

          {/* Minimal Comparison: Contour 25mm CPC vs Standard 9mm WPC Louvers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-stone-200 dark:border-stone-800">
            {[
              {
                title: '25mm Deep Curve vs 9mm Flat',
                desc: 'Three times deeper 3D sculptural shadow lines compared to standard 9mm flat WPC fluted louvers.',
              },
              {
                title: '3 Modular Widths (CL · CM · CS)',
                desc: 'Mix 253mm, 152mm, and 72mm interlocking profiles with warm LED cove channels for bespoke wall rhythms.',
              },
              {
                title: 'Calcium Polymer Composite (CPC)',
                desc: 'Higher rigidity, zero warping, 100% waterproof on damp walls (seelan), and faster adhesive + nailer installation.',
              },
            ].map((item) => (
              <div key={item.title} className="space-y-1.5">
                <h3 className="text-sm font-bold text-stone-900 dark:text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* SEO SECTION 2 — TECHNICAL & PROCUREMENT SPECIFICATION TABLE   */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-10 px-5 sm:px-10 bg-stone-50 dark:bg-stone-900/40 border-b border-stone-200 dark:border-stone-800">
        {/* Transparent 45° Rotated Contour Slab Sweeping from Top-Right Corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-20 sm:-top-32 -right-16 sm:-right-20 w-[435px] sm:w-[660px] aspect-square rotate-45 opacity-70 dark:opacity-65 z-0"
        >
          <Image
            src="/assets/contour-slab-transparent.png"
            alt=""
            fill
            sizes="660px"
            className="object-contain brightness-105 contrast-105"
          />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="mb-10">
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--color-amber-500)] block mb-2">
              Data Sheet
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900 dark:text-white">
              Contour Panels Technical Specifications
            </h2>
          </div>

          <div className="rounded-2xl overflow-x-auto border border-stone-200 dark:border-stone-800 bg-white/85 dark:bg-stone-950/85 backdrop-blur-sm">
            <table className="w-full text-left text-sm min-w-[480px]">
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                {[
                  ['Product Name', 'Contour 25mm Curved CPC Wall & Ceiling Panels'],
                  ['Core Material', 'Calcium Polymer Composite (CPC) — 100% Waterproof & Termite Proof'],
                  ['Panel Length & Thickness', '2900 mm (9.5 ft) Length × 25 mm Thickness'],
                  ['Available Profile Widths', 'CL: 253 mm (8.00 SQF) · CM: 152 mm (4.75 SQF) · CS: 72 mm (2.25 SQF)'],
                  ['Wholesale Pricing (Per PC)', 'CS: ₹600 · CM: ₹1,200 · CL: ₹1,800 (Taxes, Freight & Installation Extra)'],
                  ['Box Packing & Coverage', '6 PCS / Box (2 CL + 2 CM + 2 CS) — 30 SQF Total Coverage'],
                  ['Curated Finishes (6)', 'Bronze Jute, Windsor Oak, Antique Gold, Silver Jute, Antique Copper, Tuscan Brown'],
                  ['Applications & Warranty', 'TV Units, Living Rooms, Bedrooms, Ceilings, Lobbies, Hotels · 15-Year Warranty'],
                  ['Wholesale MOQ', '50 Boxes (6 PCS / Box — 30 SQF Coverage per Box)'],
                  ['Delivery Coverage', 'Pan-India Factory Dispatch (Mumbai, Bengaluru, Hyderabad, Pune, Jaipur & All States)'],
                ].map(([label, val]) => (
                  <tr key={label} className="hover:bg-stone-50 dark:hover:bg-stone-900/50 transition-colors">
                    <th className="py-4 px-5 sm:px-6 font-bold text-stone-900 dark:text-white w-2/5">
                      {label}
                    </th>
                    <td className="py-4 px-5 sm:px-6 text-stone-600 dark:text-stone-300 font-light">
                      {val}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* REUSED FAQ COMPONENT                                          */}
      {/* ───────────────────────────────────────────────────────────── */}
      <FAQ
        title="Questions"
        subtitle="Specifications"
        description=""
        items={CONTOUR_FAQS}
        align="center"
        className="w-full py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
        titleClassName="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white"
      />

      {/* ───────────────────────────────────────────────────────────── */}
      {/* MINIMAL CLOSING CTA                                           */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="py-10 px-5 sm:px-10 bg-stone-50 dark:bg-stone-900/40 border-t border-stone-200 dark:border-stone-800 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-stone-900 dark:text-white">
            Elevate Your Space.
          </h2>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsInquiryModalOpen(true)}
              className="px-8 py-4 rounded-full bg-[var(--color-amber-500)] hover:bg-[var(--color-amber-600)] text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              Request Quote
            </button>
            <Link
              href="/wall-panels"
              className="px-8 py-4 rounded-full border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 text-stone-900 dark:text-white font-bold text-xs uppercase tracking-widest hover:border-[var(--color-amber-500)] transition-colors"
            >
              All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Modals */}
      <QuickInquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        title="Get Contour Quote"
        subtitle={`${selectedPanel.code} • ${selectedPanel.name}`}
        whatsappMessage={`Hi WholesalerJi, I want to inquire about Contour 25mm Curved CPC Panels (${selectedPanel.code} - ${selectedPanel.name}) wholesale rates.`}
        analyticsSource="contour-panels-inquiry"
        panelCode={selectedPanel.code}
        onOpenForm={() => {
          setTimeout(() => setQuoteModalOpen(true), 250);
        }}
      />

      <GetQuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        activePanel={selectedPanel}
        allPanels={shades}
        seriesLabel="Contour 25mm Curved CPC Panels"
        source="Contour Panels Page"
      />

      {zoomedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 cursor-zoom-out backdrop-blur-sm"
          onClick={() => setZoomedImage(null)}
        >
          <div className="relative w-full max-w-5xl h-[82vh] rounded-2xl overflow-hidden">
            <Image
              src={zoomedImage.url}
              alt={zoomedImage.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
            <button
              type="button"
              className="absolute top-4 right-4 p-2 bg-black/60 text-white rounded-full hover:bg-black/80 transition-colors border border-white/15"
              onClick={(e) => {
                e.stopPropagation();
                setZoomedImage(null);
              }}
              aria-label="Close zoomed image"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
