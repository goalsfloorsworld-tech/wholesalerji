'use client';

import React, { useState } from 'react';
import type { DesignEntry } from '@/data/designs/designCatalog';
import DesignCard from './DesignCard';

const SERIES_TABS = [
  { key: 'all', label: 'All Designs' },
  { key: 'primo', label: 'Primo PVC' },
  { key: 'elite', label: 'Elite Marble' },
  { key: 'primo-fluted', label: 'Primo Fluted' },
  { key: 'elite-fluted', label: 'Elite Fluted' },
  { key: 'contour', label: 'Contour CPC' },
  { key: 'versasheet', label: 'Versasheet 5mm' },
  { key: 'spc', label: 'SPC Flooring' },
  { key: 'artificial-grass', label: 'Artificial Grass' },
];

export default function DesignFilterGrid({ designs }: { designs: DesignEntry[] }) {
  const [activeTab, setActiveTab] = useState('all');

  const filtered =
    activeTab === 'all' ? designs : designs.filter((d) => d.seriesKey === activeTab);

  return (
    <section className="py-6 sm:py-8 px-4 sm:px-8 lg:px-12">
      <div className="w-full">
        {/* Category Filter Pills — centered on desktop to align with page header */}
        <div className="flex items-center justify-start sm:justify-center sm:flex-wrap gap-2 overflow-x-auto pb-4 mb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SERIES_TABS.map((tab) => {
            const count =
              tab.key === 'all'
                ? designs.length
                : designs.filter((d) => d.seriesKey === tab.key).length;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-amber-500 border-amber-500 text-stone-950'
                    : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-amber-500/60'
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Unified Design Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {filtered.map((d) => (
            <DesignCard key={d.slug} design={d} />
          ))}
        </div>
      </div>
    </section>
  );
}
