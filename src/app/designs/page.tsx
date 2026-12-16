import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import DesignFilterGrid from '@/components/designs/DesignFilterGrid';
import { ALL_DESIGNS } from '@/data/designs/designCatalog';

export const metadata: Metadata = {
  title: 'All Wholesale Designs — Wall Panels, SPC Flooring & Artificial Grass | WholesalerJi',
  description:
    'Browse every WholesalerJi wholesale design with price and design code: Primo PVC, Elite marble-look PVC, fluted WPC, contour panels, SPC flooring and artificial grass. Bulk supply for dealers, builders, contractors and architects across India.',
  alternates: { canonical: 'https://wholesalerji.com/designs' },
  robots: { index: true, follow: true },
};

export default function DesignsIndexPage() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 transition-colors">
      <Navbar currentPath="/designs" />
      <main className="flex-1 pb-14">
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-24 sm:pt-28 pb-4">
          <p className="uppercase tracking-[0.25em] text-amber-600 dark:text-amber-500 text-xs font-bold mb-2">
            Wholesale Design Catalog · India
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            {ALL_DESIGNS.length} Wholesale Designs
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-3xl mt-3 leading-relaxed">
            Wall panels, SPC flooring and artificial grass — open any design to see its price,
            box packing, MOQ and specifications. WhatsApp:{' '}
            <a href="https://wa.me/919217400163" className="text-amber-600 dark:text-amber-500 font-semibold hover:underline">
              +91 92174 00163
            </a>
            .
          </p>
        </section>
        <DesignFilterGrid designs={ALL_DESIGNS} />
      </main>
    </div>
  );
}
