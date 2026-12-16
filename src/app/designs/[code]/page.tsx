import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import { ALL_DESIGNS, getDesignBySlug, getRelatedDesigns } from '@/data/designCatalog';

type Props = {
  params: Promise<{ code: string }>;
};

export function generateStaticParams() {
  return ALL_DESIGNS.map((d) => ({ code: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const design = getDesignBySlug(code);
  if (!design) return { title: 'Design Not Found | WholesalerJi' };

  const title = `${design.name} (${design.code}) ${design.materialLabel} Wholesale Price ₹${design.price}/${design.priceUnit} | WholesalerJi`;
  const description = `${design.name} ${design.code} — ${design.materialLabel.toLowerCase()} at wholesale price ₹${design.price} per ${design.priceUnit}. ${design.boxInfo}. Bulk supply for dealers, builders, contractors and architects with pan-India dispatch from WholesalerJi.`;
  const url = `https://wholesalerji.com/designs/${design.slug}`;
  const image = design.installedImage || design.image;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      images: [{ url: `https://wholesalerji.com${image}`, width: 1200, height: 630, alt: design.installedAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`https://wholesalerji.com${image}`],
    },
  };
}

export default async function DesignPage({ params }: Props) {
  const { code } = await params;
  const design = getDesignBySlug(code);
  if (!design) notFound();

  const related = getRelatedDesigns(design, 4);
  const url = `https://wholesalerji.com/designs/${design.slug}`;
  const whatsappText = encodeURIComponent(
    `Hi WholesalerJi, I want wholesale rates for ${design.name} (${design.code}) — ${design.materialLabel}. Please share box price, MOQ and dispatch time for my city.`
  );
  const whatsappHref = `https://wa.me/919217400163?text=${whatsappText}`;

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${design.name} (${design.code})`,
    description: design.description,
    sku: design.code,
    category: design.materialLabel,
    image: [design.installedImage, design.image]
      .filter(Boolean)
      .map((img) => `https://wholesalerji.com${img}`),
    brand: { '@type': 'Brand', name: 'WholesalerJi' },
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'INR',
      price: design.price,
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'WholesalerJi', telephone: '+919217400163' },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://wholesalerji.com' },
      { '@type': 'ListItem', position: 2, name: design.parentLabel, item: `https://wholesalerji.com${design.parentHref}` },
      { '@type': 'ListItem', position: 3, name: `${design.name} (${design.code})`, item: url },
    ],
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar currentPath={design.parentHref} />

      <main className="flex-1">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-8 text-sm text-stone-400">
          <Link href="/" className="hover:text-amber-400">Home</Link>
          <span className="mx-2">/</span>
          <Link href={design.parentHref} className="hover:text-amber-400">{design.parentLabel}</Link>
          <span className="mx-2">/</span>
          <span className="text-amber-500 font-semibold">{design.code}</span>
        </nav>

        {/* Hero: installed photo + buy box */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 grid lg:grid-cols-2 gap-10">
          <div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-stone-900 border border-stone-800">
              <Image
                src={design.installedImage || design.image}
                alt={design.installedAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute top-4 left-4 bg-stone-950/85 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-full">
                {design.code} · {design.seriesLabel}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-900 border border-stone-800">
                <Image src={design.image} alt={design.imageAlt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </div>
              <div className="rounded-2xl bg-stone-900 border border-stone-800 p-5 flex flex-col justify-center">
                <p className="uppercase tracking-[0.25em] text-amber-500 text-[11px] font-bold mb-2">Box / Roll</p>
                <p className="font-semibold leading-snug">{design.boxInfo}</p>
                <p className="text-stone-400 text-sm mt-2">{design.moqInfo}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="uppercase tracking-[0.3em] text-amber-500 text-xs font-bold mb-3">
              {design.keyword} · India
            </p>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
              {design.name}
            </h1>
            <p className="text-stone-400 mt-2">
              {design.materialLabel} · Design code {design.code} · Wholesale supply for dealers,
              distributors, builders, contractors and architects
            </p>

            <div className="flex items-end gap-3 mt-6">
              <p className="text-4xl font-black text-amber-500">
                ₹{design.price}
                <span className="text-lg text-stone-400 font-semibold"> / {design.priceUnit}</span>
              </p>
              {design.mrp && design.mrp > design.price && (
                <p className="text-stone-500 line-through mb-1">₹{design.mrp}</p>
              )}
              <p className="text-stone-400 text-sm mb-1">wholesale rate</p>
            </div>

            <p className="text-stone-300 leading-relaxed mt-6">{design.description}</p>

            <ul className="flex flex-wrap gap-2 mt-6">
              {design.features.map((f) => (
                <li key={f} className="bg-stone-900 border border-stone-800 text-stone-200 text-xs font-semibold px-3 py-1.5 rounded-full">
                  {f}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center px-8 py-4 rounded-full bg-amber-500 text-stone-950 font-bold text-sm hover:bg-amber-400 transition-colors shadow-lg"
              >
                WhatsApp Wholesale Rate — {design.code}
              </a>
              <a
                href="tel:+919217400163"
                className="inline-flex justify-center px-8 py-4 rounded-full border border-stone-700 font-bold text-sm hover:border-amber-500 hover:text-amber-400 transition-colors"
              >
                Call +91 92174 00163
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-8 text-center">
              {[
                ['GST Invoice', 'B2B billing'],
                ['Pan-India', 'Dispatch'],
                ['Nathupur', 'Gurugram warehouse'],
              ].map(([big, small]) => (
                <div key={big} className="rounded-2xl bg-stone-900 border border-stone-800 py-4 px-2">
                  <p className="font-bold text-sm">{big}</p>
                  <p className="text-stone-500 text-xs mt-0.5">{small}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pb-16 grid lg:grid-cols-2 gap-10">
          <div className="rounded-3xl bg-stone-900 border border-stone-800 p-6 md:p-8">
            <h2 className="text-2xl font-black tracking-tight mb-5">Specifications — {design.code}</h2>
            <dl className="divide-y divide-stone-800">
              {design.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-6 py-3 text-sm">
                  <dt className="text-stone-400 font-medium">{s.label}</dt>
                  <dd className="font-semibold text-right">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-3xl bg-stone-900 border border-stone-800 p-6 md:p-8">
            <h2 className="text-2xl font-black tracking-tight mb-5">Wholesale Ordering</h2>
            <ol className="space-y-4 text-stone-300 leading-relaxed list-decimal list-inside">
              <li>WhatsApp par design code <strong className="text-amber-400">{design.code}</strong> aur apna sheher bhejo.</li>
              <li>Box-wise wholesale rate, MOQ aur dispatch time confirm hoga.</li>
              <li>GST invoice ke saath pan-India dispatch — dealers mixed designs ek consignment me le sakte hain.</li>
            </ol>
            <p className="text-stone-400 text-sm mt-6">
              Warehouse: Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002.
              Bulk aur project quantity par rate WhatsApp par confirm hoga.
            </p>
            <Link href={design.parentHref} className="inline-block mt-6 text-amber-500 font-bold text-sm hover:text-amber-400">
              ← Saare {design.parentLabel} designs dekho
            </Link>
          </div>
        </section>

        {/* Related designs */}
        {related.length > 0 && (
          <section className="bg-stone-900/60 border-t border-stone-800 py-16 px-4 sm:px-8 lg:px-12">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-black tracking-tight mb-8">Related {design.seriesLabel} Designs</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {related.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/designs/${d.slug}`}
                    className="group rounded-2xl overflow-hidden bg-stone-900 border border-stone-800 hover:border-amber-500/60 transition-colors"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-stone-800">
                      <Image
                        src={d.installedImage || d.image}
                        alt={d.installedAlt}
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 bg-stone-950/80 text-amber-400 text-[11px] font-bold px-2 py-1 rounded-full">
                        {d.code}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="font-semibold leading-snug line-clamp-2">{d.name}</p>
                      <p className="text-amber-500 font-bold mt-1">
                        ₹{d.price}
                        <span className="text-stone-400 font-medium text-sm"> / {d.priceUnit}</span>
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
