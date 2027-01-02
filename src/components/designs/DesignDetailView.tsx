import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import {
  getRelatedDesigns,
  type DesignEntry,
} from '@/data/designs/designCatalog';
import DesignQuoteButton from '@/components/designs/DesignQuoteButton';
import DesignGallery from '@/components/designs/DesignGallery';
import DesignQuantityStepper from '@/components/designs/DesignQuantityStepper';
import DesignCard from '@/components/designs/DesignCard';

export function buildDesignMetadata(design: DesignEntry): Metadata {
  const title = `${design.name} (${design.code}) ₹${design.price}/${design.priceUnit} | WholesalerJi`;
  const moqNote = design.parentHref.startsWith('/wall-panels/') ? ' MOQ 50 boxes.' : '';
  const description = `${design.name} (${design.code}) — ${design.materialLabel.toLowerCase()} at ₹${design.price}/${design.priceUnit}. ${design.boxInfo}.${moqNote} Pan-India wholesale dispatch.`;
  const url = `https://wholesalerji.com${design.href}`;
  const image = design.installedImage || design.image;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        'en-IN': url,
        'x-default': url,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'WholesalerJi',
      locale: 'en_IN',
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

export default function DesignDetailView({ design }: { design: DesignEntry }) {
  const url = `https://wholesalerji.com${design.href}`;
  const relatedDesigns = getRelatedDesigns(design, 6);
  const isWallPanel = design.parentHref.startsWith('/wall-panels/');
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
    mpn: design.code,
    category: design.materialLabel,
    image: [design.installedImage, design.image]
      .filter(Boolean)
      .map((img) => `https://wholesalerji.com${img}`),
    brand: { '@type': 'Brand', name: 'WholesalerJi' },
    manufacturer: { '@id': 'https://wholesalerji.com/#organization' },
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'INR',
      price: design.price,
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'WholesalerJi', telephone: '+919217400163' },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' },
      },
    },
  };

  const breadcrumbItems = [
    { name: 'Home', href: '/' },
    ...(isWallPanel ? [{ name: 'Wall Panels', href: '/wall-panels' }] : []),
    { name: design.parentLabel, href: design.parentHref },
    { name: 'Design', href: '/designs' },
    { name: design.code, href: design.href },
  ];

  const designFaqs = [
    {
      question: `What is the wholesale price of ${design.name} (${design.code})?`,
      answer: `${design.name} (${design.code}) is priced at ₹${design.price} per ${design.priceUnit} at wholesale rates. ${design.boxInfo}. GST invoice is provided on every order, with pan-India dispatch for dealers, distributors, builders, contractors and architects.`,
    },
    {
      question: `What is the minimum order quantity for ${design.code}?`,
      answer: `${design.moqInfo} Share design code ${design.code} and your city on WhatsApp at +91 92174 00163 to confirm the box-wise rate and dispatch time.`,
    },
    {
      question: `What material is ${design.name} (${design.code})?`,
      answer: `${design.code} is part of the ${design.seriesLabel} range and is a ${design.materialLabel.toLowerCase()}. Full specifications, packing and coverage for this design are listed in the specifications section on this page.`,
    },
    {
      question: `How do dealers and contractors order ${design.code} in bulk?`,
      answer: `Send design code ${design.code} and your city on WhatsApp at +91 92174 00163, or use the Get Wholesale Quote button on this page. WholesalerJi confirms the wholesale rate, MOQ and dispatch time, and supplies across India from Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002.`,
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: designFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.href === '/' ? 'https://wholesalerji.com' : `https://wholesalerji.com${item.href}`,
    })),
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col overflow-x-clip selection:bg-amber-500 selection:text-stone-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar currentPath={design.parentHref} />

      <main className="flex-1 w-full min-w-0">
        <div className="px-[clamp(20px,4vw,64px)]">
          {/* Breadcrumb: Home / Wall Panels / Series / Design / Code */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 pt-20 md:pt-24 text-[13px] text-stone-500 dark:text-stone-400">
            {breadcrumbItems.map((item, idx) => {
              const isLast = idx === breadcrumbItems.length - 1;
              return (
                <React.Fragment key={item.href + item.name}>
                  {idx > 0 && <span className="text-stone-300 dark:text-stone-700">/</span>}
                  {isLast ? (
                    <span className="text-stone-900 dark:text-stone-100 font-semibold">{item.name}</span>
                  ) : (
                    <Link href={item.href} className="py-1 hover:text-amber-700 dark:hover:text-amber-400">
                      {item.name}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {/* Photo + details — Space concept proportions */}
          <section className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-[clamp(28px,4vw,64px)] pt-5 pb-14">
            <DesignGallery
              installedImage={design.installedImage}
              installedAlt={design.installedAlt}
              textureImage={design.image}
              textureAlt={design.imageAlt}
            />

            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-amber-700 dark:text-amber-400">
                {design.materialLabel}
              </p>
              <h1 className="font-bold tracking-[-0.02em] text-[clamp(26px,2.9vw,40px)] leading-[1.12] mt-2.5 break-words">
                {design.name}{' '}
                <span className="text-stone-500 dark:text-stone-400 text-[0.65em] font-semibold tracking-[0.02em]">
                  {design.code}
                </span>
              </h1>
              <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.6] text-stone-600 dark:text-stone-300 max-w-[50ch]">
                {design.description}
              </p>

              <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-2 mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
                <div>
                  <span className="text-3xl font-bold tracking-[-0.01em]">₹{design.price}</span>{' '}
                  <span className="text-sm text-stone-500 dark:text-stone-400">/ {design.priceUnit}</span>
                  {design.mrp && design.mrp > design.price && (
                    <span className="ml-2 text-sm text-stone-500 line-through">₹{design.mrp}</span>
                  )}
                </div>
                <p className="ml-auto text-right text-[12.5px] leading-normal text-stone-500 dark:text-stone-400">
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

              <dl className="mt-5 border-t border-stone-200 dark:border-stone-800">
                {design.specs.slice(0, 6).map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between gap-6 py-2.5 border-b border-stone-200 dark:border-stone-800 text-[13.5px]"
                  >
                    <dt className="text-stone-500 dark:text-stone-400 shrink-0">{spec.label}</dt>
                    <dd className="font-semibold text-right min-w-0">{spec.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-6 py-2.5 border-b border-stone-200 dark:border-stone-800 text-[13.5px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Box / Roll Packing</dt>
                  <dd className="font-semibold text-right min-w-0">{design.boxInfo}</dd>
                </div>
                <div className="flex justify-between gap-6 py-2.5 border-b border-stone-200 dark:border-stone-800 text-[13.5px]">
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

              <div className="mt-5 flex flex-col sm:flex-row gap-3.5">
                <DesignQuoteButton code={design.code} name={design.name} seriesLabel={design.seriesLabel} />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-4 border border-[#1e7a4c] dark:border-green-400 text-[#1e7a4c] dark:text-green-400 text-sm font-semibold hover:bg-[#1e7a4c] hover:text-white dark:hover:bg-green-400 dark:hover:text-stone-950 transition-colors"
                >
                  WhatsApp Us
                </a>
              </div>
              <p className="mt-4 text-[13px] text-stone-500 dark:text-stone-400 leading-[1.6]">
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
          <div className="px-[clamp(20px,4vw,64px)] flex flex-wrap gap-y-3 py-5">
            {design.features.slice(0, 5).map((f, i) => (
              <span
                key={f}
                className={`flex-1 basis-[42%] lg:basis-auto text-center text-xs font-semibold tracking-[0.14em] uppercase text-stone-600 dark:text-stone-300 px-4 py-1 ${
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
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-[clamp(32px,5vw,90px)] py-12 lg:py-16">
            <div className="min-w-0">
              <h2 className="font-bold tracking-[-0.01em] text-[clamp(24px,2.5vw,34px)] leading-[1.15]">
                Specifications — {design.code}
              </h2>
              <dl className="mt-5 border-t border-stone-200 dark:border-stone-800">
                {design.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between gap-6 py-3.5 border-b border-stone-200 dark:border-stone-800 text-[14px]"
                  >
                    <dt className="text-stone-500 dark:text-stone-400 shrink-0">{spec.label}</dt>
                    <dd className="font-semibold text-right min-w-0 max-w-[58%]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="min-w-0">
              <h2 className="font-bold tracking-[-0.01em] text-[clamp(24px,2.5vw,34px)] leading-[1.15]">
                Wholesale Ordering
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-stone-600 dark:text-stone-300">
                Send design code {design.code} and your city on WhatsApp, or use the Get Wholesale
                Quote button above. Box-wise wholesale rate, MOQ and dispatch time are confirmed,
                with pan-India dispatch and GST invoice — dealers can take mixed designs in one
                consignment.
              </p>
              <dl className="mt-5 border-t border-stone-200 dark:border-stone-800">
                <div className="flex justify-between gap-6 py-3.5 border-b border-stone-200 dark:border-stone-800 text-[14px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Dispatch</dt>
                  <dd className="font-semibold text-right min-w-0 max-w-[58%]">Pan-India, from Gurugram warehouse</dd>
                </div>
                <div className="flex justify-between gap-6 py-3.5 border-b border-stone-200 dark:border-stone-800 text-[14px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Billing</dt>
                  <dd className="font-semibold text-right min-w-0 max-w-[58%]">GST invoice on every order</dd>
                </div>
                <div className="flex justify-between gap-6 py-3.5 border-b border-stone-200 dark:border-stone-800 text-[14px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Bulk pricing</dt>
                  <dd className="font-semibold text-right min-w-0 max-w-[58%]">Slab rates for dealer &amp; project orders</dd>
                </div>
                <div className="flex justify-between gap-6 py-3.5 border-b border-stone-200 dark:border-stone-800 text-[14px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Warehouse</dt>
                  <dd className="font-semibold text-right min-w-0 max-w-[58%]">
                    Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002
                  </dd>
                </div>
                <div className="flex justify-between gap-6 py-3.5 border-b border-stone-200 dark:border-stone-800 text-[14px]">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">Support</dt>
                  <dd className="font-semibold text-right min-w-0 max-w-[58%]">WhatsApp +91 92174 00163</dd>
                </div>
              </dl>
            </div>
          </section>

          {/* Visible FAQ — centered reading column with balanced space */}
          <section className="pb-16">
            <div className="border-t border-stone-200 dark:border-stone-800 pt-12">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-bold tracking-[-0.01em] text-[clamp(24px,2.5vw,34px)] leading-[1.15] text-center">
                  Frequently Asked Questions — {design.code}
                </h2>
                <div className="mt-8 border-t border-stone-200 dark:border-stone-800">
                  {designFaqs.map((faq) => (
                    <div key={faq.question} className="border-b border-stone-200 dark:border-stone-800 py-5">
                      <h3 className="text-base sm:text-lg font-semibold text-stone-900 dark:text-stone-100">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-stone-600 dark:text-stone-300 font-light leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm text-stone-600 dark:text-stone-300 text-center">
                  More from this range:{' '}
                  <Link href={design.parentHref} className="font-semibold text-amber-700 dark:text-amber-400 hover:underline underline-offset-[3px]">
                    {design.parentLabel}
                  </Link>
                  {' · '}
                  <Link href="/designs" className="font-semibold text-amber-700 dark:text-amber-400 hover:underline underline-offset-[3px]">
                    All Wholesale Designs
                  </Link>
                  {' · '}
                  <Link href="/wall-panel-supplier-india" className="font-semibold text-amber-700 dark:text-amber-400 hover:underline underline-offset-[3px]">
                    Wall Panel Supplier in India
                  </Link>
                </p>
              </div>
            </div>
          </section>

          {/* Related products — internal linking within the same series */}
          {relatedDesigns.length > 0 && (
            <section className="pb-16">
              <div className="flex items-baseline justify-between gap-5 border-t border-stone-200 dark:border-stone-800 pt-12">
                <h2 className="font-bold tracking-[-0.01em] text-[clamp(24px,2.5vw,34px)] leading-[1.15]">
                  Related Products
                </h2>
                <Link
                  href={design.parentHref}
                  className="text-sm font-semibold text-amber-700 dark:text-amber-400 py-2 whitespace-nowrap hover:underline underline-offset-[3px]"
                >
                  View all {design.seriesLabel} designs →
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
                {relatedDesigns.map((d) => (
                  <DesignCard key={d.slug} design={d} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
