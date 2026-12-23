'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { PanelProduct } from '@/data/types';
import {
  VERSASHEET_WALL_PANELS,
  VERSASHEET_ROOM_SCENES,
  VERSASHEET_LAYERS,
  VERSASHEET_FAQS,
  VERSASHEET_SISTER_COLLECTIONS,
} from '@/data/versasheetData';
import { toBrandedImageUrl } from '@/lib/imageUtils';
import ProductShowcase from '@/components/ProductShowcase';
import FAQ from '@/components/FAQ';
import GetQuoteModal from '@/components/GetQuoteModal';
import QuickInquiryModal from '@/components/QuickInquiryModal';
import { ArrowDown, ArrowRight, Check, Layers, Maximize2, ShieldCheck, X } from 'lucide-react';

interface VersasheetSeriesTemplateProps {
  allShades?: PanelProduct[];
}

const HERO_CURATED_BLADES = [
  { code: 'VS-501', label: 'Timber Veneer', room: 'living room TV unit feature wall', image: '/images/dcezlxt8r/f_auto,q_auto/VS-501-Installed.jpg' },
  { code: 'VS-531-AB', label: 'AB Bookmatch', room: 'living room marble console backdrop', image: '/images/dcezlxt8r/f_auto,q_auto/VS-531-AB-Installed.jpg' },
  { code: 'VS-301', label: 'Stone & Marble', room: 'contemporary living room sofa wall', image: '/images/dcezlxt8r/f_auto,q_auto/VS-301-Installed.jpg' },
  { code: 'VS-601', label: 'Brushed Metal', room: 'minimalist corner sofa wall', image: '/images/dcezlxt8r/f_auto,q_auto/VS-601-Installed.jpg' },
  { code: 'VS-902', label: 'Signature Luxury', room: 'corporate conference boardroom wall', image: '/images/dcezlxt8r/f_auto,q_auto/VS-902-Installed.jpg' },
];

const COMPARISON_ROWS = [
  {
    feature: 'Substrate Required',
    versasheet: 'Direct on wall, ceiling or tiles (Zero Plywood)',
    plywood: 'Requires 12–18mm plywood + framing',
    veneer: 'Needs plywood backing + polishing',
  },
  {
    feature: 'Curved Walls & Pillars',
    versasheet: 'Bends smoothly via PVC Mantle fusion layer',
    plywood: 'Needs flexi-ply & skilled joinery',
    veneer: 'Prone to cracking on tight radii',
  },
  {
    feature: 'Moisture & Washroom Tiles',
    versasheet: '100% Waterproof & Termite-Proof CPC core',
    plywood: 'Swells in dampness & leaks',
    veneer: 'Stains and delaminates in humidity',
  },
  {
    feature: 'Installation Speed',
    versasheet: 'Full 38.75 sq.ft sheet bonds rapidly with VERSAglue',
    plywood: '4–6 days carpentry + sanding',
    veneer: '5–8 days + multi-coat PU polish',
  },
  {
    feature: 'Fire & Emission Safety',
    versasheet: 'Class B1 Flame Retardant · E0 Emission',
    plywood: 'Standard flammable wood',
    veneer: 'VOC solvent odors during polish',
  },
  {
    feature: 'Structural Warranty',
    versasheet: '25-Year Structural & Moisture Warranty',
    plywood: '5–10 Years',
    veneer: 'None against dampness',
  },
];

const APPLICATION_ZONES = [
  {
    tag: '01 · ZERO DEMOLITION',
    title: 'Direct Over Washroom & Kitchen Tiles',
    desc: 'Paste 5mm Versasheet directly over damp ceramic tiles or plastered walls with VERSAglue. Waterproof CPC core creates zero-grout modern wet areas in hours.',
    image: '/images/dcezlxt8r/f_auto,q_auto/VS-571-Installed.jpg',
    code: 'VS-571',
    roomAlt: 'Versasheet VS-571 5mm waterproof CPC wall panel installed in modern bathroom bathtub wet-area wall — WholesalerJi India',
  },
  {
    tag: '02 · FLEXIBLE GEOMETRY',
    title: 'Bends Cleanly Around Pillars & Arches',
    desc: 'The flexible PVC Mantle & Calcium Polymer Composite core wraps round concrete columns, curved hotel receptions, and arched alcoves without cracking.',
    image: '/images/dcezlxt8r/f_auto,q_auto/VS-602-Installed.jpg',
    code: 'VS-602',
    roomAlt: 'Versasheet VS-602 warm champagne 5mm bendable CPC wall panel in bedroom interior — WholesalerJi India',
  },
  {
    tag: '03 · BOOKMATCH CONTINUITY',
    title: 'AB Bookmatch Double-Height Feature Walls',
    desc: 'Paired A + B patterned 4 × 9.75 ft sheets flow continuously across wide living rooms, corporate lobbies, and hotel headboards.',
    image: '/images/dcezlxt8r/f_auto,q_auto/VS-532-AB-Installed.jpg',
    code: 'VS-532-AB',
    roomAlt: 'Versasheet VS-532-AB Calacatta grey bookmatch 5mm CPC wall panel in luxury reception lobby — WholesalerJi India',
  },
  {
    tag: '04 · WARDROBES & CEILINGS',
    title: 'Lightweight 14 kg Overhead & Shutter Cladding',
    desc: 'At roughly 14 kg per 38.75 sq.ft sheet, Versasheet installs cleanly on false ceilings, sliding wardrobes, and commercial partitions.',
    image: '/images/dcezlxt8r/f_auto,q_auto/VS-903-Installed.jpg',
    code: 'VS-903',
    roomAlt: 'Versasheet VS-903 fluted reed 5mm CPC wall panel installed in executive office cabin — WholesalerJi India',
  },
];

const LAYER_SHOWCASE_IMAGES = [
  '/images/dcezlxt8r/f_auto,q_auto/VS-501-Installed.jpg',
  '/images/dcezlxt8r/f_auto,q_auto/VS-601-Installed.jpg',
  '/images/dcezlxt8r/f_auto,q_auto/VS-301-Installed.jpg',
  '/images/dcezlxt8r/f_auto,q_auto/VS-531-AB-Installed.jpg',
];

const TITLE_LETTERS = 'VERSASHEET'.split('');

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : React.useEffect;

export default function VersasheetSeriesTemplate({
  allShades = VERSASHEET_WALL_PANELS,
}: VersasheetSeriesTemplateProps) {
  const shades = allShades.length > 0 ? allShades : VERSASHEET_WALL_PANELS;

  const [selectedPanel, setSelectedPanel] = useState<PanelProduct>(
    shades.find((s) => s.code === 'VS-501') || shades[0]
  );
  const [activeLayerIdx, setActiveLayerIdx] = useState<number>(0);
  const [activeBladeIdx, setActiveBladeIdx] = useState<number>(0);
  const [visibleInstalledCount, setVisibleInstalledCount] = useState<number>(8);
  const [wallSqFt, setWallSqFt] = useState<number>(200);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<{ url: string; alt: string } | null>(null);

  const heroRef = useRef<HTMLElement | null>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const metaRef = useRef<HTMLDivElement | null>(null);
  const bladesRef = useRef<(HTMLButtonElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  // Calculator outputs
  const safeSqFt = Math.max(39, Number.isFinite(wallSqFt) ? wallSqFt : 200);
  const sheetsNeeded = Math.max(1, Math.ceil(safeSqFt / 38.75));
  const coveredArea = (sheetsNeeded * 38.75).toFixed(1);
  const totalWeightKg = sheetsNeeded * 14;
  const estWholesaleCost = sheetsNeeded * 4650;

  // Flicker-free entrance: elements begin hidden in initial markup (opacity-0) and animate smoothly on mount
  useIsomorphicLayoutEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const letterEls = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
      const bladeEls = bladesRef.current.filter(Boolean) as HTMLButtonElement[];

      if (prefersReducedMotion) {
        gsap.set([...letterEls, metaRef.current, ctaRef.current, ...bladeEls], {
          opacity: 1,
          yPercent: 0,
          y: 0,
          scale: 1,
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        letterEls,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.035,
        }
      )
        .fromTo(
          metaRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.4'
        )
        .fromTo(
          bladeEls,
          { opacity: 0, y: 26, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            stagger: 0.06,
          },
          '-=0.35'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45 },
          '-=0.35'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const jumpToShade = (code: string) => {
    const target = shades.find((s) => s.code.toLowerCase() === code.toLowerCase());
    if (target) setSelectedPanel(target);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('select-showcase-shade', { detail: { code } }));
    }
    const el = document.getElementById('showcase');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const visibleInstalledShades = shades.slice(0, visibleInstalledCount);
  const hasMoreInstalled = visibleInstalledCount < shades.length;

  return (
    <div className="w-full bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors selection:bg-amber-500 selection:text-stone-950 overflow-x-hidden">
      {/* ───────────────────────────────────────────────────────────── */}
      {/* SECTION 1: ULTRA-CLEAN ARCHITECTURAL REVEAL HERO (FULL WIDTH) */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative w-full min-h-[100dvh] flex flex-col justify-between bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800/80 pt-20 sm:pt-24 pb-8 sm:pb-10 px-4 sm:px-8 lg:px-12 overflow-hidden"
      >
        {/* Subtle Ambient Accent Glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div
            className="absolute -top-28 left-1/2 -translate-x-1/2 w-[75vw] max-w-[960px] h-64 rounded-full blur-[120px] opacity-20 dark:opacity-15"
            style={{
              background:
                'radial-gradient(ellipse at center, var(--color-amber-500, #F5AB40) 0%, transparent 72%)',
            }}
          />
        </div>

        {/* Clean Top Breadcrumb aligned edge-to-edge with Navbar */}
        <nav
          aria-label="Breadcrumb"
          className="relative z-10 w-full flex items-center gap-2 text-[11px] font-mono tracking-wider text-stone-500 dark:text-stone-400"
        >
          <Link href="/" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
            Home
          </Link>
          <span className="opacity-40">/</span>
          <Link href="/wall-panels" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
            Wall Panels
          </Link>
          <span className="opacity-40">/</span>
          <span className="text-amber-600 dark:text-amber-400 font-bold">Versasheet</span>
        </nav>

        {/* Center Editorial Title Reveal + SEO H1 + Stretched Architectural Image Blades */}
        <div className="relative z-10 w-full my-auto py-8 sm:py-10 flex flex-col items-center text-center">
          {/* Clean Masked Letter Reveal — opacity-0 prevents SSR flash without CSS translate conflicts */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center flex-nowrap select-none mb-4"
          >
            {TITLE_LETTERS.map((char, idx) => (
              <span key={idx} className="inline-block overflow-hidden py-1">
                <span
                  ref={(el) => {
                    lettersRef.current[idx] = el;
                  }}
                  className="opacity-0 inline-block text-[clamp(2.65rem,11vw,10rem)] font-black tracking-[-0.045em] leading-[0.9] text-stone-950 dark:text-white will-change-transform"
                >
                  {char}
                </span>
              </span>
            ))}
          </div>

          {/* Primary SEO H1 — clean compact typography right below VERSASHEET */}
          <h1
            ref={metaRef}
            className="opacity-0 max-w-4xl mx-auto mb-8 sm:mb-10 text-xs sm:text-sm text-stone-600 dark:text-stone-300 font-medium tracking-wide leading-relaxed will-change-transform"
          >
            <strong className="text-stone-950 dark:text-white font-bold">
              Versasheet 5mm Multilayer Laminated CPC Wall Panels India
            </strong>{' '}
            — 66 direct-to-wall bendable 4×9.75 ft (38.75 sq.ft) sheets at wholesale price{' '}
            <strong className="text-stone-950 dark:text-white font-bold">₹120/sq.ft</strong>.
          </h1>

          {/* Edge-to-Edge Curated Architectural Image Blades */}
          <div className="w-full grid grid-cols-5 gap-2 sm:gap-4 items-end">
            {HERO_CURATED_BLADES.map((blade, idx) => {
              const isSelected = activeBladeIdx === idx;
              const heightClasses = [
                'h-28 sm:h-48 lg:h-60',
                'h-36 sm:h-56 lg:h-72',
                'h-40 sm:h-64 lg:h-80',
                'h-36 sm:h-56 lg:h-72',
                'h-28 sm:h-48 lg:h-60',
              ][idx];

              return (
                <button
                  key={blade.code}
                  ref={(el) => {
                    bladesRef.current[idx] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setActiveBladeIdx(idx)}
                  onClick={() => jumpToShade(blade.code)}
                  aria-label={`Inspect ${blade.code} ${blade.label} in showcase`}
                  className={`opacity-0 group relative w-full ${heightClasses} rounded-xl sm:rounded-2xl overflow-hidden border transition-colors duration-300 cursor-pointer focus:outline-none will-change-transform ${
                    isSelected
                      ? 'border-amber-500 shadow-[0_12px_36px_rgba(245,158,11,0.18)]'
                      : 'border-stone-200 dark:border-stone-800 hover:border-amber-500/60'
                  }`}
                >
                  <Image
                    src={toBrandedImageUrl(blade.image)}
                    alt={`Versasheet ${blade.code} ${blade.label} 5mm waterproof CPC wall panel in ${blade.room} — WholesalerJi India`}
                    fill
                    priority={idx < 3}
                    sizes="(max-width: 640px) 20vw, 24vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute bottom-2 left-2 right-2 text-left">
                    <span className="block text-[9px] sm:text-[10px] font-mono font-bold text-amber-400 tracking-wider">
                      {blade.code}
                    </span>
                    <span className="hidden sm:block text-[11px] font-semibold text-white truncate">
                      {blade.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Bottom Scroll & Inquiry Row aligned full-width */}
        <div
          ref={ctaRef}
          className="opacity-0 relative z-10 w-full flex flex-wrap items-center justify-center sm:justify-between gap-4 pt-2 will-change-transform"
        >
          <span className="hidden sm:inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Direct Mill Supply · Gurugram Depot
          </span>

          <div className="flex items-center gap-3">
            <a
              href="#showcase"
              className="px-6 py-3 rounded-full bg-stone-900 dark:bg-white text-white dark:text-stone-950 font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity inline-flex items-center gap-2"
            >
              <span>Explore 66 Designs</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setIsInquiryModalOpen(true)}
              className="px-6 py-3 rounded-full border border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-stone-900/80 text-stone-900 dark:text-white font-bold text-xs uppercase tracking-widest hover:border-amber-500 transition-colors cursor-pointer"
            >
              Get Wholesale Rate
            </button>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* SECTION 2: REUSED UNIVERSAL PRODUCT SHOWCASE (FULL WIDTH)     */}
      {/* ───────────────────────────────────────────────────────────── */}
      <ProductShowcase
        series="versasheet"
        allShades={shades}
        roomScenes={VERSASHEET_ROOM_SCENES}
        initialShadeId={selectedPanel.code}
        sectionId="showcase"
        fullWidth={true}
        onShadeChange={(panel) => setSelectedPanel(panel)}
      />

      {/* ───────────────────────────────────────────────────────────── */}
      {/* SECTION 3: INSTALLED ROOM GALLERY (8 CARDS + LOAD MORE)       */}
      {/* Placed directly above Direct-to-Wall Versatility; uses exact  */}
      {/* same installedImage URLs as Showcase so browser caches once.  */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="w-full py-10 px-4 sm:px-8 lg:px-12 bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800">
        <div className="w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-amber-600 dark:text-amber-400 font-bold mb-2">
                Installed Project Gallery · {shades.length} Finishes
              </p>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white">
                Installed Architectural Surfaces
              </h2>
            </div>
            <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
              Showing {visibleInstalledShades.length} of {shades.length} finishes
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {visibleInstalledShades.map((panel) => {
              const installedUrl = toBrandedImageUrl(panel.installedImage || panel.imageUrl);
              return (
                <Link
                  key={panel.id}
                  href={`/wall-panels/versasheet/design/${panel.id}`}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-200 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/70 transition-all shadow-sm hover:shadow-xl block"
                >
                  <Image
                    src={installedUrl}
                    alt={panel.installedImageAlt || `${panel.name} installed interior finish`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                    <div className="min-w-0">
                      <span className="inline-block px-2 py-0.5 rounded bg-stone-950/80 text-amber-400 text-[10px] font-mono font-bold tracking-wider mb-1">
                        {panel.code}
                      </span>
                      <p className="text-xs sm:text-sm font-bold truncate">
                        {panel.colorName}
                      </p>
                    </div>
                    <span className="text-[11px] font-mono text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      Specs →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {hasMoreInstalled && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleInstalledCount((prev) => Math.min(shades.length, prev + 8))}
                className="px-7 py-3 rounded-full border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 hover:border-amber-500 text-stone-900 dark:text-white font-bold text-xs uppercase tracking-widest transition-all cursor-pointer shadow-sm hover:shadow"
              >
                Load More Installed Designs ({shades.length - visibleInstalledCount} Remaining)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* SECTION 4: DIRECT-TO-WALL VERSATILITY                         */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="w-full py-10 px-4 sm:px-8 lg:px-12 bg-white dark:bg-stone-900/25 border-b border-stone-200 dark:border-stone-800">
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-amber-600 dark:text-amber-400 font-bold mb-2">
                Direct-to-Wall Versatility
              </p>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white">
                Where Versasheet Replaces Traditional Carpentry
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsInquiryModalOpen(true)}
              className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
            >
              <span>Request VERSAglue + Trims Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPLICATION_ZONES.map((zone) => (
              <div
                key={zone.code}
                className="group rounded-3xl overflow-hidden bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/60 transition-all flex flex-col"
              >
                <div
                  onClick={() => jumpToShade(zone.code)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 dark:bg-stone-800 cursor-pointer"
                >
                  <Image
                    src={toBrandedImageUrl(zone.image)}
                    alt={zone.roomAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-stone-950/80 text-amber-400 text-[10px] font-mono font-bold">
                    {zone.code}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="block text-[10px] font-mono font-bold tracking-widest text-amber-600 dark:text-amber-400 mb-1.5">
                      {zone.tag}
                    </span>
                    <h3 className="text-base font-bold text-stone-900 dark:text-white mb-2">
                      {zone.title}
                    </h3>
                    <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                      {zone.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* SECTION 5: 4-LAYER CPC FUSION ANATOMY (FULL WIDTH)            */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="w-full py-10 px-4 sm:px-8 lg:px-12 bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800">
        <div className="w-full">
          <div className="w-full mb-8">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white">
              Engineered 5mm Calcium Polymer Composite
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive Layer List */}
            <div className="lg:col-span-6 space-y-3">
              {VERSASHEET_LAYERS.map((layer, idx) => {
                const isActive = activeLayerIdx === idx;
                return (
                  <button
                    key={layer.step}
                    type="button"
                    onClick={() => setActiveLayerIdx(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-stone-900 dark:bg-stone-900 text-white border-amber-500 shadow-lg'
                        : 'bg-white dark:bg-stone-950/60 text-stone-900 dark:text-stone-100 border-stone-200 dark:border-stone-800 hover:border-amber-500/50'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`text-xs font-mono font-black px-2.5 py-1 rounded-md shrink-0 ${
                          isActive
                            ? 'bg-amber-500 text-stone-950'
                            : 'bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
                        }`}
                      >
                        {layer.step}
                      </span>
                      <div>
                        <h3
                          className={`text-base sm:text-lg font-bold mb-1 ${
                            isActive ? 'text-white' : 'text-stone-900 dark:text-white'
                          }`}
                        >
                          {layer.name}
                        </h3>
                        <p
                          className={`text-xs sm:text-sm leading-relaxed mb-2 ${
                            isActive ? 'text-stone-300' : 'text-stone-600 dark:text-stone-400'
                          }`}
                        >
                          {layer.role}
                        </p>
                        <span className="text-[11px] font-mono text-amber-500 font-semibold">
                          {layer.detail}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Visual + Key Performance Pills (Image changes per layer button) */}
            <div className="lg:col-span-6 space-y-5">
              {(() => {
                const layerImageUrl = toBrandedImageUrl(
                  LAYER_SHOWCASE_IMAGES[activeLayerIdx] ||
                    selectedPanel.installedImage ||
                    VERSASHEET_ROOM_SCENES[0]
                );
                const activeLayer = VERSASHEET_LAYERS[activeLayerIdx];
                return (
                  <div
                    onClick={() =>
                      setZoomedImage({
                        url: layerImageUrl,
                        alt: `${activeLayer.name} — Versasheet 5mm multilayer CPC architecture`,
                      })
                    }
                    className="group relative aspect-[16/11] w-full rounded-3xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 cursor-zoom-in shadow-md"
                  >
                    <Image
                      key={`layer-img-${activeLayerIdx}`}
                      src={layerImageUrl}
                      alt={`${activeLayer.name} — Versasheet 5mm CPC wall application`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4 p-2 rounded-full bg-black/55 text-white backdrop-blur-md opacity-80 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block mb-1">
                        Layer {activeLayer.step} · Structural Performance
                      </span>
                      <p className="text-base sm:text-lg font-bold">
                        {activeLayer.name}
                      </p>
                    </div>
                  </div>
                );
              })()}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Dimensions', value: '2950 × 1220 mm' },
                  { label: 'Sheet Area', value: '38.75 sq.ft' },
                  { label: 'Density', value: '700 kg/m³' },
                  { label: 'Warranty', value: '25 Years' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800"
                  >
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                      {stat.label}
                    </span>
                    <span className="text-sm font-black text-stone-900 dark:text-white">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* SECTION 6: SHEET ESTIMATOR + MATERIAL COMPARISON TABLE        */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="w-full py-10 px-4 sm:px-8 lg:px-12 bg-white dark:bg-stone-900/30 border-b border-stone-200 dark:border-stone-800">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Sheet Area & Estimate Calculator */}
          <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 text-[11px] font-mono uppercase tracking-widest font-bold mb-2">
              <Layers className="w-4 h-4" />
              <span>Project Sheet Calculator</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white mb-2">
              Estimate Sheets & Cost
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mb-6">
              Each sheet covers <strong className="text-stone-900 dark:text-white">38.75 sq.ft</strong> (9.75 × 4 ft). Wholesale benchmark: ₹120/sq.ft (Range ₹110–₹160/sq.ft).
            </p>

            <label className="block mb-5">
              <span className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 block mb-2">
                Wall / Ceiling Area (sq.ft)
              </span>
              <input
                type="number"
                min={39}
                step={10}
                value={wallSqFt}
                onChange={(e) => setWallSqFt(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-white font-mono font-bold text-lg focus:outline-none focus:border-amber-500"
              />
            </label>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="p-3.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                <span className="block text-[10px] font-mono text-stone-500 uppercase">Sheets</span>
                <span className="text-xl font-black text-amber-600 dark:text-amber-400">
                  {sheetsNeeded}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                <span className="block text-[10px] font-mono text-stone-500 uppercase">Coverage</span>
                <span className="text-lg font-black text-stone-900 dark:text-white">
                  {coveredArea} <span className="text-[11px] font-normal">sq.ft</span>
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                <span className="block text-[10px] font-mono text-stone-500 uppercase">Total Wt</span>
                <span className="text-lg font-black text-stone-900 dark:text-white">
                  ~{totalWeightKg} <span className="text-[11px] font-normal">kg</span>
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-stone-900 dark:bg-stone-900 text-white flex items-center justify-between gap-4 mb-5">
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-400">
                  Est. Wholesale Material Value
                </span>
                <span className="text-2xl font-black text-amber-400">
                  ₹{estWholesaleCost.toLocaleString('en-IN')}
                </span>
                <span className="block text-[11px] text-stone-400">
                  + GST & freight · Mixed shades allowed
                </span>
              </div>
              <ShieldCheck className="w-8 h-8 text-amber-400 shrink-0" />
            </div>

            <button
              type="button"
              onClick={() => setQuoteModalOpen(true)}
              className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 font-black text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              Lock Rate for {sheetsNeeded} Sheets
            </button>
          </div>

          {/* Comparison Table */}
          <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950">
            <div className="p-6 sm:p-8 border-b border-stone-200 dark:border-stone-800">
              <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-amber-600 dark:text-amber-400 font-bold mb-1">
                Technical Benchmark
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white">
                Versasheet 5mm vs Plywood + Laminate & Veneer
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm min-w-[560px]">
                <thead className="bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300">
                  <tr>
                    <th className="px-5 py-3.5 font-bold">Parameter</th>
                    <th className="px-5 py-3.5 font-black text-amber-600 dark:text-amber-400">
                      Versasheet 5mm CPC
                    </th>
                    <th className="px-5 py-3.5 font-semibold">Plywood + Lam</th>
                    <th className="px-5 py-3.5 font-semibold">Natural Veneer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-white/60 dark:hover:bg-stone-900/50">
                      <td className="px-5 py-3.5 font-bold text-stone-900 dark:text-white">
                        {row.feature}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-stone-900 dark:text-stone-100">
                        <span className="inline-flex items-start gap-1.5">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{row.versasheet}</span>
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-stone-600 dark:text-stone-400">
                        {row.plywood}
                      </td>
                      <td className="px-5 py-3.5 text-stone-600 dark:text-stone-400">
                        {row.veneer}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* SECTION 7: REUSED FAQ COMPONENT (CENTERED READING WIDTH)      */}
      {/* ───────────────────────────────────────────────────────────── */}
      <FAQ
        title="Questions"
        subtitle="Specifications & Wholesale"
        description=""
        items={VERSASHEET_FAQS}
        align="center"
        className="w-full py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
        titleClassName="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white"
      />

      {/* ───────────────────────────────────────────────────────────── */}
      {/* SECTION 8: COMPLEMENTARY COLLECTIONS & INTERNAL SEO LINKS     */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="w-full px-4 sm:px-8 lg:px-12 py-10 bg-white dark:bg-stone-900/40 border-t border-stone-200 dark:border-stone-800">
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-amber-600 dark:text-amber-400 font-bold mb-2">
                Related Wall Panel Collections
              </p>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white">
                Complete Your Specification
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/wall-panel-supplier-india"
                className="text-xs font-mono font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 hover:text-amber-500 flex items-center gap-1"
              >
                <span>Dealer & Bulk Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/wall-panels"
                className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>All Wall Panels</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERSASHEET_SISTER_COLLECTIONS.map((sister) => (
              <Link
                key={sister.id}
                href={sister.href}
                className="group rounded-3xl overflow-hidden bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/50 transition-all duration-300 flex flex-col shadow-sm hover:shadow-xl"
              >
                <div className="relative w-full h-56 bg-stone-200 dark:bg-stone-950 overflow-hidden">
                  <Image
                    src={toBrandedImageUrl(sister.image)}
                    alt={`${sister.name} architectural wall panel collection`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-stone-950/80 backdrop-blur-md text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider border border-amber-500/20">
                    {sister.badge}
                  </div>
                </div>
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-lg font-bold text-stone-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors mb-1">
                      {sister.name}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mb-4">
                      {sister.tagline}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-stone-400 block uppercase">
                        Wholesale Rate
                      </span>
                      <span className="text-sm font-bold text-stone-900 dark:text-white">
                        {sister.price}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>View Series</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* SEO Internal Linking Strip */}
          <div className="mt-10 pt-8 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
            <p className="max-w-3xl leading-relaxed">
              Direct mill dispatch from <strong className="text-stone-800 dark:text-stone-200">Nathupur, Gurugram (Haryana 122002)</strong> across Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Jaipur & Pan-India with GST billing and mixed-shade consignments.
            </p>
            <div className="flex flex-wrap gap-3 font-mono font-semibold">
              <Link href="/wall-panels/primo" className="hover:text-amber-500 transition-colors">
                Primo PVC →
              </Link>
              <Link href="/wall-panels/primo-fluted" className="hover:text-amber-500 transition-colors">
                Primo Fluted →
              </Link>
              <Link href="/spc-flooring" className="hover:text-amber-500 transition-colors">
                SPC Flooring →
              </Link>
              <Link href="/designs" className="hover:text-amber-500 transition-colors">
                All Designs →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* MINIMAL CLOSING CTA                                           */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="py-10 px-4 sm:px-8 lg:px-12 bg-stone-50 dark:bg-stone-950 border-t border-stone-200 dark:border-stone-800 text-center">
        <div className="w-full max-w-3xl mx-auto space-y-5">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white">
            Order Versasheet Direct.
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Dealer rate cards, sample binders & project dispatch estimates on call or WhatsApp.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setIsInquiryModalOpen(true)}
              className="px-8 py-4 rounded-full bg-[var(--color-amber-500)] hover:bg-[var(--color-amber-600)] text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              Request Quote
            </button>
            <Link
              href="/wall-panels"
              className="px-8 py-4 rounded-full border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-white font-bold text-xs uppercase tracking-widest hover:border-[var(--color-amber-500)] transition-colors"
            >
              All Wall Panels
            </Link>
          </div>
        </div>
      </section>

      {/* Modals */}
      <QuickInquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        title="Get Versasheet Wholesale Quote"
        subtitle={`${selectedPanel.code} • ${selectedPanel.name}`}
        whatsappMessage={`Hi WholesalerJi, I want wholesale rates & stock availability for Versasheet 5mm CPC Sheet (${selectedPanel.code} - ${selectedPanel.collectionLabel}) for ~${sheetsNeeded} sheets.`}
        analyticsSource="versasheet-panels-inquiry"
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
        seriesLabel="Versasheet 5mm CPC Sheets"
        source="Versasheet Wall Panels Page"
      />

      {/* Zoom Lightbox */}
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
              className="absolute top-4 right-4 p-2 bg-black/60 text-white rounded-full hover:bg-black/80 transition-colors border border-white/15 cursor-pointer"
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
