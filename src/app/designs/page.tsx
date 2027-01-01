import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import DesignFilterGrid from '@/components/designs/DesignFilterGrid';
import { ALL_DESIGNS } from '@/data/designs/designCatalog';

export const metadata: Metadata = {
  title: 'PVC Wall Panel Designs Wholesale — All Wall Panel, SPC & Grass Designs | WholesalerJi',
  description:
    'Browse every WholesalerJi wholesale design with price and design code: PVC wall panel designs for living room and interior walls — Primo PVC ₹499/piece, Elite marble-look PVC ₹549, fluted WPC ₹599, contour, Versasheet 5mm CPC ₹120/sq.ft, SPC flooring and artificial grass. MOQ 50 boxes on wall panels, bulk supply across India.',
  keywords: [
    'PVC wall panel design',
    'PVC wall panel designs for living room',
    'interior wall panel design',
    'wall panel design wholesale',
    'wall panel wholesale',
    'fluted wall panel design',
    'contour wall panel design',
    'SPC flooring design wholesale',
    'artificial grass wholesale',
  ],
  alternates: { canonical: 'https://wholesalerji.com/designs' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'PVC Wall Panel Designs Wholesale in India | WholesalerJi',
    description:
      'All wholesale wall panel designs with price and design code: Primo PVC ₹499/piece, Elite marble-look PVC ₹549, fluted WPC ₹599, contour and Versasheet 5mm CPC panels. MOQ 50 boxes, pan-India dispatch for dealers and distributors.',
    url: 'https://wholesalerji.com/designs',
    type: 'website',
    images: [
      {
        url: 'https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/v1776780203/Primo_GF-301_Pvc_Panel_Goals_Floors.png',
        width: 1200,
        height: 630,
        alt: 'WholesalerJi wholesale PVC wall panel designs in India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PVC Wall Panel Designs Wholesale in India | WholesalerJi',
    description:
      'Wholesale wall panel designs with price and code — Primo PVC ₹499/piece, fluted WPC ₹599, MOQ 50 boxes, bulk supply across India.',
    images: ['https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/v1776780203/Primo_GF-301_Pvc_Panel_Goals_Floors.png'],
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'PVC Wall Panel Designs Wholesale — All Designs | WholesalerJi',
  description:
    'Wholesale design catalog for dealers, distributors, builders and contractors across India: Primo PVC, Elite marble-look PVC, fluted WPC, contour wall panels, Versasheet 5mm CPC sheets, SPC flooring and artificial grass with price and design code.',
  url: 'https://wholesalerji.com/designs',
  provider: {
    '@type': 'Organization',
    name: 'WholesalerJi',
    url: 'https://wholesalerji.com',
    areaServed: { '@type': 'Country', name: 'India' },
  },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Primo PVC Wall Panel Designs', url: 'https://wholesalerji.com/wall-panels/primo' },
      { '@type': 'ListItem', position: 2, name: 'Elite Marble-Look PVC Wall Panel Designs', url: 'https://wholesalerji.com/wall-panels/elite' },
      { '@type': 'ListItem', position: 3, name: 'Primo Fluted WPC Wall Panel Designs', url: 'https://wholesalerji.com/wall-panels/primo-fluted' },
      { '@type': 'ListItem', position: 4, name: 'Elite Fluted WPC Wall Panel Designs', url: 'https://wholesalerji.com/wall-panels/elite-fluted' },
      { '@type': 'ListItem', position: 5, name: 'Contour Wall Panel Designs', url: 'https://wholesalerji.com/wall-panels/contour' },
      { '@type': 'ListItem', position: 6, name: 'SPC Flooring Designs', url: 'https://wholesalerji.com/spc-flooring' },
      { '@type': 'ListItem', position: 7, name: 'Artificial Grass Designs', url: 'https://wholesalerji.com/artificial-grass' },
    ],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://wholesalerji.com' },
    { '@type': 'ListItem', position: 2, name: 'Wall Panels', item: 'https://wholesalerji.com/wall-panels' },
    { '@type': 'ListItem', position: 3, name: 'All Wholesale Designs', item: 'https://wholesalerji.com/designs' },
  ],
};

export default function DesignsIndexPage() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 transition-colors">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar currentPath="/designs" />
      <main className="flex-1 pb-14">
        <section className="w-full px-4 sm:px-8 lg:px-12 pt-24 sm:pt-28 pb-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="uppercase tracking-[0.25em] text-amber-600 dark:text-amber-500 text-xs font-bold mb-2">
              Wholesale Design Catalog · India
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
              {ALL_DESIGNS.length} Wholesale Designs
            </h1>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-3xl mx-auto mt-3 leading-relaxed">
              Interior wall panel designs for living rooms, bedrooms and commercial walls, plus SPC
              flooring and artificial grass — open any design to see its price, box packing, MOQ and
              specifications. Browse by range:{' '}
              <a href="/wall-panels/primo" className="text-amber-600 dark:text-amber-500 font-semibold hover:underline">Primo PVC wall panel designs</a>,{' '}
              <a href="/wall-panels/elite" className="text-amber-600 dark:text-amber-500 font-semibold hover:underline">Elite marble-look PVC designs</a>,{' '}
              <a href="/wall-panels/primo-fluted" className="text-amber-600 dark:text-amber-500 font-semibold hover:underline">fluted WPC panel designs</a>,{' '}
              <a href="/wall-panels/contour" className="text-amber-600 dark:text-amber-500 font-semibold hover:underline">contour wall panel designs</a>,{' '}
              <a href="/wall-panels/versasheet" className="text-amber-600 dark:text-amber-500 font-semibold hover:underline">Versasheet 5mm CPC</a>,{' '}
              <a href="/spc-flooring" className="text-amber-600 dark:text-amber-500 font-semibold hover:underline">SPC flooring</a> and{' '}
              <a href="/artificial-grass" className="text-amber-600 dark:text-amber-500 font-semibold hover:underline">artificial grass</a>.
              Wholesale supply for dealers, distributors, builders and contractors across India.
              WhatsApp:{' '}
              <a href="https://wa.me/919217400163" className="text-amber-600 dark:text-amber-500 font-semibold hover:underline">
                +91 92174 00163
              </a>
              .
            </p>
          </div>
        </section>
        <DesignFilterGrid designs={ALL_DESIGNS} />
      </main>
    </div>
  );
}
