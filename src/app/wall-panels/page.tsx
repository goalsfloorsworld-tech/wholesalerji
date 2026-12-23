import React, { Suspense } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import WallPanelsExperience from '@/components/WallPanelsExperience';
import WallPanelWholesaleSections from '@/components/WallPanelWholesaleSections';

export const metadata: Metadata = {
  title: 'Wall Panel Wholesale in India | PVC & Fluted Wall Panel Supplier | WholesalerJi',
  description:
    'Wall panel wholesale supplier in India for dealers, distributors, builders and contractors. Primo PVC, Elite marble-look PVC, Primo/Elite fluted WPC and contour wall panels at factory wholesale rates from ₹499/piece, MOQ 50 boxes with mixed designs allowed, pan-India dispatch.',
  alternates: {
    canonical: 'https://wholesalerji.com/wall-panels',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Wall Panels in India | Manufacturer & Wholesale Supplier | WholesalerJi',
    description:
      'Buy wall panels wholesale in India at factory rates from ₹499/piece. Primo PVC, Elite marble-look PVC and fluted WPC collections with pan-India supply for dealers, contractors and architects.',
    url: 'https://wholesalerji.com/wall-panels',
    type: 'website',
    images: [
      {
        url: 'https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/v1776780203/Primo_GF-301_Pvc_Panel_Goals_Floors.png',
        width: 1200,
        height: 630,
        alt: 'WholesalerJi Architectural Wall Panels Collection in India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wall Panels in India | Manufacturer & Wholesale Supplier | WholesalerJi',
    description:
      'Buy factory wholesale wall panels in India from ₹499/piece. PVC, marble-look PVC and fluted WPC wall panels with direct mill dispatch nationwide.',
    images: ['https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/v1776780203/Primo_GF-301_Pvc_Panel_Goals_Floors.png'],
  },
};

interface WallPanelsPageProps {
  searchParams: Promise<{
    collection?: string;
  }>;
}

export default async function WallPanelsPage({ searchParams }: WallPanelsPageProps) {
  const { collection } = await searchParams;
  const initialCollection = collection === 'primo' || collection === 'elite' ? collection : 'all';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Wall Panel Wholesale in India | PVC & Fluted Wall Panel Supplier | WholesalerJi',
    description: 'Wall panel wholesale supplier across India. Primo PVC, Elite marble-look PVC, fluted WPC and contour wall panels at factory mill wholesale rates from ₹499/piece.',
    url: 'https://wholesalerji.com/wall-panels',
    provider: {
      '@type': 'Organization',
      name: 'WholesalerJi',
      url: 'https://wholesalerji.com',
      areaServed: {
        '@type': 'Country',
        name: 'India'
      }
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          url: 'https://wholesalerji.com/wall-panels/primo',
          name: 'Primo Series Wall Panels'
        },
        {
          '@type': 'ListItem',
          position: 2,
          url: 'https://wholesalerji.com/wall-panels/elite',
          name: 'Elite Series Wall Panels'
        },
        {
          '@type': 'ListItem',
          position: 3,
          url: 'https://wholesalerji.com/wall-panels/primo-fluted',
          name: 'Primo Fluted Wall Panels'
        },
        {
          '@type': 'ListItem',
          position: 4,
          url: 'https://wholesalerji.com/wall-panels/elite-fluted',
          name: 'Elite Fluted Wall Panels'
        },
        {
          '@type': 'ListItem',
          position: 5,
          url: 'https://wholesalerji.com/wall-panels/contour',
          name: 'Contour 25mm Curved CPC Wall Panels'
        },
        {
          '@type': 'ListItem',
          position: 6,
          url: 'https://wholesalerji.com/wall-panels/versasheet',
          name: 'Versasheet 5mm Multilayer Laminated CPC Wall Panels'
        }
      ]
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://wholesalerji.com' },
      { '@type': 'ListItem', position: 2, name: 'Wall Panels Wholesale', item: 'https://wholesalerji.com/wall-panels' },
    ],
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col justify-between selection:bg-amber-500 selection:text-stone-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      
      {/* Global Navbar with Cursor-Hover Mega Menu */}
      <Navbar currentPath="/wall-panels" />

      {/* Main Dynamic Wall Panels Experience */}
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-stone-500 text-xs">Loading Wall Panels Catalog...</div>}>
          <WallPanelsExperience initialCollection={initialCollection} />
        </Suspense>
        <WallPanelWholesaleSections />

        {/* Other Product Categories Outside Wall Panels */}
        <section className="w-full px-4 sm:px-8 lg:px-12 py-14 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 border-t border-stone-200 dark:border-stone-800">
          <div className="w-full">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="uppercase tracking-[0.28em] text-amber-600 dark:text-amber-500 text-xs font-bold mb-2">
                  Explore Beyond Wall Panels
                </p>
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 dark:text-white">
                  Flooring &amp; Landscape Wholesale
                </h2>
              </div>
              <Link
                href="/designs"
                className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 hover:underline whitespace-nowrap"
              >
                View All 153 Designs →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              <Link
                href="/spc-flooring"
                className="group relative rounded-3xl overflow-hidden bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/60 transition-all shadow-sm hover:shadow-xl flex flex-col"
              >
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-200 dark:bg-stone-800">
                  <Image
                    src="/images/def2qsxjg/f_auto,q_auto/v1792831101/spc-flooring-295-natural-warm-oak-installed-wholesalerji-gurgaon.jpg"
                    alt="SPC Flooring Wholesale India — 100% Waterproof Stone Plastic Composite Click-Lock Flooring by WholesalerJi"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-stone-950/85 text-amber-400 text-[11px] font-mono font-bold uppercase tracking-wider">
                    4mm + IXPE Click-Lock
                  </div>
                </div>
                <div className="p-6 sm:p-8 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors mb-1.5">
                      SPC Flooring Wholesale
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                      15 natural wood plank finishes in 100% waterproof, termite-proof rigid Stone Plastic Composite flooring from ₹85/sq.ft.
                    </p>
                  </div>
                  <span className="text-2xl text-amber-500 group-hover:translate-x-1.5 transition-transform shrink-0">→</span>
                </div>
              </Link>

              <Link
                href="/artificial-grass"
                className="group relative rounded-3xl overflow-hidden bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/60 transition-all shadow-sm hover:shadow-xl flex flex-col"
              >
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-200 dark:bg-stone-800">
                  <Image
                    src="/images/def2qsxjg/f_auto,q_auto/v1792835887/balcony_after_turf.jpg"
                    alt="Artificial Grass Wholesale India — UV Stabilized Balcony, Rooftop & Designer Turf Rolls by WholesalerJi"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-stone-950/85 text-amber-400 text-[11px] font-mono font-bold uppercase tracking-wider">
                    25mm – 50mm · UV Ready
                  </div>
                </div>
                <div className="p-6 sm:p-8 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors mb-1.5">
                      Artificial Grass Wholesale
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                      Landscape &amp; designer geometric turf rolls built for Indian balconies, terraces, lawns, and commercial patios from ₹45/sq.ft.
                    </p>
                  </div>
                  <span className="text-2xl text-amber-500 group-hover:translate-x-1.5 transition-transform shrink-0">→</span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
