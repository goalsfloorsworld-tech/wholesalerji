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
        className="w-full sm:w-auto inline-flex justify-center px-8 py-4 rounded-lg bg-amber-500 text-stone-950 font-bold text-sm hover:bg-amber-400 transition-colors"
      >
        Get Quote — {code}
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
