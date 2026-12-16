import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import DesignLinksGrid from '@/components/DesignLinksGrid';

export const metadata: Metadata = {
  title: 'Wall Panel Supplier in India — Wholesale Dealer & Distributor Guide | WholesalerJi',
  description:
    'WholesalerJi is a wall panel wholesale supplier in India for dealers, distributors, builders, contractors and architects. PVC wall panels ₹499/piece, marble-look PVC ₹549, fluted WPC ₹599, SPC flooring and artificial grass with GST invoice and pan-India dispatch.',
  alternates: { canonical: 'https://wholesalerji.com/wall-panel-supplier-india' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Wall Panel Supplier in India — Dealer & Distributor Guide | WholesalerJi',
    description:
      'Wholesale wall panels, SPC flooring and artificial grass for dealers and distributors across India. Price, MOQ, dispatch and dealer process ek page par.',
    url: 'https://wholesalerji.com/wall-panel-supplier-india',
    type: 'website',
  },
};

const SERIES = [
  { name: 'Primo PVC Wall Panels', href: '/wall-panels/primo', designs: '24', price: '₹499/piece', best: 'Dealer stock, bedrooms, TV walls' },
  { name: 'Elite Marble-Look PVC Panels', href: '/wall-panels/elite', designs: '12', price: '₹549/piece', best: 'Premium marble-look walls' },
  { name: 'Primo Fluted WPC Panels', href: '/wall-panels/primo-fluted', designs: '13', price: '₹599/piece', best: 'Fluted groove feature walls' },
  { name: 'Elite Fluted WPC Panels', href: '/wall-panels/elite-fluted', designs: '9', price: '₹599/piece', best: 'Premium fluted walls, offices' },
  { name: 'Contour Curved CPC Panels', href: '/wall-panels/contour', designs: '6', price: '₹600–₹1,800/piece', best: 'Curved architectural walls' },
  { name: 'SPC Flooring', href: '/spc-flooring', designs: '15', price: '₹180/sq.ft', best: 'Waterproof project flooring' },
  { name: 'Artificial Grass', href: '/artificial-grass', designs: '8', price: '₹45/sq.ft se', best: 'Balcony, terrace, landscape' },
];

const REGIONS = [
  { region: 'Delhi NCR', cities: 'Delhi, Gurugram, Noida, Faridabad, Ghaziabad', note: 'Warehouse Nathupur, Gurugram se sabse tez dispatch' },
  { region: 'North India', cities: 'Jaipur, Lucknow, Chandigarh, Ludhiana, Dehradun', note: 'Transport se regular consignment' },
  { region: 'West India', cities: 'Mumbai, Pune, Ahmedabad, Surat, Indore', note: 'Bulk dealer orders ke liye pallet dispatch' },
  { region: 'South India', cities: 'Bengaluru, Chennai, Hyderabad, Kochi, Coimbatore', note: 'Project aur dealer dono ke liye supply' },
  { region: 'East & Central', cities: 'Kolkata, Patna, Bhubaneswar, Raipur, Bhopal', note: 'Mixed-design consignment available' },
];

const FAQS = [
  {
    q: 'India me wall panel ka wholesale supplier kaise chunein?',
    a: 'Teen cheezein dekho: (1) price per piece aur box coverage saaf likha ho, (2) GST invoice aur warehouse ka asal address ho, (3) MOQ aur dispatch time pehle se confirm ho. WholesalerJi par Primo PVC ₹499/piece, Elite marble-look PVC ₹549/piece aur fluted WPC ₹599/piece hai, minimum order 1 box.',
  },
  {
    q: 'Dealer ya distributor banne ke liye kya chahiye?',
    a: 'Firm ka naam, sheher aur GST detail WhatsApp +91 92174 00163 par bhejo. Dealer rate, mixed-design consignment aur display support ki jaankari wahi milegi. Pehla order 1 box se bhi shuru ho sakta hai.',
  },
  {
    q: 'Kya ek consignment me alag-alag designs mil sakte hain?',
    a: 'Haan. Dealers ek hi consignment me kai series aur designs mix karke le sakte hain, taaki showroom par poori range dikhe aur stock atke nahi.',
  },
  {
    q: 'Dispatch kahan se hota hai aur kitna time lagta hai?',
    a: 'Warehouse Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002 par hai. Delhi NCR me sabse tez delivery hoti hai, baaki states me transport ke hisaab se samay lagta hai — order se pehle apne sheher ka dispatch time WhatsApp par confirm kar lo.',
  },
  {
    q: 'Wall panels ke alawa aur kya wholesale milta hai?',
    a: 'SPC flooring ₹180/sq.ft se aur artificial grass ₹45/sq.ft se wholesale milta hai. Teeno categories ek hi supplier se lene par consignment aur billing aasan ho jati hai.',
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

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar currentPath="/wall-panel-supplier-india" />
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-14 pb-12">
          <p className="uppercase tracking-[0.3em] text-amber-500 text-xs font-bold mb-3">
            Wall Panel Supplier in India · Wholesale Only
          </p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight max-w-4xl">
            Wall Panel Supplier in India — Dealer & Distributor Guide
          </h1>
          <p className="text-stone-300 max-w-3xl mt-5 leading-relaxed">
            WholesalerJi dealers, distributors, builders, contractors aur architects ko wall panels,
            SPC flooring aur artificial grass wholesale rates par supply karta hai. Ye guide price,
            MOQ, dispatch aur dealer process — sab ek page par deti hai, taaki aap bina ghume
            decision le sako.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <a
              href="https://wa.me/919217400163?text=Hi%20WholesalerJi%2C%20I%20want%20dealer%20%2F%20distributor%20wholesale%20rates%20for%20wall%20panels.%20My%20city%20is%20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center px-8 py-4 rounded-full bg-amber-500 text-stone-950 font-bold text-sm hover:bg-amber-400 transition-colors shadow-lg"
            >
              WhatsApp Par Dealer Rate Lo
            </a>
            <Link
              href="/designs"
              className="inline-flex justify-center px-8 py-4 rounded-full border border-stone-700 font-bold text-sm hover:border-amber-500 hover:text-amber-400 transition-colors"
            >
              Saare Designs Dekho
            </Link>
          </div>
        </section>

        {/* Series comparison */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pb-16">
          <h2 className="text-3xl font-black tracking-tight mb-8">Series Comparison — Price & Designs</h2>
          <div className="overflow-x-auto rounded-3xl border border-stone-800">
            <table className="w-full text-left text-sm min-w-[720px]">
              <thead className="bg-stone-900 text-stone-300">
                <tr>
                  <th className="px-5 py-4 font-bold">Series</th>
                  <th className="px-5 py-4 font-bold">Designs</th>
                  <th className="px-5 py-4 font-bold">Wholesale Price</th>
                  <th className="px-5 py-4 font-bold">Kiske Liye Best</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800">
                {SERIES.map((row) => (
                  <tr key={row.name} className="hover:bg-stone-900/70">
                    <td className="px-5 py-4 font-semibold">
                      <Link href={row.href} className="text-amber-500 hover:text-amber-400">{row.name}</Link>
                    </td>
                    <td className="px-5 py-4 text-stone-300">{row.designs}</td>
                    <td className="px-5 py-4 font-bold text-amber-500">{row.price}</td>
                    <td className="px-5 py-4 text-stone-300">{row.best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Dealer process */}
        <section className="bg-stone-900/60 border-y border-stone-800 py-16 px-4 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-black tracking-tight mb-10">Dealer / Distributor Process</h2>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                ['1. WhatsApp Karo', 'Firm naam, sheher aur GST detail +91 92174 00163 par bhejo.'],
                ['2. Rate Confirm', 'Dealer rate, MOQ (1 box se shuru) aur dispatch time confirm hoga.'],
                ['3. Mixed Consignment', 'Kai series/designs ek hi consignment me — stock atke nahi.'],
                ['4. GST Invoice + Dispatch', 'Nathupur, Gurugram warehouse se pan-India dispatch, GST bill ke saath.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-3xl bg-stone-900 border border-stone-800 p-6">
                  <p className="font-black text-amber-500 mb-2">{title}</p>
                  <p className="text-stone-300 text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Region dispatch */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16">
          <h2 className="text-3xl font-black tracking-tight mb-8">Region-Wise Dispatch</h2>
          <div className="overflow-x-auto rounded-3xl border border-stone-800">
            <table className="w-full text-left text-sm min-w-[640px]">
              <thead className="bg-stone-900 text-stone-300">
                <tr>
                  <th className="px-5 py-4 font-bold">Region</th>
                  <th className="px-5 py-4 font-bold">Main Sheher</th>
                  <th className="px-5 py-4 font-bold">Dispatch Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800">
                {REGIONS.map((row) => (
                  <tr key={row.region} className="hover:bg-stone-900/70">
                    <td className="px-5 py-4 font-semibold text-amber-500">{row.region}</td>
                    <td className="px-5 py-4 text-stone-300">{row.cities}</td>
                    <td className="px-5 py-4 text-stone-300">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-stone-500 text-sm mt-5">
            Warehouse: Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002 ·
            WhatsApp <a href="https://wa.me/919217400163" className="text-amber-500 font-semibold">+91 92174 00163</a>
          </p>
        </section>

        <DesignLinksGrid
          seriesKey="primo"
          title="Dealer Ke Liye Shuruaati Designs — Primo PVC"
          subtitle="Har design ka apna page hai price aur box packing ke saath. Poora catalog /designs par hai."
        />

        {/* FAQ */}
        <section className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 py-16">
          <h2 className="text-3xl font-black tracking-tight mb-10">Supplier Guide — Aam Sawaal</h2>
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
        </section>
      </main>
    </div>
  );
}
