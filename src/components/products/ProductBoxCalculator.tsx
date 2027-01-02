'use client';

import React, { useState } from 'react';

export interface CalculatorConfig {
  mode: 'box' | 'sheet' | 'roll';
  unitLabel: string;
  unitLabelPlural: string;
  coveragePerUnitSqFt: number;
  pricePerUnit: number;
  piecesPerUnit?: number;
  defaultAreaSqFt: number;
  minMoqUnits: number;
  note?: string;
}

const PRESETS = [100, 500, 1000, 2500, 5000];

export default function ProductBoxCalculator({
  productName,
  config,
}: {
  productName: string;
  config: CalculatorConfig;
}) {
  const [areaInput, setAreaInput] = useState<string>(String(config.defaultAreaSqFt));
  const parsed = Number(areaInput);
  const safeArea = Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 100000) : config.defaultAreaSqFt;
  const withWastage = Math.ceil(safeArea * 1.1);
  const unitsNeeded = Math.max(1, Math.ceil(withWastage / config.coveragePerUnitSqFt));
  const actualCoverage = Math.round(unitsNeeded * config.coveragePerUnitSqFt);
  const estTotal = Math.round(unitsNeeded * config.pricePerUnit);
  const totalPieces = config.piecesPerUnit ? unitsNeeded * config.piecesPerUnit : undefined;
  const belowMoq = unitsNeeded < config.minMoqUnits;

  const whatsappText = encodeURIComponent(
    `Hi WholesalerJi, I need a wholesale quote for ${productName}.\nArea: ${safeArea} sq.ft (+10% wastage = ${withWastage} sq.ft)\nQty: ${unitsNeeded} ${
      unitsNeeded === 1 ? config.unitLabel : config.unitLabelPlural
    } (~${actualCoverage} sq.ft)\nPlease share GST rate and dispatch time for my city.`
  );

  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
          Quantity Estimator
        </p>
        <span className="text-xs text-stone-500 dark:text-stone-400">
          +10% wastage
        </span>
      </div>
      <h3 className="text-2xl sm:text-3xl font-black tracking-tight mt-2">
        Estimate {config.unitLabelPlural} &amp; Cost
      </h3>

      {/* Clean single-axis input + preset row */}
      <div className="mt-6 pb-5 border-b border-stone-200 dark:border-stone-800">
        <label
          htmlFor={`calc-area-${config.mode}`}
          className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-500 dark:text-stone-400 mb-2"
        >
          Wall / Floor Area (sq.ft)
        </label>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <input
            id={`calc-area-${config.mode}`}
            type="number"
            inputMode="numeric"
            min={10}
            max={100000}
            step={10}
            value={areaInput}
            onChange={(e) => setAreaInput(e.target.value)}
            className="w-full sm:w-44 px-3.5 py-2.5 text-xl font-bold tabular-nums bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg focus:outline-none focus:border-amber-500"
          />

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {PRESETS.map((preset) => {
              const isSelected = safeArea === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAreaInput(String(preset))}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    isSelected
                      ? 'bg-stone-950 text-white border-stone-950 dark:bg-white dark:text-stone-950 dark:border-white'
                      : 'border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-amber-500'
                  }`}
                >
                  {preset.toLocaleString('en-IN')}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Crisp aligned outputs (2x2 on phone, 4-col on desktop) */}
      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-5 py-6 border-b border-stone-200 dark:border-stone-800">
        <div>
          <dt className="text-[11px] uppercase tracking-[0.1em] text-stone-500 dark:text-stone-400">
            {config.unitLabelPlural}
          </dt>
          <dd className="mt-1 text-2xl font-black tabular-nums text-stone-950 dark:text-white leading-tight">
            {unitsNeeded.toLocaleString('en-IN')}
          </dd>
        </div>

        {totalPieces !== undefined ? (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.1em] text-stone-500 dark:text-stone-400">
              Pieces
            </dt>
            <dd className="mt-1 text-2xl font-black tabular-nums text-stone-950 dark:text-white leading-tight">
              {totalPieces.toLocaleString('en-IN')}
            </dd>
          </div>
        ) : (
          <div>
            <dt className="text-[11px] uppercase tracking-[0.1em] text-stone-500 dark:text-stone-400">
              With Wastage
            </dt>
            <dd className="mt-1 text-2xl font-black tabular-nums text-stone-950 dark:text-white leading-tight">
              {withWastage.toLocaleString('en-IN')}
            </dd>
          </div>
        )}

        <div>
          <dt className="text-[11px] uppercase tracking-[0.1em] text-stone-500 dark:text-stone-400">
            Coverage
          </dt>
          <dd className="mt-1 text-2xl font-black tabular-nums text-stone-950 dark:text-white leading-tight">
            {actualCoverage.toLocaleString('en-IN')}
            <span className="text-xs font-medium text-stone-500 dark:text-stone-400 ml-1">
              sq.ft
            </span>
          </dd>
        </div>

        <div>
          <dt className="text-[11px] uppercase tracking-[0.1em] text-stone-500 dark:text-stone-400">
            Est. Value
          </dt>
          <dd className="mt-1 text-2xl font-black tabular-nums text-amber-700 dark:text-amber-400 leading-tight">
            ₹{estTotal.toLocaleString('en-IN')}
          </dd>
        </div>
      </dl>

      {/* Clean footer row: note + single crisp action */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
          {belowMoq
            ? `Wholesale MOQ is ${config.minMoqUnits} ${config.unitLabelPlural} (mixed designs allowed). `
            : 'Qualifies for wholesale rate. '}
          {config.note || 'GST & transport freight extra.'}
        </p>

        <a
          href={`https://wa.me/919217400163?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#1e7a4c] hover:bg-[#17613c] text-white text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0"
        >
          Send on WhatsApp
        </a>
      </div>
    </div>
  );
}
