import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import DesignLinksGrid from '@/components/DesignLinksGrid';
import { ALL_DESIGNS } from '@/data/designCatalog';

export const metadata: Metadata = {
  title: 'All Wholesale Designs — Wall Panels, SPC Flooring & Artificial Grass | WholesalerJi',
  description:
    'Browse every WholesalerJi wholesale design with price and design code: Primo PVC, Elite marble-look PVC, fluted WPC, contour panels, SPC flooring and artificial grass. Bulk supply for dealers, builders, contractors and architects across India.',
  alternates: { canonical: 'https://wholesalerji.com/designs' },
  robots: { index: true, follow: true },
};

export default function DesignsIndexPage() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950">
      <Navbar currentPath="/designs" />
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-32 md:pt-40 pb-4">
          <p className="uppercase tracking-[0.3em] text-amber-500 text-xs font-bold mb-3">
            Wholesale Design Catalog · India
          </p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">
            {ALL_DESIGNS.length} Wholesale Designs, Each With Its Own Page
          </h1>
          <p className="text-stone-400 max-w-3xl mt-4 leading-relaxed">
            Wall panels, SPC flooring and artificial grass — open any design to see its price,
            box packing, MOQ and specifications. To order, send the design code on WhatsApp:{' '}
            <a href="https://wa.me/919217400163" className="text-amber-500 font-semibold">
              +91 92174 00163
            </a>
            .
          </p>
        </section>
        <DesignLinksGrid
          title="All Designs"
          subtitle="Primo PVC, Elite marble-look PVC, Primo/Elite fluted WPC, Contour, SPC flooring and artificial grass — at wholesale rates."
        />
      </main>
    </div>
  );
}
