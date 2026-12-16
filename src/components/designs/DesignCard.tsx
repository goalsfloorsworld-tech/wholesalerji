import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { DesignEntry } from '@/data/designs/designCatalog';

/**
 * Unified design card shared across /designs, series DesignLinksGrid,
 * and Related Products on individual design detail pages.
 */
export default function DesignCard({ design }: { design: DesignEntry }) {
  return (
    <Link
      href={design.href}
      className="group rounded-2xl overflow-hidden bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/60 transition-all shadow-sm hover:shadow-md block min-w-0"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-100 dark:bg-stone-800">
        <Image
          src={design.installedImage || design.image}
          alt={design.installedAlt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-2 left-2 bg-stone-950/85 text-amber-400 text-[11px] font-bold px-2 py-0.5 rounded">
          {design.code}
        </span>
      </div>
      <div className="p-3">
        <p className="text-sm font-semibold text-stone-900 dark:text-stone-100 leading-snug line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
          {design.name}
        </p>
        <p className="text-amber-600 dark:text-amber-500 font-bold text-sm mt-1">
          ₹{design.price}
          <span className="text-stone-500 dark:text-stone-400 font-medium text-xs"> / {design.priceUnit}</span>
        </p>
        <p className="text-stone-500 dark:text-stone-400 text-xs mt-1 truncate">{design.seriesLabel}</p>
      </div>
    </Link>
  );
}
