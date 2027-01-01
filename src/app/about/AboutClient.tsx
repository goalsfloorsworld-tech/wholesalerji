"use client";

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import Image from 'next/image';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Section Refs
  const introRef = useRef<HTMLDivElement>(null);
  const journeyPinRef = useRef<HTMLDivElement>(null);
  const journeyScrollRef = useRef<HTMLDivElement>(null);
  const problemRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });
    if (typeof window !== 'undefined') {
      (window as unknown as { __lenis?: Lenis | null }).__lenis = lenis;
    }

    lenis.on('scroll', ScrollTrigger.update);
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      // Support for prefers-reduced-motion
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. Cinematic Opening Animation
      const tlIntro = gsap.timeline();
      if (!prefersReducedMotion) {
        tlIntro.to('.intro-text-1', { opacity: 0, y: -50, duration: 1, delay: 2, ease: "power3.inOut" })
               .fromTo('.intro-text-2', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.5")
               .fromTo('.intro-text-3', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "+=0.2");
      } else {
        tlIntro.to('.intro-text-1', { opacity: 0, duration: 1, delay: 1 })
               .fromTo('.intro-text-2', { opacity: 0 }, { opacity: 1, duration: 1 }, "-=0.2")
               .fromTo('.intro-text-3', { opacity: 0 }, { opacity: 1, duration: 1 }, "+=0.2");
      }
      
      if (!prefersReducedMotion) {
        gsap.to('.hero-bg', {
          yPercent: 30,
          ease: "none",
          scrollTrigger: {
            trigger: introRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }

      // 2. Minimal Statement Fade
      gsap.utils.toArray('.fade-up').forEach((element: unknown) => {
        const el = element as Element;
        gsap.fromTo(el, 
          { opacity: 0, y: prefersReducedMotion ? 0 : 40 },
          { 
            opacity: 1, y: 0, 
            duration: 1.2, 
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
            }
          }
        );
      });

      // 3. The Journey (Horizontal Scroll)
      const journeySections = gsap.utils.toArray('.journey-slide');
      if (journeyScrollRef.current && journeyPinRef.current) {
        gsap.to(journeySections, {
          xPercent: -100 * (journeySections.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: journeyPinRef.current,
            pin: true,
            scrub: 1,
            end: () => "+=" + journeyScrollRef.current!.offsetWidth,
          }
        });
      }

      // 4. The Problem Reveal
      const problemQuestions = gsap.utils.toArray('.problem-q');
      gsap.fromTo(problemQuestions, 
        { opacity: 0, x: prefersReducedMotion ? 0 : -50 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: problemRef.current,
            start: "top 60%",
          }
        }
      );

      // 5. Scale Counter
      const counters = gsap.utils.toArray('.scale-num');
      counters.forEach((counter: unknown) => {
        const el = counter as HTMLElement;
        const target = parseFloat(el.getAttribute('data-target') || '0');
        const suffix = el.getAttribute('data-suffix') || '';
        ScrollTrigger.create({
          trigger: scaleRef.current,
          start: "top 75%",
          once: true,
          onEnter: () => {
            el.innerHTML = '0';
            gsap.to(el, {
              innerHTML: target,
              duration: 2.5,
              ease: "power3.out",
              snap: { innerHTML: 1 },
              onUpdate: function() {
                const v = Number(this.targets()[0].innerHTML);
                el.innerHTML = String((target % 1 ? v.toFixed(1) : Math.round(v)) + suffix);
              }
            });
          }
        });
      });


      
    }, containerRef);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
      if (typeof window !== 'undefined') {
        (window as unknown as { __lenis?: Lenis | null }).__lenis = null;
      }
      lenis.destroy();
    };
  }, []);

  const [activeSegment, setActiveSegment] = useState(0);
  const serveSegments = [
    { title: "CONTRACTORS", desc: "We provide premium architectural wall panels in bulk for major construction projects across Gurgaon, Delhi NCR, and Pan-India. We ensure consistent material availability, exact quantity fulfillment, and seamless logistics.", img: "/images/def2qsxjg/f_auto,q_auto/v1791125485/contractors.jpg" },
    { title: "INTERIOR DESIGNERS", desc: "Elevate your spaces with luxury PVC, WPC, and Charcoal louvers. Whether designing modern homes in South Delhi, corporate offices in Gurugram, or spaces across India, we deliver the exact finishes and textures your vision demands.", img: "/images/def2qsxjg/f_auto,q_auto/v1791125482/designers.jpg" },
    { title: "DEALERS & DISTRIBUTORS", desc: "Partner with us to stock the latest, high-demand wall paneling solutions. We supply competitive wholesale rates and reliable distribution networks from Delhi NCR to dealer showrooms all across India.", img: "/images/def2qsxjg/f_auto,q_auto/v1791125478/hero.jpg" },
    { title: "PROJECTS", desc: "From upscale residential renovations to massive commercial fit-outs anywhere in India, we deliver scalable sourcing solutions. Quality panels, wholesale pricing, and a supply chain built for large-scale requirements.", img: "/assets/home-image.jpg" }
  ];

  return (
    <div ref={containerRef} className="bg-stone-50 dark:bg-[#0a0a0a] text-stone-900 dark:text-stone-100 overflow-hidden font-sans">
      <Navbar currentPath="/about" />

      {/* SEO H1 Hidden */}
      <h1 className="sr-only">WholesalerJi — From Panel to Project</h1>

      {/* SECTION 1: CINEMATIC OPENING */}
      <section ref={introRef} className="relative h-screen w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 hero-bg bg-black">
          <div className="w-full h-full opacity-60 dark:opacity-40">
            <Image 
              src="/images/def2qsxjg/f_auto,q_auto/v1791125478/hero.jpg" 
              alt="Luxury interior architectural wall panel" 
              fill
              sizes="100vw"
              priority
              className="object-cover" 
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20 md:to-transparent" />
        </div>
        
        <div className="relative z-10 px-6 md:px-16 max-w-7xl mx-auto w-full">
          <div className="max-w-4xl relative h-[40vh] flex flex-col justify-center">
            <h2 className="intro-text-1 absolute text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter uppercase leading-[1.1]">
              We don&apos;t just<br/><span className="text-amber-500">sell wall panels.</span>
            </h2>
            <div className="intro-text-2 opacity-0 absolute">
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter uppercase leading-[1.1] mb-6">
                We help turn<br/>empty walls into<br/><span className="text-amber-500">spaces people remember.</span>
              </h2>
              <p className="intro-text-3 opacity-0 text-lg md:text-xl text-stone-300 font-medium max-w-xl border-l-2 border-amber-500 pl-4">
                WholesalerJi connects wall-panel solutions with the people and projects that bring spaces to life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MINIMAL STATEMENT */}
      <section className="py-10 px-6 md:px-16 max-w-5xl mx-auto text-center">
        <h2 className="fade-up text-3xl md:text-6xl font-black tracking-tight uppercase mb-10">
          A wall is where every<br/>project <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-400">begins.</span>
        </h2>
        <p className="fade-up text-xl md:text-3xl text-stone-600 dark:text-stone-400 font-medium leading-relaxed mb-10">
          A blank surface can become a statement wall, a warm interior, a commercial identity or the detail that makes an entire space feel complete.
        </p>
        <p className="fade-up text-base md:text-lg text-stone-500 font-medium max-w-3xl mx-auto leading-loose mb-10">
          WholesalerJi exists to make that transformation easier—from choosing the right panel to supplying it at the scale a project demands.
        </p>
        <div className="fade-up">
          <Link href="/wall-panels" className="inline-block border border-amber-500 text-amber-600 dark:text-amber-400 font-bold uppercase tracking-widest text-sm px-8 py-4 hover:bg-amber-500 hover:text-stone-950 transition-colors duration-300">
            Explore Wall Panels
          </Link>
        </div>
      </section>

      {/* SECTION 3: THE JOURNEY */}
      <section ref={journeyPinRef} className="h-[100dvh] md:h-screen bg-stone-950 text-white overflow-hidden flex flex-col justify-center relative">
        <div className="absolute top-12 left-6 md:left-16 z-20">
          <h2 className="text-sm font-bold tracking-[0.3em] text-amber-500 uppercase">From Panel to Project</h2>
        </div>
        
        <div ref={journeyScrollRef} className="flex w-[600vw] h-full items-center">
          
          {/* 01 DISCOVER */}
          <div className="journey-slide w-screen h-full flex flex-col md:flex-row items-center justify-center p-6 md:p-16 gap-12 relative">
            <div className="relative z-10 max-w-lg">
              <span className="text-amber-500 font-black text-6xl md:text-8xl block mb-4 opacity-50">01</span>
              <h3 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">Discover</h3>
              <p className="text-xl text-stone-400 leading-relaxed">Explore textures, finishes, patterns and panel systems built for different spaces.</p>
            </div>
            <div className="relative w-full h-[40vh] md:h-[60vh] md:w-1/2 flex justify-center items-center z-10">
               <Image src="/assets/about/step1.webp" alt="Discover panels" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
            </div>
          </div>

          {/* 02 SELECT */}
          <div className="journey-slide w-screen h-full flex flex-col md:flex-row items-center justify-center p-6 md:p-16 gap-12 relative">
            <div className="relative w-full h-[40vh] md:h-[60vh] md:w-1/2 flex justify-center items-center z-10">
               <Image src="/assets/about/step2.webp" alt="Select" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
            </div>
            <div className="relative z-10 max-w-lg md:order-last order-first">
              <span className="text-amber-500 font-black text-6xl md:text-8xl block mb-4 opacity-50">02</span>
              <h3 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">Select</h3>
              <p className="text-xl text-stone-400 leading-relaxed">Choose the material, finish and quantity that fits the project.</p>
            </div>
          </div>

          {/* 03 SOURCE */}
          <div className="journey-slide w-screen h-full flex flex-col md:flex-row items-center justify-center p-6 md:p-16 gap-12 relative bg-stone-900">
             <div className="relative z-10 max-w-lg text-center md:text-left">
              <span className="text-amber-500 font-black text-6xl md:text-8xl block mb-4 opacity-50">03</span>
              <h3 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">Source</h3>
              <p className="text-xl text-stone-400 leading-relaxed">We connect project requirements with the right wall-panel solutions.</p>
            </div>
            <div className="relative w-full h-[40vh] md:h-[60vh] md:w-1/2 flex justify-center items-center z-10">
               <Image src="/assets/about/step3.webp" alt="Source" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
            </div>
          </div>

          {/* 04 SUPPLY */}
          <div className="journey-slide w-screen h-full flex flex-col md:flex-row items-center justify-center p-6 md:p-16 gap-12 relative">
            <div className="relative w-full h-[40vh] md:h-[60vh] md:w-1/2 flex justify-center items-center z-10">
               <Image src="/assets/about/step4.webp" alt="Supply" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
            </div>
            <div className="relative z-20 max-w-lg md:order-last order-first">
              <span className="text-amber-500 font-black text-6xl md:text-8xl block mb-4 opacity-50">04</span>
              <h3 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">Supply</h3>
              <p className="text-xl text-stone-400 leading-relaxed">Bulk requirements move through a supply process designed for contractors, dealers, designers and projects.</p>
            </div>
          </div>

          {/* 05 ARRIVE */}
          <div className="journey-slide w-screen h-full flex flex-col md:flex-row items-center justify-center p-6 md:p-16 gap-12 relative bg-amber-500 text-stone-950">
            <div className="relative z-10 max-w-lg text-center md:text-left">
              <span className="text-stone-950 font-black text-6xl md:text-8xl block mb-4 opacity-30">05</span>
              <h3 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">Arrive</h3>
              <p className="text-2xl font-bold leading-relaxed">Material reaches the project ready for the next stage.</p>
            </div>
            <div className="relative w-full h-[40vh] md:h-[60vh] md:w-1/2 flex justify-center items-center z-10">
               <Image src="/assets/about/step5.webp" alt="Arrive" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
            </div>
          </div>

          {/* 06 TRANSFORM */}
          <div className="journey-slide w-screen h-full flex flex-col md:flex-row items-center justify-center p-6 md:p-16 gap-12 relative bg-stone-900">
            <div className="relative w-full h-[40vh] md:h-[60vh] md:w-1/2 flex justify-center items-center z-10">
               <Image src="/assets/about/step6.webp" alt="Transform" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
            </div>
            <div className="relative z-10 max-w-lg md:order-last order-first">
              <span className="text-amber-500 font-black text-6xl md:text-8xl block mb-4 opacity-50">06</span>
              <h3 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight">Transform</h3>
              <p className="text-xl text-stone-400 leading-relaxed">The empty wall becomes part of the space.</p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 4: THE PROBLEM */}
      <section ref={problemRef} className="py-10 px-6 md:px-16 bg-stone-100 dark:bg-stone-900 border-y border-stone-200 dark:border-stone-800">
        <div className="max-w-[90rem] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-32 lg:justify-between">
          <div className="lg:w-1/2 lg:sticky lg:top-32 self-start">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-[1.1] mb-6">
              The panel is only<br/><span className="text-amber-500">half the story.</span>
            </h2>
            <p className="text-2xl font-bold text-stone-600 dark:text-stone-400 mb-8">The other half is supply.</p>
            <p className="text-lg text-stone-500 max-w-md leading-relaxed">
              For a small requirement, choosing a panel may be simple. For a project, the questions become different:
            </p>
          </div>
          
          <div className="lg:w-1/2 flex flex-col gap-12 text-xl md:text-2xl lg:text-3xl font-black text-stone-300 dark:text-stone-700 uppercase tracking-tighter">
            <div className="problem-q text-stone-900 dark:text-white border-b-2 border-amber-500 pb-2 inline-block self-start lg:whitespace-nowrap">Is the material available<span className="text-amber-500">?</span></div>
            <div className="problem-q text-stone-900 dark:text-white border-b-2 border-amber-500 pb-2 inline-block self-start lg:whitespace-nowrap">Can the quantity be arranged<span className="text-amber-500">?</span></div>
            <div className="problem-q text-stone-900 dark:text-white border-b-2 border-amber-500 pb-2 inline-block self-start lg:whitespace-nowrap">Is the finish right<span className="text-amber-500">?</span></div>
            <div className="problem-q text-stone-900 dark:text-white border-b-2 border-amber-500 pb-2 inline-block self-start lg:whitespace-nowrap">Can the requirement be coordinated<span className="text-amber-500">?</span></div>
            <div className="problem-q text-stone-900 dark:text-white border-b-2 border-amber-500 pb-2 inline-block self-start lg:whitespace-nowrap">Can the supply reach the project<span className="text-amber-500">?</span></div>
          </div>
        </div>
        
        <div className="max-w-[90rem] mx-auto text-center mt-16 md:mt-24 pt-12 border-t border-stone-200/50 dark:border-stone-800/50">
          <div className="fade-up text-2xl md:text-4xl lg:text-5xl lg:whitespace-nowrap font-black text-stone-900 dark:text-stone-100">
            That&apos;s where <span className="text-amber-500">WholesalerJi</span> comes in.
          </div>
        </div>
      </section>

      {/* SECTION 5: WHO WE SERVE */}
      <section className="py-10 bg-white dark:bg-black">
        <div className="px-6 md:px-16 w-full mx-auto mb-16">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight">
            Built around the people who <span className="text-amber-500">build spaces.</span>
          </h2>
        </div>
        
        <div className="flex flex-col md:flex-row h-auto md:h-[70vh]">
          {/* Accordion/List */}
          <div className="w-full md:w-1/2 bg-stone-50 dark:bg-stone-950 flex flex-col justify-center px-6 md:px-16 py-12">
            {serveSegments.map((segment, idx) => {
              const isExpanded = activeSegment === idx;
              return (
              <button 
                key={idx}
                id={`accordion-btn-${idx}`}
                aria-expanded={isExpanded}
                aria-controls={`accordion-panel-${idx}`}
                className={`py-8 cursor-pointer transition-all duration-300 border-b border-stone-200 dark:border-stone-800 text-left w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4 focus-visible:ring-offset-stone-50 dark:focus-visible:ring-offset-stone-950 ${isExpanded ? 'opacity-100 pl-4' : 'opacity-40 hover:opacity-70'}`}
                onMouseEnter={() => setActiveSegment(idx)}
                onClick={() => setActiveSegment(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveSegment(idx);
                  }
                }}
              >
                <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight mb-3 text-amber-500">
                  {segment.title}
                </h3>
                <div id={`accordion-panel-${idx}`} role="region" aria-labelledby={`accordion-btn-${idx}`}>
                  {isExpanded && (
                    <p className="text-stone-600 dark:text-stone-400 font-medium max-w-sm animate-in fade-in slide-in-from-top-2">
                      {segment.desc}
                    </p>
                  )}
                </div>
              </button>
            )})}
          </div>
          
          {/* Dynamic Image */}
          <div className="w-full md:w-1/2 h-[50vh] md:h-full relative overflow-hidden bg-stone-900">
            {serveSegments.map((segment, idx) => (
              <div 
                key={idx}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${activeSegment === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
              >
                 <Image 
                   src={segment.img} 
                   alt={segment.title} 
                   fill
                   sizes="(max-width: 768px) 100vw, 50vw"
                   className="object-cover" 
                 />
                 <div className="absolute inset-0 bg-black/20" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: THE SCALE */}
      <section ref={scaleRef} className="py-10 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 pt-0">
          <h2 className="text-sm font-bold tracking-[0.3em] text-amber-500 uppercase mb-10 text-center">
            The Scale Behind the Screen
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="pt-8 sm:pt-0">
              <div className="text-4xl md:text-6xl font-black text-white mb-2 scale-num" data-target="500" data-suffix="+">500+</div>
              <div className="text-xs md:text-sm font-bold text-amber-500 uppercase tracking-widest">Authorized Dealers</div>
            </div>
            <div className="pt-8 sm:pt-0">
              <div className="text-4xl md:text-6xl font-black text-white mb-2 flex justify-center items-center">
                <span className="scale-num" data-target="2.5">2.5</span><span className="text-3xl md:text-5xl mt-1">M+</span>
              </div>
              <div className="text-xs md:text-sm font-bold text-amber-500 uppercase tracking-widest">Sq. Ft. Delivered</div>
            </div>
            <div className="pt-8 sm:pt-0">
              <div className="text-4xl md:text-6xl font-black text-white mb-2 scale-num" data-target="18">18</div>
              <div className="text-xs md:text-sm font-bold text-amber-500 uppercase tracking-widest">States</div>
            </div>
            <div className="pt-8 sm:pt-0">
              <div className="text-2xl sm:text-3xl md:text-5xl whitespace-nowrap font-black text-white mb-2 flex items-center justify-center h-[56px] md:h-[72px]">PAN INDIA</div>
              <div className="text-xs md:text-sm font-bold text-amber-500 uppercase tracking-widest">Logistics</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: LEADERSHIP — THE PEOPLE BEHIND THE VISION */}
      <section
        id="leadership"
        className="py-10 px-4 sm:px-6 md:px-12 lg:px-16 w-full bg-[#f2f0e9] dark:bg-[#101714] border-y border-stone-200 dark:border-stone-800/80 transition-colors"
      >
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-10 sm:mb-14">
            <div className="fade-up flex items-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-emerald-600 dark:bg-emerald-400" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-emerald-700 dark:text-emerald-400 font-bold">
                The people behind every order
              </span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <h2 className="fade-up text-4xl sm:text-5xl lg:whitespace-nowrap lg:text-6xl xl:text-7xl font-black tracking-[-0.055em] text-stone-900 dark:text-white leading-[0.95] max-w-2xl lg:max-w-none">
                From the mill <span className="text-emerald-700 dark:text-emerald-400">to your site.</span>
              </h2>
            </div>
          </div>

          <div className="space-y-10 sm:space-y-14">
            <article id="founder" className="fade-up grid grid-cols-1 items-center gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] md:gap-10 lg:gap-16">
              <div>
                <div className="relative mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-2xl bg-stone-200 dark:bg-stone-800 md:mx-0 md:aspect-[4/5] md:max-w-none md:rounded-2xl">
                  <Image
                    src="/images/def2qsxjg/f_auto,q_auto/v1791631443/Umesh_Kumar.jpg"
                    alt="Umesh Kumar, Founder & Managing Director"
                    fill
                    sizes="(max-width: 640px) 35vw, (max-width: 1024px) 30vw, 320px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div>
                <h3 className="mb-1 text-lg font-bold text-stone-900 dark:text-white sm:text-2xl">Umesh Kumar</h3>
                <p className="mb-3 text-xs text-stone-600 dark:text-stone-400 sm:mb-5 sm:text-sm">
                  Founder &amp; Managing Director
                </p>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400 sm:mb-4 sm:text-xs">
                  Founder
                </p>
                <blockquote className="text-sm font-semibold leading-relaxed text-stone-900 dark:text-white sm:text-xl lg:text-2xl">
                  &ldquo;We started WholesalerJi with a simple goal: deliver directly from our Gurgaon factory to every site and showroom—without middlemen or extra dealer margins.&rdquo;
                </blockquote>
                <p className="mt-3 text-xs leading-relaxed text-stone-600 dark:text-stone-300 sm:mt-5 sm:text-sm">
                  Direct factory supply gives contractors, designers and builders genuine products at fair prices.
                </p>
              </div>
            </article>

            <div className="border-t border-stone-300 dark:border-stone-700" />

            <article id="ceo" className="fade-up grid grid-cols-1 items-center gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] md:gap-10 lg:gap-16">
              <div>
                <div className="relative mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-2xl bg-stone-200 dark:bg-stone-800 md:mx-0 md:aspect-[4/5] md:max-w-none md:rounded-2xl">
                  <Image
                    src="/images/def2qsxjg/f_auto,q_auto/v1791647297/shakti_ftn_ceo_of_goalsfloors_and_wholesalerji.png"
                    alt="Shakti FTN, Chief Executive Officer"
                    fill
                    sizes="(max-width: 640px) 35vw, (max-width: 1024px) 30vw, 320px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div>
                <h3 className="mb-1 text-lg font-bold text-stone-900 dark:text-white sm:text-2xl">Shakti FTN</h3>
                <p className="mb-3 text-xs text-stone-600 dark:text-stone-400 sm:mb-5 sm:text-sm">
                  Chief Executive Officer
                </p>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400 sm:mb-4 sm:text-xs">
                  Chief Executive Officer
                </p>
                <blockquote className="text-sm font-semibold leading-relaxed text-stone-900 dark:text-white sm:text-xl lg:text-2xl">
                  &ldquo;A vision only matters when the right material reaches the site on time and in perfect condition. Every delivery is our responsibility.&rdquo;
                </blockquote>
                <p className="mt-3 text-xs leading-relaxed text-stone-600 dark:text-stone-300 sm:mt-5 sm:text-sm">
                  We coordinate careful dispatch and hands-on project support from order to installation.
                </p>
              </div>
            </article>
          </div>

        </div>
      </section>

      {/* SECTION 8: BRAND PHILOSOPHY */}
      <section className="py-10 px-6 md:px-16 w-full mx-auto overflow-hidden">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <h2 className="fade-up text-2xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-none mb-2">
            Built for Scale.
          </h2>
          <h2 className="fade-up text-2xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-none text-amber-500">
            Designed for Spaces.
          </h2>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Mobile Vertical Line */}
          <div className="md:hidden absolute left-1/2 top-0 bottom-0 w-1 bg-amber-500/20 -translate-x-1/2 rounded-full"></div>

          {/* Desktop Snake Line (Naagin) */}
          <div className="hidden md:block absolute top-[60px] bottom-[60px] left-[20%] w-[100px] z-0">
            {/* Top right curve */}
            <div className="relative w-full h-1/3 border-[3px] border-amber-500 border-l-0 rounded-r-[100px]">
               <div className="absolute top-1/2 right-5 -translate-y-1/2 w-12 h-12 bg-amber-500 text-stone-900 rounded-full flex items-center justify-center font-black text-xl shadow-[0_0_20px_rgba(245,158,11,0.5)] z-20">1</div>
            </div>
            {/* Middle left curve */}
            <div className="relative w-full h-1/3 border-[3px] border-amber-500 border-r-0 rounded-l-[100px] -mt-[3px] -ml-[100%]">
               <div className="absolute top-1/2 left-5 -translate-y-1/2 w-12 h-12 bg-amber-500 text-stone-900 rounded-full flex items-center justify-center font-black text-xl shadow-[0_0_20px_rgba(245,158,11,0.5)] z-20">2</div>
            </div>
            {/* Bottom right curve */}
            <div className="relative w-full h-1/3 border-[3px] border-amber-500 border-l-0 rounded-r-[100px] -mt-[3px]">
               <div className="absolute top-1/2 right-5 -translate-y-1/2 w-12 h-12 bg-amber-500 text-stone-900 rounded-full flex items-center justify-center font-black text-xl shadow-[0_0_20px_rgba(245,158,11,0.5)] z-20">3</div>
            </div>
          </div>

          {/* Content Items */}
          <div className="relative z-10 flex flex-col h-auto md:h-[500px] gap-y-16 md:gap-y-0">
            
            {/* Item 1 */}
            <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left pl-0 md:pl-[35%] w-full">
              <div className="md:hidden mb-4 w-14 h-14 bg-amber-500 text-stone-900 rounded-full flex items-center justify-center font-black text-xl shadow-[0_0_20px_rgba(245,158,11,0.5)]">1</div>
              <div className="fade-up">
                <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight mb-3 text-amber-500">Material First</h3>
                <p className="text-lg text-stone-500 dark:text-stone-400 font-medium">Quality and suitability before decoration.</p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left pl-0 md:pl-[35%] w-full">
              <div className="md:hidden mb-4 w-14 h-14 bg-amber-500 text-stone-900 rounded-full flex items-center justify-center font-black text-xl shadow-[0_0_20px_rgba(245,158,11,0.5)]">2</div>
              <div className="fade-up">
                <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight mb-3 text-amber-500">Supply Matters</h3>
                <p className="text-lg text-stone-500 dark:text-stone-400 font-medium">A great design means little if the material doesn&apos;t arrive when needed.</p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left pl-0 md:pl-[35%] w-full">
              <div className="md:hidden mb-4 w-14 h-14 bg-amber-500 text-stone-900 rounded-full flex items-center justify-center font-black text-xl shadow-[0_0_20px_rgba(245,158,11,0.5)]">3</div>
              <div className="fade-up">
                <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight mb-3 text-amber-500">Projects Over Transactions</h3>
                <p className="text-lg text-stone-500 dark:text-stone-400 font-medium">Focus on requirements, quantities and long-term relationships.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL EXPERIENCE */}
      <section className="relative py-20 bg-black flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <Image src="/images/def2qsxjg/f_auto,q_auto/v1791125478/hero.jpg" alt="Background architecture" fill sizes="100vw" className="object-cover mix-blend-luminosity scale-110" />
        </div>
        
        <div className="relative z-10">
          <p className="text-sm md:text-base font-bold tracking-[0.3em] text-stone-400 uppercase mb-8">
            Every project starts with a surface.
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-12 drop-shadow-2xl">
            What will you<br/><span className="text-amber-500">build on it?</span>
          </h2>
          <Link href="/contact" className="group relative inline-flex items-center justify-center px-10 py-5 font-black text-stone-950 transition-all duration-300 bg-amber-500 hover:bg-amber-400 overflow-hidden rounded-full shadow-[0_0_40px_rgba(245,158,11,0.3)]">
            <span className="relative z-10 tracking-widest uppercase text-lg">Start a Project</span>
            <div className="absolute inset-0 h-full w-full bg-white/30 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"></div>
          </Link>
        </div>
      </section>
    </div>
  );
}
