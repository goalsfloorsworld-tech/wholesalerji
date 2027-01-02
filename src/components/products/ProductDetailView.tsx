import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import {
  PAN_INDIA_CITIES,
  getRelatedProducts,
  type ProductPageEntry,
} from '@/data/products/productCatalog';
import { toAbsoluteImageUrl } from '@/lib/imageUtils';
import ProductHeroVersasheet from '@/components/products/ProductHeroVersasheet';
import ProductShowcase from '@/components/products/ProductShowcase';
import ProductBoxCalculator from '@/components/products/ProductBoxCalculator';
import ProductFaqAccordion from '@/components/products/ProductFaqAccordion';

const BASE_URL = 'https://wholesalerji.com';
const SITE_LAST_MODIFIED = '2027-01-02';

export function buildProductMetadata(product: ProductPageEntry): Metadata {
  const url = `${BASE_URL}${product.href}`;
  const ogImg = toAbsoluteImageUrl(product.ogImage, BASE_URL);

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    keywords: product.keywords,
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
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      url,
      siteName: 'WholesalerJi',
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: product.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.seoTitle,
      description: product.seoDescription,
      images: [ogImg],
    },
    other: {
      'geo.region': 'IN-HR',
      'geo.placename': 'Gurugram, India',
    },
  };
}

export default function ProductDetailView({ product }: { product: ProductPageEntry }) {
  const url = `${BASE_URL}${product.href}`;
  const relatedProducts = getRelatedProducts(product.slug, 4);
  const whatsappHref = `https://wa.me/919217400163?text=${encodeURIComponent(product.whatsappMessage)}`;

  const breadcrumbItems = [
    { name: 'Home', href: '/' },
    ...(product.breadcrumbGroup ? [product.breadcrumbGroup] : []),
    { name: product.shortName, href: product.href },
  ];

  // Unified @graph JSON-LD structured data (100% honest, AI Overview + Rich Result ready)
  const productImages = Array.from(
    new Set([product.ogImage, ...product.heroBlades.map((b) => b.image)])
  ).map((img) => toAbsoluteImageUrl(img, BASE_URL));

  const offersSchema =
    product.lowPrice === product.highPrice
      ? {
          '@type': 'Offer',
          url,
          priceCurrency: 'INR',
          price: String(product.lowPrice),
          priceValidUntil: '2027-12-31',
          itemCondition: 'https://schema.org/NewCondition',
          availability: 'https://schema.org/InStock',
          seller: { '@id': `${BASE_URL}/#organization` },
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingDestination: {
              '@type': 'DefinedRegion',
              addressCountry: 'IN',
            },
          },
        }
      : {
          '@type': 'AggregateOffer',
          url,
          priceCurrency: 'INR',
          lowPrice: String(product.lowPrice),
          highPrice: String(product.highPrice),
          offerCount: product.showcaseItems.length,
          priceValidUntil: '2027-12-31',
          availability: 'https://schema.org/InStock',
          seller: { '@id': `${BASE_URL}/#organization` },
        };

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: product.seoTitle,
        description: product.seoDescription,
        inLanguage: 'en-IN',
        dateModified: SITE_LAST_MODIFIED,
        isPartOf: { '@id': `${BASE_URL}/#website` },
        about: { '@id': `${url}#product` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: toAbsoluteImageUrl(product.ogImage, BASE_URL),
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#product-h1', '#product-lead', '#wholesale-pricing', '#faq'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: breadcrumbItems.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: item.href === '/' ? BASE_URL : `${BASE_URL}${item.href}`,
        })),
      },
      {
        '@type': 'Product',
        '@id': `${url}#product`,
        name: product.h1,
        description: product.seoDescription,
        image: productImages,
        sku: product.schema.sku,
        mpn: product.schema.mpn,
        category: product.schema.category,
        material: product.schema.material,
        color: product.schema.color,
        brand: {
          '@type': 'Brand',
          name: 'WholesalerJi',
        },
        manufacturer: { '@id': `${BASE_URL}/#organization` },
        additionalProperty: product.priceTableRows.map((row) => ({
          '@type': 'PropertyValue',
          name: row.label,
          value: row.value,
        })),
        offers: offersSchema,
      },
      {
        '@type': 'ItemList',
        '@id': `${url}#itemlist`,
        name: `${product.shortName} Wholesale Catalogue (${product.showcaseItems.length} Designs)`,
        numberOfItems: product.showcaseItems.length,
        itemListElement: product.showcaseItems.map((d, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${BASE_URL}${d.href}`,
          item: {
            '@type': 'Product',
            name: d.name,
            sku: d.code,
            image: toAbsoluteImageUrl(d.installedImage || d.imageUrl, BASE_URL),
            url: `${BASE_URL}${d.href}`,
            brand: { '@type': 'Brand', name: 'WholesalerJi' },
          },
        })),
      },
      {
        '@type': 'HowTo',
        '@id': `${url}#howto`,
        name: product.installTitle,
        description: product.installSubtitle,
        step: product.installSteps.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.name,
          text: s.text,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: product.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
      {
        '@type': product.schema.storeType,
        '@id': `${url}#store`,
        name: product.schema.storeName,
        url,
        image: toAbsoluteImageUrl(product.ogImage, BASE_URL),
        telephone: '+919217400163',
        priceRange: product.schema.priceRange,
        parentOrganization: { '@id': `${BASE_URL}/#organization` },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Pro No 143, Village Nathupur, Aswar Mohalla',
          addressLocality: 'Gurugram',
          addressRegion: 'Haryana',
          postalCode: '122002',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: '28.4886',
          longitude: '77.1025',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '19:30',
          },
        ],
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
      },
    ],
  };

  return (
    <div className="min-h-screen w-full bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col overflow-x-clip selection:bg-amber-500 selection:text-stone-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <Navbar currentPath={product.href} />

      <main className="flex-1 w-full min-w-0">
        {/* ── 01. HERO — VERSASHEET STYLE + 3 CALM BACKGROUND SWITCHER ── */}
        <ProductHeroVersasheet
          breadcrumbItems={breadcrumbItems}
          wordmark={product.wordmark}
          h1={product.h1}
          summaryText={product.heroSummaryText}
          highlightValue={product.heroHighlightValue}
          productCode={product.schema.sku}
          productName={product.h1}
          blades={product.heroBlades}
          totalDesignsCount={product.showcaseItems.length}
          trustLine={product.heroTrustLine}
        />

        {/* ── 02. ORIGINAL PRODUCT SHOWCASE (exact component, data-driven sizing) ── */}
        <ProductShowcase
          items={product.showcaseItems}
          styleConfig={product.showcaseStyle}
          seriesLabel={product.shortName}
        />

        {/* ── 03. SLIM WHOLESALE TRADE STRIP ── */}
        <div className="w-full border-b border-stone-200 dark:border-stone-800/80 bg-white dark:bg-stone-900/30">
          <div className="w-full px-4 sm:px-8 lg:px-12 flex flex-wrap gap-y-3 py-5">
            {product.tradeStrip.map((item, idx) => (
              <span
                key={item}
                className={`flex-1 basis-[44%] lg:basis-auto text-center text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-stone-700 dark:text-stone-300 px-3 py-1 ${
                  idx > 0 ? 'lg:border-l lg:border-stone-200 lg:dark:border-stone-800' : ''
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ── 04. WHOLESALE PRICE TABLE + MINIMALIST LIVE CALCULATOR (AI Overview Ready) ── */}
        <section
          id="wholesale-pricing"
          className="w-full px-4 sm:px-8 lg:px-12 py-14 lg:py-20 border-b border-stone-200 dark:border-stone-800/80 scroll-mt-16"
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-6 min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
                Wholesale Price &amp; Packing · India
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight mt-2">
                {product.shortName} Wholesale Rate &amp; MOQ Details
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-stone-600 dark:text-stone-300 leading-relaxed max-w-[60ch]">
                Direct mill wholesale supply for dealers, distributors, builders, contractors, and
                architects across India. Minimum order quantity is{' '}
                <strong className="text-stone-950 dark:text-white">{product.moqShort}</strong> with
                GST tax invoice on every dispatch.
              </p>

              <div className="mt-6 overflow-x-auto border-t border-stone-200 dark:border-stone-800">
                <table className="w-full text-left border-collapse">
                  <caption className="sr-only">{product.priceTableCaption}</caption>
                  <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                    {product.priceTableRows.map((row) => (
                      <tr key={row.label}>
                        <th
                          scope="row"
                          className="py-3.5 pr-4 text-sm font-normal text-stone-500 dark:text-stone-400"
                        >
                          {row.label}
                        </th>
                        <td className="py-3.5 pl-4 text-sm font-bold text-right text-stone-900 dark:text-stone-100">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <ProductBoxCalculator productName={product.shortName} config={product.calculator} />
            </div>
          </div>
        </section>

        {/* ── 05. TRENDING & MOST-ORDERED DESIGNS (Only 6 famous picks) ── */}
        <section
          id="trending"
          className="w-full px-4 sm:px-8 lg:px-12 py-14 lg:py-20 border-b border-stone-200 dark:border-stone-800/80 scroll-mt-16"
        >
          <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
                Most Ordered · Fast Moving
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight mt-2">
                Trending {product.shortName} Designs in India
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-stone-600 dark:text-stone-300 max-w-[65ch]">
                {product.trendingSubtitle}
              </p>
            </div>
            <Link
              href="/designs"
              className="text-sm font-bold text-amber-700 dark:text-amber-400 hover:underline underline-offset-4 whitespace-nowrap"
            >
              Browse All Wholesale Designs →
            </Link>
          </div>

          <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {product.trendingItems.map((item) => (
              <Link
                key={item.code}
                href={item.href}
                className="group flex flex-col min-w-0 rounded-2xl overflow-hidden bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/70 transition-colors"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-stone-100 dark:bg-stone-800">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-stone-950/85 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                    {item.tag}
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400 tracking-wide">
                    {item.code}
                  </p>
                  <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 leading-snug line-clamp-2 mt-0.5 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs font-semibold text-stone-600 dark:text-stone-400 mt-1.5">
                    {item.priceText}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── 06. INSTALLED PROJECT IMAGES + VIEW ALL GALLERY BUTTON ── */}
        <section
          id="installed-gallery"
          className="w-full px-4 sm:px-8 lg:px-12 py-14 lg:py-20 border-b border-stone-200 dark:border-stone-800/80 scroll-mt-16"
        >
          <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
                Real Site Photos
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight mt-2">
                {product.applicationsTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-stone-600 dark:text-stone-300 max-w-[65ch]">
                {product.applicationsSubtitle}
              </p>
            </div>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {product.applications.map((space) => (
              <figure
                key={space.title}
                className="group m-0 rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-100 dark:bg-stone-800">
                  <Image
                    src={space.image}
                    alt={space.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <figcaption className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.08em]">
                    <span className="text-amber-700 dark:text-amber-400">{space.badge}</span>
                    {space.designCode && space.designHref && (
                      <Link
                        href={space.designHref}
                        className="text-stone-500 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-400 underline underline-offset-2"
                      >
                        {space.designCode}
                      </Link>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold mt-1.5">{space.title}</h3>
                  <p className="text-sm text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                    {space.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-9 flex justify-center">
            <Link
              href="/wall-panels-gallery"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black uppercase tracking-[0.14em] hover:bg-amber-500 hover:text-stone-950 dark:hover:bg-amber-500 dark:hover:text-stone-950 transition-colors"
            >
              <span>View All Installed Photos</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* ── 07. CONSTRUCTION / ANATOMY + COMPARISON TABLE (Featured Snippet Magnet) ── */}
        <section
          id="comparison"
          className="w-full px-4 sm:px-8 lg:px-12 py-14 lg:py-20 border-b border-stone-200 dark:border-stone-800/80 scroll-mt-16"
        >
          <div className="mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
              Engineering &amp; Core Structure
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight mt-2">
              {product.anatomyTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-stone-600 dark:text-stone-300 max-w-[65ch]">
              {product.anatomySubtitle}
            </p>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
              {product.anatomyItems.slice(0, 4).map((item) => (
                <article
                  key={item.step}
                  className="border-t-2 border-stone-900 dark:border-stone-200 pt-4"
                >
                  <span className="text-xs font-bold tracking-[0.16em] text-amber-700 dark:text-amber-400">
                    {item.step}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold mt-2">{item.title}</h3>
                  <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 mt-1">
                    {item.spec}
                  </p>
                  <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mt-2.5">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="pt-10 border-t border-stone-200 dark:border-stone-800">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
              Side-by-Side Comparison
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight mt-2">
              {product.comparison.title}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-stone-600 dark:text-stone-300 max-w-[65ch]">
              {product.comparison.subtitle}
            </p>

            <div className="mt-7 w-full overflow-x-auto border border-stone-200 dark:border-stone-800 rounded-2xl bg-white dark:bg-stone-900/40">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <caption className="sr-only">{product.comparison.caption}</caption>
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-100/80 dark:bg-stone-900">
                    {product.comparison.headers.map((header, idx) => (
                      <th
                        key={header}
                        scope="col"
                        className={`px-5 py-4 text-xs font-bold uppercase tracking-[0.08em] ${
                          idx === 1
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-stone-700 dark:text-stone-300'
                        }`}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {product.comparison.rows.map((row, rIdx) => (
                    <tr
                      key={`${row[0]}-${rIdx}`}
                      className="border-b last:border-b-0 border-stone-200 dark:border-stone-800"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={`${cIdx}-${cell}`}
                          className={`px-5 py-4 text-sm leading-relaxed ${
                            cIdx === 0
                              ? 'font-semibold text-stone-900 dark:text-stone-100'
                              : cIdx === 1
                              ? 'font-medium text-stone-900 dark:text-stone-100 bg-amber-50/40 dark:bg-amber-500/5'
                              : 'text-stone-600 dark:text-stone-300'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── 08. PAN-INDIA DISPATCH + INSTALLATION STEPS (HowTo Schema) ── */}
        <section
          id="installation"
          className="w-full px-4 sm:px-8 lg:px-12 py-14 lg:py-20 border-b border-stone-200 dark:border-stone-800/80 scroll-mt-16"
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-7 min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
                Installation Guide
              </p>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-2">
                {product.installTitle}
              </h2>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
                {product.installSubtitle}
              </p>
              <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 list-none p-0">
                {product.installSteps.map((step, idx) => (
                  <li
                    key={step.name}
                    className="border-t border-stone-200 dark:border-stone-800 pt-4"
                  >
                    <span className="text-xs font-bold tracking-[0.14em] text-amber-700 dark:text-amber-400">
                      STEP 0{idx + 1}
                    </span>
                    <h3 className="text-base font-bold mt-1.5">{step.name}</h3>
                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mt-1.5">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
                Pan-India B2B Supply
              </p>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-2">
                Wholesale Dispatch Across India
              </h2>
              <p className="mt-3 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                Supplied directly from our Gurugram warehouse (Pro No 143, Village Nathupur, Aswar
                Mohalla, Haryana 122002) with GST billing for dealers, distributors, builders, and
                contractors.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {PAN_INDIA_CITIES.map((city) => (
                  <li
                    key={city}
                    className="text-xs font-medium text-stone-700 dark:text-stone-300 px-3 py-1.5 rounded-full border border-stone-200 dark:border-stone-800"
                  >
                    {city}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 bg-[#1e7a4c] hover:bg-[#17613c] text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors"
                >
                  WhatsApp Wholesale Desk
                </a>
                <a
                  href="tel:+919217400163"
                  className="inline-flex items-center justify-center px-6 py-3 border border-stone-300 dark:border-stone-700 text-xs font-bold uppercase tracking-wider rounded-full hover:border-amber-500 transition-colors"
                >
                  Call +91 92174 00163
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── 09. VISIBLE SSR FAQ ACCORDION (native <details> matching FAQPage JSON-LD) ── */}
        <section
          id="faq"
          className="w-full px-4 sm:px-8 lg:px-12 py-14 lg:py-20 border-b border-stone-200 dark:border-stone-800/80 scroll-mt-16"
        >
          <div className="max-w-4xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400 text-center">
              Frequently Asked Questions
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight mt-2 text-center">
              {product.shortName} Wholesale FAQs
            </h2>

            <ProductFaqAccordion faqs={product.faqs} />

            <p className="mt-7 text-sm text-stone-600 dark:text-stone-300 text-center">
              More links:{' '}
              <Link
                href={product.parentHubHref}
                className="font-semibold text-amber-700 dark:text-amber-400 hover:underline underline-offset-4"
              >
                {product.parentHubLabel}
              </Link>
              {' · '}
              <Link
                href="/wall-panel-supplier-india"
                className="font-semibold text-amber-700 dark:text-amber-400 hover:underline underline-offset-4"
              >
                Wall Panel Supplier in India
              </Link>
              {' · '}
              <Link
                href="/blog"
                className="font-semibold text-amber-700 dark:text-amber-400 hover:underline underline-offset-4"
              >
                Buying Guides
              </Link>
              {' · '}
              <Link
                href="/contact"
                className="font-semibold text-amber-700 dark:text-amber-400 hover:underline underline-offset-4"
              >
                Contact Support
              </Link>
            </p>
          </div>
        </section>

        {/* ── 10. RELATED WHOLESALE PRODUCTS ── */}
        <section className="w-full px-4 sm:px-8 lg:px-12 py-14 lg:py-20">
          <div className="w-full flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
                Other Wholesale Collections
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight mt-2">
                Explore Related Products
              </h2>
            </div>
            <Link
              href="/wall-panels"
              className="text-sm font-bold text-amber-700 dark:text-amber-400 hover:underline underline-offset-4"
            >
              View all wall panels →
            </Link>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.href}
                className="group rounded-2xl overflow-hidden bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/60 transition-colors flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-stone-100 dark:bg-stone-800 overflow-hidden">
                  <Image
                    src={rel.cardImage}
                    alt={rel.cardImageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-stone-950/85 text-amber-400 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                    {rel.badge}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-base font-bold group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                    {rel.shortName}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 line-clamp-2">
                    {rel.tagline}
                  </p>
                  <p className="mt-auto pt-3 text-sm font-bold text-amber-700 dark:text-amber-400">
                    {rel.priceDisplay}{' '}
                    <span className="text-xs font-normal text-stone-500 dark:text-stone-400">
                      / {rel.priceUnit} · {rel.designCountLabel}
                    </span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
