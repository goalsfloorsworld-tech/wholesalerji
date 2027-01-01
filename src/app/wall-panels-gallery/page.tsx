import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { ALL_GALLERY_ITEMS } from '@/data/galleryData';
import { toAbsoluteImageUrl } from '@/lib/imageUtils';
import GalleryClient from './GalleryClient';

export const metadata: Metadata = {
  title: 'Wall Panel Designs & Installed Photos | Versasheet & PVC Wall Panel Gallery India | WholesalerJi',
  description:
    'Browse 124 real installed wall panel design photos — Versasheet 5mm CPC ₹120/sq.ft, Primo PVC ₹499/pc, Elite marble-look PVC ₹549/pc, Primo Fluted & Elite Fluted WPC ₹599/pc. Wholesale supply to dealers across India.',
  keywords: [
    'wall panel installed photos',
    'versasheet wall panel installed photos',
    'elite fluted wall panel photos',
    'versasheet wall panel designs india',
    'wall panel designs india',
    'pvc wall panel installed images',
    'fluted panel living room photos',
    'marble look pvc wall panel photos',
    'fluted wall panel wholesale india',
    'wall panel wholesale india',
    'pvc wall panel designs india',
    'goals floors wholesalerji',
    'pvc wall panel design for living room',
  ],
  alternates: {
    canonical: 'https://wholesalerji.com/wall-panels-gallery',
  },
  openGraph: {
    title: 'Wall Panel Designs & Installed Photos Gallery | Versasheet, Fluted & PVC | WholesalerJi India',
    description:
      '124 real installed wall panel project photos across Versasheet 5mm CPC, Primo PVC, Elite marble-look PVC, Primo Fluted and Elite Fluted WPC panels, supplied wholesale across India.',
    url: 'https://wholesalerji.com/wall-panels-gallery',
    siteName: 'WholesalerJi',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ALL_GALLERY_ITEMS[0]?.imageUrl || 'https://wholesalerji.com/assets/wholesalerji-logo.jpeg',
        width: 1200,
        height: 800,
        alt: 'WholesalerJi wall panel designs installed photos gallery India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wall Panel Designs & Installed Photos Gallery | WholesalerJi India',
    description:
      'Browse real installed photos of PVC wall panels, marble-look PVC panels and WPC fluted panels from dealer and project sites across India.',
    images: [ALL_GALLERY_ITEMS[0]?.imageUrl || 'https://wholesalerji.com/assets/wholesalerji-logo.jpeg'],
  },
};

export default function WallPanelsGalleryPage() {
  const baseUrl = 'https://wholesalerji.com';

  // ─── ImageGallery JSON-LD Schema for Google Images Indexing ──
  const gallerySchema = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'Installed Wall Panels Real Project Gallery — Versasheet, Fluted & PVC | WholesalerJi',
    description:
      '124 verified real installation photos of Versasheet 5mm laminated CPC wall panels, Primo PVC wall panels, Elite marble-look PVC panels, Primo Fluted & Elite Fluted WPC panels across India.',
    url: `${baseUrl}/wall-panels-gallery`,
    provider: {
      '@type': 'Organization',
      name: 'WholesalerJi',
      url: baseUrl,
      logo: `${baseUrl}/assets/wholesalerji-logo.jpeg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'WholesalerJi Central Warehouse, Sector 34',
        addressLocality: 'Gurugram',
        addressRegion: 'Haryana',
        postalCode: '122004',
        addressCountry: 'IN',
      },
    },
    hasPart: ALL_GALLERY_ITEMS.map((item, index) => ({
      '@type': 'ImageObject',
      position: index + 1,
      contentUrl: toAbsoluteImageUrl(item.imageUrl, baseUrl),
      url: `${baseUrl}/wall-panels-gallery#${item.id}`,
      name: item.displayLabel,
      description: item.altText,
      caption: item.altText,
      representativeOfPage: index === 0,
      creator: {
        '@type': 'Organization',
        name: 'WholesalerJi',
      },
      copyrightHolder: {
        '@type': 'Organization',
        name: 'WholesalerJi Private Limited',
      },
    })),
  };

  // ─── Breadcrumb JSON-LD Schema ───────────────────────────────
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Wall Panels',
        item: `${baseUrl}/wall-panels`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Installed Gallery',
        item: `${baseUrl}/wall-panels-gallery`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors">
      {/* ─── Global Site Navbar ────────────────────────────────────── */}
      <Navbar currentPath="/wall-panels-gallery" />

      {/* Structured Data Scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12 pt-20 sm:pt-24 pb-20">
        
        {/* ─── Breadcrumb Navigation (Visually hidden for users, preserved for SEO & AI crawlers) ─── */}
        <nav aria-label="Breadcrumb" className="sr-only">
          <ol className="inline-flex items-center space-x-2 text-xs text-stone-500 dark:text-stone-400">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>•</li>
            <li>
              <Link href="/wall-panels">Wall Panels</Link>
            </li>
            <li>•</li>
            <li aria-current="page">Installed Gallery</li>
          </ol>
        </nav>

        {/* ─── Hero Heading (Centered) ───────────────────────────────── */}
        <header className="mb-10 max-w-3xl mx-auto text-center flex flex-col items-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-stone-950 dark:text-white leading-[1.15] mb-3 text-center">
            Wall Panels Installed Photos & Design Gallery
          </h1>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed font-normal text-center max-w-2xl mx-auto">
            Real installation photography from dealer, builder, contractor and architect projects across India. Explore Versasheet 5mm multilayer laminated CPC wall panels, 12-inch Primo PVC panels, Elite marble-look PVC panels and WPC fluted panels — wholesale supply with pan-India dispatch.
          </p>
        </header>

        {/* ─── Interactive Gallery Grid with Client-Side Filtering ───── */}
        <GalleryClient initialItems={ALL_GALLERY_ITEMS} />

        {/* ─── Informational Material Specifications Grid (Responsive & Clean) ─── */}
        <section className="mt-20 pt-14 border-t border-stone-200 dark:border-stone-800 max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-stone-950 dark:text-white tracking-tight mb-3">
              Wholesale Wall Panel Supply Across India
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              WholesalerJi supplies waterproof wall panels wholesale to dealers, distributors, builders, contractors and architects across India, with pan-India dispatch on bulk orders.
            </p>
          </div>

          {/* 2-Column Responsive Cards: Unified in accent theme, zero distracting capsules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            
            {/* Primo */}
            <div className="group p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-amber-500/50 flex flex-col justify-between shadow-xs transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-white">
                    Primo Flat PVC Panels
                  </h3>
                  <span className="text-xs font-black text-amber-500 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20 shrink-0">
                    ₹499 / PC
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-5">
                  Full 300mm wide flat tongue-and-groove boards in natural wood grains and concrete textures. 100% waterproof panels for fast dry installation over damp (seelan) walls on dealer and project sites across India.
                </p>
              </div>
              <Link
                href="/wall-panels/primo"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-amber-500 hover:text-stone-950 dark:hover:bg-amber-500 dark:hover:text-stone-950 text-stone-800 dark:text-stone-200 text-xs font-bold transition-all"
              >
                <span>Explore Primo Catalog</span>
                <span className="text-amber-500 group-hover:text-stone-950 transition-colors">→</span>
              </Link>
            </div>

            {/* Elite marble-look PVC */}
            <div className="group p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-amber-500/50 flex flex-col justify-between shadow-xs transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-white">
                    Elite Marble-Look PVC Panels
                  </h3>
                  <span className="text-xs font-black text-amber-500 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20 shrink-0">
                    ₹549 / PC
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-5">
                  High-gloss Calacatta and Statuario marble-look PVC panels with a mirror finish. Zero stone porosity and stain resistance for dining halls, TV walls and master suites — wholesale for dealers and projects.
                </p>
              </div>
              <Link
                href="/wall-panels/elite"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-amber-500 hover:text-stone-950 dark:hover:bg-amber-500 dark:hover:text-stone-950 text-stone-800 dark:text-stone-200 text-xs font-bold transition-all"
              >
                <span>Explore Elite Catalog</span>
                <span className="text-amber-500 group-hover:text-stone-950 transition-colors">→</span>
              </Link>
            </div>

            {/* Primo Fluted */}
            <div className="group p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-amber-500/50 flex flex-col justify-between shadow-xs transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-white">
                    Primo Fluted WPC Louvers
                  </h3>
                  <span className="text-xs font-black text-amber-500 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20 shrink-0">
                    ₹599 / PC
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-5">
                  Extruded wood-polymer matrix with bold vertical shadow grooves and acoustic scattering. Class B1 flame-retardant WPC fluted panels for bedhead walls and reception lobbies across India.
                </p>
              </div>
              <Link
                href="/wall-panels/primo-fluted"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-amber-500 hover:text-stone-950 dark:hover:bg-amber-500 dark:hover:text-stone-950 text-stone-800 dark:text-stone-200 text-xs font-bold transition-all"
              >
                <span>Explore Primo Fluted Catalog</span>
                <span className="text-amber-500 group-hover:text-stone-950 transition-colors">→</span>
              </Link>
            </div>

            {/* Elite Fluted */}
            <div className="group p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-amber-500/50 flex flex-col justify-between shadow-xs transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-white">
                    Elite Heavy-Duty Louvers
                  </h3>
                  <span className="text-xs font-black text-amber-500 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20 shrink-0">
                    ₹599 / PC
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-5">
                  High-depth 9mm & 17mm architectural louvers for 2950mm floor-to-ceiling elevations without horizontal joint seams. Built for commercial director cabins, double-height foyers, and balconies.
                </p>
              </div>
              <Link
                href="/wall-panels/elite-fluted"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-amber-500 hover:text-stone-950 dark:hover:bg-amber-500 dark:hover:text-stone-950 text-stone-800 dark:text-stone-200 text-xs font-bold transition-all"
              >
                <span>Explore Elite Fluted Catalog</span>
                <span className="text-amber-500 group-hover:text-stone-950 transition-colors">→</span>
              </Link>
            </div>

            {/* Versasheet 5mm CPC */}
            <div className="md:col-span-2 group p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 hover:border-amber-500/50 flex flex-col justify-between shadow-xs transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-white">
                    Versasheet 5mm Laminated CPC Wall Panels (66 Designs)
                  </h3>
                  <span className="text-xs font-black text-amber-500 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20 shrink-0">
                    ₹120 / SQ.FT
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-5">
                  Full 2950 × 1220 mm (38.75 sq.ft) multilayer laminated Calcium Polymer Composite wall sheets in timber veneer, AB bookmatch marble, stone, metallic & matte leather finishes. Direct-to-wall installation with VERSAglue without plywood, Class B1 fire rated & 25-year warranty.
                </p>
              </div>
              <Link
                href="/wall-panels/versasheet"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-amber-500 hover:text-stone-950 dark:hover:bg-amber-500 dark:hover:text-stone-950 text-stone-800 dark:text-stone-200 text-xs font-bold transition-all"
              >
                <span>Explore All 66 Versasheet Designs</span>
                <span className="text-amber-500 group-hover:text-stone-950 transition-colors">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
