'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import GetQuoteModal from '@/components/GetQuoteModal';
import type { PanelProduct } from '@/data/types';

export interface HeroBlade {
  code: string;
  label: string;
  image: string;
  alt: string;
}

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Desktop staggered blade heights
const DESKTOP_BLADE_HEIGHTS = [
  'md:h-44 lg:h-56',
  'md:h-52 lg:h-[268px]',
  'md:h-60 lg:h-[312px]',
  'md:h-52 lg:h-[268px]',
  'md:h-44 lg:h-56',
];

// Mobile overlapping fan deck: taller & fuller so the phone viewport feels balanced
const MOBILE_FAN_CLASSES = [
  'w-[23%] h-40 -mr-5 z-10', // outer left (inner side tucked behind inner left)
  'w-[26%] h-52 -mr-5 z-20', // inner left (inner side tucked behind center)
  'w-[32%] h-64 z-30',       // center (tallest & on top)
  'w-[26%] h-52 -ml-5 z-20', // inner right (inner side tucked behind center)
  'w-[23%] h-40 -ml-5 z-10', // outer right (inner side tucked behind inner right)
];

export default function ProductHeroVersasheet({
  breadcrumbItems,
  wordmark,
  h1,
  summaryText,
  highlightValue,
  productCode,
  productName,
  blades,
  totalDesignsCount,
  trustLine = 'Direct Mill Supply · Pan-India Wholesale Dispatch',
}: {
  breadcrumbItems: { name: string; href: string }[];
  wordmark: string;
  h1: string;
  summaryText: string;
  highlightValue: string;
  productCode: string;
  productName: string;
  blades: HeroBlade[];
  totalDesignsCount: number;
  trustLine?: string;
}) {
  const [activeBladeIdx, setActiveBladeIdx] = useState(
    Math.min(2, Math.max(0, blades.length - 1))
  );
  const [quoteOpen, setQuoteOpen] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const wordRowRef = useRef<HTMLDivElement>(null);
  const firstCharRef = useRef<HTMLSpanElement>(null);
  const restCharsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const metaRef = useRef<HTMLDivElement>(null);
  const bladesWrapRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const cleanWord = wordmark.trim().toUpperCase();
  const firstChar = cleanWord.slice(0, 1);
  const restChars = cleanWord.slice(1).split('');
  const isCurvedFirstLetter =
    firstChar === 'C' || firstChar === 'O' || firstChar === 'G' || firstChar === 'Q';

  const wordLen = cleanWord.length;
  const wordmarkSizeClass =
    wordLen <= 6
      ? 'text-[clamp(3.3rem,15.5vw,10.5rem)]'
      : wordLen <= 10
      ? 'text-[clamp(2.5rem,11.2vw,9.2rem)]'
      : wordLen <= 14
      ? 'text-[clamp(1.95rem,8.4vw,7.2rem)]'
      : 'text-[clamp(1.55rem,6.6vw,5.8rem)]';

  // Smooth letter-aware arrival animation (runs synchronously in useLayoutEffect so React 19 StrictMode never races)
  useIsomorphicLayoutEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const firstEl = firstCharRef.current;
      const rowEl = wordRowRef.current;
      const restEls = restCharsRef.current.filter(Boolean) as HTMLSpanElement[];

      if (prefersReducedMotion) {
        if (firstEl) {
          gsap.set(firstEl, {
            x: 0,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            '--c-sweep': '106%',
          } as gsap.TweenVars);
        }
        gsap.set([...restEls, metaRef.current, bladesWrapRef.current, ctaRef.current], {
          opacity: 1,
          y: 0,
        });
        return;
      }

      let centerOffsetX = 0;
      if (firstEl && rowEl) {
        gsap.set(firstEl, { x: 0 });
        const rowRect = rowEl.getBoundingClientRect();
        const firstRect = firstEl.getBoundingClientRect();
        centerOffsetX = Math.round(
          rowRect.width / 2 - (firstRect.left - rowRect.left + firstRect.width / 2)
        );
      }

      gsap.set(restEls, { opacity: 0, y: 14 });
      gsap.set([metaRef.current, bladesWrapRef.current, ctaRef.current], {
        opacity: 0,
        y: 16,
      });

      const tl = gsap.timeline();

      if (firstEl) {
        if (isCurvedFirstLetter) {
          tl.fromTo(
            firstEl,
            { x: centerOffsetX, opacity: 1, '--c-sweep': '0%' } as gsap.TweenVars,
            { '--c-sweep': '106%', duration: 0.78, ease: 'power2.inOut' } as gsap.TweenVars
          );
        } else {
          tl.fromTo(
            firstEl,
            { x: centerOffsetX, opacity: 1, clipPath: 'inset(0% 100% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.65, ease: 'power2.out' }
          );
        }

        tl.to(firstEl, {
          x: 0,
          duration: 0.62,
          ease: 'power3.inOut',
        });
      }

      if (restEls.length > 0) {
        const staggerStep = Math.min(0.05, 0.4 / Math.max(1, restEls.length));
        tl.to(
          restEls,
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: staggerStep,
            ease: 'power2.out',
          },
          '-=0.42'
        );
      }

      tl.to(
        metaRef.current,
        { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out' },
        '-=0.2'
      )
        .to(
          bladesWrapRef.current,
          { opacity: 1, y: 0, duration: 0.52, ease: 'power3.out' },
          '-=0.28'
        )
        .to(
          ctaRef.current,
          { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' },
          '-=0.28'
        );
    }, heroRef);

    return () => ctx.revert();
  }, [cleanWord, isCurvedFirstLetter]);

  const jumpToDesign = (code: string) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('select-showcase-shade', { detail: { code } })
      );
    }
    const el = document.getElementById('showcase');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[100svh] md:min-h-[100dvh] flex flex-col justify-between pt-20 sm:pt-24 pb-20 sm:pb-10 px-4 sm:px-8 lg:px-12 overflow-hidden border-b border-stone-200 dark:border-stone-800/80 bg-[#f6f8fa] dark:bg-[#0f1217]"
    >
      {/* ── SEAMLESS HORIZON ATMOSPHERIC GRADIENT (zero hard band/edges, synced with navbar theme color) ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Light mode: silky multi-stop pastel sky → gentle theme-color horizon → soft mist */}
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background: `
              linear-gradient(180deg,
                #eef3f6 0%,
                color-mix(in srgb, var(--color-amber-500, #ef4444) 4%, #f2f4f6) 18%,
                color-mix(in srgb, var(--color-amber-500, #ef4444) 11%, #f7f4f2) 34%,
                color-mix(in srgb, var(--color-amber-500, #ef4444) 18%, #faf5f3) 48%,
                color-mix(in srgb, var(--color-amber-400, #f87171) 14%, #f4f2f4) 62%,
                color-mix(in srgb, var(--color-amber-300, #fca5a5) 6%, #e7eef4) 78%,
                #d5e6f2 100%
              )
            `,
          }}
        />
        {/* Dark mode: smooth multi-stop twilight slate → soft wide theme-color horizon → calm deep slate */}
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            background: `
              linear-gradient(180deg,
                #121820 0%,
                color-mix(in srgb, var(--color-amber-500, #ef4444) 4%, #141820) 16%,
                color-mix(in srgb, var(--color-amber-500, #ef4444) 11%, #16161b) 32%,
                color-mix(in srgb, var(--color-amber-500, #ef4444) 20%, #171417) 48%,
                color-mix(in srgb, var(--color-amber-600, #dc2626) 14%, #15151a) 64%,
                color-mix(in srgb, var(--color-amber-700, #b91c1c) 6%, #12161d) 80%,
                #0e1319 100%
              )
            `,
          }}
        />
      </div>

      {/* Top Row: Full-width Breadcrumb */}
      <div className="relative z-10 w-full flex items-center justify-between gap-3">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-stone-600 dark:text-stone-300/85"
        >
          {breadcrumbItems.map((item, idx) => {
            const isLast = idx === breadcrumbItems.length - 1;
            return (
              <React.Fragment key={item.href}>
                {idx > 0 && <span className="text-stone-400 dark:text-stone-500">/</span>}
                {isLast ? (
                  <span className="text-amber-700 dark:text-amber-400 font-semibold">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-stone-950 dark:hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* Centerpiece: Wordmark + SEO H1 + Blades (tighter, balanced vertical spacing on phone) */}
      <div className="relative z-10 w-full my-auto py-4 sm:py-8 text-center flex flex-col items-center justify-center">
        <div
          ref={wordRowRef}
          aria-hidden="true"
          className={`w-full inline-flex items-center justify-center ${wordmarkSizeClass} font-black tracking-[-0.04em] leading-[0.98] text-stone-950 dark:text-white uppercase select-none mb-3 sm:mb-4 whitespace-nowrap py-1`}
        >
          <span
            ref={firstCharRef}
            className="inline-block will-change-transform"
            style={
              (isCurvedFirstLetter
                ? {
                    '--c-sweep': '0%',
                    WebkitMaskImage:
                      'conic-gradient(from 62deg at 55% 50%, transparent calc(100% - var(--c-sweep, 0%)), #000 calc(104% - var(--c-sweep, 0%)))',
                    maskImage:
                      'conic-gradient(from 62deg at 55% 50%, transparent calc(100% - var(--c-sweep, 0%)), #000 calc(104% - var(--c-sweep, 0%)))',
                  }
                : {
                    clipPath: 'inset(0% 100% 0% 0%)',
                  }) as React.CSSProperties
            }
          >
            {firstChar}
          </span>
          {restChars.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              ref={(el) => {
                restCharsRef.current[idx] = el;
              }}
              className="inline-block opacity-0 will-change-transform"
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>

        <div
          ref={metaRef}
          className="opacity-0 max-w-3xl mx-auto mb-8 sm:mb-10 text-[13px] sm:text-sm text-stone-700 dark:text-stone-200/90 leading-relaxed px-2"
        >
          <h1
            id="product-h1"
            className="inline text-[13px] sm:text-sm font-bold text-stone-950 dark:text-white"
          >
            {h1}
          </h1>{' '}
          <span id="product-lead">
            — {summaryText}{' '}
            <strong className="text-stone-950 dark:text-white font-bold">
              {highlightValue}
            </strong>
            .
          </span>
        </div>

        {/* 5 Blades: Overlapping Fan Deck on Phone, Staggered Grid on Tablet/Desktop */}
        <div
          ref={bladesWrapRef}
          className="opacity-0 w-full flex items-end justify-center md:grid md:grid-cols-5 md:gap-3.5 lg:gap-4"
        >
          {blades.slice(0, 5).map((blade, idx) => {
            const isSelected = activeBladeIdx === idx;
            return (
              <button
                key={`${blade.code}-${idx}`}
                type="button"
                onMouseEnter={() => setActiveBladeIdx(idx)}
                onClick={() => jumpToDesign(blade.code)}
                aria-label={`Inspect ${blade.code} ${blade.label} in showcase`}
                className={`group relative shrink-0 md:shrink md:w-full ${MOBILE_FAN_CLASSES[idx]} ${DESKTOP_BLADE_HEIGHTS[idx]} md:mx-0 md:z-auto rounded-2xl overflow-hidden border-2 md:border transition-all duration-300 cursor-pointer focus:outline-none shadow-lg md:shadow-md ${
                  isSelected
                    ? 'border-amber-500 shadow-[0_14px_34px_rgba(0,0,0,0.22)]'
                    : 'border-white/90 dark:border-stone-800 hover:border-amber-500/80'
                }`}
              >
                <Image
                  src={blade.image}
                  alt={blade.alt}
                  fill
                  priority={idx < 3}
                  sizes="(max-width: 768px) 34vw, 20vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/10 to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 text-left">
                  <span
                    className={`block text-[9px] sm:text-[10px] font-bold text-amber-400 tracking-wider uppercase truncate ${
                      idx === 0 || idx === 4 ? 'hidden md:block' : ''
                    }`}
                  >
                    {blade.code}
                  </span>
                  <span className="hidden md:block text-[11px] lg:text-xs font-semibold text-white truncate">
                    {blade.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Row: Stacked full-width buttons on phone, inline on desktop */}
      <div
        ref={ctaRef}
        className="opacity-0 relative z-10 w-full flex flex-col sm:flex-row items-center justify-between gap-3 pt-4"
      >
        <span className="hidden sm:inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-stone-700 dark:text-stone-300/85">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          {trustLine}
        </span>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          <a
            href="#showcase"
            className="w-full sm:w-auto px-6 py-3.5 sm:py-3 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>Explore {totalDesignsCount} Designs</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setQuoteOpen(true)}
            className="w-full sm:w-auto px-6 py-3.5 sm:py-3 rounded-full border border-stone-900/25 dark:border-white/25 bg-white/60 dark:bg-stone-900/60 backdrop-blur-sm text-stone-950 dark:text-white font-bold text-xs uppercase tracking-widest hover:border-amber-500 hover:text-amber-700 dark:hover:text-amber-400 transition-colors cursor-pointer whitespace-nowrap"
          >
            Get Quote
          </button>
        </div>
      </div>

      <GetQuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        activePanel={{ code: productCode, name: productName } as PanelProduct}
        seriesLabel={productName}
        source={`${productName} (hero)`}
      />
    </section>
  );
}
