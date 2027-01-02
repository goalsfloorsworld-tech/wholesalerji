'use client';

import React, { useState } from 'react';

export interface AccordionFaqItem {
  question: string;
  answer: string;
}

export default function ProductFaqAccordion({
  faqs,
}: {
  faqs: AccordionFaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="mt-8 border-t border-stone-200 dark:border-stone-800">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-btn-${idx}`;

        return (
          <div
            key={faq.question}
            className="border-b border-stone-200 dark:border-stone-800"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer text-base sm:text-[17px] font-semibold text-stone-900 dark:text-stone-100 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
              >
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className={`text-2xl font-light text-stone-400 leading-none shrink-0 transition-transform duration-300 ease-out ${
                    isOpen ? 'rotate-45 text-amber-600 dark:text-amber-400' : 'rotate-0'
                  }`}
                >
                  +
                </span>
              </button>
            </h3>

            {/* Smooth CSS grid-row collapse — keeps all answer text in SSR DOM for SEO & AI Overviews */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-6 text-sm sm:text-[15px] text-stone-600 dark:text-stone-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
