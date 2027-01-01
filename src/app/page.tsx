"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import HomepageHeroToBulk from "@/components/HomepageHeroToBulk";
import Navbar from "@/components/Navbar";
import GetQuoteModal from "@/components/GetQuoteModal";
import { ALL_WALL_PANELS } from "@/data/wallPanelsData";
import OptimizedImage from "@/components/OptimizedImage";

const personas = [
  { title: "Builders & Developers", desc: "For residential projects and developments. Fill to get transparent direct-from-mill pricing without any hidden middleman markups." },
  { title: "B2B & Dealers", desc: "For dealers and distributors. Fill to access our wholesale stock inventory and tiered bulk discounts." },
  { title: "Contractors", desc: "For independent carpenters and site executors. Fill to get priority project dispatch and precise material calculation." },
  { title: "Architects", desc: "For design firms and interior consultants. Fill to receive complimentary premium swatch kits and CAD resources." }
];

const catalogCards = [
  {
    id: 1,
    title: "Natural Oak WPC Louver",
    category: "Primo Fluted WPC",
    moq: "50 Boxes",
    desc: "12mm thickness with deep acoustic fluting. 100% waterproof, anti-termite, Class B1 fire resistant.",
    price: "₹599",
    unit: "panel",
    badge: "Best Seller",
    badgeBg: "bg-amber-500",
    badgeText: "text-stone-950",
    img: "/images/def2qsxjg/f_auto,q_auto/v1790929841/FP-702_installed_image_in_room.jpg",
    link: "/wall-panels/primo-fluted"
  },
  {
    id: 2,
    title: "Calacatta Gold Marble-Look PVC Panel",
    category: "Elite Marble-Look PVC",
    moq: "50 Boxes",
    desc: "Elite marble-look PVC wall panel with high-gloss marble veining for dealer showrooms and project walls.",
    price: "₹549",
    unit: "panel",
    badge: "High Demand",
    badgeBg: "bg-sky-500",
    badgeText: "text-white",
    img: "/images/def2qsxjg/f_auto,q_auto/v1790908763/GF-401_installed_image_in_hall.png",
    link: "/wall-panels/elite"
  },
  {
    id: 3,
    title: "Matte Dark Fluted Panel",
    category: "Elite Fluted WPC",
    moq: "50 Boxes",
    desc: "Elite Fluted WPC wall panel with deep fluting for corporate receptions and hospitality projects.",
    price: "₹599",
    unit: "panel",
    badge: "Commercial",
    badgeBg: "bg-stone-800 dark:bg-stone-700",
    badgeText: "text-white",
    img: "/images/def2qsxjg/f_auto,q_auto/v1791125624/charcoal_fluted_office_insitu.jpg",
    link: "/wall-panels/elite-fluted"
  },
  {
    id: 4,
    title: "Premium Walnut Seamless",
    category: "Primo PVC Panels",
    moq: "50 Boxes",
    desc: "Heavy-duty 10mm interlocking PVC panels. Zero maintenance matte finish for dealer and project spaces.",
    price: "₹499",
    unit: "panel",
    badge: "Trending",
    badgeBg: "bg-emerald-500",
    badgeText: "text-white",
    img: "/images/def2qsxjg/f_auto,q_auto/v1790874187/GF-302_Premium_Pvc_Panel_Primo_Series_in_living_room.jpg",
    link: "/wall-panels/primo"
  },
  {
    id: 5,
    title: "Statuario White Marble-Look PVC Panel",
    category: "Elite Marble-Look PVC",
    moq: "50 Boxes",
    desc: "Elite marble-look PVC wall panel with mirror-finish marble veining, supplied wholesale across India.",
    price: "₹549",
    unit: "panel",
    badge: "New Arrival",
    badgeBg: "bg-purple-500",
    badgeText: "text-white",
    img: "/images/def2qsxjg/f_auto,q_auto/v1790909662/GF-305_Marble_Look_Premium_Pvc_Panel_insatalled_image_in_dinning_room.jpg",
    link: "/wall-panels/elite"
  },
  {
    id: 6,
    title: "Teak Wood Fluted Panel",
    category: "Primo Fluted WPC",
    moq: "50 Boxes",
    desc: "Classic teak texture with deep 3D fluting for accent walls and TV units. Easy interlocking system.",
    price: "₹599",
    unit: "panel",
    badge: "Top Rated",
    badgeBg: "bg-rose-500",
    badgeText: "text-white",
    img: "/images/def2qsxjg/f_auto,q_auto/v1790929811/FP-703_installed_image_in_bedroom.jpg",
    link: "/wall-panels/primo-fluted"
  }
];

export default function Home() {
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const observerRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Typewriter State
  const [typewriterText, setTypewriterText] = useState("");
  const [personaIndex, setPersonaIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const typewriterRef = useRef<HTMLDivElement | null>(null);
  const [isTypewriterVisible, setIsTypewriterVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsTypewriterVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    if (typewriterRef.current) observer.observe(typewriterRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isTypewriterVisible) {
      if (typewriterText !== "") {
        const resetTimer = setTimeout(() => {
          setTypewriterText("");
          setPersonaIndex(0);
          setIsDeleting(false);
        }, 0);
        return () => clearTimeout(resetTimer);
      }
      return;
    }

    const currentText = `${personas[personaIndex].title}: ${personas[personaIndex].desc}`;
    let typingSpeed = isDeleting ? 20 : 40;

    if (!isDeleting && typewriterText === currentText) {
      typingSpeed = 3000; // Pause before deleting
      const timeout = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && typewriterText === "") {
      setIsDeleting(false);
      setPersonaIndex((prev) => (prev + 1) % personas.length);
      typingSpeed = 600; // Pause before typing next
      const timeout = setTimeout(() => { }, typingSpeed);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setTypewriterText(
        isDeleting
          ? currentText.substring(0, typewriterText.length - 1)
          : currentText.substring(0, typewriterText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [typewriterText, isDeleting, personaIndex, isTypewriterVisible]);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Only run on mobile
    if (window.innerWidth >= 768) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            setHoveredCategory(idx);
          }
        });
      },
      {
        root: null,
        rootMargin: "-25% 0px -25% 0px",
        threshold: 0.15,
      }
    );

    observerRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const categories = [
    {
      title: "Seamless Primo Panels",
      link: "/wall-panels/primo",
      image: "/images/dcezlxt8r/f_auto,q_auto/v1776780203/Primo_GF-301_Pvc_Panel_Goals_Floors.png",
      color: "amber-500",
      children: [
        { id: "GF-301", img: "/images/dcezlxt8r/f_auto,q_auto/v1776780203/Primo_GF-301_Pvc_Panel_Goals_Floors.png" },
        { id: "GF-302", img: "/images/dcezlxt8r/f_auto,q_auto/v1776780203/GF-302_Premium_Pvc_Panel_Primo_Series.png" },
        { id: "GF-303", img: "/images/dcezlxt8r/f_auto,q_auto/v1776780202/GF-303_Grey_Color_Pvc_Panel.png" },
        { id: "GF-304", img: "/images/dcezlxt8r/f_auto,q_auto/v1776780202/GF-304_New_Launch_Wall_Panel_Design.png" }
      ]
    },
    {
      title: "Elite High-Gloss",
      link: "/wall-panels/elite",
      image: "/images/dcezlxt8r/f_auto,q_auto/v1776777064/GF-401_Premium_Pvc_Panel_In_Gurgaon.png",
      color: "sky-500",
      children: [
        { id: "GF-401", img: "/images/dcezlxt8r/f_auto,q_auto/v1776777064/GF-401_Premium_Pvc_Panel_In_Gurgaon.png" },
        { id: "GF-402", img: "/images/dcezlxt8r/f_auto,q_auto/v1776777063/Premium_Pvc_Panel_In_gurgaon.png" },
        { id: "GF-403", img: "/images/dcezlxt8r/f_auto,q_auto/v1776777062/GF-403_Silver_Color_Pvc_Panel.png" },
        { id: "GF-404", img: "/images/dcezlxt8r/f_auto,q_auto/v1776777061/GF-404_Gold_Flower_Design_Pvc_Panel.png" }
      ]
    },
    {
      title: "Classic Fluted WPC",
      link: "/wall-panels/primo-fluted",
      image: "/images/dcezlxt8r/f_auto,q_auto/Fluted_Panel_FP_-_701.png",
      color: "amber-600",
      children: [
        { id: "FP-701", img: "/images/dcezlxt8r/f_auto,q_auto/Fluted_Panel_FP_-_701.png" },
        { id: "FP-702", img: "/images/dcezlxt8r/f_auto,q_auto/Fluted_Panel_FP_-_702.png" },
        { id: "FP-703", img: "/images/dcezlxt8r/f_auto,q_auto/Fluted_Panel_FP_-_703.png" },
        { id: "FP-704", img: "/images/dcezlxt8r/f_auto,q_auto/Fluted_Panel_FP_-_704.png" }
      ]
    },
    {
      title: "Premium Fluted WPC",
      link: "/wall-panels/elite-fluted",
      image: "/images/dcezlxt8r/f_auto,q_auto/Fluted_Panel_FP_-_714.png",
      color: "emerald-500",
      children: [
        { id: "FP-714", img: "/images/dcezlxt8r/f_auto,q_auto/Fluted_Panel_FP_-_714.png" },
        { id: "FP-715", img: "/images/dcezlxt8r/f_auto,q_auto/Fluted_Panel_FP_-_715.png" },
        { id: "FP-716", img: "/images/dcezlxt8r/f_auto,q_auto/Fluted_Panel_FP_-_716.png" },
        { id: "FP-717", img: "/images/dcezlxt8r/f_auto,q_auto/Fluted_Panel_FP_-_717.png" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans transition-colors selection:bg-amber-500 selection:text-stone-950">
      {/* ───────────────────────────────────────────────────────────── */}
      {/* 1. TOP ANNOUNCEMENT & B2B NAVBAR (WITH HOVER MEGA MENU)       */}
      {/* ───────────────────────────────────────────────────────────── */}
      <Navbar currentPath="/" />

      <main>
        {/* ───────────────────────────────────────────────────────────── */}
        {/* 2. HOMEPAGE HERO TO BULK (FAST DIRECT MILL CONVERSION ENGINE) */}
        {/* ───────────────────────────────────────────────────────────── */}
        <HomepageHeroToBulk />

        {/* ───────────────────────────────────────────────────────────── */}
        {/* 3. B2B TRUST METRICS & STATS BAR                              */}
        {/* ───────────────────────────────────────────────────────────── */}
        <section id="specs" className="border-y border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-900/50 py-10 transition-colors">
          <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-24">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-3xl md:text-4xl font-extrabold text-[var(--color-amber-500)]">500+</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">Authorized Dealers</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-extrabold text-stone-900 dark:text-white">2.5M+</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">Sq Ft Delivered</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-extrabold text-[var(--color-amber-500)]">18 States</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">Pan-India Logistics</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-extrabold text-stone-900 dark:text-white">Class B1</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 font-semibold">Fire &amp; Termite Certified</p>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────── */}
        {/* NEW: INTERACTIVE EXPLORE WALL PANEL CATEGORIES                */}
        {/* ───────────────────────────────────────────────────────────── */}
        <section className="py-10 px-4 sm:px-8 lg:px-12 xl:px-24 w-full border-b border-stone-200 dark:border-stone-800 transition-colors overflow-x-clip">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-stone-900 dark:text-white mt-1">
              Explore Wall Panel Categories
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-2 max-w-xl mx-auto">
              Discover our comprehensive range of commercial-grade cladding. Designed for modern architecture and luxury interiors.
            </p>
          </div>
          <div className="relative flex flex-col md:flex-row justify-center items-center gap-20 md:gap-16 h-auto md:h-[550px] w-full py-4 md:py-0">
            {categories.map((cat, i) => {
              // Calculate positioning logic
              const isHovered = hoveredCategory === i;
              const isAnyHovered = hoveredCategory !== null;

              // Shift logic to prevent overlapping and screen edge collisions on desktop
              let shiftX = 0;
              if (isAnyHovered && !isMobile) {
                if (isHovered) {
                  // If hovered is at the edges, shift inward so the fan doesn't hit the screen edge
                  if (i === 0) shiftX = 60;
                  if (i === 3) shiftX = -60;
                } else {
                  // Push immediate sibling away to clear the fan, and push further siblings less so they compress together
                  const direction = i < hoveredCategory ? -1 : 1;
                  const distance = Math.abs(i - hoveredCategory);
                  shiftX = direction * (250 - distance * 50);
                }
              }

              // Responsive fan transforms: sleek compact spread on mobile, wide peacock fan on desktop
              const fanTransforms = isMobile
                ? [
                  { rotate: -12, x: -42, y: 10 },
                  { rotate: -6, x: -21, y: 4 },
                  { rotate: 6, x: 21, y: 4 },
                  { rotate: 12, x: 42, y: 10 },
                ]
                : [
                  { rotate: -24, x: -140, y: 30 },
                  { rotate: -12, x: -70, y: 10 },
                  { rotate: 12, x: 70, y: 10 },
                  { rotate: 24, x: 140, y: 30 },
                ];

              return (
                <div
                  key={i}
                  ref={(el) => { observerRefs.current[i] = el; }}
                  data-index={i}
                  className={`relative w-40 sm:w-46 md:w-52 mx-auto md:mx-0 h-[365px] sm:h-[410px] md:h-[480px] flex-shrink-0 transition-all duration-700 ease-out md:translate-x-[var(--shift-x)] ${isHovered ? 'scale-[1.02] md:scale-105' : 'scale-100 md:scale-100'}`}
                  style={{
                    '--shift-x': `${shiftX}px`,
                    zIndex: isHovered ? 30 : 10
                  } as React.CSSProperties}
                  onMouseEnter={() => !isMobile && setHoveredCategory(i)}
                  onMouseLeave={() => !isMobile && setHoveredCategory(null)}
                >
                  {/* Invisible extended hit-pad while open so cursor can freely explore all 4 fanned-out panels without closing */}
                  {isHovered && (
                    <div
                      className="absolute -inset-x-36 sm:-inset-x-44 -top-10 -bottom-10 z-0 pointer-events-auto"
                      aria-hidden="true"
                    />
                  )}

                  {/* Peacock Fan Children (Spawn from behind) */}
                  {cat.children.map((child, childIdx) => {
                    const fan = fanTransforms[childIdx];
                    return (
                      <Link
                        key={child.id}
                        href={cat.link}
                        className={`absolute inset-0 w-full h-full rounded-2xl overflow-hidden border border-stone-300 dark:border-stone-700 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] scale-[0.95] md:scale-100 origin-bottom group/child ${
                          isHovered
                            ? 'pointer-events-auto cursor-pointer hover:brightness-105 hover:border-amber-400/80'
                            : 'pointer-events-none'
                        }`}
                        style={{
                          transformOrigin: '50% 90%',
                          transform: isHovered
                            ? `translate(${fan.x}px, ${fan.y}px) rotate(${fan.rotate}deg)`
                            : `translate(0px, 0px) rotate(0deg)`,
                          opacity: isHovered ? 1 : 0,
                          zIndex: (childIdx === 1 || childIdx === 2) ? 6 : 5
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <OptimizedImage
                          src={child.img}
                          alt={`${child.id} ${cat.title} wholesale design, supply across India`}
                          transformations="w_400,h_600,c_fill,q_auto,f_auto"
                          className={`w-full h-full ${i === 3 ? 'object-fill' : 'object-cover'} transition-transform duration-500 group-hover/child:scale-105`}
                          containerClassName="w-full h-full"
                        />
                        <div className="absolute top-2 inset-x-2 flex justify-center">
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-black/80 text-white backdrop-blur-sm border border-white/20 transition-colors group-hover/child:bg-amber-500 group-hover/child:text-black">
                            {child.id}
                          </span>
                        </div>
                      </Link>
                    );
                  })}

                  {/* Main Category Card (In front) */}
                  <Link
                    href={cat.link}
                    onClick={(e) => {
                      // On mobile touch: if not opened yet, tap opens the peacock fan first
                      if (isMobile && hoveredCategory !== i) {
                        e.preventDefault();
                        setHoveredCategory(i);
                      }
                    }}
                    className={`relative w-full h-full group rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 shadow-lg transition-all duration-300 bg-stone-100 dark:bg-stone-900 block ${isHovered ? `border-${cat.color}` : 'hover:border-amber-500/50'}`}
                    style={{ zIndex: 20 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/30 to-transparent z-10" />
                    <Image
                      src={cat.image}
                      alt={`${cat.title} wholesale collection in India`}
                      fill
                      sizes="(max-width: 768px) 100vw, 256px"
                      className={`${i === 3 ? 'object-fill' : 'object-cover'} transition-transform duration-700 ${isHovered ? 'scale-110' : ''}`}
                    />
                    <div className="absolute bottom-6 left-5 right-5 z-20">
                      <h3 className="text-xl font-bold text-white leading-tight drop-shadow-md">{cat.title}</h3>
                      <span className={`text-xs text-${cat.color} font-semibold mt-2 block flex items-center gap-1`}>
                        Explore Series <span className={`transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}>→</span>
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link href="/wall-panels" className="inline-block px-8 py-3 rounded-full border border-stone-300 dark:border-stone-700 text-sm font-bold text-stone-700 dark:text-stone-300 hover:border-[var(--color-amber-500)] hover:text-[var(--color-amber-500)] transition-colors bg-white/50 dark:bg-stone-900/50 backdrop-blur-sm">
              View All Wall Panels →
            </Link>
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────── */}
        {/* NATIONWIDE DIRECT MILL SUPPLY & PAN-INDIA LOGISTICS           */}
        {/* ───────────────────────────────────────────────────────────── */}
        <section className="py-10 px-4 sm:px-8 lg:px-12 xl:px-24 w-full">
          <div className="bg-stone-900 rounded-3xl p-8 md:p-12 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.15)_0%,transparent_70%)] pointer-events-none" />
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-amber-400)] mb-4 block relative z-10">
              Direct Mill Dispatch &amp; Nationwide Logistics
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-1 mb-6 relative z-10">
              Architectural Wall Panels, Artificial Grass &amp; SPC Flooring Supply Across India
            </h2>
            <p className="text-stone-300 text-sm md:text-base max-w-3xl mx-auto leading-relaxed relative z-10 font-light">
              WholesalerJi manufactures and supplies commercial-grade wall panels, designer synthetic turf, and rigid core SPC flooring for residential, commercial, hospitality, and institutional projects across India. Direct mill pricing, project-based rate cards, material swatch kits, and dedicated freight logistics supporting dealers, contractors, and architects nationwide.
            </p>
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────── */}
        {/* 4. MASTER B2B CATALOG GRID                                    */}
        {/* ───────────────────────────────────────────────────────────── */}
        <section id="catalog" className="py-10 px-4 sm:px-8 lg:px-12 w-full overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-4 gap-6">
            <div>
              <span className="text-[13px] md:text-xs font-bold uppercase tracking-widest text-[var(--color-amber-500)]">
                Direct Mill Dispatch
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-stone-900 dark:text-white mt-1">
                Wholesale Wall Panel Catalog
              </h2>
              <p className="text-base md:text-sm text-stone-600 dark:text-stone-400 mt-2 max-w-xl">
                Commercial-grade architectural cladding panels. Tiered discounts available for contractors, builders, and dealers.
              </p>
            </div>

            {/* Capsules Removed */}
          </div>

          {/* Scrollable Row for Cards */}
          <div className="flex overflow-x-auto gap-4 md:gap-6 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {catalogCards.map((card) => (
              <Link
                key={card.id}
                href={card.link}
                className="group flex flex-col w-[85vw] sm:w-[45vw] md:w-[320px] shrink-0 snap-start rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 overflow-hidden hover:border-[var(--color-amber-500)]/50 transition-all shadow-sm hover:shadow-xl hover:-translate-y-1 relative"
              >
                {/* Image container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 dark:bg-stone-950">
                  <Image
                    src={card.img}
                    alt={`${card.title} (${card.category}) wholesale wall panel installed`}
                    fill
                    sizes="(max-width: 768px) 85vw, 320px"
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Top Left Badge */}
                  <div className={`absolute top-3 left-3 ${card.badgeBg} ${card.badgeText} font-black text-[11px] md:text-[10px] uppercase px-2 py-0.5 rounded shadow-sm backdrop-blur-md`}>
                    {card.badge}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 md:p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-xs md:text-xs text-stone-500 dark:text-stone-400 mb-1">
                    <span>{card.category}</span>
                    <span className="font-medium">MOQ: {card.moq}</span>
                  </div>
                  <h3 className="text-[17px] md:text-lg font-bold text-stone-900 dark:text-white group-hover:text-[var(--color-amber-500)] transition-colors line-clamp-1">
                    {card.title}
                  </h3>
                  <p className="text-[13px] md:text-xs text-stone-600 dark:text-stone-400 mt-1.5 md:mt-2 line-clamp-2 leading-relaxed flex-1">
                    {card.desc}
                  </p>

                  {/* Pricing / Footer */}
                  <div className="mt-4 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] md:text-[10px] uppercase text-stone-400 block font-medium">Wholesale Rate</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-sm md:text-base font-extrabold text-[var(--color-amber-500)]">
                          {card.price}
                        </span>
                        <span className="text-[11px] md:text-xs font-normal text-stone-500">
                          /{card.unit}
                        </span>
                      </div>
                    </div>
                    <div
                      className="w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center group-hover:bg-[var(--color-amber-500)] group-hover:text-stone-950 text-stone-400 dark:text-stone-500 transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────── */}
        {/* 5. INSTANT TRADE QUOTATION & SAMPLES CTA                      */}
        {/* ───────────────────────────────────────────────────────────── */}
        <section id="rfq" className="py-10 border-t border-stone-200 dark:border-stone-800 bg-stone-100/60 dark:bg-stone-900/40 transition-colors">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800/80 rounded-[2rem] p-6 sm:p-10 md:p-12 shadow-2xl relative overflow-hidden flex flex-col items-center">
              {/* Refined subtle glow */}
              <div className="absolute top-0 inset-x-0 h-1 bg-[var(--color-amber-500)] opacity-80" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[var(--color-amber-500)]/10 blur-[60px] rounded-full pointer-events-none" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-3 block relative z-10">
                Direct Mill Supply
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-stone-900 dark:text-white relative z-10 tracking-tight">
                Request Volume Rate Card
              </h2>
              <p className="text-sm md:text-base text-stone-600 dark:text-stone-300 mt-4 max-w-2xl mx-auto leading-relaxed relative z-10">
                Exclusive pricing tiers for Contractors, Builders, Interior Designers & Developers. Get formalized quotes, physical material swatches, and accurate dispatch timelines in under 30 minutes.
              </p>

              {/* Typewriter Persona Box replacing the 4 static boxes */}
              <div ref={typewriterRef} className="mt-10 mb-10 w-full max-w-3xl mx-auto relative z-10">
                <h3 className="text-lg font-bold text-stone-900 dark:text-white text-left mb-4">Who can fill this form?</h3>
                <div className="relative p-6 sm:p-8 rounded-2xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 shadow-inner h-auto min-h-[140px] sm:min-h-[100px] flex items-center">
                  <div className="font-medium text-stone-800 dark:text-stone-300 text-sm sm:text-base leading-relaxed text-left w-full">
                    {/* Highlight the first few words before the colon */}
                    {typewriterText.includes(':') ? (
                      <>
                        <span className="font-black text-[var(--color-amber-500)]">
                          {typewriterText.split(':')[0]}
                        </span>
                        {typewriterText.substring(typewriterText.indexOf(':'))}
                      </>
                    ) : (
                      <span className="font-black text-[var(--color-amber-500)]">
                        {typewriterText}
                      </span>
                    )}
                    <span className="inline-block w-[2px] h-4 sm:h-5 bg-[var(--color-amber-500)] ml-1 animate-[pulse_1s_infinite] align-middle" />
                  </div>
                </div>
              </div>

              {/* Action Buttons - Clean and Premium */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full relative z-10">
                <button
                  type="button"
                  onClick={() => setIsQuoteModalOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 rounded-full relative overflow-hidden group bg-[var(--color-amber-500)] text-stone-950 font-bold text-sm transition-all flex items-center justify-center gap-2"
                  style={{ boxShadow: '0 0 20px rgba(0,0,0,0.1), 0 0 15px var(--color-amber-500)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="relative z-10"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                  <span className="relative z-10">Get Instant Rate Card</span>
                </button>
                <a
                  href="https://wa.me/919217400163?text=Hi%20WholesalerJi%2C%20I%20am%20interested%20in%20wholesale%20architectural%20materials%20%28wall%20panels%2C%20artificial%20grass%2C%20SPC%20flooring%29.%20Please%20share%20volume%20rate%20card."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-full relative overflow-hidden group bg-gradient-to-br from-emerald-400 to-green-600 text-white font-bold text-sm transition-all shadow-[0_0_15px_rgba(34,197,94,0.5)] hover:shadow-[0_0_25px_rgba(34,197,94,0.7)] flex items-center justify-center gap-2"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="relative z-10"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  <span className="relative z-10">Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* GetQuoteModal Integration */}
        {ALL_WALL_PANELS.length > 0 && (
          <GetQuoteModal
            isOpen={isQuoteModalOpen}
            onClose={() => setIsQuoteModalOpen(false)}
            activePanel={ALL_WALL_PANELS[0]}
            allPanels={ALL_WALL_PANELS}
            seriesLabel="Wholesale Architectural Panels"
          />
        )}
      </main>
    </div>
  );
}
