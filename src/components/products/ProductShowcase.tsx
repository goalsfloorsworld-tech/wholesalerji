'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface ShowcaseItem {
  id: string;
  code: string;
  name: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  installedImage: string;
  installedAlt: string;
  priceText: string;
  mrpText?: string;
  discountPct?: number;
  priceNote?: string;
  badge?: string;
  description: string;
  specs: { label: string; value: string }[];
  swatchLabel: string;
}

export interface ShowcaseStyleConfig {
  mainHeightClass: string;
  insetPositionClass: string;
  insetFitClass: string;
  insetBgClass: string;
  swatchFitClass: string;
  swatchBgClass: string;
  insetLabel: string;
}

export default function ProductShowcase({
  items,
  styleConfig,
  sectionId = 'showcase',
  seriesLabel,
}: {
  items: ShowcaseItem[];
  styleConfig: ShowcaseStyleConfig;
  sectionId?: string;
  seriesLabel: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState<{ url: string; alt: string } | null>(null);
  const [isInViewport, setIsInViewport] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const swatchContainerRef = useRef<HTMLDivElement>(null);
  const autoTimerRef = useRef<NodeJS.Timeout | null>(null);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const scrollSwatchToCenter = useCallback((index: number, behavior: ScrollBehavior = 'smooth') => {
    const container = swatchContainerRef.current;
    if (!container) return;
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 640;
    const itemWidth = isDesktop ? 64 : 56;
    container.scrollTo({
      left: index * itemWidth,
      behavior,
    });
  }, []);

  const changeShade = useCallback(
    (targetIndex: number) => {
      const safe = ((targetIndex % items.length) + items.length) % items.length;
      setActiveIndex(safe);
      scrollSwatchToCenter(safe, 'smooth');
    },
    [items.length, scrollSwatchToCenter]
  );

  // Listen for blade click / trending card click events
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ code?: string }>).detail;
      if (!detail?.code) return;
      const idx = items.findIndex(
        (item) =>
          item.code.toLowerCase() === detail.code!.toLowerCase() ||
          item.id.toLowerCase() === detail.code!.toLowerCase()
      );
      if (idx >= 0) changeShade(idx);
    };
    window.addEventListener('select-showcase-shade', handler);
    return () => window.removeEventListener('select-showcase-shade', handler);
  }, [items, changeShade]);

  // Auto-advance only when visible in viewport and no lightbox open
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInViewport(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const resetTimer = useCallback(() => {
    if (autoTimerRef.current) {
      clearInterval(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    if (!isInViewport || zoomed || items.length <= 1) return;
    autoTimerRef.current = setInterval(() => {
      changeShade(activeIndexRef.current + 1);
    }, 5000);
  }, [isInViewport, zoomed, items.length, changeShade]);

  useEffect(() => {
    resetTimer();
    return () => {
      if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    };
  }, [resetTimer]);

  const handleSelect = (idx: number) => {
    changeShade(idx);
    resetTimer();
  };

  useEffect(() => {
    scrollSwatchToCenter(0, 'auto');
  }, [scrollSwatchToCenter]);

  if (items.length === 0) return null;
  const active = items[activeIndex] || items[0];

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      aria-label={`${seriesLabel} Interactive Design Showcase`}
      className="w-full px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800/80 scroll-mt-16"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
        {/* ── LEFT COLUMN: Room Visual + Close-Up Inset + Fisheye Swatch Dock ── */}
        <div className="lg:col-span-7 flex flex-col min-w-0">
          <div className={`relative w-full rounded-3xl overflow-visible group ${styleConfig.mainHeightClass}`}>
            {/* Main Room / Installed Visual */}
            <div
              onClick={() => setZoomed({ url: active.installedImage, alt: active.installedAlt })}
              className="relative w-full h-full rounded-3xl overflow-hidden bg-stone-200 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 cursor-zoom-in"
            >
              <Image
                key={`room-${active.id}`}
                src={active.installedImage}
                alt={active.installedAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/25 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-44 sm:right-52 pointer-events-none">
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90 truncate">
                  In-Situ Architectural Scale · {active.name}
                </p>
              </div>
            </div>

            {/* Floating Close-Up Slab / Texture Inset (per-product position & dimensions) */}
            <div
              className={`absolute z-20 right-3 sm:right-4 rounded-2xl overflow-hidden border border-white/60 dark:border-amber-400/50 shadow-xl bg-white/92 dark:bg-stone-950/92 backdrop-blur-md p-1.5 flex flex-col justify-between transition-transform duration-300 hover:scale-[1.02] ${styleConfig.insetPositionClass}`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomed({ url: active.imageUrl, alt: active.imageAlt });
                }}
                aria-label={`Zoom ${styleConfig.insetLabel} for ${active.code}`}
                className={`relative w-full flex-1 rounded-xl overflow-hidden min-h-0 cursor-zoom-in ${styleConfig.insetBgClass}`}
              >
                <Image
                  key={`slab-${active.id}`}
                  src={active.imageUrl}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 640px) 145px, 180px"
                  className={styleConfig.insetFitClass}
                />
              </button>
              <div className="text-center py-1.5 px-1 flex-shrink-0">
                <span className="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400 tracking-wider block">
                  {styleConfig.insetLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Swatch Header + Prev/Next Controls */}
          <div className="w-full flex items-center justify-between gap-4 mt-5 px-1">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-stone-500 dark:text-stone-400 tabular-nums">
              {activeIndex + 1} / {items.length} Shades{' '}
              <span className="ml-2 text-amber-600 dark:text-amber-400">{active.code}</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSelect(activeIndex - 1)}
                aria-label="Previous shade"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-stone-300 dark:border-stone-700 hover:bg-amber-500 hover:border-amber-500 hover:text-stone-950 text-stone-700 dark:text-stone-300 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSelect(activeIndex + 1)}
                aria-label="Next shade"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-stone-300 dark:border-stone-700 hover:bg-amber-500 hover:border-amber-500 hover:text-stone-950 text-stone-700 dark:text-stone-300 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Circular Fisheye Swatch Dock */}
          <div
            ref={swatchContainerRef}
            onMouseEnter={() => {
              if (autoTimerRef.current) clearInterval(autoTimerRef.current);
            }}
            onMouseLeave={resetTimer}
            role="tablist"
            aria-label={`${seriesLabel} shade selector`}
            className="w-full relative flex items-center overflow-x-auto no-scrollbar py-5 select-none"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            }}
          >
            <div className="flex-shrink-0 w-[calc(50%-28px)] sm:w-[calc(50%-32px)]" />
            {items.map((item, idx) => {
              const distance = Math.abs(idx - activeIndex);
              const isActive = distance === 0;
              const scale = isActive ? 1.22 : distance === 1 ? 0.92 : distance === 2 ? 0.78 : 0.68;
              const opacity = isActive ? 1 : distance === 1 ? 0.85 : distance === 2 ? 0.62 : 0.42;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Select ${item.code} ${item.name}`}
                  onClick={() => handleSelect(idx)}
                  style={{
                    transform: `scale(${scale})`,
                    opacity,
                    transition:
                      'transform 0.35s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease',
                  }}
                  className="w-14 sm:w-16 flex-shrink-0 flex flex-col items-center justify-center cursor-pointer focus:outline-none origin-center group"
                >
                  <span
                    className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden transition-all duration-300 ${styleConfig.swatchBgClass} ${
                      isActive
                        ? 'ring-2 ring-amber-500 ring-offset-2 ring-offset-stone-50 dark:ring-offset-stone-950 border-2 border-white dark:border-stone-900 shadow-[0_0_20px_rgba(239,68,68,0.45)]'
                        : 'border border-stone-300 dark:border-stone-700 group-hover:border-amber-400'
                    }`}
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fill
                      loading="lazy"
                      sizes="48px"
                      className={styleConfig.swatchFitClass}
                    />
                  </span>
                  <span
                    className={`mt-1.5 text-[10px] font-bold truncate max-w-full text-center ${
                      isActive
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-stone-500 dark:text-stone-400'
                    }`}
                  >
                    {item.swatchLabel}
                  </span>
                </button>
              );
            })}
            <div className="flex-shrink-0 w-[calc(50%-28px)] sm:w-[calc(50%-32px)]" />
          </div>
        </div>

        {/* ── RIGHT COLUMN: Active Shade Details + Hairline Specs + VIEW IN DETAIL ── */}
        <div className="lg:col-span-5 flex flex-col min-w-0 pt-1">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-[1.15] text-stone-900 dark:text-white">
            {active.name}
          </h2>

          <div className="mt-4 pb-5 border-b border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-3xl sm:text-4xl font-black text-stone-900 dark:text-white tracking-tight tabular-nums">
                {active.priceText}
              </span>
              {active.mrpText && (
                <span className="text-lg sm:text-xl line-through text-stone-400 dark:text-stone-500 tabular-nums">
                  {active.mrpText}
                </span>
              )}
              {active.discountPct && active.discountPct > 0 && (
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-400 border border-emerald-300/70 dark:border-emerald-800">
                  {active.discountPct}% OFF
                </span>
              )}
              {active.badge && (
                <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/70 dark:border-amber-800/80">
                  {active.badge}
                </span>
              )}
            </div>
            {active.priceNote && (
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-2 font-medium">
                {active.priceNote}
              </p>
            )}
          </div>

          <p className="mt-5 text-sm sm:text-[15px] text-stone-600 dark:text-stone-300 leading-relaxed">
            {active.description}
          </p>

          <dl className="mt-6 border-t border-stone-200 dark:border-stone-800">
            {active.specs.slice(0, 6).map((spec) => (
              <div
                key={spec.label}
                className="flex justify-between gap-6 py-2.5 border-b border-stone-200 dark:border-stone-800 text-[13.5px]"
              >
                <dt className="text-stone-500 dark:text-stone-400 shrink-0">{spec.label}</dt>
                <dd className="font-semibold text-right min-w-0 text-stone-900 dark:text-stone-100">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href={active.href}
            className="mt-7 w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs sm:text-sm font-black uppercase tracking-[0.14em] hover:bg-amber-500 hover:text-stone-950 dark:hover:bg-amber-500 dark:hover:text-stone-950 transition-colors"
          >
            <span>View in Detail</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.alt}
          onClick={() => setZoomed(null)}
          className="fixed inset-0 z-[100] bg-stone-950/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setZoomed(null)}
            aria-label="Close image preview"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl aspect-[4/3]"
          >
            <Image
              src={zoomed.url}
              alt={zoomed.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <p className="absolute bottom-5 left-4 right-4 text-center text-xs sm:text-sm text-stone-300 max-w-3xl mx-auto">
            {zoomed.alt}
          </p>
        </div>
      )}
    </section>
  );
}
