import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getDesignsBySeries, ALL_DESIGNS } from '@/data/designCatalog';

/**
 * Server-rendered grid linking every design to its own /designs/[code] page.
 * Used on series pages, category pages and the wall panel hub so search
 * engines and buyers can reach all design pages from the category pages.
 */
export default function DesignLinksGrid({
  seriesKey,
  title,
  subtitle,
}: {
  seriesKey?: string;
  title: string;
  subtitle?: string;
}) {
  const designs = seriesKey ? getDesignsBySeries(seriesKey) : ALL_DESIGNS;
  if (designs.length === 0) return null;

  return (
    <section className="bg-stone-950 text-stone-100 py-16 px-4 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <p className="uppercase tracking-[0.3em] text-amber-500 text-xs font-bold mb-3">
          Wholesale Designs · Pan-India Dispatch
        </p>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-3">{title}</h2>
        {subtitle && <p className="text-stone-400 max-w-3xl mb-10">{subtitle}</p>}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {designs.map((d) => (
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
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2 left-2 bg-stone-950/80 text-amber-400 text-[11px] font-bold px-2 py-1 rounded-full">
                  {d.code}
                </span>
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold leading-snug line-clamp-2">{d.name}</p>
                <p className="text-amber-500 font-bold text-sm mt-1">
                  ₹{d.price}
                  <span className="text-stone-400 font-medium"> / {d.priceUnit}</span>
                </p>
                <p className="text-stone-500 text-xs mt-1">{d.seriesLabel}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
