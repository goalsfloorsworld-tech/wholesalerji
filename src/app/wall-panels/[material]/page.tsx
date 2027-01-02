import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMaterialBySlug, getMaterials } from '@/sanity/client';
import Navbar from '@/components/Navbar';
import PrimoSeriesTemplate from '@/components/templates/PrimoSeriesTemplate';
import EliteSeriesTemplate from '@/components/templates/EliteSeriesTemplate';
import PrimoFlutedSeriesTemplate from '@/components/templates/PrimoFlutedSeriesTemplate';
import EliteFlutedSeriesTemplate from '@/components/templates/EliteFlutedSeriesTemplate';
import ContourSeriesTemplate from '@/components/templates/ContourSeriesTemplate';
import VersasheetSeriesTemplate from '@/components/templates/VersasheetSeriesTemplate';

import { PRIMO_WALL_PANELS } from '@/data/primoPanelsData';
import { ELITE_WALL_PANELS } from '@/data/elitePanelsData';
import { PRIMO_FLUTED_WALL_PANELS } from '@/data/primoFlutedPanelsData';
import { ELITE_FLUTED_WALL_PANELS, ELITE_FLUTED_FAQS } from '@/data/eliteFlutedPanelsData';
import { CONTOUR_WALL_PANELS, CONTOUR_FAQS } from '@/data/contourPanelsData';
import { VERSASHEET_WALL_PANELS, VERSASHEET_FAQS } from '@/data/versasheetData';



interface Props {
  params: Promise<{
    material: string;
  }>;
}

export async function generateStaticParams() {
  const materials = await getMaterials();
  return materials.map((m) => ({
    material: m.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { material: materialSlug } = await params;
  const validSlugs = ['primo', 'elite', 'primo-fluted', 'elite-fluted', 'contour', 'versasheet'];
  if (!validSlugs.includes(materialSlug)) {
    return {
      title: 'Material Not Found | WholesalerJi',
    };
  }
  const material = await getMaterialBySlug(materialSlug);

  if (!material) {
    return {
      title: 'Material Not Found | WholesalerJi',
    };
  }

  if (materialSlug === 'primo') {
    return {
      title: 'Primo PVC Wall Panels Wholesale India | Wholesale Price 12" | WholesalerJi',
      description: 'Primo PVC wall panels wholesale across India at factory rates for dealers, distributors and contractors (₹499/pc, MOQ 50 boxes). 100% waterproof virgin polymer, Class B1 fire retardant for projects & contractors.',
      alternates: {
        canonical: 'https://wholesalerji.com/wall-panels/primo',
      },
      openGraph: {
        title: 'Primo PVC Wall Panels Wholesale India | Wholesale Price 12" Architectural Cladding',
        description: 'Direct factory wholesale supply of 12-inch seamless Primo PVC wall panels across India with pan-India dispatch. 24 architectural wood & stone textures. 100% waterproof core.',
        images: [{ url: material.heroImage, width: 1200, height: 630, alt: 'Primo PVC Wall Panels Architectural Collection' }],
        type: 'website',
        url: 'https://wholesalerji.com/wall-panels/primo',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Primo PVC Wall Panels Wholesale India | Wholesale Price 12" | WholesalerJi',
        description: 'Factory direct wholesale supply of 12-inch seamless Primo PVC wall panels across India with pan-India dispatch. 100% waterproof virgin polymer.',
        images: [material.heroImage],
      },
    };
  }

  if (materialSlug === 'elite') {
    const ogImage = 'https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1790908763/GF-401_installed_image_in_hall.png';
    return {
      title: 'Elite Marble-Look PVC Wall Panels Wholesale India | Wholesale Price 12" | WholesalerJi',
      description: 'Elite marble-look PVC wall panels wholesale across India at factory rates for dealers, distributors and contractors (₹549/pc, MOQ 50 boxes). Italian Statuario & metallic 5mm sheets for luxury interiors.',
      alternates: {
        canonical: 'https://wholesalerji.com/wall-panels/elite',
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
      openGraph: {
        title: 'Elite Marble-Look PVC Wall Panels Wholesale India | Wholesale Price 12" Architectural Cladding',
        description: 'Direct factory wholesale supply of 12-inch seamless Elite marble-look PVC Italian marble-design and metallic wall panels across India with pan-India dispatch. 100% waterproof.',
        images: [{ url: ogImage, width: 1200, height: 630, alt: 'Elite Marble-Look PVC Wall Panels Collection India' }],
        type: 'website',
        url: 'https://wholesalerji.com/wall-panels/elite',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Elite Marble-Look PVC Wall Panels Wholesale India | Wholesale Price 12" | WholesalerJi',
        description: 'Factory direct wholesale supply of 12-inch seamless Elite marble-look PVC wall panels across India with pan-India dispatch. 100% waterproof virgin polymer core.',
        images: [ogImage],
      },
    };
  }

  if (materialSlug === 'primo-fluted') {
    const ogImage = 'https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1790929848/FP-708_installed_image_in_office.png';
    return {
      title: 'Primo Fluted Wall Panels Wholesale India | Wholesale Price 9mm Louvers | WholesalerJi',
      description: 'Primo fluted wall panels wholesale across India at factory rates for dealers, distributors and contractors (₹599/pc, MOQ 50 boxes). 13 wood louvers, 100% waterproof, acoustic sound diffusing & Class B1 fire rated.',
      alternates: {
        canonical: 'https://wholesalerji.com/wall-panels/primo-fluted',
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
      openGraph: {
        title: 'Primo Fluted Wall Panels Wholesale India | Wholesale Price 9mm Louver Cladding',
        description: 'Direct mill wholesale supply of 9mm Primo Fluted WPC wall panels across India with pan-India dispatch. 13 natural wood textures with concealed interlocking tongue & groove joints.',
        images: [{ url: ogImage, width: 1200, height: 630, alt: 'Primo Fluted 9mm Wall Panels Architectural Louver Collection India' }],
        type: 'website',
        url: 'https://wholesalerji.com/wall-panels/primo-fluted',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Primo Fluted Wall Panels Wholesale India | Wholesale Price 9mm Louvers | WholesalerJi',
        description: 'Factory direct wholesale supply of 9mm Primo Fluted WPC wall louvers across India with pan-India dispatch. 100% waterproof virgin polymer core.',
        images: [ogImage],
      },
    };
  }

  if (materialSlug === 'elite-fluted') {
    const ogImage = 'https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1790929841/FP-702_installed_image_in_room.jpg';
    return {
      title: 'Elite Fluted Wall Panels Wholesale India | 9mm Louvers Wholesale Price | WholesalerJi',
      description: 'Buy Elite Fluted Wall Panels across India with pan-India dispatch at direct factory wholesale rates (₹599/pc, MOQ 50 boxes). 9mm architectural WPC louvers, 100% waterproof, 9.68ft height.',
      alternates: {
        canonical: 'https://wholesalerji.com/wall-panels/elite-fluted',
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
      openGraph: {
        title: 'Elite Fluted Wall Panels Wholesale India | 9mm Architectural Louver Cladding',
        description: 'Direct mill wholesale supply of 9mm Elite Fluted WPC wall panels across India with pan-India dispatch. 9 rich architectural wood finishes with concealed interlocking joints.',
        images: [{ url: ogImage, width: 1200, height: 630, alt: 'Elite Fluted 9mm Wall Panels Architectural Louver Collection India' }],
        type: 'website',
        url: 'https://wholesalerji.com/wall-panels/elite-fluted',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Elite Fluted Wall Panels Wholesale India | 9mm Louvers | WholesalerJi',
        description: 'Factory direct wholesale supply of 9mm Elite Fluted WPC wall louvers across India with pan-India dispatch. 100% waterproof virgin polymer core.',
        images: [ogImage],
      },
    };
  }

  if (materialSlug === 'contour') {
    const ogImage = 'https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/v1796216562/contour-windsor-oak-installed.jpg';
    return {
      title: 'Contour Wall Panel Price in India ₹600–₹1,800 | Wholesale Supplier | WholesalerJi',
      description: 'Contour wall panel wholesale price in India: CS ₹600, CM ₹1,200, CL ₹1,800 per piece, box ₹7,200 (6 pc, 30 sq.ft), MOQ 50 boxes, pan-India dispatch. 25mm curved CPC, 6 finishes, waterproof, 15-year warranty.',
      keywords: [
        'contour panel',
        'contour wall panels',
        'contour panels price in india',
        'contour curved wall panels',
        '3d curved wall panels india',
        '25mm cpc wall panels',
        'cpc wall panels',
        'cpc wall panel price',
        'contour wall panel wholesale',
        'calcium polymer composite wall panel',
        'contour panel for tv unit',
        'contour wall panel for living room',
        'contour ceiling panels',
        'contour panel wholesale supplier india',
        'contour wall panel price in india',
        'curved wall panel price india',
        'contour panel price per piece',
        'contour bronze jute',
        'contour windsor oak',
        'contour antique gold',
        'contour silver jute',
        'contour antique copper',
        'contour tuscan brown',
      ],
      alternates: {
        canonical: 'https://wholesalerji.com/wall-panels/contour',
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
      openGraph: {
        title: 'Contour Wall Panel Price in India ₹600–₹1,800 | Wholesale | WholesalerJi',
        description: 'Next-gen 25mm Calcium Polymer Composite (CPC) curved architectural wall & ceiling panels in CL (253mm), CM (152mm), and CS (72mm). Pan-India wholesale dispatch.',
        images: [{ url: ogImage, width: 1200, height: 630, alt: 'Contour 25mm Curved CPC Wall Panels Collection India' }],
        type: 'website',
        url: 'https://wholesalerji.com/wall-panels/contour',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Contour Wall Panels India | 25mm Curved CPC Panels | WholesalerJi',
        description: '25mm Curved CPC architectural wall panels in 6 finishes. CL, CM, CS interlocking widths with 15-year warranty. Pan-India supply.',
        images: [ogImage],
      },
    };
  }

  if (materialSlug === 'versasheet') {
    const ogImage = 'https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/VS-501-Installed.jpg';
    return {
      title: 'Versasheet Price in India ₹120/sq.ft | 5mm CPC Wall Panel Wholesale | WholesalerJi',
      description:
        'Versasheet wholesale price in India: ₹120/sq.ft (₹4,650 per 2950×1220mm sheet, range ₹110–₹160/sq.ft), 66 finishes, MOQ 50 boxes mixed designs, pan-India dispatch for dealers and contractors. 5mm CPC, waterproof, 25-year warranty.',
      keywords: [
        'versasheet',
        'versasheet wall panel',
        'versasheet price in india',
        'versasheet 5mm cpc sheet',
        'calcium polymer composite wall panel',
        '4x10 ft pvc cpc wall sheet',
        'versaglue wall panel adhesive',
        'bendable wall panel sheet india',
        'versasheet vs plywood laminate',
        'versasheet wholesale supplier india',
        'versa sheet',
        'versasheet sheet price',
        'cpc sheet price in india',
        '5mm cpc wall sheet',
      ],
      alternates: {
        canonical: 'https://wholesalerji.com/wall-panels/versasheet',
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
      openGraph: {
        title: 'Versasheet Price in India ₹120/sq.ft | 66 Finishes Wholesale | WholesalerJi',
        description:
          'Seamless 2950×1220mm (38.75 sq.ft) 5mm CPC wall & ceiling panels. Zero plywood required—bends cleanly on curves, waterproof, Class B1 fire rated, 25-year warranty.',
        images: [{ url: ogImage, width: 1200, height: 630, alt: 'Versasheet 5mm Multilayer Laminated CPC Wall Panels Collection India' }],
        type: 'website',
        url: 'https://wholesalerji.com/wall-panels/versasheet',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Versasheet 5mm CPC Wall Panels India | WholesalerJi',
        description:
          '66 architectural Versasheet finishes (2950×1220×5mm, 38.75 sq.ft). Direct-to-wall installation without plywood, 25-year warranty.',
        images: [ogImage],
      },
    };
  }

  return {
    title: `${material.seoTitle} | WholesalerJi B2B`,
    description: material.seoDescription,
    alternates: {
      canonical: `https://wholesalerji.com/wall-panels/${material.slug}`,
    },
    openGraph: {
      title: material.seoTitle,
      description: material.seoDescription,
      images: [{ url: material.heroImage, width: 1200, height: 630 }],
      type: 'website',
    },
  };
}

export default async function MaterialPillarPage({ params }: Props) {
  const { material: materialSlug } = await params;
  const validSlugs = ['primo', 'elite', 'primo-fluted', 'elite-fluted', 'contour', 'versasheet'];
  if (!validSlugs.includes(materialSlug)) {
    notFound();
  }
  const material = await getMaterialBySlug(materialSlug);

  if (!material) {
    notFound();
  }

  const getFaqSchema = () => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": material.faq?.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })) || [],
  });

  const getPrimoSchemas = () => {
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wholesalerji.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Wall Panels",
          "item": "https://wholesalerji.com/wall-panels"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Primo PVC Wall Panels",
          "item": "https://wholesalerji.com/wall-panels/primo"
        }
      ]
    };

    const productSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Primo PVC Wall Panels",
      "description": "12-inch (300mm) seamless flat PVC architectural wall panels in 24 wood grain, stone, and metallic finishes. 100% waterproof virgin polymer core, Class B1 flame retardant. Direct factory wholesale supply across India with pan-India dispatch.",
      "image": "https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/v1776780203/Primo_GF-301_Pvc_Panel_Goals_Floors.png",
      "sku": "GF-PRIMO-SERIES",
      "mpn": "PRIMO-300MM-5MM",
      "brand": {
        "@type": "Brand",
        "name": "WholesalerJi"
      },
      "material": "100% Virgin Polymer Matrix (PVC)",
      "color": "24 Curated Architectural Finishes",
      "offers": {
        "@type": "Offer",
        "price": "499",
        "priceCurrency": "INR",
        "priceValidUntil": "2027-12-31",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition",
        "url": "https://wholesalerji.com/wall-panels/primo",
        "seller": {
          "@type": "Organization",
          "name": "WholesalerJi"
        }
      }
    };

    return [breadcrumbSchema, productSchema, getFaqSchema()];
  };

  const getEliteSchemas = () => {
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wholesalerji.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Wall Panels",
          "item": "https://wholesalerji.com/wall-panels"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Elite Marble-Look PVC Wall Panels",
          "item": "https://wholesalerji.com/wall-panels/elite"
        }
      ]
    };

    const productSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Elite Marble-Look PVC Wall Panels",
      "description": "12-inch (300mm) seamless marble-look PVC and metallic architectural wall panels. 5mm virgin polymer core, 100% waterproof, Class B1 flame retardant. Direct factory wholesale supply across India with pan-India dispatch.",
      "image": "https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1790908763/GF-401_installed_image_in_hall.png",
      "sku": "GF-ELITE-SERIES",
      "mpn": "ELITE-300MM-5MM",
      "brand": {
        "@type": "Brand",
        "name": "WholesalerJi"
      },
      "material": "High-Gloss UV Cured Acrylic over Virgin Polymer Matrix",
      "color": "12 Curated Italian Marble & Metallic Finishes",
      "offers": {
        "@type": "Offer",
        "price": "549",
        "priceCurrency": "INR",
        "priceValidUntil": "2027-12-31",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition",
        "url": "https://wholesalerji.com/wall-panels/elite",
        "seller": {
          "@type": "Organization",
          "name": "WholesalerJi"
        }
      }
    };

    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Elite Marble-Look PVC Wall Panels Collection",
      "numberOfItems": ELITE_WALL_PANELS.length,
      "itemListElement": ELITE_WALL_PANELS.map((p, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "item": {
          "@type": "Product",
          "name": p.name,
          "image": p.imageUrl,
          "sku": p.code,
          "offers": {
            "@type": "Offer",
            "price": p.pricePerPiece,
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": "https://wholesalerji.com/wall-panels/elite"
          }
        }
      }))
    };

    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "HomeGoodsStore",
      "name": "WholesalerJi — Elite Marble-Look PVC Wall Panels Wholesale India",
      "image": "https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1790908763/GF-401_installed_image_in_hall.png",
      "telephone": "+919217400163",
      "url": "https://wholesalerji.com/wall-panels/elite",
      "priceRange": "₹₹",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Sector 34",
        "addressLocality": "Gurugram",
        "addressRegion": "Haryana",
        "postalCode": "122001",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "28.4289",
        "longitude": "77.0175"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:30",
          "closes": "19:00"
        }
      ]
    };

    return [breadcrumbSchema, productSchema, itemListSchema, localBusinessSchema, getFaqSchema()];
  };

  const getPrimoFlutedSchemas = () => {
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wholesalerji.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Wall Panels",
          "item": "https://wholesalerji.com/wall-panels"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Primo Fluted WPC Wall Panels",
          "item": "https://wholesalerji.com/wall-panels/primo-fluted"
        }
      ]
    };

    const productSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Primo Fluted 9mm WPC Wall Panels",
      "description": "9mm architectural deep-rib wood plastic composite (WPC) wall louvers in 13 curated timber finishes. 100% waterproof, termite proof, Class B1 flame retardant with acoustic echo diffusion. Factory wholesale supply across India with pan-India dispatch.",
      "image": "https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1790929848/FP-708_installed_image_in_office.png",
      "sku": "GF-PRIMO-FLUTED-SERIES",
      "mpn": "PRIMO-FLUTED-300MM-9MM",
      "brand": {
        "@type": "Brand",
        "name": "WholesalerJi"
      },
      "material": "Virgin Wood Plastic Polymer Composite (WPC)",
      "color": "13 Curated Architectural Fluted Finishes",
      "offers": {
        "@type": "Offer",
        "price": "599",
        "priceCurrency": "INR",
        "priceValidUntil": "2027-12-31",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition",
        "url": "https://wholesalerji.com/wall-panels/primo-fluted",
        "seller": {
          "@type": "Organization",
          "name": "WholesalerJi"
        }
      }
    };

    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Primo Fluted WPC Wall Panels Architectural Collection",
      "numberOfItems": PRIMO_FLUTED_WALL_PANELS.length,
      "itemListElement": PRIMO_FLUTED_WALL_PANELS.map((p, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "item": {
          "@type": "Product",
          "name": p.name,
          "image": p.installedImage || p.imageUrl,
          "description": p.installedImageAlt || p.description,
          "sku": p.code,
          "offers": {
            "@type": "Offer",
            "price": p.pricePerPiece,
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": "https://wholesalerji.com/wall-panels/primo-fluted"
          }
        }
      }))
    };

    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "HomeGoodsStore",
      "name": "WholesalerJi — Primo Fluted WPC Wall Panels Depot",
      "image": "https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1790929848/FP-708_installed_image_in_office.png",
      "telephone": "+919217400163",
      "url": "https://wholesalerji.com/wall-panels/primo-fluted",
      "priceRange": "₹₹",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Sector 34",
        "addressLocality": "Gurugram",
        "addressRegion": "Haryana",
        "postalCode": "122001",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "28.4289",
        "longitude": "77.0175"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:30",
          "closes": "19:00"
        }
      ]
    };

    return [breadcrumbSchema, productSchema, itemListSchema, localBusinessSchema, getFaqSchema()];
  };

  if (materialSlug === 'primo') {
    const schemas = getPrimoSchemas();
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 transition-colors">
        {schemas.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <Navbar currentPath={`/wall-panels/${materialSlug}`} />
        <main className="flex-1">
          <PrimoSeriesTemplate initialData={PRIMO_WALL_PANELS[0]} allShades={PRIMO_WALL_PANELS} />
        </main>
      </div>
    );
  }

  if (materialSlug === 'elite') {
    const schemas = getEliteSchemas();
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 transition-colors">
        {schemas.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <Navbar currentPath={`/wall-panels/${materialSlug}`} />
        <main className="flex-1">
          <EliteSeriesTemplate initialData={ELITE_WALL_PANELS[0]} allShades={ELITE_WALL_PANELS} />
        </main>
      </div>
    );
  }

  if (materialSlug === 'primo-fluted') {
    const schemas = getPrimoFlutedSchemas();
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 transition-colors">
        {schemas.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <Navbar currentPath={`/wall-panels/${materialSlug}`} />
        <main className="flex-1">
          <PrimoFlutedSeriesTemplate initialData={PRIMO_FLUTED_WALL_PANELS[0]} allShades={PRIMO_FLUTED_WALL_PANELS} />
        </main>
      </div>
    );
  }

  const getEliteFlutedSchemas = () => {
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wholesalerji.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Wall Panels",
          "item": "https://wholesalerji.com/wall-panels"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Elite Fluted Wall Panels",
          "item": "https://wholesalerji.com/wall-panels/elite-fluted"
        }
      ]
    };

    const productSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Elite Fluted 9mm Architectural WPC Wall Panels",
      "description": "9mm heavy-duty architectural fluted wood plastic composite (WPC) wall louvers in 9 curated wood finishes. 100% waterproof, Class B1 fire retardant, termite proof with deep shadow grooves. Factory wholesale supply across India with pan-India dispatch.",
      "image": "https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1790929841/FP-702_installed_image_in_room.jpg",
      "sku": "GF-ELITE-FLUTED-SERIES",
      "mpn": "ELITE-FLUTED-300MM-9MM",
      "brand": {
        "@type": "Brand",
        "name": "WholesalerJi"
      },
      "material": "Virgin Wood Plastic Polymer Composite (WPC)",
      "color": "9 Architectural Wood Finishes",
      "offers": {
        "@type": "Offer",
        "price": "599",
        "priceCurrency": "INR",
        "priceValidUntil": "2027-12-31",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition",
        "url": "https://wholesalerji.com/wall-panels/elite-fluted",
        "seller": {
          "@type": "Organization",
          "name": "WholesalerJi"
        }
      }
    };

    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Elite Fluted Wall Panels Architectural Collection",
      "numberOfItems": ELITE_FLUTED_WALL_PANELS.length,
      "itemListElement": ELITE_FLUTED_WALL_PANELS.map((p, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "item": {
          "@type": "Product",
          "name": p.name,
          "image": p.imageUrl,
          "description": p.description,
          "sku": p.code,
          "offers": {
            "@type": "Offer",
            "price": p.pricePerPiece,
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": "https://wholesalerji.com/wall-panels/elite-fluted"
          }
        }
      }))
    };

    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "HomeGoodsStore",
      "name": "WholesalerJi — Elite Fluted Wall Panels Depot",
      "image": "https://wholesalerji.com/images/def2qsxjg/f_auto,q_auto/v1790929841/FP-702_installed_image_in_room.jpg",
      "telephone": "+919217400163",
      "url": "https://wholesalerji.com/wall-panels/elite-fluted",
      "priceRange": "₹₹",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Sector 34",
        "addressLocality": "Gurugram",
        "addressRegion": "Haryana",
        "postalCode": "122001",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "28.4289",
        "longitude": "77.0175"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:30",
          "closes": "19:00"
        }
      ]
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": ELITE_FLUTED_FAQS.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer,
        },
      })),
    };

    return [breadcrumbSchema, productSchema, itemListSchema, localBusinessSchema, faqSchema];
  };

  if (materialSlug === 'elite-fluted') {
    const schemas = getEliteFlutedSchemas();
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 transition-colors">
        {schemas.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <Navbar currentPath={`/wall-panels/${materialSlug}`} />
        <main className="flex-1">
          <EliteFlutedSeriesTemplate initialData={ELITE_FLUTED_WALL_PANELS[0]} allShades={ELITE_FLUTED_WALL_PANELS} />
        </main>
      </div>
    );
  }

  if (materialSlug === 'contour') {
    const contourSchemas = [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://wholesalerji.com' },
          { '@type': 'ListItem', position: 2, name: 'Wall Panels', item: 'https://wholesalerji.com/wall-panels' },
          { '@type': 'ListItem', position: 3, name: 'Contour Wall Panels', item: 'https://wholesalerji.com/wall-panels/contour' },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: 'Contour Wall Panels — 25mm Curved CPC Architectural Panels',
        description:
          '25mm thick Calcium Polymer Composite (CPC) curved architectural wall & ceiling panels in 2900mm length and 3 interlocking widths (CL 253mm, CM 152mm, CS 72mm). 100% waterproof, termite-proof, 15-year warranty. Factory wholesale supply across India.',
        image: 'https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/v1796215348/contour-bronze-jute.jpg',
        sku: 'GF-CONTOUR-SERIES',
        mpn: 'CONTOUR-25MM-CPC',
        brand: { '@type': 'Brand', name: 'WholesalerJi' },
        material: 'Calcium Polymer Composite (CPC)',
        offers: {
          '@type': 'AggregateOffer',
          lowPrice: '600',
          highPrice: '1800',
          priceCurrency: 'INR',
          priceValidUntil: '2027-12-31',
          offerCount: 3,
          availability: 'https://schema.org/InStock',
          url: 'https://wholesalerji.com/wall-panels/contour',
          seller: {
            '@type': 'Organization',
            name: 'WholesalerJi',
          },
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Contour 25mm Curved CPC Wall Panels Collection',
        numberOfItems: CONTOUR_WALL_PANELS.length,
        itemListElement: CONTOUR_WALL_PANELS.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Product',
            name: p.name,
            image: `https://wholesalerji.com${p.imageUrl}`,
            description: p.description,
            sku: p.code,
            offers: {
              '@type': 'AggregateOffer',
              lowPrice: '600',
              highPrice: '1800',
              priceCurrency: 'INR',
              availability: 'https://schema.org/InStock',
              url: 'https://wholesalerji.com/wall-panels/contour',
            },
          },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'HomeGoodsStore',
        name: 'WholesalerJi — Contour Wall Panels Wholesale Depot India',
        image: 'https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/v1796216562/contour-windsor-oak-installed.jpg',
        telephone: '+919217400163',
        url: 'https://wholesalerji.com/wall-panels/contour',
        priceRange: '₹₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sector 34',
          addressLocality: 'Gurugram',
          addressRegion: 'Haryana',
          postalCode: '122001',
          addressCountry: 'IN',
        },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: CONTOUR_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ];

    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 transition-colors">
        {contourSchemas.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <Navbar currentPath={`/wall-panels/${materialSlug}`} />
        <main className="flex-1">
          <ContourSeriesTemplate allShades={CONTOUR_WALL_PANELS} />
        </main>
      </div>
    );
  }

  if (materialSlug === 'versasheet') {
    const versasheetSchemas = [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://wholesalerji.com' },
          { '@type': 'ListItem', position: 2, name: 'Wall Panels', item: 'https://wholesalerji.com/wall-panels' },
          { '@type': 'ListItem', position: 3, name: 'Versasheet 5mm CPC', item: 'https://wholesalerji.com/wall-panels/versasheet' },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: 'Versasheet 5mm Multilayer Laminated CPC Wall & Ceiling Panels',
        description:
          '2950 × 1220 mm (38.75 sq.ft) 5mm laminated Calcium Polymer Composite wall sheet with Decorative Laminate top, PVC Mantle, 700 kg/m³ CPC Core, and PVC Crust. Direct-to-wall with VERSAglue, bendable on curved walls, Class B1 fire rated, 25-year warranty.',
        image: 'https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/VS-501-Installed.jpg',
        sku: 'WJ-VERSASHEET-SERIES',
        mpn: 'VERSASHEET-2950X1220-5MM',
        brand: { '@type': 'Brand', name: 'WholesalerJi' },
        material: 'Multilayer Laminated Calcium Polymer Composite (CPC)',
        offers: {
          '@type': 'AggregateOffer',
          lowPrice: '110',
          highPrice: '160',
          priceCurrency: 'INR',
          priceValidUntil: '2027-12-31',
          offerCount: VERSASHEET_WALL_PANELS.length,
          availability: 'https://schema.org/InStock',
          url: 'https://wholesalerji.com/wall-panels/versasheet',
          seller: {
            '@type': 'Organization',
            name: 'WholesalerJi',
          },
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Versasheet 5mm Laminated CPC Wall Panels Collection (66 Finishes)',
        numberOfItems: VERSASHEET_WALL_PANELS.length,
        itemListElement: VERSASHEET_WALL_PANELS.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Product',
            name: p.name,
            image: `https://wholesalerji.com${p.installedImage || p.imageUrl}`,
            description: p.description,
            sku: p.code,
            offers: {
              '@type': 'Offer',
              price: String(p.pricePerSqFt),
              priceCurrency: 'INR',
              availability: 'https://schema.org/InStock',
              url: `https://wholesalerji.com/wall-panels/versasheet/design/${p.id}`,
            },
          },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'HomeGoodsStore',
        name: 'WholesalerJi — Versasheet 5mm CPC Wall Panels Wholesale Depot India',
        image: 'https://wholesalerji.com/images/dcezlxt8r/f_auto,q_auto/VS-501-Installed.jpg',
        telephone: '+919217400163',
        url: 'https://wholesalerji.com/wall-panels/versasheet',
        priceRange: '₹₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Pro No 143, Village Nathupur, Aswar Mohalla',
          addressLocality: 'Gurugram',
          addressRegion: 'Haryana',
          postalCode: '122002',
          addressCountry: 'IN',
        },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: VERSASHEET_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ];

    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 transition-colors">
        {versasheetSchemas.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        <Navbar currentPath={`/wall-panels/${materialSlug}`} />
        <main className="flex-1">
          <VersasheetSeriesTemplate allShades={VERSASHEET_WALL_PANELS} />
        </main>
      </div>
    );
  }

  notFound();
}
