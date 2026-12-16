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
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col overflow-x-clip selection:bg-amber-500 selection:text-stone-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar currentPath={design.parentHref} />

      <main className="flex-1 w-full min-w-0">
        <div className="px-[clamp(20px,4vw,64px)]">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 pt-32 md:pt-40 text-[13px] text-stone-500 dark:text-stone-400">
            <Link href="/" className="py-1.5 hover:text-amber-700 dark:hover:text-amber-400">Home</Link>
            <span className="text-stone-300 dark:text-stone-700">/</span>
            <Link href="/designs" className="py-1.5 hover:text-amber-700 dark:hover:text-amber-400">Designs</Link>
            <span className="text-stone-300 dark:text-stone-700">/</span>
            <Link href={design.parentHref} className="py-1.5 hover:text-amber-700 dark:hover:text-amber-400">{design.parentLabel}</Link>
            <span className="text-stone-300 dark:text-stone-700">/</span>
            <span className="text-stone-900 dark:text-stone-100 font-semibold">{design.code}</span>
          </nav>

          {/* Photo + details — Space concept proportions */}
          <section className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-9 lg:gap-[clamp(32px,4.5vw,72px)] pt-7 pb-16">
            <DesignGallery
              installedImage={design.installedImage}
              installedAlt={design.installedAlt}
              textureImage={design.image}
              textureAlt={design.imageAlt}
            />

            <div className="min-w-0">
              <p className="text-[13px] font-semibold tracking-[0.18em] uppercase text-amber-700 dark:text-amber-400">
                {design.materialLabel}
              </p>
              <h1 className="font-bold tracking-[-0.02em] text-[clamp(38px,4.2vw,58px)] leading-[1.05] mt-3 break-words">
                {design.name}{' '}
                <span className="text-stone-500 dark:text-stone-400 text-[0.62em] font-semibold tracking-[0.02em]">
                  {design.code}
                </span>
              </h1>
              <p className="mt-4 text-[16.5px] leading-[1.65] text-stone-600 dark:text-stone-300 max-w-[52ch]">
                {design.description}
              </p>

              <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-2 mt-[30px] pt-[26px] border-t border-stone-200 dark:border-stone-800">
                <div>
                  <span className="text-4xl font-bold tracking-[-0.01em]">₹{design.price}</span>{' '}
                  <span className="text-[15px] text-stone-500 dark:text-stone-400">/ {design.priceUnit}</span>
                  {design.mrp && design.mrp > design.price && (
                    <span className="ml-2 text-stone-500 line-through">₹{design.mrp}</span>
                  )}
                </div>
                <p className="ml-auto text-right text-[13px] leading-normal text-stone-500 dark:text-stone-400">
                  Wholesale price
                  {design.boxPieces && design.priceUnit === 'piece' && (
                    <>
                      <br />
                      <strong className="text-stone-900 dark:text-stone-100 font-semibold">
                        ₹{(design.price * design.boxPieces).toLocaleString('en-IN')} per box
                      </strong>{' '}
                      of {design.boxPieces} pieces
                    </>
                  )}
                </p>
              </div>

              <dl className="mt-[26px] border-t border-stone-200 dark:border-stone-800">
                {design.specs.slice(0, 6).map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between gap-6 py-[13px] border-b border-stone-200 dark:border-stone-800 text-[14.5px]"
                  >
                    <dt className="text-stone-500 dark:text-stone-400 shrink-0">{spec.label}</dt>
                    <dd className="font-semibold text-right min-w-0">{spec.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-6 py-[13px] border-b border-stone-200 dark:border-stone-800 text-[14.5px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Box / Roll Packing</dt>
                  <dd className="font-semibold text-right min-w-0">{design.boxInfo}</dd>
                </div>
                <div className="flex justify-between gap-6 py-[13px] border-b border-stone-200 dark:border-stone-800 text-[14.5px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Minimum Order</dt>
                  <dd className="font-semibold text-right min-w-0">{design.moqInfo}</dd>
                </div>
              </dl>

              {design.boxPieces && design.priceUnit === 'piece' && (
                <DesignQuantityStepper
                  pricePerPiece={design.price}
                  boxPieces={design.boxPieces}
                  boxCoverageSqFt={design.boxCoverageSqFt}
                />
              )}

              <div className="mt-[22px] flex flex-col sm:flex-row gap-3.5">
                <DesignQuoteButton code={design.code} name={design.name} seriesLabel={design.seriesLabel} />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-[26px] py-[18px] border border-[#1e7a4c] dark:border-green-400 text-[#1e7a4c] dark:text-green-400 text-[15px] font-semibold hover:bg-[#1e7a4c] hover:text-white dark:hover:bg-green-400 dark:hover:text-stone-950 transition-colors"
                >
                  WhatsApp Us
                </a>
              </div>
              <p className="mt-[18px] text-[13.5px] text-stone-500 dark:text-stone-400 leading-[1.6]">
                Trade supply for dealers, distributors, builders, contractors and architects. Bulk
                and project pricing on call —{' '}
                <a href="tel:+919217400163" className="text-stone-900 dark:text-stone-100 font-semibold underline underline-offset-[3px]">
                  +91 92174 00163
                </a>
              </p>
            </div>
          </section>
        </div>

        {/* Trust strip — plain text, no boxes */}
        <div className="border-y border-stone-200 dark:border-stone-800">
          <div className="px-[clamp(20px,4vw,64px)] flex flex-wrap gap-y-3 py-[22px]">
            {design.features.slice(0, 5).map((f, i) => (
              <span
                key={f}
                className={`flex-1 basis-[42%] lg:basis-auto text-center text-[13px] font-semibold tracking-[0.14em] uppercase text-stone-600 dark:text-stone-300 px-4 py-1 ${
                  i > 0 ? 'lg:border-l lg:border-stone-200 lg:dark:border-stone-800' : ''
                }`}
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="px-[clamp(20px,4vw,64px)]">
          {/* Editorial + trade rows */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-[clamp(32px,5vw,90px)] py-[52px] lg:py-[72px]">
            <div className="min-w-0">
              <h2 className="font-bold tracking-[-0.01em] text-[clamp(28px,3vw,40px)] leading-[1.15]">
                Specifications — {design.code}
              </h2>
              <dl className="mt-6 border-t border-stone-200 dark:border-stone-800">
                {design.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between gap-6 py-4 border-b border-stone-200 dark:border-stone-800 text-[14.5px]"
                  >
                    <dt className="text-stone-500 dark:text-stone-400 shrink-0">{spec.label}</dt>
                    <dd className="font-semibold text-right min-w-0 max-w-[58%]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="min-w-0">
              <h2 className="font-bold tracking-[-0.01em] text-[clamp(28px,3vw,40px)] leading-[1.15]">
                Wholesale Ordering
              </h2>
              <p className="mt-[18px] text-base leading-[1.75] text-stone-600 dark:text-stone-300">
                Send design code {design.code} and your city on WhatsApp, or use the Get Wholesale
                Quote button above. Box-wise wholesale rate, MOQ and dispatch time are confirmed,
                with pan-India dispatch and GST invoice — dealers can take mixed designs in one
                consignment.
              </p>
              <dl className="mt-6 border-t border-stone-200 dark:border-stone-800">
                <div className="flex justify-between gap-6 py-4 border-b border-stone-200 dark:border-stone-800 text-[14.5px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Dispatch</dt>
                  <dd className="font-semibold text-right min-w-0 max-w-[58%]">Pan-India, from Gurugram warehouse</dd>
                </div>
                <div className="flex justify-between gap-6 py-4 border-b border-stone-200 dark:border-stone-800 text-[14.5px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Billing</dt>
                  <dd className="font-semibold text-right min-w-0 max-w-[58%]">GST invoice on every order</dd>
                </div>
                <div className="flex justify-between gap-6 py-4 border-b border-stone-200 dark:border-stone-800 text-[14.5px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Bulk pricing</dt>
                  <dd className="font-semibold text-right min-w-0 max-w-[58%]">Slab rates for dealer &amp; project orders</dd>
                </div>
                <div className="flex justify-between gap-6 py-4 border-b border-stone-200 dark:border-stone-800 text-[14.5px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Warehouse</dt>
                  <dd className="font-semibold text-right min-w-0 max-w-[58%]">
                    Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002
                  </dd>
                </div>
                <div className="flex justify-between gap-6 py-4 border-b border-stone-200 dark:border-stone-800 text-[14.5px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Support</dt>
                  <dd className="font-semibold text-right min-w-0 max-w-[58%]">WhatsApp +91 92174 00163</dd>
                </div>
              </dl>
            </div>
          </section>

          {/* Related products — internal linking within the same series */}
          {relatedDesigns.length > 0 && (
            <section className="pb-[84px]">
              <div className="flex items-baseline justify-between gap-5 border-t border-stone-200 dark:border-stone-800 pt-14">
                <h2 className="font-bold tracking-[-0.01em] text-[clamp(28px,3vw,40px)] leading-[1.15]">
                  Related Products
                </h2>
                <Link
                  href={design.parentHref}
                  className="text-sm font-semibold text-amber-700 dark:text-amber-400 py-2 whitespace-nowrap hover:underline underline-offset-[3px]"
                >
                  View all {design.seriesLabel} designs →
                </Link>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 lg:gap-x-7 lg:gap-y-11 mt-9">
                {relatedDesigns.map((d) => (
                  <Link key={d.slug} href={`/designs/${d.slug}`} className="group block min-w-0">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-stone-100 dark:bg-stone-900">
                      <Image
                        src={d.installedImage || d.image}
                        alt={d.installedAlt}
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="object-cover rounded-xl transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </span>
                    <span className="block mt-4 text-[12.5px] font-semibold tracking-[0.14em] uppercase text-stone-500 dark:text-stone-400">
                      {d.code} · {d.seriesLabel}
                    </span>
                    <span className="block mt-[5px] text-lg lg:text-xl font-semibold tracking-[-0.01em] break-words group-hover:underline underline-offset-4 decoration-amber-500">
                      {d.name}
                    </span>
                    <span className="block mt-1.5 text-[14.5px] text-stone-600 dark:text-stone-300">
                      <strong className="text-stone-900 dark:text-stone-100">₹{d.price}</strong> /{' '}
                      {d.priceUnit} · wholesale
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
