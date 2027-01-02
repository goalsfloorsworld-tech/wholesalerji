import React from 'react';
import Link from 'next/link';

/**
 * Price + MOQ table, trust block and wholesale FAQ for the /wall-panels hub.
 * Server-rendered so the wholesale facts are in the HTML for search engines.
 * Prices come from the series data files (Primo ₹499, Elite ₹549,
 * Fluted ₹599, Contour ₹600–₹1,800 per piece).
 */

const SERIES_ROWS = [
  {
    series: 'Primo PVC Wall Panels',
    href: '/wall-panels/primo',
    designs: '24 designs (GF-301–GF-324)',
    price: '₹499 / piece',
    box: '10 pieces / box',
    coverage: '95 sq.ft / box',
    size: '2950 × 300mm',
  },
  {
    series: 'Elite Marble-Look PVC Wall Panels',
    href: '/wall-panels/elite',
    designs: '12 designs (GF-401–GF-412)',
    price: '₹549 / piece',
    box: '10 pieces / box',
    coverage: '95 sq.ft / box',
    size: '2950 × 300mm',
  },
  {
    series: 'Primo Fluted WPC Wall Panels',
    href: '/wall-panels/primo-fluted',
    designs: '13 designs (FP-701–FP-713)',
    price: '₹599 / piece',
    box: '10 pieces / box',
    coverage: '95 sq.ft / box',
    size: '2950 × 300mm',
  },
  {
    series: 'Elite Fluted WPC Wall Panels',
    href: '/wall-panels/elite-fluted',
    designs: '9 designs (FP-714–FP-722)',
    price: '₹599 / piece',
    box: '10 pieces / box',
    coverage: '95.2 sq.ft / box',
    size: '2950 × 300mm',
  },
  {
    series: 'Contour Curved CPC Wall Panels',
    href: '/wall-panels/contour',
    designs: '6 finishes (CT-01–CT-06)',
    price: '₹600–₹1,800 / piece',
    box: '6 pieces / box',
    coverage: '30 sq.ft / box',
    size: '2900mm, 3 widths',
  },
  {
    series: 'Versasheet 5mm Laminated CPC Panels',
    href: '/wall-panels/versasheet',
    designs: '66 finishes (VS-105–VS-911)',
    price: '₹120 / sq.ft (₹4,650 / sheet)',
    box: 'Full sheet (Zero Plywood)',
    coverage: '38.75 sq.ft / sheet',
    size: '2950 × 1220mm (5mm)',
  },
];

const FAQS = [
  {
    q: 'What is the wholesale price of wall panels per piece?',
    a: 'Primo PVC wall panels start at ₹499/piece, Elite marble-look PVC at ₹549/piece and fluted WPC panels at ₹599/piece. Contour curved panels are ₹600–₹1,800/piece depending on width. Rates for bulk and dealer quantities are confirmed on WhatsApp +91 92174 00163.',
  },
  {
    q: 'What is the minimum order quantity (MOQ)?',
    a: 'The minimum order quantity (MOQ) is 50 boxes, with mixed designs allowed in one consignment. A standard panel box holds 10 pieces and covers about 95 sq.ft; contour boxes hold 6 pieces covering 30 sq.ft.',
  },
  {
    q: 'Do you dispatch across India?',
    a: 'Yes, pan-India dispatch runs from the Nathupur, Gurugram (122002) warehouse. Delivery is fastest in Delhi NCR; for other states it depends on transport — send your city on WhatsApp and we will confirm the dispatch time.',
  },
  {
    q: 'How do I become a dealer or distributor?',
    a: 'Send your firm name, city and GST details on WhatsApp +91 92174 00163. You will get the dealer rate, display support and mixed-design consignment details there. The full process is also on the supplier guide page.',
  },
  {
    q: 'Do I get a GST invoice?',
    a: 'Yes, every wholesale order comes with a GST tax invoice, which dealers, builders and contractors need for B2B billing.',
  },
  {
    q: 'What is the difference between PVC and WPC fluted panels?',
    a: 'Primo and Elite flat panels are PVC — seamless, waterproof and light. Primo Fluted and Elite Fluted are WPC — a 9mm fluted profile that is stronger and gives a premium groove look. Both are termite-proof and moisture-proof.',
  },
];

export default function WallPanelWholesaleSections() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Price + MOQ table */}
      <section className="bg-stone-950 text-stone-100 py-14 px-4 sm:px-8 lg:px-12 border-t border-stone-800">
        <div className="w-full">
          <p className="uppercase tracking-[0.3em] text-amber-500 text-xs font-bold mb-3">
            Wall Panel Wholesale Price · India
          </p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
            Wholesale Price, Box Packing & MOQ
          </h2>
          <p className="text-stone-400 max-w-3xl mb-10">
            Wholesale rate, box packing and coverage for every series in one place. Minimum
            order is 50 boxes (mixed designs allowed) — pan-India dispatch for dealers, distributors, builders, contractors
            and architects.
          </p>
          <div className="overflow-x-auto rounded-3xl border border-stone-800">
            <table className="w-full text-left text-sm min-w-[760px]">
              <thead className="bg-stone-900 text-stone-300">
                <tr>
                  <th className="px-5 py-4 font-bold">Series</th>
                  <th className="px-5 py-4 font-bold">Designs</th>
                  <th className="px-5 py-4 font-bold">Wholesale Price</th>
                  <th className="px-5 py-4 font-bold">Box Packing</th>
                  <th className="px-5 py-4 font-bold">Coverage</th>
                  <th className="px-5 py-4 font-bold">Panel Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800 bg-stone-950">
                {SERIES_ROWS.map((row) => (
                  <tr key={row.series} className="hover:bg-stone-900/70">
                    <td className="px-5 py-4 font-semibold">
                      <Link href={row.href} className="text-amber-500 hover:text-amber-400">
                        {row.series}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-stone-300">{row.designs}</td>
                    <td className="px-5 py-4 font-bold text-amber-500">{row.price}</td>
                    <td className="px-5 py-4 text-stone-300">{row.box}</td>
                    <td className="px-5 py-4 text-stone-300">{row.coverage}</td>
                    <td className="px-5 py-4 text-stone-300">{row.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Trust block */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {[
              ['GST Tax Invoice', 'On every B2B order'],
              ['Pan-India Dispatch', 'From the Nathupur, Gurugram warehouse'],
              ['Mixed Designs', 'For dealers, in one consignment'],
              ['WhatsApp Ordering', 'Send the design code to +91 92174 00163'],
            ].map(([big, small]) => (
              <div key={big} className="rounded-2xl bg-stone-900 border border-stone-800 p-5">
                <p className="font-bold">{big}</p>
                <p className="text-stone-400 text-sm mt-1">{small}</p>
              </div>
            ))}
          </div>
          <p className="text-stone-500 text-sm mt-6">
            Warehouse: Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002.
            The full dealer process is on the{' '}
            <Link href="/wall-panel-supplier-india" className="text-amber-500 font-semibold hover:text-amber-400">
              Wall Panel Supplier in India guide
            </Link>{' '}
            page.
          </p>
        </div>
      </section>

      {/* Wholesale FAQ */}
      <section className="bg-stone-950 text-stone-100 py-16 px-4 sm:px-8 lg:px-12 border-t border-stone-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-10">
            Wall Panel Wholesale — Common Questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-2xl bg-stone-900 border border-stone-800 p-6 group">
                <summary className="font-bold cursor-pointer list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-amber-500 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-stone-300 leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
