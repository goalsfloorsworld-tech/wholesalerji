import React, { Suspense } from 'react';
import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import WallPanelsExperience from '@/components/WallPanelsExperience';
import WallPanelWholesaleSections from '@/components/WallPanelWholesaleSections';
import DesignLinksGrid from '@/components/designs/DesignLinksGrid';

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
        <DesignLinksGrid
          seriesKey="primo"
          title="Primo PVC Designs — Every Design Has Its Own Page"
          subtitle="Open any design to see its price, box packing, MOQ and specifications. Designs from the other series are on their series pages and in the /designs catalog."
        />
      </main>
    </div>
  );
}
