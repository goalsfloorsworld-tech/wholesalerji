import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import { ALL_DESIGNS, getDesignBySlug, getRelatedDesigns } from '@/data/designCatalog';
import DesignQuoteButton from '@/components/DesignQuoteButton';
import DesignGallery from '@/components/DesignGallery';
import DesignQuantityStepper from '@/components/DesignQuantityStepper';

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

  const url = `https://wholesalerji.com/designs/${design.slug}`;
  const relatedDesigns = getRelatedDesigns(design, 6);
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
      { '@type': 'ListItem', position: 2, name: 'Designs', item: 'https://wholesalerji.com/designs' },
      { '@type': 'ListItem', position: 3, name: design.parentLabel, item: `https://wholesalerji.com${design.parentHref}` },
      { '@type': 'ListItem', position: 4, name: `${design.name} (${design.code})`, item: url },
    ],
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar currentPath={design.parentHref} />

      <main className="flex-1 w-full">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="w-full px-4 sm:px-8 lg:px-16 pt-32 md:pt-40 text-sm text-stone-500 dark:text-stone-400 flex flex-wrap items-center gap-x-2 gap-y-1">
          <Link href="/" className="hover:text-amber-600 dark:hover:text-amber-400">Home</Link>
          <span>/</span>
          <Link href="/designs" className="hover:text-amber-600 dark:hover:text-amber-400">Designs</Link>
          <span>/</span>
          <Link href={design.parentHref} className="hover:text-amber-600 dark:hover:text-amber-400">{design.parentLabel}</Link>
          <span>/</span>
          <span className="text-amber-600 dark:text-amber-500 font-semibold">{design.code}</span>
        </nav>

        {/* Photo + details, full width */}
        <section className="w-full px-4 sm:px-8 lg:px-16 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
          <DesignGallery
            installedImage={design.installedImage}
            installedAlt={design.installedAlt}
            textureImage={design.image}
            textureAlt={design.imageAlt}
            caption={`${design.code} · ${design.seriesLabel} — installed view and texture close-up`}
          />

          <div className="min-w-0">
            <p className="uppercase tracking-[0.3em] text-amber-600 dark:text-amber-500 text-xs font-bold mb-3">
              {design.keyword} · India
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight break-words">
              {design.name}
            </h1>
            <p className="text-stone-500 dark:text-stone-400 mt-2">
              {design.materialLabel} · Design code {design.code} · Wholesale supply for dealers,
              distributors, builders, contractors and architects
            </p>

            <div className="flex flex-wrap items-end gap-x-3 gap-y-1 mt-6">
              <p className="text-4xl font-black text-amber-600 dark:text-amber-500">
                ₹{design.price}
                <span className="text-lg text-stone-500 dark:text-stone-400 font-semibold"> / {design.priceUnit}</span>
              </p>
              {design.mrp && design.mrp > design.price && (
                <p className="text-stone-500 line-through mb-1">₹{design.mrp}</p>
              )}
              <p className="text-stone-500 dark:text-stone-400 text-sm mb-1">wholesale rate</p>
            </div>

            <p className="text-stone-700 dark:text-stone-300 leading-relaxed mt-6">{design.description}</p>

            <p className="text-stone-700 dark:text-stone-300 text-sm mt-6 leading-relaxed">
              {design.features.join('  ·  ')}
            </p>

            <dl className="mt-8 border-t border-stone-200 dark:border-stone-800">
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3 text-sm border-b border-stone-200 dark:border-stone-800">
                <dt className="text-stone-500 dark:text-stone-400">Box / Roll Packing</dt>
                <dd className="font-semibold text-right">{design.boxInfo}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3 text-sm border-b border-stone-200 dark:border-stone-800">
                <dt className="text-stone-500 dark:text-stone-400">Minimum Order</dt>
                <dd className="font-semibold text-right max-w-md">{design.moqInfo}</dd>
              </div>
            </dl>

            {design.boxPieces && design.priceUnit === 'piece' && (
              <DesignQuantityStepper
                pricePerPiece={design.price}
                boxPieces={design.boxPieces}
                boxCoverageSqFt={design.boxCoverageSqFt}
              />
            )}

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <DesignQuoteButton code={design.code} name={design.name} seriesLabel={design.seriesLabel} />
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex justify-center px-8 py-4 rounded-lg border border-stone-300 dark:border-stone-700 font-bold text-sm hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              >
                WhatsApp Wholesale Rate
              </a>
              <a
                href="tel:+919217400163"
                className="w-full sm:w-auto inline-flex justify-center px-8 py-4 rounded-lg border border-stone-300 dark:border-stone-700 font-bold text-sm hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              >
                Call +91 92174 00163
              </a>
            </div>
          </div>
        </section>

        {/* Specs + ordering, plain lines, no boxes */}
        <section className="w-full px-4 sm:px-8 lg:px-16 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 border-t border-stone-200 dark:border-stone-800 pt-10">
          <div className="min-w-0">
            <h2 className="text-2xl font-black tracking-tight mb-4">Specifications — {design.code}</h2>
            <dl>
              {design.specs.map((spec) => (
                <div key={spec.label} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3 text-sm border-b border-stone-200 dark:border-stone-800">
                  <dt className="text-stone-500 dark:text-stone-400">{spec.label}</dt>
                  <dd className="font-semibold text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <h2 className="text-2xl font-black tracking-tight mb-4">Wholesale Ordering</h2>
            <ol className="space-y-3 text-stone-700 dark:text-stone-300 leading-relaxed list-decimal list-inside">
              <li>Send design code <strong className="text-amber-600 dark:text-amber-400">{design.code}</strong> and your city on WhatsApp, or use the Get Quote button above.</li>
              <li>Box-wise wholesale rate, MOQ and dispatch time are confirmed.</li>
              <li>Pan-India dispatch with GST invoice — dealers can take mixed designs in one consignment.</li>
            </ol>
            <p className="text-stone-500 dark:text-stone-400 text-sm mt-6 leading-relaxed">
              Warehouse: Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002.
              Rates for bulk and project quantities are confirmed on WhatsApp.
            </p>
            <Link href={design.parentHref} className="inline-block mt-6 text-amber-600 dark:text-amber-500 font-bold text-sm hover:text-amber-600 dark:hover:text-amber-400">
              ← View all {design.parentLabel} designs
            </Link>
          </div>
        </section>

        {/* Related products — internal linking within the same series */}
        {relatedDesigns.length > 0 && (
          <section className="w-full px-4 sm:px-8 lg:px-16 pb-16 border-t border-stone-200 dark:border-stone-800 pt-10">
            <h2 className="text-2xl font-black tracking-tight mb-2">Related Products</h2>
            <p className="text-stone-500 dark:text-stone-400 text-sm mb-8">
              More {design.seriesLabel} designs at wholesale rates. Open any design to see its
              price, box packing, MOQ and specifications.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-x-4 gap-y-8">
              {relatedDesigns.map((d) => (
                <Link key={d.slug} href={`/designs/${d.slug}`} className="group min-w-0">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-900">
                    <Image
                      src={d.installedImage || d.image}
                      alt={d.installedAlt}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 16vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-amber-600 dark:text-amber-500 text-xs font-bold mt-3">{d.code}</p>
                  <p className="text-sm font-semibold leading-snug mt-1 break-words">{d.name}</p>
                  <p className="text-stone-700 dark:text-stone-300 text-sm mt-1">
                    ₹{d.price}
                    <span className="text-stone-500"> / {d.priceUnit}</span>
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
