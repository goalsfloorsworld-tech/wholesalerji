'use client';

import React, { useState } from 'react';
import GetQuoteModal from '@/components/GetQuoteModal';
import type { PanelProduct } from '@/data/types';

/**
 * Main quote button for a design page. Opens the same GetQuoteModal card
 * that the series-page product section button opens.
 */
export default function DesignQuoteButton({
  code,
  name,
  seriesLabel,
}: {
  code: string;
  name: string;
  seriesLabel: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex-1 w-full inline-flex justify-center items-center px-6 py-[18px] bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-950 text-base font-semibold tracking-[0.02em] hover:bg-amber-500 hover:text-stone-950 dark:hover:bg-amber-500 dark:hover:text-stone-950 transition-colors"
      >
        Get Wholesale Quote
      </button>
      <GetQuoteModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        activePanel={{ code, name } as PanelProduct}
        seriesLabel={seriesLabel}
        source={`${seriesLabel} - ${code} (design page)`}
      />
    </>
  );
}
