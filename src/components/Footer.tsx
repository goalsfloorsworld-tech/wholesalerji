"use client";

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const [accentColor, setAccentColor] = React.useState('#F5AB40');

  React.useEffect(() => {
    if (typeof window === 'undefined') return;

    const saved = localStorage.getItem('custom-theme-color');
    if (saved && saved.startsWith('#')) {
      requestAnimationFrame(() => setAccentColor(saved));
    } else {
      const computed = getComputedStyle(document.documentElement).getPropertyValue('--color-amber-500').trim();
      if (computed && computed.startsWith('#')) {
        requestAnimationFrame(() => setAccentColor(computed));
      }
    }

    const onThemeChange = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail && typeof customEvent.detail === 'string' && customEvent.detail.startsWith('#')) {
        setAccentColor(customEvent.detail);
      }
    };

    window.addEventListener('theme-color-changed', onThemeChange);
    return () => window.removeEventListener('theme-color-changed', onThemeChange);
  }, []);

  return (
    <footer className="relative bg-stone-950 text-stone-300 overflow-hidden border-t border-stone-800/80 selection:bg-amber-500 selection:text-stone-950 flex-shrink-0">
      {/* Subtle Top Accent Line (pure CSS, zero WebGL overhead) */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none z-20"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accentColor}55 20%, ${accentColor} 50%, ${accentColor}55 80%, transparent 100%)`,
        }}
      />

      <div className="pt-12 pb-6 w-full h-full relative">
        <div className="absolute inset-0 bg-[url('/assets/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none" />

        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 mt-2">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-8 mb-8">
            {/* 1. Brand Column */}
            <div className="col-span-2 lg:col-span-4 xl:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left">
              <Link href="/" className="flex items-center justify-center sm:justify-start gap-2.5 mb-6 group">
                <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-amber-500/40 shadow-sm flex-shrink-0 bg-[#1B222B]">
                  <img
                    src="/assets/wholesalerji-logo.png"
                    alt="WholesalerJi Logo"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <span className="text-2xl font-black tracking-tight text-white flex items-center">
                  WHOLESALER<span className="text-amber-500 group-hover:text-amber-300 transition-colors">JI</span>
                </span>
              </Link>
              <p className="text-sm text-stone-400 leading-relaxed max-w-sm text-center sm:text-left mx-auto sm:mx-0">
                Transforming interiors across India with premium architectural wall panels. We bridge the gap between world-class manufacturing and your site, eliminating the middleman.
              </p>
            </div>

            {/* 2. Quick Links */}
            <div className="col-span-1 lg:col-span-2 xl:col-span-2 flex flex-col items-center sm:items-start text-center sm:text-left">
              <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-widest relative inline-block text-center sm:text-left">
                Company
                <span className="absolute -bottom-2 left-1/4 sm:left-0 w-1/2 h-0.5 bg-amber-500 rounded-full" />
              </h3>
              <ul className="space-y-4 text-sm flex flex-col items-center sm:items-start">
                <li>
                  <Link href="/about" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/wall-panels-gallery" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Installed Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Insights & Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Contact Support
                  </Link>
                </li>
                <li>
                  <Link href="/wall-panel-supplier-india" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Wall Panel Supplier in India
                  </Link>
                </li>
                <li>
                  <Link href="/designs" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    All Wholesale Designs
                  </Link>
                </li>
              </ul>
            </div>

            {/* 3. Catalogs */}
            <div className="col-span-1 lg:col-span-3 xl:col-span-3 flex flex-col items-center sm:items-start text-center sm:text-left">
              <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-widest relative inline-block text-center sm:text-left">
                Collections
                <span className="absolute -bottom-2 left-1/4 sm:left-0 w-1/2 h-0.5 bg-amber-500 rounded-full" />
              </h3>
              <ul className="space-y-4 text-sm flex flex-col items-center sm:items-start">
                <li>
                  <Link href="/wall-panels/primo" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Primo PVC Wall Panels Wholesale
                  </Link>
                </li>
                <li>
                  <Link href="/wall-panels/elite" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Elite Marble-Look PVC Panels Wholesale
                  </Link>
                </li>
                <li>
                  <Link href="/wall-panels/primo-fluted" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Primo Fluted WPC Panels Wholesale
                  </Link>
                </li>
                <li>
                  <Link href="/wall-panels/elite-fluted" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Elite Fluted WPC Panels Wholesale
                  </Link>
                </li>
                <li>
                  <Link href="/artificial-grass" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Artificial Grass Wholesale
                  </Link>
                </li>
                <li>
                  <Link href="/wall-panels" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Wall Panels Wholesale in India
                  </Link>
                </li>
                <li>
                  <Link href="/spc-flooring" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    SPC Flooring Wholesale
                  </Link>
                </li>
                <li>
                  <Link href="/wall-panels/contour" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Contour Wall Panels Wholesale
                  </Link>
                </li>
                <li>
                  <Link href="/wall-panels/versasheet" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-700 group-hover:bg-amber-500 transition-colors" />
                    Versasheet 5mm CPC Wholesale
                  </Link>
                </li>
              </ul>
            </div>

            {/* 4. Contact Details */}
            <div className="col-span-2 lg:col-span-3 xl:col-span-3 flex flex-col items-center sm:items-start text-center sm:text-left">
              <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-widest relative inline-block text-center sm:text-left">
                Contact Us
                <span className="absolute -bottom-2 left-1/4 sm:left-0 w-1/2 h-0.5 bg-amber-500 rounded-full" />
              </h3>
              <div className="space-y-4 text-sm flex flex-col items-center sm:items-start w-full">
                <a href="tel:+919217400163" className="flex items-center justify-center sm:justify-start gap-3 text-stone-300 hover:text-amber-400 transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center group-hover:border-amber-500/50 transition-colors shrink-0">
                    <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span className="font-medium tracking-wide">+91 92174 00163</span>
                </a>
                <a href="mailto:sales@wholesalerji.com" className="flex items-center justify-center sm:justify-start gap-3 text-stone-300 hover:text-amber-400 transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center group-hover:border-amber-500/50 transition-colors shrink-0">
                    <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="font-medium tracking-wide">sales@wholesalerji.com</span>
                </a>
                <div className="flex items-center sm:items-start justify-center sm:justify-start gap-3 text-stone-300 group pt-1 text-center sm:text-left">
                  <div className="w-8 h-8 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:border-amber-500/50 transition-colors shrink-0">
                    <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="font-medium leading-relaxed max-w-[260px] sm:max-w-[200px] group-hover:text-amber-400 transition-colors text-center sm:text-left">
                    Pro No 143, Village Nathupur, Aswar Mohalla, Gurugram, Haryana 122002
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Massive Typography resting on the bottom border */}
          <div className="w-full flex justify-center mt-10 mb-0 select-none pointer-events-none relative top-[2px]">
            <span className="text-[11.5vw] sm:text-[10vw] md:text-[9vw] lg:text-[110px] xl:text-[120px] font-black uppercase tracking-tighter text-stone-500/70 sm:text-stone-800/50 dark:text-stone-400/40 dark:sm:text-stone-800/60 leading-none whitespace-nowrap transition-colors">
              WHOLESALERJI
            </span>
          </div>

          <div className="border-t border-stone-800/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-xs text-stone-500">
              &copy; {new Date().getFullYear()} WholesalerJi Private Limited. All rights reserved.
            </p>
            <div className="flex items-center justify-center gap-4 text-xs text-stone-500">
              <Link href="/contact" className="hover:text-amber-500 transition-colors">Privacy Policy</Link>
              <span>•</span>
              <Link href="/contact" className="hover:text-amber-500 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
