import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Wall Panel Supplier in India | Dealer Guide | WholesalerJi',
  description:
    'WholesalerJi supplies PVC wall panels ₹499/pc, marble PVC ₹549, fluted WPC ₹599, Versasheet ₹120/sq.ft, SPC & grass across India with GST invoice.',
  alternates: {
    canonical: 'https://wholesalerji.com/wall-panel-supplier-india',
    languages: {
      'en-IN': 'https://wholesalerji.com/wall-panel-supplier-india',
      'x-default': 'https://wholesalerji.com/wall-panel-supplier-india',
    },
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Wall Panel Supplier in India — Dealer & Distributor Guide | WholesalerJi',
    description:
      'Wholesale wall panels, SPC flooring and artificial grass for dealers and distributors across India. Price, MOQ, dispatch and dealer process.',
    url: 'https://wholesalerji.com/wall-panel-supplier-india',
    siteName: 'WholesalerJi',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/v1776780203/Primo_GF-301_Pvc_Panel_Goals_Floors.png',
        width: 1200,
        height: 630,
        alt: 'WholesalerJi Wall Panel Wholesale Supplier in India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wall Panel Supplier in India | Dealer Guide | WholesalerJi',
    description:
      'Wholesale wall panels, SPC flooring and artificial grass across India with GST invoice and mixed-design consignments.',
    images: ['https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/v1776780203/Primo_GF-301_Pvc_Panel_Goals_Floors.png'],
  },
};

const SERIES = [
  { name: 'Primo PVC Wall Panels', href: '/wall-panels/primo', designs: '24', price: '₹499/piece', best: 'Dealer stock, bedrooms, TV walls' },
  { name: 'Elite Marble-Look PVC Panels', href: '/wall-panels/elite', designs: '12', price: '₹549/piece', best: 'Premium marble-look walls' },
  { name: 'Primo Fluted WPC Panels', href: '/wall-panels/primo-fluted', designs: '13', price: '₹599/piece', best: 'Fluted groove feature walls' },
  { name: 'Elite Fluted WPC Panels', href: '/wall-panels/elite-fluted', designs: '9', price: '₹599/piece', best: 'Premium fluted walls, offices' },
  { name: 'Contour Curved CPC Panels', href: '/wall-panels/contour', designs: '6', price: '₹600–₹1,800/piece', best: 'Curved architectural walls' },
  { name: 'Versasheet 5mm CPC Sheets', href: '/wall-panels/versasheet', designs: '66', price: '₹120/sq.ft', best: 'Zero-plywood flat & curved walls' },
  { name: 'SPC Flooring', href: '/spc-flooring', designs: '15', price: '₹180/sq.ft', best: 'Waterproof project flooring' },
  { name: 'Artificial Grass', href: '/artificial-grass', designs: '8', price: 'From ₹45/sq.ft', best: 'Balcony, terrace, landscape' },
];

const REGIONS = [
  { region: 'Delhi NCR', cities: 'Delhi, Gurugram, Noida, Faridabad, Ghaziabad', note: 'Fastest dispatch from the Nathupur, Gurugram warehouse' },
  { region: 'North India', cities: 'Jaipur, Lucknow, Chandigarh, Ludhiana, Dehradun', note: 'Regular consignments by transport' },
  { region: 'West India', cities: 'Mumbai, Pune, Ahmedabad, Surat, Indore', note: 'Pallet dispatch for bulk dealer orders' },
  { region: 'South India', cities: 'Bengaluru, Chennai, Hyderabad, Kochi, Coimbatore', note: 'Supply for both projects and dealers' },
  { region: 'East & Central', cities: 'Kolkata, Patna, Bhubaneswar, Raipur, Bhopal', note: 'Mixed-design consignment available' },
];

const FAQS = [
  {
    q: 'How do I choose a wholesale wall panel supplier in India?',
    a: 'Check three things: (1) the price per piece and box coverage are stated clearly, (2) GST invoice and a real warehouse address, (3) MOQ and dispatch time confirmed upfront. At WholesalerJi, Primo PVC is ₹499/piece, Elite marble-look PVC ₹549/piece and fluted WPC ₹599/piece, with a minimum wholesale order of 50 boxes.',
  },
  {
    q: 'What do I need to become a dealer or distributor?',
    a: 'Send your firm name, city and GST details on WhatsApp +91 92174 00163. You will get the dealer rate, mixed-design consignment and display support details there. Wholesale orders start from 50 boxes.',
  },
  {
    q: 'Can I get different designs in one consignment?',
    a: 'Yes. Dealers can mix several series and designs in a single consignment, so the full range shows at the showroom and stock does not get stuck.',
  },
  {
    q: 'Where does dispatch happen from and how long does it take?',
    a: 'The warehouse is at Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002. Delivery is fastest in Delhi NCR; for other states it depends on transport — confirm the dispatch time for your city on WhatsApp before ordering.',
  },
  {
    q: 'What else is available wholesale besides wall panels?',
    a: 'SPC flooring from ₹180/sq.ft and artificial grass from ₹45/sq.ft are also available wholesale. Taking all three categories from one supplier keeps consignment and billing simple.',
  },
];

export default function WallPanelSupplierIndiaPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://wholesalerji.com' },
      { '@type': 'ListItem', position: 2, name: 'Wall Panels Wholesale', item: 'https://wholesalerji.com/wall-panels' },
      { '@type': 'ListItem', position: 3, name: 'Wall Panel Supplier in India', item: 'https://wholesalerji.com/wall-panel-supplier-india' },
    ],
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 transition-colors">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar currentPath="/wall-panel-supplier-india" />
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-24 sm:pt-28 pb-10">
          <p className="uppercase tracking-[0.25em] text-amber-600 dark:text-amber-500 text-xs font-bold mb-2.5">
            Wall Panel Supplier in India · Wholesale Only
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight max-w-4xl">
            Wall Panel Supplier in India — Dealer &amp; Distributor Guide
          </h1>
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-3xl mt-4 leading-relaxed">
            WholesalerJi supplies wall panels, SPC flooring and artificial grass at wholesale
            rates to dealers, distributors, builders, contractors and architects. This guide puts
            price, MOQ, dispatch and the dealer process on one clean page.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-7">
            <a
              href="https://wa.me/919217400163?text=Hi%20WholesalerJi%2C%20I%20want%20dealer%20%2F%20distributor%20wholesale%20rates%20for%20wall%20panels.%20My%20city%20is%20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center px-7 py-3.5 rounded-full bg-amber-500 text-stone-950 font-bold text-sm hover:bg-amber-400 transition-colors shadow-md"
            >
              Get Dealer Rates on WhatsApp
            </a>
            <Link
              href="/designs"
              className="inline-flex justify-center px-7 py-3.5 rounded-full border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 font-bold text-sm hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              View All Designs
            </Link>
          </div>
        </section>

        {/* Series comparison */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-6">Series Comparison — Price &amp; Designs</h2>
          <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/50">
            <table className="w-full text-left text-sm min-w-[680px]">
              <thead className="bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-300">
                <tr>
                  <th className="px-5 py-3.5 font-bold">Series</th>
                  <th className="px-5 py-3.5 font-bold">Designs</th>
                  <th className="px-5 py-3.5 font-bold">Wholesale Price</th>
                  <th className="px-5 py-3.5 font-bold">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                {SERIES.map((row) => (
                  <tr key={row.name} className="hover:bg-stone-50 dark:hover:bg-stone-900/70 transition-colors">
                    <td className="px-5 py-3.5 font-semibold">
                      <Link href={row.href} className="text-amber-600 dark:text-amber-500 hover:underline">{row.name}</Link>
                    </td>
                    <td className="px-5 py-3.5 text-stone-600 dark:text-stone-300">{row.designs}</td>
                    <td className="px-5 py-3.5 font-bold text-amber-600 dark:text-amber-500">{row.price}</td>
                    <td className="px-5 py-3.5 text-stone-600 dark:text-stone-300">{row.best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Dealer process */}
        <section className="bg-stone-100/80 dark:bg-stone-900/60 border-y border-stone-200 dark:border-stone-800 py-10 px-4 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-6">Dealer / Distributor Process</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ['1. Message on WhatsApp', 'Send your firm name, city and GST details to +91 92174 00163.'],
                ['2. Confirm the Rate', 'Dealer rate, MOQ (50 boxes) and dispatch time are confirmed.'],
                ['3. Mixed Consignment', 'Several series and designs in one consignment — no stuck stock.'],
                ['4. GST Invoice + Dispatch', 'Pan-India dispatch from the Nathupur, Gurugram warehouse, with GST invoice.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 shadow-sm">
                  <p className="font-bold text-amber-600 dark:text-amber-500 mb-1.5 text-sm">{title}</p>
                  <p className="text-stone-600 dark:text-stone-300 text-xs sm:text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Region dispatch */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-6">Region-Wise Dispatch</h2>
          <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/50">
            <table className="w-full text-left text-sm min-w-[620px]">
              <thead className="bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-300">
                <tr>
                  <th className="px-5 py-3.5 font-bold">Region</th>
                  <th className="px-5 py-3.5 font-bold">Main Cities</th>
                  <th className="px-5 py-3.5 font-bold">Dispatch Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                {REGIONS.map((row) => (
                  <tr key={row.region} className="hover:bg-stone-50 dark:hover:bg-stone-900/70 transition-colors">
                    <td className="px-5 py-3.5 font-semibold text-amber-600 dark:text-amber-500">{row.region}</td>
                    <td className="px-5 py-3.5 text-stone-600 dark:text-stone-300">{row.cities}</td>
                    <td className="px-5 py-3.5 text-stone-600 dark:text-stone-300">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-stone-500 dark:text-stone-400 text-xs sm:text-sm mt-4">
            Warehouse: Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002 ·
            WhatsApp <a href="https://wa.me/919217400163" className="text-amber-600 dark:text-amber-500 font-semibold hover:underline">+91 92174 00163</a>
          </p>
        </section>

        {/* FAQ */}
        <section className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-10 pb-16">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-6">Supplier Guide — Common Questions</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 group shadow-sm">
                <summary className="font-bold text-sm sm:text-base cursor-pointer list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-amber-600 dark:text-amber-500 group-open:rotate-45 transition-transform shrink-0">+</span>
                </summary>
                <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
