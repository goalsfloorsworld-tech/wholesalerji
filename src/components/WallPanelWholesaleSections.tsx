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
];

const FAQS = [
  {
    q: 'Wall panel wholesale price per piece kya hai?',
    a: 'Primo PVC wall panels ₹499/piece, Elite marble-look PVC ₹549/piece aur fluted WPC panels ₹599/piece se shuru hain. Contour curved panels ₹600–₹1,800/piece hain, width ke hisaab se. Bulk aur dealer quantity par rate WhatsApp +91 92174 00163 par confirm hoga.',
  },
  {
    q: 'Minimum order quantity (MOQ) kitna hai?',
    a: 'Minimum order 1 box hai. Panel box me 10 pieces aate hain aur ek box lagbhag 95 sq.ft cover karta hai. Dealers ek consignment me mixed designs bhi le sakte hain.',
  },
  {
    q: 'Kya aap poore India me dispatch karte hain?',
    a: 'Haan, warehouse Nathupur, Gurugram (122002) se pan-India dispatch hota hai. Delhi NCR me tez delivery aur baaki states me transport ke hisaab se samay lagta hai — apna sheher WhatsApp par bhejo, dispatch time confirm kar denge.',
  },
  {
    q: 'Dealer ya distributor kaise banein?',
    a: 'WhatsApp +91 92174 00163 par apni firm ka naam, sheher aur GST detail bhejo. Dealer rate, display support aur mixed-design consignment ki jaankari wahi milegi. Supplier guide page par poora process bhi diya hai.',
  },
  {
    q: 'GST invoice milta hai kya?',
    a: 'Haan, har wholesale order par GST tax invoice milta hai, jo dealers, builders aur contractors ke B2B billing ke liye zaroori hai.',
  },
  {
    q: 'PVC aur WPC fluted panel me kya farak hai?',
    a: 'Primo aur Elite flat panels PVC hain — seamless, waterproof aur halke. Primo Fluted aur Elite Fluted WPC hain — 9mm fluted profile ke saath zyada majboot aur premium groove look dete hain. Dono hi termite-proof aur moisture-proof hain.',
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
      <section className="bg-stone-950 text-stone-100 py-16 px-4 sm:px-8 lg:px-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-amber-500 text-xs font-bold mb-3">
            Wall Panel Wholesale Price · India
          </p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
            Wholesale Price, Box Packing & MOQ
          </h2>
          <p className="text-stone-400 max-w-3xl mb-10">
            Har series ka wholesale rate, box packing aur coverage ek jagah. Minimum order 1 box
            hai — dealers, distributors, builders, contractors aur architects ke liye pan-India
            dispatch.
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
              ['GST Tax Invoice', 'Har B2B order par'],
              ['Pan-India Dispatch', 'Nathupur, Gurugram warehouse se'],
              ['Mixed Designs', 'Ek consignment me dealer ke liye'],
              ['WhatsApp Ordering', '+91 92174 00163 par design code bhejo'],
            ].map(([big, small]) => (
              <div key={big} className="rounded-2xl bg-stone-900 border border-stone-800 p-5">
                <p className="font-bold">{big}</p>
                <p className="text-stone-400 text-sm mt-1">{small}</p>
              </div>
            ))}
          </div>
          <p className="text-stone-500 text-sm mt-6">
            Warehouse: Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002.
            Dealer banne ka poora process{' '}
            <Link href="/wall-panel-supplier-india" className="text-amber-500 font-semibold hover:text-amber-400">
              Wall Panel Supplier in India guide
            </Link>{' '}
            par hai.
          </p>
        </div>
      </section>

      {/* Wholesale FAQ */}
      <section className="bg-stone-950 text-stone-100 py-16 px-4 sm:px-8 lg:px-12 border-t border-stone-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-10">
            Wall Panel Wholesale — Aam Sawaal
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
