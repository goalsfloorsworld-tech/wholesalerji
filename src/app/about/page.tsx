import React from 'react';
import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About WholesalerJi | Wholesale Wall Panels & Project Supply',
  description:
    'Discover WholesalerJi, a B2B wholesale supplier in India serving dealers, contractors and architects with PVC, WPC fluted, CPC & SPC solutions.',
  alternates: {
    canonical: 'https://wholesalerji.com/about',
    languages: {
      'en-IN': 'https://wholesalerji.com/about',
      'x-default': 'https://wholesalerji.com/about',
    },
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'About WholesalerJi | Wholesale Wall Panels & Project Supply',
    description:
      'Discover WholesalerJi, a B2B wholesale supplier in India serving dealers, contractors and architects with PVC, WPC fluted, CPC & SPC solutions.',
    url: 'https://wholesalerji.com/about',
    siteName: 'WholesalerJi',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1791631443/Umesh_Kumar.jpg',
        width: 1200,
        height: 630,
        alt: 'WholesalerJi leadership — wholesale wall panels, SPC flooring and artificial grass India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About WholesalerJi | Wholesale Wall Panels & Project Supply',
    description:
      'B2B wholesale wall panels, SPC flooring & artificial grass supplier serving dealers and contractors across India.',
    images: ['https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1791631443/Umesh_Kumar.jpg'],
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://wholesalerji.com/about#about",
        "url": "https://wholesalerji.com/about",
        "mainEntity": [
          { "@id": "https://wholesalerji.com/#organization" },
          { "@id": "https://wholesalerji.com/about#founder" },
          { "@id": "https://wholesalerji.com/about#ceo" }
        ]
      },
      {
        "@type": "Person",
        "@id": "https://wholesalerji.com/about#founder",
        "name": "Umesh Kumar",
        "jobTitle": "Founder & Managing Director",
        "url": "https://wholesalerji.com/about#founder",
        "image": {
          "@type": "ImageObject",
          "url": "https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1791631443/Umesh_Kumar.jpg",
          "caption": "Umesh Kumar, Founder & Managing Director of WholesalerJi"
        },
        "description": "Founded WholesalerJi to supply wall panels, SPC flooring and artificial grass in bulk to dealers, distributors, builders and contractors across India.",
        "worksFor": { "@id": "https://wholesalerji.com/#organization" }
      },
      {
        "@type": "Person",
        "@id": "https://wholesalerji.com/about#ceo",
        "name": "Shakti FTN",
        "jobTitle": "Chief Executive Officer",
        "url": "https://wholesalerji.com/about#ceo",
        "image": {
          "@type": "ImageObject",
          "url": "https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1791647297/shakti_ftn_ceo_of_goalsfloors_and_wholesalerji.png",
          "caption": "Shakti FTN, Chief Executive Officer of WholesalerJi"
        },
        "description": "Leads delivery operations and project support from dispatch through installation.",
        "worksFor": { "@id": "https://wholesalerji.com/#organization" }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutClient />
    </>
  );
}
