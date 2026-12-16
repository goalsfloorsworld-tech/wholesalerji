'use client';

import React, { useState } from 'react';

/**
 * Box quantity stepper with a live wholesale total, shown only when the
 * design data carries real box packing (pieces per box + coverage).
 * Final box-wise rate is still confirmed on WhatsApp / quote.
 */
export default function DesignQuantityStepper({
  pricePerPiece,
  boxPieces,
  boxCoverageSqFt,
}: {
  pricePerPiece: number;
  boxPieces: number;
  boxCoverageSqFt?: number;
}) {
  const [boxes, setBoxes] = useState(10);
  const pieces = boxes * boxPieces;
  const total = pieces * pricePerPiece;
  const coverage = boxCoverageSqFt ? boxes * boxCoverageSqFt : undefined;

  const buttonClass =
    'w-10 h-10 inline-flex items-center justify-center rounded-lg border border-stone-300 dark:border-stone-700 text-lg font-bold hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors disabled:opacity-40';

  return (
    <div className="mt-8">
      <p className="text-sm text-stone-500 dark:text-stone-400 mb-3">
        Boxes ({boxPieces} pieces per box)
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Decrease boxes"
            disabled={boxes <= 1}
            onClick={() => setBoxes((b) => Math.max(1, b - 1))}
            className={buttonClass}
          >
            −
          </button>
          <span className="w-12 text-center text-xl font-black tabular-nums">{boxes}</span>
          <button
            type="button"
            aria-label="Increase boxes"
            onClick={() => setBoxes((b) => b + 1)}
            className={buttonClass}
          >
            +
          </button>
        </div>
        <p className="text-sm text-stone-600 dark:text-stone-300">
          {pieces} pieces
          {coverage ? ` · covers ${coverage.toLocaleString('en-IN')} sq.ft` : ''}
        </p>
      </div>
      <p className="mt-3 text-sm text-stone-600 dark:text-stone-300">
        Estimated wholesale total{' '}
        <span className="text-xl font-black text-amber-600 dark:text-amber-500">
          ₹{total.toLocaleString('en-IN')}
        </span>{' '}
        — final box rate, MOQ and dispatch confirmed on quote.
      </p>
    </div>
  );
}
