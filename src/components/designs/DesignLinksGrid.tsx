import React from 'react';
import { getDesignsBySeries, ALL_DESIGNS } from '@/data/designs/designCatalog';
import DesignCard from './DesignCard';

/**
 * Server-rendered grid linking every design to its own product-nested page.
 * Used on series pages, category pages and the wall panel hub so search
 * engines and buyers can reach all design pages from the category pages.
 */
export default function DesignLinksGrid({
  seriesKey,
  title,
  subtitle,
  hideHeader = false,
}: {
  seriesKey?: string;
  title: string;
  subtitle?: string;
  hideHeader?: boolean;
}) {
  const designs = seriesKey ? getDesignsBySeries(seriesKey) : ALL_DESIGNS;
  if (designs.length === 0) return null;

  return (
    <section className="bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 py-10 sm:py-14 px-4 sm:px-8 lg:px-12 transition-colors">
      <div className="max-w-7xl mx-auto">
        {!hideHeader && (
          <>
            <p className="uppercase tracking-[0.3em] text-amber-600 dark:text-amber-500 text-xs font-bold mb-2">
              Wholesale Designs · Pan-India Dispatch
            </p>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-2">{title}</h2>
            {subtitle && (
              <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-3xl mb-8">
                {subtitle}
              </p>
            )}
          </>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {designs.map((d) => (
            <DesignCard key={d.slug} design={d} />
          ))}
        </div>
      </div>
    </section>
  );
}
