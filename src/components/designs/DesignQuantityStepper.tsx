'use client';

import React, { useState } from 'react';

/**
 * Box quantity stepper with a live wholesale total, matching the
 * approved Space concept: uppercase label, one bordered stepper
 * control, total right-aligned. Shown only when the design data
 * carries real box packing (pieces per box + coverage).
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
  const [boxes, setBoxes] = useState(50);
  const pieces = boxes * boxPieces;
  const total = pieces * pricePerPiece;
  const coverage = boxCoverageSqFt ? boxes * boxCoverageSqFt : undefined;

  const buttonClass =
    'w-11 h-[46px] inline-flex items-center justify-center text-xl text-stone-900 dark:text-stone-100 hover:text-amber-700 dark:hover:text-amber-400 transition-colors disabled:opacity-40';

  return (
    <div className="flex flex-wrap items-center justify-between sm:justify-start gap-x-[18px] gap-y-3 mt-7">
      <span className="text-[13px] font-semibold tracking-[0.08em] uppercase text-stone-500 dark:text-stone-400">
        Boxes
        <span className="block normal-case tracking-normal font-normal text-xs mt-0.5">
          {boxPieces} pieces per box
        </span>
      </span>
      <div className="flex items-center border border-stone-300 dark:border-stone-700">
        <button
          type="button"
          aria-label="One box less"
          disabled={boxes <= 50}
          onClick={() => setBoxes((b) => Math.max(50, b - 1))}
          className={buttonClass}
        >
          −
        </button>
        <output aria-live="polite" className="min-w-16 text-center font-bold text-base tabular-nums">
          {boxes}
        </output>
        <button
          type="button"
          aria-label="One box more"
          onClick={() => setBoxes((b) => Math.min(999, b + 1))}
          className={buttonClass}
        >
          +
        </button>
      </div>
      <p className="w-full sm:w-auto sm:ml-auto text-right text-sm text-stone-500 dark:text-stone-400">
        <strong className="block text-[19px] text-stone-900 dark:text-stone-100">
          ₹{total.toLocaleString('en-IN')}
        </strong>
        {pieces} pieces
        {coverage ? ` · ≈ ${coverage.toLocaleString('en-IN')} sq ft` : ''}
      </p>
    </div>
  );
}
