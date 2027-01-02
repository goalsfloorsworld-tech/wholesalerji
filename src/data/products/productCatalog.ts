import {
  PRIMO_WALL_PANELS,
  PRIMO_FAQS,
  PRIMO_ACRONYM_DATA,
} from '@/data/primoPanelsData';
import {
  ELITE_WALL_PANELS,
  ELITE_FAQS,
  ELITE_SPATIAL_SHOWCASE,
  ELITE_COMPARISON_DATA,
} from '@/data/elitePanelsData';
import {
  PRIMO_FLUTED_WALL_PANELS,
  PRIMO_FLUTED_FAQS,
  PRIMO_FLUTED_SPATIAL_SHOWCASE,
  PRIMO_FLUTED_COMPARISON_DATA,
} from '@/data/primoFlutedPanelsData';
import {
  ELITE_FLUTED_WALL_PANELS,
  ELITE_FLUTED_FAQS,
  ELITE_FLUTED_SPACES,
  ELITE_FLUTED_ANATOMY_SPECS,
  ELITE_FLUTED_COMPARISON,
} from '@/data/eliteFlutedPanelsData';
import {
  CONTOUR_WALL_PANELS,
  CONTOUR_PROFILES,
  CONTOUR_FAQS,
} from '@/data/contourPanelsData';
import {
  VERSASHEET_WALL_PANELS,
  VERSASHEET_LAYERS,
  VERSASHEET_FAQS,
} from '@/data/versasheetData';
import {
  SPC_DESIGNS,
  SPC_FAQS,
  SPC_LAYERS_DATA,
  FLOORING_COMPARISONS,
} from '@/data/spcFlooringData';
import {
  ALL_ARTIFICIAL_GRASS,
  ARTIFICIAL_GRASS_FAQS,
} from '@/data/artificialGrassData';
import { getDesignsBySeries } from '@/data/designs/designCatalog';
import { toBrandedImageUrl } from '@/lib/imageUtils';
import type { PanelProduct } from '@/data/types';
import type { HeroBlade } from '@/components/products/ProductHeroVersasheet';
import type {
  ShowcaseItem,
  ShowcaseStyleConfig,
} from '@/components/products/ProductShowcase';
import type { CalculatorConfig } from '@/components/products/ProductBoxCalculator';

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductAnatomyItem {
  step: string;
  title: string;
  spec: string;
  description: string;
}

export interface ProductApplicationItem {
  title: string;
  badge: string;
  description: string;
  image: string;
  alt: string;
  designCode?: string;
  designHref?: string;
}

export interface ProductComparisonTable {
  title: string;
  subtitle: string;
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ProductInstallStep {
  name: string;
  text: string;
}

export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductTrendingItem {
  code: string;
  name: string;
  href: string;
  image: string;
  alt: string;
  priceText: string;
  tag: string;
}

export interface ProductPageEntry {
  slug: string;
  href: string;
  isWallPanel: boolean;
  breadcrumbGroup?: { name: string; href: string };
  seriesKey: string;
  shortName: string;
  wordmark: string;
  h1: string;
  heroSummaryText: string;
  heroHighlightValue: string;
  heroTrustLine: string;
  heroBlades: HeroBlade[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  ogImage: string;
  ogImageAlt: string;
  priceDisplay: string;
  priceUnit: string;
  lowPrice: number;
  highPrice: number;
  packingShort: string;
  moqShort: string;
  tradeStrip: string[];
  showcaseStyle: ShowcaseStyleConfig;
  showcaseItems: ShowcaseItem[];
  trendingItems: ProductTrendingItem[];
  trendingSubtitle: string;
  priceTableCaption: string;
  priceTableRows: ProductSpecRow[];
  calculator: CalculatorConfig;
  anatomyTitle: string;
  anatomySubtitle: string;
  anatomyItems: ProductAnatomyItem[];
  applicationsTitle: string;
  applicationsSubtitle: string;
  applications: ProductApplicationItem[];
  comparison: ProductComparisonTable;
  installTitle: string;
  installSubtitle: string;
  installSteps: ProductInstallStep[];
  faqs: ProductFaqItem[];
  whatsappMessage: string;
  schema: {
    sku: string;
    mpn: string;
    material: string;
    color: string;
    category: string;
    storeName: string;
    storeType: 'HomeGoodsStore' | 'WholesaleStore';
    priceRange: string;
  };
  parentHubHref: string;
  parentHubLabel: string;
  tagline: string;
  cardImage: string;
  cardImageAlt: string;
  badge: string;
  designCountLabel: string;
}

export const PAN_INDIA_CITIES = [
  'Delhi NCR & Gurugram',
  'Mumbai & Navi Mumbai',
  'Pune',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Ahmedabad & Surat',
  'Jaipur',
  'Chandigarh',
  'Lucknow & Kanpur',
  'Indore & Bhopal',
];

const toCompactSlabUrl = (url: string, width = 360) =>
  toBrandedImageUrl(url).replace('/f_auto,q_auto/', `/f_auto,q_auto:eco,w_${width}/`);

function designHrefByCode(seriesKey: string, code: string): string | undefined {
  return getDesignsBySeries(seriesKey).find(
    (d) => d.code.toLowerCase() === code.toLowerCase()
  )?.href;
}

function buildPanelShowcaseItems(
  seriesKey: string,
  panels: PanelProduct[],
  mode: 'standard' | 'contour' | 'versasheet' = 'standard'
): ShowcaseItem[] {
  const designs = getDesignsBySeries(seriesKey);
  const hrefByCode = new Map(designs.map((d) => [d.code.toLowerCase(), d.href]));

  return panels.map((p) => {
    const href = hrefByCode.get(p.code.toLowerCase()) || `/wall-panels/${seriesKey}`;
    const isVersasheet = mode === 'versasheet';
    const isContour = mode === 'contour';
    const mrp = p.mrpPerPiece || 0;
    const discountPct = isVersasheet
      ? Math.round(((160 - p.pricePerSqFt) / 160) * 100)
      : mrp > p.pricePerPiece
      ? Math.round(((mrp - p.pricePerPiece) / mrp) * 100)
      : 0;

    return {
      id: p.id,
      code: p.code,
      name: p.name,
      href,
      imageUrl: isVersasheet
        ? toCompactSlabUrl(p.imageUrl, 360)
        : toBrandedImageUrl(p.imageUrl),
      imageAlt:
        p.imageAlt ||
        `${p.name} (${p.code}) ${p.finishType} close-up slab — WholesalerJi India`,
      installedImage: toBrandedImageUrl(p.installedImage || p.imageUrl),
      installedAlt:
        p.installedImageAlt ||
        `${p.name} (${p.code}) installed interior wall panel — WholesalerJi India`,
      priceText: isContour
        ? `₹${p.pricePerPiece} – ₹1,800`
        : isVersasheet
        ? `₹${p.pricePerSqFt}/sq.ft`
        : `₹${p.pricePerPiece}`,
      mrpText: isVersasheet
        ? '₹160/sq.ft'
        : mrp > p.pricePerPiece
        ? `₹${mrp}`
        : undefined,
      discountPct: discountPct > 0 ? discountPct : undefined,
      priceNote: isContour
        ? 'CS (72mm): ₹600 · CM (152mm): ₹1,200 · CL (253mm): ₹1,800 per PC'
        : isVersasheet
        ? `₹${p.pricePerPiece.toLocaleString('en-IN')} per 38.75 sq.ft sheet · Wholesale range ₹110–₹160/sq.ft`
        : `₹${(p.pricePerPiece * p.boxPacking).toLocaleString('en-IN')} per box (${p.boxPacking} pcs · ${p.boxCoverageSqFt} sq.ft)`,
      badge: isContour ? 'CS · CM · CL' : isVersasheet ? p.badge : p.finishType,
      description: p.description,
      specs: isVersasheet
        ? [
            { label: 'Sheet Dimensions', value: p.dimensions },
            { label: 'Thickness & Core', value: '5mm Laminated CPC (700 kg/m³)' },
            { label: 'Weight', value: `~${p.weightKg} kg / sheet` },
            { label: 'Area Coverage', value: `${p.boxCoverageSqFt} sq.ft / sheet` },
            { label: 'Installation', value: 'Direct-to-Wall · Bendable Curves' },
            { label: 'Rating & Warranty', value: 'Class B1 Fire · E0 · 25 Years' },
          ]
        : [
            { label: 'Panel Size', value: p.dimensions },
            { label: 'Thickness', value: `${p.thicknessMm} mm` },
            { label: 'Weight', value: `${p.weightKg} kg / piece` },
            { label: 'Box Packing', value: `${p.boxPacking} pcs (${p.boxCoverageSqFt} sq.ft)` },
            { label: 'Finish', value: p.finishType },
            { label: 'Safety', value: 'Waterproof · Termite Proof · Class B1' },
          ],
      swatchLabel: p.code,
    };
  });
}

function buildTrending(
  items: ShowcaseItem[],
  codes: string[],
  tags: string[]
): ProductTrendingItem[] {
  const picked: ProductTrendingItem[] = [];
  for (let i = 0; i < codes.length; i++) {
    const found = items.find((it) => it.code.toLowerCase() === codes[i].toLowerCase());
    if (found) {
      picked.push({
        code: found.code,
        name: found.name,
        href: found.href,
        image: found.installedImage,
        alt: found.installedAlt,
        priceText: found.priceText,
        tag: tags[i] || 'Trending',
      });
    }
  }
  return picked;
}

function buildBladesFromItems(
  items: ShowcaseItem[],
  picks: { code: string; label: string }[]
): HeroBlade[] {
  return picks.map((p) => {
    const found = items.find((it) => it.code.toLowerCase() === p.code.toLowerCase()) || items[0];
    return {
      code: found.code,
      label: p.label,
      image: found.installedImage,
      alt: found.installedAlt,
    };
  });
}

const DEFAULT_PANEL_INSTALL_STEPS: ProductInstallStep[] = [
  {
    name: 'Clean & Measure the Wall',
    text: 'Remove loose paint or dust from the wall. Measure width × height in feet and add 10% wastage for switchboards and door cuts.',
  },
  {
    name: 'Choose Direct Paste or Grid Base',
    text: 'Flat plastered walls or firm tiles need zero plywood backing. For uneven or damp seepage walls, install a light GI or batten grid.',
  },
  {
    name: 'Cut & Trace Electrical Points',
    text: 'Trim 2950mm panels cleanly to ceiling height and mark switchboard cutouts with a fine-tooth saw or jigsaw.',
  },
  {
    name: 'Adhesive + Concealed Interlock',
    text: 'Apply neutral-cure silicone or MS polymer adhesive on the back and interlock consecutive tongue-and-groove flanges to hide fasteners.',
  },
];

// Showcase exact size/position presets (eliminates hardcoded if/else inside component)
const SHOWCASE_STYLE_TALL_PANEL: ShowcaseStyleConfig = {
  mainHeightClass: 'h-[52vh] sm:h-[62vh] min-h-[430px] sm:min-h-[490px]',
  insetPositionClass: 'top-1/2 -translate-y-1/2 w-28 sm:w-40 h-[320px] sm:h-[425px]',
  insetFitClass: 'object-cover object-top',
  insetBgClass: 'bg-stone-200 dark:bg-stone-950',
  swatchFitClass: 'object-cover',
  swatchBgClass: 'bg-stone-200 dark:bg-stone-800',
  insetLabel: 'Close-Up Slab',
};

const SHOWCASE_STYLE_MEDIUM_FLUTED: ShowcaseStyleConfig = {
  mainHeightClass: 'h-[48vh] sm:h-[60vh] min-h-[390px] sm:min-h-[420px]',
  insetPositionClass: 'top-1/2 -translate-y-1/2 w-28 sm:w-40 h-[240px] sm:h-[340px]',
  insetFitClass: 'object-cover object-top',
  insetBgClass: 'bg-stone-200 dark:bg-stone-950',
  swatchFitClass: 'object-cover',
  swatchBgClass: 'bg-stone-200 dark:bg-stone-800',
  insetLabel: 'Close-Up Slab',
};

const SHOWCASE_STYLE_BOTTOM_CONTAIN: ShowcaseStyleConfig = {
  mainHeightClass: 'h-[50vh] sm:h-[62vh] min-h-[400px] sm:min-h-[480px]',
  insetPositionClass: 'bottom-3 sm:bottom-4 w-32 sm:w-44 h-[145px] sm:h-[195px]',
  insetFitClass: 'object-contain object-center',
  insetBgClass: 'bg-white dark:bg-stone-900 p-1',
  swatchFitClass: 'object-contain p-0.5',
  swatchBgClass: 'bg-white dark:bg-stone-900',
  insetLabel: 'Close-Up Slab',
};

const SHOWCASE_STYLE_BOTTOM_COVER: ShowcaseStyleConfig = {
  mainHeightClass: 'h-[50vh] sm:h-[60vh] min-h-[400px] sm:min-h-[460px]',
  insetPositionClass: 'bottom-3 sm:bottom-4 w-32 sm:w-44 h-[140px] sm:h-[185px]',
  insetFitClass: 'object-cover object-center',
  insetBgClass: 'bg-stone-200 dark:bg-stone-950',
  swatchFitClass: 'object-cover',
  swatchBgClass: 'bg-stone-200 dark:bg-stone-800',
  insetLabel: 'Close-Up Texture',
};

// Prebuild showcase arrays once
const PRIMO_SHOWCASE = buildPanelShowcaseItems('primo', PRIMO_WALL_PANELS, 'standard');
const ELITE_SHOWCASE = buildPanelShowcaseItems('elite', ELITE_WALL_PANELS, 'standard');
const PRIMO_FLUTED_SHOWCASE = buildPanelShowcaseItems('primo-fluted', PRIMO_FLUTED_WALL_PANELS, 'standard');
const ELITE_FLUTED_SHOWCASE = buildPanelShowcaseItems('elite-fluted', ELITE_FLUTED_WALL_PANELS, 'standard');
const CONTOUR_SHOWCASE = buildPanelShowcaseItems('contour', CONTOUR_WALL_PANELS, 'contour');
const VERSASHEET_SHOWCASE = buildPanelShowcaseItems('versasheet', VERSASHEET_WALL_PANELS, 'versasheet');

const SPC_SHOWCASE: ShowcaseItem[] = (() => {
  const designs = getDesignsBySeries('spc');
  const hrefByCode = new Map(designs.map((d) => [d.code.toLowerCase(), d.href]));
  return SPC_DESIGNS.map((d) => {
    const mrp = d.mrp || 390;
    const discountPct = mrp > d.price ? Math.round(((mrp - d.price) / mrp) * 100) : 0;
    return {
      id: d.code.toLowerCase(),
      code: d.code,
      name: d.name,
      href: hrefByCode.get(d.code.toLowerCase()) || '/spc-flooring',
      imageUrl: toBrandedImageUrl(d.image),
      imageAlt: d.altText || `${d.name} SPC flooring close-up plank texture — WholesalerJi India`,
      installedImage: toBrandedImageUrl(d.installedImage || d.image),
      installedAlt: d.installedImageAlt || `${d.name} SPC rigid core flooring installed — WholesalerJi India`,
      priceText: `₹${d.price}/sq.ft`,
      mrpText: mrp > d.price ? `₹${mrp}/sq.ft` : undefined,
      discountPct: discountPct > 0 ? discountPct : undefined,
      priceNote: '20 sq.ft / box standard · MOQ 50 boxes mixed designs allowed',
      badge: d.badge || 'SPC Rigid Core',
      description: d.description,
      specs: (d.specs || []).slice(0, 6),
      swatchLabel: d.code.replace('WJ-SPC-', 'SPC '),
    };
  });
})();

const GRASS_SHOWCASE: ShowcaseItem[] = (() => {
  const designs = getDesignsBySeries('artificial-grass');
  const hrefByCode = new Map(designs.map((d) => [d.code.toLowerCase(), d.href]));
  return ALL_ARTIFICIAL_GRASS.map((g) => {
    const mrp = g.mrp || 0;
    const discountPct = mrp > g.price ? Math.round(((mrp - g.price) / mrp) * 100) : 0;
    return {
      id: g.code.toLowerCase(),
      code: g.code,
      name: g.name,
      href: hrefByCode.get(g.code.toLowerCase()) || '/artificial-grass',
      imageUrl: toBrandedImageUrl(g.image),
      imageAlt: g.altText,
      installedImage: toBrandedImageUrl(g.installedImage || g.image),
      installedAlt: g.installedImageAlt || `${g.name} artificial grass installed — WholesalerJi India`,
      priceText: `₹${g.price}/sq.ft`,
      mrpText: mrp > g.price ? `₹${mrp}/sq.ft` : undefined,
      discountPct: discountPct > 0 ? discountPct : undefined,
      priceNote: `Master roll ${g.areaPerRoll}${g.rollDimensions ? ` (${g.rollDimensions})` : ''}`,
      badge: g.category === 'designer' ? 'Designer Turf' : g.pileHeight,
      description: g.description,
      specs: [
        { label: 'Pile Height', value: g.pileHeight },
        { label: 'Density', value: g.density },
        { label: 'Stitches', value: g.stitches },
        { label: 'Dtex', value: String(g.dtex) },
        { label: 'Backing', value: g.backing },
        { label: 'Roll Coverage', value: g.areaPerRoll },
      ],
      swatchLabel: g.code.replace('GF-D-', '').replace('GF-', ''),
    };
  });
})();

export const ALL_PRODUCTS: ProductPageEntry[] = [
  // 1. PRIMO PVC WALL PANELS
  {
    slug: 'primo',
    href: '/wall-panels/primo',
    isWallPanel: true,
    breadcrumbGroup: { name: 'Wall Panels', href: '/wall-panels' },
    seriesKey: 'primo',
    shortName: 'Primo PVC',
    wordmark: 'PRIMO',
    h1: 'Primo PVC Wall Panels Wholesale India',
    heroSummaryText:
      '24 seamless 12-inch (2950×300×5mm) waterproof virgin polymer panels, Class B1 fire rated, MOQ 50 boxes with mixed designs at wholesale price',
    heroHighlightValue: '₹499/piece',
    heroTrustLine: 'Direct Mill Supply · MOQ 50 Boxes · Pan-India Dispatch',
    heroBlades: buildBladesFromItems(PRIMO_SHOWCASE, [
      { code: 'GF-302', label: 'Warm Oak' },
      { code: 'GF-307', label: 'Nordic Oak' },
      { code: 'GF-308', label: 'Dark Walnut' },
      { code: 'GF-304', label: 'Teak Oak' },
      { code: 'GF-323', label: 'Silver Elm' },
    ]),
    seoTitle: 'Primo PVC Wall Panels Wholesale India ₹499/pc | WholesalerJi',
    seoDescription:
      'Primo PVC wall panels wholesale in India at ₹499/pc, MOQ 50 boxes mixed designs. 24 waterproof 5mm wood & stone designs, B1 fire rated. Pan-India dispatch.',
    keywords: [
      'primo pvc wall panels',
      'pvc wall panels wholesale india',
      '12 inch pvc wall panel price',
      'waterproof pvc wall panel supplier',
      'damp wall panel solution india',
    ],
    ogImage: '/images/def2qsxjg/f_auto,q_auto/v1790874187/GF-302_Premium_Pvc_Panel_Primo_Series_in_living_room.jpg',
    ogImageAlt: 'Primo PVC wall panels 12-inch waterproof cladding installed in living room — WholesalerJi India',
    priceDisplay: '₹499',
    priceUnit: 'piece',
    lowPrice: 499,
    highPrice: 499,
    packingShort: '10 pcs / box · 95 sq.ft (₹4,990 / box)',
    moqShort: '50 boxes (mixed designs allowed)',
    tradeStrip: [
      'MOQ 50 Boxes',
      'Mixed Designs Allowed',
      'GST Tax Invoice',
      'Class B1 Fire Rated',
      'Pan-India Dispatch',
    ],
    showcaseStyle: SHOWCASE_STYLE_TALL_PANEL,
    showcaseItems: PRIMO_SHOWCASE,
    trendingItems: buildTrending(
      PRIMO_SHOWCASE,
      ['GF-302', 'GF-308', 'GF-307', 'GF-304', 'GF-301', 'GF-323'],
      ['#1 Fast Mover', 'Top TV Wall Pick', 'Best for Bedrooms', 'Commercial Hit', 'Classic Light', 'Trending Grey']
    ),
    trendingSubtitle:
      'Most-ordered Primo shades across dealers, interior designers, and residential projects in India.',
    priceTableCaption: 'Primo PVC wall panel wholesale price, box packing and MOQ details in India',
    priceTableRows: [
      { label: 'Wholesale Rate (per piece)', value: '₹499 / piece (~₹52 / sq.ft)' },
      { label: 'MRP Reference', value: '₹990 / piece' },
      { label: 'Panel Dimensions', value: '2950 × 300 × 5 mm (9.6 × 1 ft)' },
      { label: 'Box Packing & Coverage', value: '10 pcs / box · 95 sq.ft / box' },
      { label: 'Rate per Box', value: '₹4,990 / box (ex-tax & freight)' },
      { label: 'Minimum Order (MOQ)', value: '50 boxes (mixed designs allowed)' },
    ],
    calculator: {
      mode: 'box',
      unitLabel: 'box',
      unitLabelPlural: 'boxes',
      coveragePerUnitSqFt: 95,
      pricePerUnit: 4990,
      piecesPerUnit: 10,
      defaultAreaSqFt: 1000,
      minMoqUnits: 50,
    },
    anatomyTitle: 'Why PRIMO Outperforms Standard Wall Finishes',
    anatomySubtitle: 'Five engineering pillars built into every 2950 × 300mm virgin polymer slab.',
    anatomyItems: PRIMO_ACRONYM_DATA.slice(0, 4).map((item, idx) => ({
      step: `0${idx + 1}`,
      title: `${item.letter} — ${item.title}`,
      spec: item.tagline,
      description: item.description,
    })),
    applicationsTitle: 'Installed Primo Wall Panels',
    applicationsSubtitle: 'Real spaces finished with Primo 12-inch seamless PVC panels across India.',
    applications: [
      {
        title: 'Living Lounge Feature Wall',
        badge: 'Living Room',
        description: 'Seamless 12-inch Scandinavian wood grain behind sofas.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1790874187/GF-302_Premium_Pvc_Panel_Primo_Series_in_living_room.jpg',
        alt: 'Primo GF-302 Natural Warm Oak installed on living room feature wall',
        designCode: 'GF-302',
        designHref: designHrefByCode('primo', 'GF-302'),
      },
      {
        title: 'TV Media Console Backdrop',
        badge: 'TV Unit',
        description: 'Deep walnut reduces glare while rear channels hide cables.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1790874900/GF-308_Premium_Pvc_Panel_Dark_Brown_behind_tv_unit.png',
        alt: 'Primo GF-308 Royal Dark Walnut PVC panel installed behind TV unit',
        designCode: 'GF-308',
        designHref: designHrefByCode('primo', 'GF-308'),
      },
      {
        title: 'Master Bedroom Headboard',
        badge: 'Bedroom',
        description: 'Odorless virgin polymer with zero formaldehyde emissions.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1790874831/GF-307_Premium_Pvc_Panel_twelve_Inch_in_bedroom.png',
        alt: 'Primo GF-307 Nordic Oak panel installed in master bedroom',
        designCode: 'GF-307',
        designHref: designHrefByCode('primo', 'GF-307'),
      },
      {
        title: 'Executive Office Suite',
        badge: 'Commercial',
        description: 'Scuff-proof polymer with Class B1 commercial fire compliance.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1790874235/GF-304_New_Launch_Wall_Panel_Design_in_office.jpg',
        alt: 'Primo GF-304 Modern Teak Oak PVC wall panel in executive office',
        designCode: 'GF-304',
        designHref: designHrefByCode('primo', 'GF-304'),
      },
      {
        title: 'Dining Hall Feature Wall',
        badge: 'Dining',
        description: 'Stain-resistant surface wipes clean with a damp cloth.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1790907798/GF-306_Premium_Pvc_Panel_in_dining_hall.png',
        alt: 'Primo GF-306 waterproof PVC wall panel in dining hall',
        designCode: 'GF-306',
        designHref: designHrefByCode('primo', 'GF-306'),
      },
      {
        title: 'Modular Kitchen Utility',
        badge: 'Moisture Shield',
        description: '<0.2% water absorption shields high-humidity kitchen walls.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1790908350/GF-323_12_inch_Premium_Pvc_Panel_Latest_Color_installed_image_in_kitchen.jpg',
        alt: 'Primo GF-323 moisture-proof PVC wall panel in kitchen wall',
        designCode: 'GF-323',
        designHref: designHrefByCode('primo', 'GF-323'),
      },
    ],
    comparison: {
      title: 'Primo PVC Panels vs Narrow Slats, Wallpaper & Paint',
      subtitle: 'Quick technical comparison for Indian homes and commercial interiors facing dampness.',
      caption: 'Comparison of Primo 12-inch PVC wall panels against narrow PVC slats, wallpaper, and emulsion paint',
      headers: ['Parameter', 'Primo PVC (300mm)', 'Narrow Slats (100mm)', 'Wallpaper / Paint'],
      rows: [
        ['Width & Seam Lines', '300mm (66% fewer joints)', '100mm (3× more seams)', 'Bubbles / peels'],
        ['Water & Seelan Proof', '100% waterproof (<0.2%)', 'Moderate / seam leakage', 'Blisters in monsoon'],
        ['Fire Safety Rating', 'Class B1 Flame Retardant', 'Often uncertified', 'Combustible'],
        ['Substrate Prep', 'Direct wall (zero plywood)', 'Often needs framing', 'Scraping, putty, primer'],
        ['Expected Lifespan', '15+ years zero upkeep', '6–10 years', 'Repaint every 2–3 yrs'],
        ['Wholesale Rate', '₹499 / pc (~₹52 / sq.ft)', 'Varies by regrind grade', 'Recurring labor cost'],
      ],
    },
    installTitle: 'How to Install Primo PVC Wall Panels',
    installSubtitle: 'Fast dry-fit installation covering up to 400 sq.ft/day with standard carpentry tools.',
    installSteps: DEFAULT_PANEL_INSTALL_STEPS,
    faqs: PRIMO_FAQS.map((f) => ({ question: f.question, answer: f.answer })),
    whatsappMessage:
      'Hi WholesalerJi, I need wholesale rates for Primo PVC Wall Panels (₹499/pc, MOQ 50 boxes). Please share catalogue and dispatch time for my city.',
    schema: {
      sku: 'GF-PRIMO-SERIES',
      mpn: 'PRIMO-300MM-5MM',
      material: '100% Virgin Polymer Matrix (PVC)',
      color: '24 Wood, Stone & Neutral Finishes',
      category: 'PVC Wall Panels',
      storeName: 'WholesalerJi — Primo PVC Wall Panels Wholesale India',
      storeType: 'HomeGoodsStore',
      priceRange: '₹499 per piece',
    },
    parentHubHref: '/wall-panels',
    parentHubLabel: 'All Wall Panels',
    tagline: '24 Wood & Stone Seamless Flat 12" PVC Panels',
    cardImage: '/images/def2qsxjg/f_auto,q_auto/v1790874187/GF-302_Premium_Pvc_Panel_Primo_Series_in_living_room.jpg',
    cardImageAlt: 'Primo PVC wall panels wholesale collection installed in living room',
    badge: '5mm Seamless PVC',
    designCountLabel: '24 Designs',
  },

  // 2. ELITE MARBLE-LOOK PVC WALL PANELS
  {
    slug: 'elite',
    href: '/wall-panels/elite',
    isWallPanel: true,
    breadcrumbGroup: { name: 'Wall Panels', href: '/wall-panels' },
    seriesKey: 'elite',
    shortName: 'Elite Marble-Look PVC',
    wordmark: 'ELITE',
    h1: 'Elite Marble-Look PVC Wall Panels Wholesale India',
    heroSummaryText:
      '12 high-gloss Italian marble & metallic 5mm seamless PVC sheets (2950×300mm), MOQ 50 boxes mixed designs at wholesale price',
    heroHighlightValue: '₹549/piece',
    heroTrustLine: 'Direct Mill Supply · MOQ 50 Boxes · Pan-India Dispatch',
    heroBlades: buildBladesFromItems(ELITE_SHOWCASE, [
      { code: 'GF-401', label: 'Italian Marble' },
      { code: 'GF-403', label: 'Brushed Silver' },
      { code: 'GF-408', label: 'Black Portoro' },
      { code: 'GF-405', label: 'Luxury Vein' },
      { code: 'GF-410', label: 'Warm Metallic' },
    ]),
    seoTitle: 'Elite Marble-Look PVC Panels Wholesale ₹549/pc | WholesalerJi',
    seoDescription:
      'Elite marble-look PVC panels wholesale in India at ₹549/pc, MOQ 50 boxes mixed designs. 12 high-gloss Italian marble & metallic sheets. Pan-India dispatch.',
    keywords: [
      'marble look pvc wall panels',
      'elite pvc wall panels wholesale',
      'italian marble pvc wall panel price india',
      'high gloss pvc wall panel supplier',
    ],
    ogImage: '/images/def2qsxjg/f_auto,q_auto/v1790908763/GF-401_installed_image_in_hall.png',
    ogImageAlt: 'Elite marble-look PVC wall panels installed in luxury living hall — WholesalerJi India',
    priceDisplay: '₹549',
    priceUnit: 'piece',
    lowPrice: 549,
    highPrice: 549,
    packingShort: '10 pcs / box · 95 sq.ft (₹5,490 / box)',
    moqShort: '50 boxes (mixed designs allowed)',
    tradeStrip: [
      'MOQ 50 Boxes',
      '98% Mirror UV Gloss',
      'Mixed Designs Allowed',
      'GST Tax Invoice',
      'Pan-India Dispatch',
    ],
    showcaseStyle: SHOWCASE_STYLE_TALL_PANEL,
    showcaseItems: ELITE_SHOWCASE,
    trendingItems: buildTrending(
      ELITE_SHOWCASE,
      ['GF-401', 'GF-408', 'GF-403', 'GF-405', 'GF-406', 'GF-410'],
      ['#1 Statuario Pick', 'Top Reception Hit', 'Metallic Trend', 'Luxury Living', 'Fast Dealer Stock', 'Best Value']
    ),
    trendingSubtitle:
      'Best-selling Italian marble-look & metallic finishes demanded by luxury homes, lobbies, and showrooms.',
    priceTableCaption: 'Elite marble-look PVC wall panel wholesale price, box packing and MOQ details in India',
    priceTableRows: [
      { label: 'Wholesale Rate (per piece)', value: '₹549 / piece (~₹58 / sq.ft)' },
      { label: 'MRP Reference', value: '₹1,290 / piece' },
      { label: 'Panel Dimensions', value: '2950 × 300 × 5 mm (9.6 × 1 ft)' },
      { label: 'Box Packing & Coverage', value: '10 pcs / box · 95 sq.ft / box' },
      { label: 'Rate per Box', value: '₹5,490 / box (ex-tax & freight)' },
      { label: 'Minimum Order (MOQ)', value: '50 boxes (mixed designs allowed)' },
    ],
    calculator: {
      mode: 'box',
      unitLabel: 'box',
      unitLabelPlural: 'boxes',
      coveragePerUnitSqFt: 95,
      pricePerUnit: 5490,
      piecesPerUnit: 10,
      defaultAreaSqFt: 1000,
      minMoqUnits: 50,
    },
    anatomyTitle: 'Engineered Alternative to Real Italian Marble',
    anatomySubtitle: 'High-gloss architectural drama at ~85% less cost and 2.8 kg lightweight handling.',
    anatomyItems: [
      {
        step: '01',
        title: 'Multi-Pass UV Acrylic Hard-Coat',
        spec: '98% Mirror Gloss',
        description: 'Locks in marble veining and protects against UV yellowing or dulling over years.',
      },
      {
        step: '02',
        title: 'High-Definition Marble & Metal Film',
        spec: 'Calacatta, Statuario & Portoro',
        description: 'Luxury stone and metallic textures without heavy slab hoisting or grinding.',
      },
      {
        step: '03',
        title: '100% Virgin Polymer Core',
        spec: '0.0% Water · 2.8 kg',
        description: 'Completely immune to seelan, steam, termites, and warping with Class B1 rating.',
      },
      {
        step: '04',
        title: 'Concealed Tongue & Groove',
        spec: 'Hairline Seamless Joint',
        description: '300mm wide planks interlock continuously across broad halls and lobbies.',
      },
    ],
    applicationsTitle: 'Installed Elite Marble-Look Spaces',
    applicationsSubtitle: 'Luxury living rooms, hotel lobbies, and corporate receptions clad in Elite panels.',
    applications: ELITE_SPATIAL_SHOWCASE.slice(0, 6).map((s) => ({
      title: s.title,
      badge: s.stat,
      description: s.description,
      image: s.image,
      alt: s.altText,
      designCode: s.panelCode,
      designHref: designHrefByCode('elite', s.panelCode),
    })),
    comparison: {
      title: 'Elite Marble-Look PVC vs Ordinary Wall Finishes',
      subtitle: 'Side-by-side comparison of gloss clarity, damp immunity, framing cost, and install speed.',
      caption: 'Comparison of Elite marble-look PVC wall panels against ordinary MDF/foil wall panels',
      headers: ['Metric', 'Elite Marble-Look PVC', 'Ordinary Panel / Foil', 'Advantage'],
      rows: ELITE_COMPARISON_DATA.map((row) => [row.metric, row.elite, row.ordinary, row.advantage]),
    },
    installTitle: 'How to Install Elite Marble-Look PVC Panels',
    installSubtitle: 'Clean dry installation with zero marble grinding dust or wet slurry.',
    installSteps: DEFAULT_PANEL_INSTALL_STEPS,
    faqs: ELITE_FAQS.map((f) => ({ question: f.question, answer: f.answer })),
    whatsappMessage:
      'Hi WholesalerJi, I need wholesale rates for Elite Marble-Look PVC Wall Panels (₹549/pc, MOQ 50 boxes). Please share box rate and dispatch details for my city.',
    schema: {
      sku: 'GF-ELITE-SERIES',
      mpn: 'ELITE-300MM-5MM',
      material: 'UV Cured Acrylic over Virgin Polymer Matrix',
      color: '12 Italian Marble & Metallic Finishes',
      category: 'Marble-Look PVC Wall Panels',
      storeName: 'WholesalerJi — Elite Marble-Look PVC Wall Panels Wholesale India',
      storeType: 'HomeGoodsStore',
      priceRange: '₹549 per piece',
    },
    parentHubHref: '/wall-panels',
    parentHubLabel: 'All Wall Panels',
    tagline: '12 High-Gloss Italian Marble & Metallic PVC Panels',
    cardImage: '/images/def2qsxjg/f_auto,q_auto/v1790908763/GF-401_installed_image_in_hall.png',
    cardImageAlt: 'Elite marble-look PVC wall panels installed in hall',
    badge: 'High-Gloss Marble PVC',
    designCountLabel: '12 Designs',
  },

  // 3. PRIMO FLUTED WPC WALL PANELS
  {
    slug: 'primo-fluted',
    href: '/wall-panels/primo-fluted',
    isWallPanel: true,
    breadcrumbGroup: { name: 'Wall Panels', href: '/wall-panels' },
    seriesKey: 'primo-fluted',
    shortName: 'Primo Fluted WPC',
    wordmark: 'PRIMO FLUTED',
    h1: 'Primo Fluted WPC Wall Panels Wholesale India',
    heroSummaryText:
      '13 deep-rib 9mm architectural WPC louvers (2950×300mm), waterproof, acoustic & Class B1 fire rated, MOQ 50 boxes mixed designs at',
    heroHighlightValue: '₹599/piece',
    heroTrustLine: 'Direct Mill Supply · MOQ 50 Boxes · Pan-India Dispatch',
    heroBlades: buildBladesFromItems(PRIMO_FLUTED_SHOWCASE, [
      { code: 'FP-701', label: 'Classic Wood' },
      { code: 'FP-702', label: 'Natural Timber' },
      { code: 'FP-708', label: 'Office Walnut' },
      { code: 'FP-712', label: 'Exotic Wood' },
      { code: 'FP-713', label: 'Smoked Wood' },
    ]),
    seoTitle: 'Primo Fluted WPC Panels Wholesale India ₹599/pc | WholesalerJi',
    seoDescription:
      'Primo fluted 9mm WPC panels wholesale in India at ₹599/pc, MOQ 50 boxes mixed designs. 13 waterproof wood louvers, acoustic & B1 fire rated. Pan-India dispatch.',
    keywords: [
      'primo fluted wall panels',
      'wpc fluted panel wholesale india',
      'wpc louver panel price per piece',
      '9mm fluted wall panel supplier',
    ],
    ogImage: '/images/def2qsxjg/f_auto,q_auto/v1790929848/FP-708_installed_image_in_office.png',
    ogImageAlt: 'Primo Fluted 9mm WPC louver wall panels installed in office — WholesalerJi India',
    priceDisplay: '₹599',
    priceUnit: 'piece',
    lowPrice: 599,
    highPrice: 599,
    packingShort: '10 pcs / box · 95 sq.ft (₹5,990 / box)',
    moqShort: '50 boxes (mixed designs allowed)',
    tradeStrip: [
      'MOQ 50 Boxes',
      '9mm Deep WPC Louvers',
      'Acoustic Diffusion',
      'GST Tax Invoice',
      'Pan-India Dispatch',
    ],
    showcaseStyle: SHOWCASE_STYLE_TALL_PANEL,
    showcaseItems: PRIMO_FLUTED_SHOWCASE,
    trendingItems: buildTrending(
      PRIMO_FLUTED_SHOWCASE,
      ['FP-701', 'FP-702', 'FP-708', 'FP-703', 'FP-712', 'FP-713'],
      ['#1 Reception Pick', 'Most Ordered Oak', 'Office Favorite', 'Bedroom Warmth', 'TV Unit Trend', 'Luxury Dark']
    ),
    trendingSubtitle:
      'Top-moving 9mm WPC louver finishes picked most often for TV walls, bedrooms, and corporate interiors.',
    priceTableCaption: 'Primo Fluted 9mm WPC wall panel wholesale price, box packing and MOQ details in India',
    priceTableRows: [
      { label: 'Wholesale Rate (per piece)', value: '₹599 / piece (~₹63 / sq.ft)' },
      { label: 'MRP Reference', value: '₹1,390 / piece' },
      { label: 'Panel Dimensions', value: '2950 × 300 × 9 mm (9.68 × 1 ft)' },
      { label: 'Box Packing & Coverage', value: '10 pcs / box · 95 sq.ft / box' },
      { label: 'Rate per Box', value: '₹5,990 / box (ex-tax & freight)' },
      { label: 'Minimum Order (MOQ)', value: '50 boxes (mixed designs allowed)' },
    ],
    calculator: {
      mode: 'box',
      unitLabel: 'box',
      unitLabelPlural: 'boxes',
      coveragePerUnitSqFt: 95,
      pricePerUnit: 5990,
      piecesPerUnit: 10,
      defaultAreaSqFt: 1000,
      minMoqUnits: 50,
    },
    anatomyTitle: '9mm WPC Louver Performance Engineering',
    anatomySubtitle: 'Crisp shadow rhythm, acoustic echo reduction, and lifetime moisture immunity.',
    anatomyItems: [
      {
        step: '01',
        title: 'Solid 9mm Extruded WPC',
        spec: 'High-Impact Rigidity',
        description: 'Withstands bumps and heavy commercial footfall far better than brittle hollow slats.',
      },
      {
        step: '02',
        title: 'Acoustic Multi-Ridge Ribbing',
        spec: '30–35% Echo Reduction',
        description: 'Deep rhythmic grooves scatter sound waves in TV lounges, offices, and media rooms.',
      },
      {
        step: '03',
        title: 'Rear Hollow Wire Channels',
        spec: 'Zero Wall Chiseling',
        description: 'Hide HDMI cords, TV cables, and LED drivers cleanly behind the feature wall.',
      },
      {
        step: '04',
        title: 'Zero-VOC Virgin Surface',
        spec: 'Waterproof & Termite Proof',
        description: 'Odorless indoor finish needing zero polishing or pest treatment for 15+ years.',
      },
    ],
    applicationsTitle: 'Installed Primo Fluted Spaces',
    applicationsSubtitle: 'Corporate lobbies, living lounges, TV consoles, and bedrooms clad in 9mm louvers.',
    applications: PRIMO_FLUTED_SPATIAL_SHOWCASE.slice(0, 6).map((s) => ({
      title: s.title,
      badge: s.stat,
      description: s.description,
      image: s.image,
      alt: s.altText,
      designCode: s.panelCode,
      designHref: designHrefByCode('primo-fluted', s.panelCode),
    })),
    comparison: {
      title: 'Primo Fluted WPC vs Ordinary Polystyrene / MDF Louvers',
      subtitle: 'Why 9mm virgin WPC outperforms brittle hollow slats and moisture-prone MDF.',
      caption: 'Comparison of Primo Fluted 9mm WPC panels vs ordinary MDF and polystyrene louvers',
      headers: ['Metric', 'Primo Fluted WPC (9mm)', 'Ordinary MDF / Plastic', 'Advantage'],
      rows: PRIMO_FLUTED_COMPARISON_DATA.map((row) => [
        row.metric,
        row.fluted,
        row.ordinary,
        row.advantage,
      ]),
    },
    installTitle: 'How to Install Primo Fluted WPC Panels',
    installSubtitle: 'Precision interlocking installation with PU/silicone adhesive and concealed clips.',
    installSteps: DEFAULT_PANEL_INSTALL_STEPS,
    faqs: PRIMO_FLUTED_FAQS.map((f) => ({ question: f.question, answer: f.answer })),
    whatsappMessage:
      'Hi WholesalerJi, I need wholesale rates for Primo Fluted WPC Wall Panels (₹599/pc, MOQ 50 boxes). Please share box rate and dispatch details for my city.',
    schema: {
      sku: 'GF-PRIMO-FLUTED-SERIES',
      mpn: 'PRIMO-FLUTED-300MM-9MM',
      material: 'Virgin Wood Plastic Polymer Composite (WPC)',
      color: '13 Architectural Wood Louver Finishes',
      category: 'WPC Fluted Wall Panels',
      storeName: 'WholesalerJi — Primo Fluted WPC Wall Panels Wholesale India',
      storeType: 'HomeGoodsStore',
      priceRange: '₹599 per piece',
    },
    parentHubHref: '/wall-panels',
    parentHubLabel: 'All Wall Panels',
    tagline: '13 Natural Wood 9mm Fluted WPC Louvers',
    cardImage: '/images/def2qsxjg/f_auto,q_auto/v1790929848/FP-708_installed_image_in_office.png',
    cardImageAlt: 'Primo Fluted 9mm WPC louvers installed in office',
    badge: '9mm WPC Louvers',
    designCountLabel: '13 Designs',
  },

  // 4. ELITE FLUTED WPC WALL PANELS
  {
    slug: 'elite-fluted',
    href: '/wall-panels/elite-fluted',
    isWallPanel: true,
    breadcrumbGroup: { name: 'Wall Panels', href: '/wall-panels' },
    seriesKey: 'elite-fluted',
    shortName: 'Elite Fluted WPC',
    wordmark: 'ELITE FLUTED',
    h1: 'Elite Fluted WPC Wall Panels Wholesale India',
    heroSummaryText:
      '9 heavy-duty 9mm textured WPC louvers (2950×300mm), deep shadow grooves, waterproof & Class B1 fire rated, MOQ 50 boxes at',
    heroHighlightValue: '₹599/piece',
    heroTrustLine: 'Direct Mill Supply · MOQ 50 Boxes · Pan-India Dispatch',
    heroBlades: buildBladesFromItems(ELITE_FLUTED_SHOWCASE, [
      { code: 'FP-714', label: 'Designer Wood' },
      { code: 'FP-716', label: 'Modern Wood' },
      { code: 'FP-720', label: 'Premium Slat' },
      { code: 'FP-717', label: 'Architectural' },
      { code: 'FP-718', label: 'Light Wood' },
    ]),
    seoTitle: 'Elite Fluted WPC Panels Wholesale India ₹599/pc | WholesalerJi',
    seoDescription:
      'Elite fluted 9mm WPC panels wholesale in India at ₹599/pc, MOQ 50 boxes. 9 textured wood louvers, waterproof & termite proof. Pan-India dispatch.',
    keywords: [
      'elite fluted wall panels',
      'fluted wall panel wholesale india',
      '9mm wpc louver panel price',
      'heavy duty fluted wall panel',
    ],
    ogImage: '/images/def2qsxjg/f_auto,q_auto/v1793531239/FP-720_Warm_Wood-Slat_Transitional_Living_Space.jpg',
    ogImageAlt: 'Elite Fluted 9mm WPC wall panels installed in modern living space — WholesalerJi India',
    priceDisplay: '₹599',
    priceUnit: 'piece',
    lowPrice: 599,
    highPrice: 599,
    packingShort: '10 pcs / box · 95.2 sq.ft (₹5,990 / box)',
    moqShort: '50 boxes (mixed designs allowed)',
    tradeStrip: [
      'MOQ 50 Boxes',
      '9mm Heavy Gauge',
      'Deep Shadow Relief',
      'GST Tax Invoice',
      'Pan-India Dispatch',
    ],
    showcaseStyle: SHOWCASE_STYLE_MEDIUM_FLUTED,
    showcaseItems: ELITE_FLUTED_SHOWCASE,
    trendingItems: buildTrending(
      ELITE_FLUTED_SHOWCASE,
      ['FP-720', 'FP-714', 'FP-716', 'FP-717', 'FP-718', 'FP-722'],
      ['#1 Living Room', 'Top Lobby Pick', 'Trending TV Wall', 'Corporate Hit', 'Light Oak Trend', 'Dark Luxury']
    ),
    trendingSubtitle:
      'Most-requested Elite Fluted finishes ordered in bulk by architects and commercial contractors.',
    priceTableCaption: 'Elite Fluted 9mm WPC wall panel wholesale price, box packing and MOQ details in India',
    priceTableRows: [
      { label: 'Wholesale Rate (per piece)', value: '₹599 / piece (~₹63 / sq.ft)' },
      { label: 'MRP Reference', value: '₹1,290 / piece' },
      { label: 'Panel Dimensions', value: '2950 × 300 × 9 mm (9.68 × 1 ft)' },
      { label: 'Box Packing & Coverage', value: '10 pcs / box · 95.2 sq.ft (~32 kg)' },
      { label: 'Rate per Box', value: '₹5,990 / box (ex-tax & freight)' },
      { label: 'Minimum Order (MOQ)', value: '50 boxes (mixed designs allowed)' },
    ],
    calculator: {
      mode: 'box',
      unitLabel: 'box',
      unitLabelPlural: 'boxes',
      coveragePerUnitSqFt: 95.2,
      pricePerUnit: 5990,
      piecesPerUnit: 10,
      defaultAreaSqFt: 1000,
      minMoqUnits: 50,
    },
    anatomyTitle: 'Elite Fluted 9mm Profile Anatomy',
    anatomySubtitle: 'Precision extruded geometry engineered for commercial offices, lounges, and homes.',
    anatomyItems: ELITE_FLUTED_ANATOMY_SPECS.slice(0, 4).map((s, idx) => ({
      step: `0${idx + 1}`,
      title: s.label,
      spec: s.value,
      description: s.detail,
    })),
    applicationsTitle: 'Installed Elite Fluted Spaces',
    applicationsSubtitle: 'Full-height living rooms, executive cabins, and dining halls finished in 9mm louvers.',
    applications: ELITE_FLUTED_SPACES.slice(0, 6).map((s) => ({
      title: s.title,
      badge: s.keyFeature,
      description: s.description,
      image: s.image,
      alt: s.altText,
      designCode: s.panelCode,
      designHref: designHrefByCode('elite-fluted', s.panelCode),
    })),
    comparison: {
      title: 'Elite Fluted 9mm WPC vs Plain Painted Wall',
      subtitle: 'How sculptural 3D fluted cladding outperforms flat drywall on damp walls and acoustics.',
      caption: 'Comparison of Elite Fluted 9mm WPC wall panels against plain painted walls',
      headers: ['Feature', 'Elite Fluted 9mm WPC', 'Plain Painted Wall'],
      rows: ELITE_FLUTED_COMPARISON.map((row) => [row.feature, row.eliteFluted, row.plainWall]),
    },
    installTitle: 'How to Install Elite Fluted 9mm WPC Panels',
    installSubtitle: 'Single-piece floor-to-ceiling installation covering 9.68 ft height seamlessly.',
    installSteps: DEFAULT_PANEL_INSTALL_STEPS,
    faqs: ELITE_FLUTED_FAQS.map((f) => ({ question: f.question, answer: f.answer })),
    whatsappMessage:
      'Hi WholesalerJi, I need wholesale rates for Elite Fluted 9mm WPC Wall Panels (₹599/pc, MOQ 50 boxes). Please share catalogue and dispatch details for my city.',
    schema: {
      sku: 'GF-ELITE-FLUTED-SERIES',
      mpn: 'ELITE-FLUTED-300MM-9MM',
      material: 'Virgin Wood Plastic Polymer Composite (WPC)',
      color: '9 Architectural Textured Wood Finishes',
      category: 'WPC Fluted Wall Panels',
      storeName: 'WholesalerJi — Elite Fluted WPC Wall Panels Wholesale India',
      storeType: 'HomeGoodsStore',
      priceRange: '₹599 per piece',
    },
    parentHubHref: '/wall-panels',
    parentHubLabel: 'All Wall Panels',
    tagline: '9 Heavy-Duty 9mm Textured WPC Louvers',
    cardImage: '/images/def2qsxjg/f_auto,q_auto/v1793531239/FP-720_Warm_Wood-Slat_Transitional_Living_Space.jpg',
    cardImageAlt: 'Elite Fluted 9mm WPC wall panels in modern living room',
    badge: '9mm Heavy WPC',
    designCountLabel: '9 Designs',
  },

  // 5. CONTOUR 25MM CURVED CPC WALL PANELS
  {
    slug: 'contour',
    href: '/wall-panels/contour',
    isWallPanel: true,
    breadcrumbGroup: { name: 'Wall Panels', href: '/wall-panels' },
    seriesKey: 'contour',
    shortName: 'Contour 25mm CPC',
    wordmark: 'CONTOUR',
    h1: 'Contour 25mm Curved CPC Wall Panels Wholesale India',
    heroSummaryText:
      '6 sculptural finishes in 3 interlocking curved widths (CL 253mm, CM 152mm, CS 72mm), 15-yr warranty, MOQ 50 boxes at',
    heroHighlightValue: '₹600–₹1,800/pc',
    heroTrustLine: 'Direct Mill Supply · MOQ 50 Boxes · Pan-India Dispatch',
    heroBlades: buildBladesFromItems(CONTOUR_SHOWCASE, [
      { code: 'CT-01', label: 'Bronze Jute' },
      { code: 'CT-03', label: 'Antique Gold' },
      { code: 'CT-02', label: 'Windsor Oak' },
      { code: 'CT-04', label: 'Silver Jute' },
      { code: 'CT-06', label: 'Tuscan Brown' },
    ]),
    seoTitle: 'Contour Wall Panel Price India ₹600–₹1,800 | WholesalerJi',
    seoDescription:
      'Contour 25mm curved CPC wall panels in India: CS ₹600, CM ₹1,200, CL ₹1,800/pc (₹7,200/box, MOQ 50). 6 finishes, waterproof, 15-yr warranty. Pan-India dispatch.',
    keywords: [
      'contour wall panel',
      'contour panel price in india',
      'contour curved wall panels',
      '25mm cpc wall panels',
      'calcium polymer composite wall panel',
    ],
    ogImage: '/images/dcezlxt8r/f_auto,q_auto/v1796216562/contour-windsor-oak-installed.jpg',
    ogImageAlt: 'Contour Windsor Oak 25mm curved CPC wall panels installed with LED lighting — WholesalerJi India',
    priceDisplay: '₹600 – ₹1,800',
    priceUnit: 'piece',
    lowPrice: 600,
    highPrice: 1800,
    packingShort: '6 pcs / box (2 CL + 2 CM + 2 CS = 30 sq.ft, ₹7,200)',
    moqShort: '50 boxes (mixed finishes allowed)',
    tradeStrip: [
      'MOQ 50 Boxes',
      '25mm Curved CPC',
      'CL / CM / CS Widths',
      '15-Year Warranty',
      'Pan-India Dispatch',
    ],
    showcaseStyle: SHOWCASE_STYLE_BOTTOM_COVER,
    showcaseItems: CONTOUR_SHOWCASE,
    trendingItems: buildTrending(
      CONTOUR_SHOWCASE,
      ['CT-02', 'CT-01', 'CT-03', 'CT-04', 'CT-05', 'CT-06'],
      ['#1 Best Seller', 'Executive Hit', 'Luxury Hotel Pick', 'Modern Grey', 'Warm Metallic', 'Deep Timber']
    ),
    trendingSubtitle:
      'All 6 sculptural finishes ordered across luxury homes, lounges, and boutique hotels in India.',
    priceTableCaption: 'Contour 25mm curved CPC wall panel wholesale price, CL/CM/CS sizes and MOQ in India',
    priceTableRows: [
      { label: 'CS Small (72 × 2900 × 25 mm)', value: '₹600 / pc (2.25 sq.ft)' },
      { label: 'CM Medium (152 × 2900 × 25 mm)', value: '₹1,200 / pc (4.75 sq.ft)' },
      { label: 'CL Large (253 × 2900 × 25 mm)', value: '₹1,800 / pc (8.00 sq.ft)' },
      { label: 'Box Packing (6 pcs mixed)', value: '2 CL + 2 CM + 2 CS = 30 sq.ft' },
      { label: 'Rate per Box', value: '₹7,200 / box (~₹240 / sq.ft)' },
      { label: 'Minimum Order (MOQ)', value: '50 boxes (mixed finishes allowed)' },
    ],
    calculator: {
      mode: 'box',
      unitLabel: 'box',
      unitLabelPlural: 'boxes',
      coveragePerUnitSqFt: 30,
      pricePerUnit: 7200,
      piecesPerUnit: 6,
      defaultAreaSqFt: 300,
      minMoqUnits: 50,
      note: 'Each Contour box has 2 CL + 2 CM + 2 CS pieces (30 sq.ft). GST & freight extra.',
    },
    anatomyTitle: '3 Interlocking Widths — CL, CM & CS System',
    anatomySubtitle: 'Uniform 25mm depth lets architects mix wide, medium, and slender curved ribs.',
    anatomyItems: [
      ...CONTOUR_PROFILES.map((p, idx) => ({
        step: `0${idx + 1}`,
        title: `${p.label} (${p.code}) — ${p.price}`,
        spec: `${p.length} × ${p.width} × ${p.thickness} · ${p.coverage}`,
        description: p.role,
      })),
      {
        step: '04',
        title: 'Recessed LED Light Integration',
        spec: 'Uniform 25mm Flush Depth',
        description: 'Slot slim aluminum LED profiles between ribs for architectural vertical cove light.',
      },
    ],
    applicationsTitle: 'Installed Contour 25mm Spaces',
    applicationsSubtitle: 'Sculptural curved walls in TV units, executive cabins, dining spaces, and lobbies.',
    applications: CONTOUR_WALL_PANELS.map((p) => ({
      title: p.name,
      badge: p.badge,
      description: p.description,
      image: p.installedImage || p.imageUrl,
      alt: p.installedImageAlt || p.name,
      designCode: p.code,
      designHref: designHrefByCode('contour', p.code),
    })),
    comparison: {
      title: 'Contour 25mm Curved CPC vs Standard 9mm WPC Louvers',
      subtitle: 'Understanding depth, profile modularity, LED integration, and warranty.',
      caption: 'Comparison of Contour 25mm curved CPC panels against standard 9mm WPC louvers and CNC MDF',
      headers: ['Feature', 'Contour 25mm CPC', '9mm WPC Louver', 'CNC MDF / Wood'],
      rows: [
        ['Profile Geometry', 'Curved CL/CM/CS system', 'Uniform flat-groove slats', 'Heavy custom carpentry'],
        ['Panel Thickness', '25 mm sculptural depth', '9 mm standard depth', '12–18 mm heavy sheet'],
        ['Core Material', 'Calcium Polymer Composite', 'WPC composite', 'Porous wood / MDF'],
        ['LED Integration', 'Flush 25mm channels', 'Needs external trim', 'Manual routing needed'],
        ['Water & Termite Proof', '100% waterproof & borer proof', 'Waterproof', 'Swells & attracts pests'],
        ['Warranty', '15-Year structural', 'Standard warranty', 'Needs repaint/polish'],
      ],
    },
    installTitle: 'How to Install Contour 25mm Curved CPC Panels',
    installSubtitle: 'Fast interlocking installation on walls and ceilings with concealed fasteners.',
    installSteps: DEFAULT_PANEL_INSTALL_STEPS,
    faqs: CONTOUR_FAQS.map((f) => ({ question: f.question, answer: f.answer })),
    whatsappMessage:
      'Hi WholesalerJi, I need wholesale rates for Contour 25mm Curved CPC Wall Panels (₹7,200/box, MOQ 50 boxes). Please share catalogue and dispatch details for my city.',
    schema: {
      sku: 'GF-CONTOUR-SERIES',
      mpn: 'CONTOUR-25MM-CPC',
      material: 'Calcium Polymer Composite (CPC)',
      color: '6 Luxury Finishes',
      category: 'Curved CPC Wall Panels',
      storeName: 'WholesalerJi — Contour 25mm Curved CPC Wall Panels Wholesale India',
      storeType: 'HomeGoodsStore',
      priceRange: '₹600 – ₹1,800 per piece',
    },
    parentHubHref: '/wall-panels',
    parentHubLabel: 'All Wall Panels',
    tagline: '6 Luxury 25mm Curved CPC Finishes (CL/CM/CS)',
    cardImage: '/images/dcezlxt8r/f_auto,q_auto/v1796216562/contour-windsor-oak-installed.jpg',
    cardImageAlt: 'Contour 25mm curved CPC wall panels installed with LED lighting',
    badge: '25mm Curved CPC',
    designCountLabel: '6 Finishes',
  },

  // 6. VERSASHEET 5MM LAMINATED CPC SHEETS
  {
    slug: 'versasheet',
    href: '/wall-panels/versasheet',
    isWallPanel: true,
    breadcrumbGroup: { name: 'Wall Panels', href: '/wall-panels' },
    seriesKey: 'versasheet',
    shortName: 'Versasheet',
    wordmark: 'VERSASHEET',
    h1: 'Versasheet 5mm Multilayer Laminated CPC Wall Panels India',
    heroSummaryText:
      '66 direct-to-wall bendable 4×9.75 ft (38.75 sq.ft) sheets, zero plywood, MOQ 50 boxes mixed designs at wholesale price',
    heroHighlightValue: '₹120/sq.ft',
    heroTrustLine: 'Direct Mill Supply · MOQ 50 Boxes · Pan-India Dispatch',
    heroBlades: buildBladesFromItems(VERSASHEET_SHOWCASE, [
      { code: 'VS-501', label: 'Timber Veneer' },
      { code: 'VS-531-AB', label: 'AB Bookmatch' },
      { code: 'VS-301', label: 'Stone & Marble' },
      { code: 'VS-601', label: 'Brushed Metal' },
      { code: 'VS-902', label: 'Signature Luxury' },
    ]),
    seoTitle: 'Versasheet Price India ₹120/sq.ft | 5mm CPC | WholesalerJi',
    seoDescription:
      'Versasheet 5mm CPC wall panels in India at ₹120/sq.ft (₹4,650/sheet, 38.75 sq.ft). 66 bendable zero-plywood finishes, 25-yr warranty. Pan-India wholesale.',
    keywords: [
      'versasheet',
      'versasheet price in india',
      'versasheet 5mm cpc sheet',
      'bendable wall panel sheet india',
      'versaglue wall panel adhesive',
    ],
    ogImage: '/images/dcezlxt8r/f_auto,q_auto/VS-501-Installed.jpg',
    ogImageAlt: 'Versasheet 5mm laminated CPC wall panel installed in living room — WholesalerJi India',
    priceDisplay: '₹120',
    priceUnit: 'sq.ft',
    lowPrice: 110,
    highPrice: 160,
    packingShort: 'Full 2950 × 1220mm sheet (38.75 sq.ft, ~14 kg)',
    moqShort: '50 boxes / sheets equiv. (mixed designs)',
    tradeStrip: [
      'MOQ 50 Boxes',
      'Zero Plywood Needed',
      'Bends on Curves',
      '25-Year Warranty',
      'Pan-India Dispatch',
    ],
    showcaseStyle: SHOWCASE_STYLE_BOTTOM_CONTAIN,
    showcaseItems: VERSASHEET_SHOWCASE,
    trendingItems: buildTrending(
      VERSASHEET_SHOWCASE,
      ['VS-501', 'VS-531-AB', 'VS-504', 'VS-301', 'VS-601', 'VS-902'],
      ['#1 Timber Veneer', 'Top AB Bookmatch', 'Executive Walnut', 'Trending Stone', 'Modern Matte', 'Luxury Boardroom']
    ),
    trendingSubtitle:
      'Most-ordered finishes out of our 66-sheet collection — stocked ready for fast wholesale dispatch.',
    priceTableCaption: 'Versasheet 5mm CPC wall sheet wholesale price, dimensions and MOQ details in India',
    priceTableRows: [
      { label: 'Wholesale Rate (per sq.ft)', value: '₹120 / sq.ft avg (₹110–₹160 range)' },
      { label: 'Standard Sheet Price', value: '₹4,650 / sheet (MRP ₹6,200)' },
      { label: 'Sheet Dimensions', value: '2950 × 1220 × 5 mm (9.75 × 4 ft)' },
      { label: 'Area & Weight', value: '38.75 sq.ft / sheet · ~14 kg' },
      { label: 'Core & Safety', value: '700 kg/m³ CPC · Class B1 · E0' },
      { label: 'Minimum Order (MOQ)', value: '50 boxes / sheet equiv. (mixed OK)' },
    ],
    calculator: {
      mode: 'sheet',
      unitLabel: 'sheet',
      unitLabelPlural: 'sheets',
      coveragePerUnitSqFt: 38.75,
      pricePerUnit: 4650,
      defaultAreaSqFt: 1000,
      minMoqUnits: 50,
      note: 'Estimated at ₹4,650 / sheet (₹120/sq.ft). Series rates range ₹110–₹160/sq.ft; GST & freight extra.',
    },
    anatomyTitle: '4-Layer Multilayer CPC Engineering',
    anatomySubtitle: 'Direct-to-wall bonding on plaster, ceilings, curved pillars, and existing bathroom tiles.',
    anatomyItems: VERSASHEET_LAYERS.map((l) => ({
      step: l.step,
      title: l.name,
      spec: l.detail,
      description: l.role,
    })),
    applicationsTitle: 'Installed Versasheet Spaces',
    applicationsSubtitle: 'Zero-demolition renovations over wet tiles, curved columns, bookmatch lobbies, and ceilings.',
    applications: [
      {
        title: 'Direct Over Bathroom Tiles',
        badge: 'Zero Demolition',
        description: 'Paste 5mm Versasheet over existing ceramic tiles with VERSAglue.',
        image: '/images/dcezlxt8r/f_auto,q_auto/VS-571-Installed.jpg',
        alt: 'Versasheet VS-571 waterproof 5mm CPC wall panel in modern bathroom',
        designCode: 'VS-571',
        designHref: designHrefByCode('versasheet', 'VS-571'),
      },
      {
        title: 'Curved Pillars & Arches',
        badge: 'Bendable CPC',
        description: 'Flexible PVC Mantle wraps cleanly around circular columns.',
        image: '/images/dcezlxt8r/f_auto,q_auto/VS-602-Installed.jpg',
        alt: 'Versasheet VS-602 champagne 5mm bendable CPC wall panel in bedroom',
        designCode: 'VS-602',
        designHref: designHrefByCode('versasheet', 'VS-602'),
      },
      {
        title: 'AB Bookmatch Feature Walls',
        badge: 'Continuous A+B',
        description: 'Paired 4 × 9.75 ft sheets flow seamlessly across wide lobbies.',
        image: '/images/dcezlxt8r/f_auto,q_auto/VS-532-AB-Installed.jpg',
        alt: 'Versasheet VS-532-AB Calacatta grey bookmatch 5mm CPC panel in lobby',
        designCode: 'VS-532-AB',
        designHref: designHrefByCode('versasheet', 'VS-532-AB'),
      },
      {
        title: 'Executive Office Cabins',
        badge: '~14 kg / Sheet',
        description: 'Lightweight overhead, partition, and cabin cladding.',
        image: '/images/dcezlxt8r/f_auto,q_auto/VS-903-Installed.jpg',
        alt: 'Versasheet VS-903 fluted reed 5mm CPC wall panel in executive office',
        designCode: 'VS-903',
        designHref: designHrefByCode('versasheet', 'VS-903'),
      },
      {
        title: 'Living Room TV Wall',
        badge: 'Timber Veneer',
        description: 'Warm natural veneer finish with zero plywood framing.',
        image: '/images/dcezlxt8r/f_auto,q_auto/VS-501-Installed.jpg',
        alt: 'Versasheet VS-501 light honey oak 5mm CPC panel behind TV unit',
        designCode: 'VS-501',
        designHref: designHrefByCode('versasheet', 'VS-501'),
      },
      {
        title: 'Conference Boardroom',
        badge: 'Signature Luxury',
        description: 'Class B1 fire rated & E0 formaldehyde-free corporate finish.',
        image: '/images/dcezlxt8r/f_auto,q_auto/VS-902-Installed.jpg',
        alt: 'Versasheet VS-902 charcoal ribbed 5mm CPC panel in boardroom',
        designCode: 'VS-902',
        designHref: designHrefByCode('versasheet', 'VS-902'),
      },
    ],
    comparison: {
      title: 'Versasheet 5mm CPC vs Plywood + Laminate & Veneer',
      subtitle: 'Compare install speed, damp immunity, curve bending, and warranty.',
      caption: 'Comparison of Versasheet 5mm laminated CPC sheets against plywood laminate and wood veneer',
      headers: ['Feature', 'Versasheet 5mm CPC', 'Plywood + Laminate', 'Wood Veneer'],
      rows: [
        ['Substrate Required', 'Direct on wall / tile (zero ply)', '12–18mm plywood + framing', 'Plywood backing + polish'],
        ['Curved Pillars', 'Bends cleanly without cracking', 'Needs flexi-ply joinery', 'Cracks on tight radii'],
        ['Moisture & Wet Areas', '100% waterproof & termite proof', 'Swells in dampness', 'Stains & delaminates'],
        ['Installation Speed', 'Full 38.75 sq.ft sheet bonds fast', '4–6 days carpentry', '5–8 days + PU polish'],
        ['Fire & Emission', 'Class B1 Fire · E0 safe', 'Combustible wood', 'VOC odors during polish'],
        ['Warranty', '25-Year Structural', '5–10 Years', 'None for dampness'],
      ],
    },
    installTitle: 'How to Install Versasheet 5mm CPC Sheets',
    installSubtitle: 'Fast direct-to-wall bonding with VERSAglue — zero plywood waste and minimal dust.',
    installSteps: [
      {
        name: 'Clean Substrate Surface',
        text: 'Keep plaster walls, ceilings, or existing tiles dry and free of loose paint or grease.',
      },
      {
        name: 'Measure & Dry-Fit Sheet',
        text: 'Verify 2950×1220mm alignment, switchboard cutouts, and AB bookmatch flow.',
      },
      {
        name: 'Apply VERSAglue Adhesive',
        text: 'Spread recommended adhesive evenly on the PVC crust backing for full contact.',
      },
      {
        name: 'Press, Wrap Curves & Trim',
        text: 'Press onto the wall or wrap pillars smoothly; finish joints with VERSAprofiles trims.',
      },
    ],
    faqs: VERSASHEET_FAQS.map((f) => ({ question: f.question, answer: f.answer })),
    whatsappMessage:
      'Hi WholesalerJi, I need wholesale rates for Versasheet 5mm CPC Wall Panels (₹120/sq.ft, MOQ 50 boxes mixed designs). Please share catalogue and dispatch time for my city.',
    schema: {
      sku: 'WJ-VERSASHEET-SERIES',
      mpn: 'VERSASHEET-2950X1220-5MM',
      material: 'Multilayer Laminated Calcium Polymer Composite (CPC)',
      color: '66 Curated Finishes',
      category: '5mm Laminated CPC Wall Sheets',
      storeName: 'WholesalerJi — Versasheet 5mm CPC Wall Panels Wholesale India',
      storeType: 'HomeGoodsStore',
      priceRange: '₹110 – ₹160 per sq.ft',
    },
    parentHubHref: '/wall-panels',
    parentHubLabel: 'All Wall Panels',
    tagline: '66 Zero-Plywood 5mm Laminated CPC Interior Sheets',
    cardImage: '/images/dcezlxt8r/f_auto,q_auto/VS-501-Installed.jpg',
    cardImageAlt: 'Versasheet 5mm laminated CPC wall panels installed in living room',
    badge: '5mm Bendable CPC',
    designCountLabel: '66 Finishes',
  },

  // 7. SPC FLOORING
  {
    slug: 'spc-flooring',
    href: '/spc-flooring',
    isWallPanel: false,
    seriesKey: 'spc',
    shortName: 'SPC Flooring',
    wordmark: 'SPC FLOORING',
    h1: 'SPC Flooring Wholesale in India',
    heroSummaryText:
      '100% waterproof 6mm rigid limestone core click-lock planks with attached IXPE acoustic foam, MOQ 50 boxes starting at',
    heroHighlightValue: '₹180/sq.ft',
    heroTrustLine: 'Direct Mill Supply · MOQ 50 Boxes · Pan-India Dispatch',
    heroBlades: buildBladesFromItems(SPC_SHOWCASE, [
      { code: 'WJ-SPC-295', label: 'Warm Oak' },
      { code: 'WJ-SPC-296', label: 'Chestnut Oak' },
      { code: 'WJ-SPC-297', label: 'Weathered Oak' },
      { code: 'WJ-SPC-298', label: 'SPC Oak' },
      { code: 'WJ-SPC-299', label: 'Classic Plank' },
    ]),
    seoTitle: 'SPC Flooring Wholesale India ₹180/sq.ft | WholesalerJi',
    seoDescription:
      'SPC flooring wholesale in India at ₹180–₹215/sq.ft, MOQ 50 boxes. 6mm waterproof rigid limestone core planks with IXPE foam & click-lock. Pan-India dispatch.',
    keywords: [
      'spc flooring wholesale',
      'spc flooring price in india',
      'spc flooring supplier in india',
      'waterproof rigid core flooring wholesale',
      'herringbone spc flooring price',
    ],
    ogImage: '/images/def2qsxjg/f_auto,q_auto/v1792831101/spc-flooring-295-natural-warm-oak-installed-wholesalerji-gurgaon.jpg',
    ogImageAlt: 'SPC flooring wholesale in India — Natural Warm Oak rigid core planks installed',
    priceDisplay: '₹180 – ₹215',
    priceUnit: 'sq.ft',
    lowPrice: 180,
    highPrice: 215,
    packingShort: '20 sq.ft / box (standard series)',
    moqShort: '50 boxes (mixed designs allowed)',
    tradeStrip: [
      'MOQ 50 Boxes',
      '100% Waterproof Core',
      'Pre-Attached IXPE Foam',
      'Click-Lock Over Tile',
      'Pan-India Dispatch',
    ],
    showcaseStyle: SHOWCASE_STYLE_BOTTOM_COVER,
    showcaseItems: SPC_SHOWCASE,
    trendingItems: buildTrending(
      SPC_SHOWCASE,
      ['WJ-SPC-295', 'WJ-SPC-296', 'WJ-SPC-297', 'WJ-SPC-298', 'WJ-SPC-299', 'WJ-SPC-300'],
      ['#1 Warm Oak', 'Best Bedroom Pick', 'Rustic Trend', 'Fast Dealer Stock', 'Project Hit', 'Designer Choice']
    ),
    trendingSubtitle:
      'Most-ordered rigid core SPC planks across builders, architects, and retail dealers in India.',
    priceTableCaption: 'SPC flooring wholesale price, thickness, packing and MOQ details in India',
    priceTableRows: [
      { label: 'Handscrapped (with IXPE)', value: '₹180 / sq.ft (MRP ₹390)' },
      { label: 'EIR Synchronized Grain', value: '₹195 / sq.ft' },
      { label: 'Herringbone SPC', value: '₹215 / sq.ft' },
      { label: 'Core & Wear Layer', value: '6mm total · 0.5mm commercial wear' },
      { label: 'Standard Box Packing', value: '10 planks · 20 sq.ft / box' },
      { label: 'Minimum Order (MOQ)', value: '50 boxes (mixed designs allowed)' },
    ],
    calculator: {
      mode: 'box',
      unitLabel: 'box',
      unitLabelPlural: 'boxes',
      coveragePerUnitSqFt: 20,
      pricePerUnit: 3600,
      piecesPerUnit: 10,
      defaultAreaSqFt: 1000,
      minMoqUnits: 50,
      note: 'Estimated at standard ₹180/sq.ft (₹3,600/box). EIR (₹195) & Herringbone (₹215) vary.',
    },
    anatomyTitle: '5-Layer SPC Rigid Core Construction',
    anatomySubtitle: 'Stone-rigid limestone composite engineered for India’s monsoons and heavy footfall.',
    anatomyItems: SPC_LAYERS_DATA.slice(0, 4).map((l) => ({
      step: l.num,
      title: l.title,
      spec: l.spec,
      description: l.description,
    })),
    applicationsTitle: 'Installed SPC Flooring Spaces',
    applicationsSubtitle: 'Floating click-lock installation directly over existing tiles with zero demolition.',
    applications: [
      {
        title: 'Living Rooms & Apartments',
        badge: 'Natural Warm Oak',
        description: 'Warm, quiet surface with IXPE acoustic foam eliminating cold tile shock.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1792831101/spc-flooring-295-natural-warm-oak-installed-wholesalerji-gurgaon.jpg',
        alt: 'SPC 295 Natural Warm Oak flooring installed in modern living room',
        designCode: 'WJ-SPC-295',
        designHref: designHrefByCode('spc', 'WJ-SPC-295'),
      },
      {
        title: 'Master Suites & Bedrooms',
        badge: '18–20 dB Acoustic',
        description: 'Floating plank comfort that dampens footfall echo and installs in 1 day.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1792831034/spc-flooring-296-chestnut-mocha-oak-installed-wholesalerji-gurgaon.jpg',
        alt: 'SPC 296 Chestnut Mocha Oak flooring installed in bedroom',
        designCode: 'WJ-SPC-296',
        designHref: designHrefByCode('spc', 'WJ-SPC-296'),
      },
      {
        title: 'Homes & Workspaces',
        badge: '0.5mm Wear Layer',
        description: 'Resists rolling castor chairs and coffee spills with zero polishing.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1792831480/spc_installed_home.jpg',
        alt: 'Waterproof rigid core SPC flooring installed across modern home',
      },
    ],
    comparison: {
      title: 'SPC Flooring vs Laminate, Vitrified Tiles & Engineered Wood',
      subtitle: 'Objective technical matrix comparing waterproof rating, downtime, and durability.',
      caption: 'Technical comparison of SPC rigid core flooring against laminate, vitrified tiles, and engineered wood',
      headers: ['Parameter', 'SPC Flooring', 'MDF Laminate', 'Vitrified Tiles', 'Engineered Wood'],
      rows: FLOORING_COMPARISONS.map((r) => [
        r.parameter,
        r.spc,
        r.laminate,
        r.vitrifiedTiles,
        r.engineeredWood,
      ]),
    },
    installTitle: 'How to Install SPC Click-Lock Flooring',
    installSubtitle: 'Fast floating installation directly over existing marble or tiles — zero glue.',
    installSteps: [
      {
        name: 'Check & Clean Subfloor',
        text: 'Sweep tiles or concrete dry and flat (within 2–3mm over a 2m straightedge).',
      },
      {
        name: 'Leave 6–8mm Expansion Gap',
        text: 'Place spacers along walls so the floating stone-core floor breathes naturally.',
      },
      {
        name: 'Click-Lock Planks',
        text: 'Angle and lock successive Uniclic planks tightly without glue, staggering joints by 300mm+.',
      },
      {
        name: 'Skirting & Thresholds',
        text: 'Install matching skirting, T-moldings, and reducer trims around perimeters.',
      },
    ],
    faqs: SPC_FAQS.map((f) => ({ question: f.question, answer: f.answer })),
    whatsappMessage:
      'Hi WholesalerJi, I need wholesale rates for SPC Flooring (₹180–₹215/sq.ft, MOQ 50 boxes). Please share carton packing and dispatch time for my city.',
    schema: {
      sku: 'WJ-SPC-SERIES',
      mpn: 'SPC-RIGID-6MM-IXPE',
      material: 'Stone Plastic Composite (70% Limestone + 30% Virgin Polymer)',
      color: '15 Natural Oak, Walnut, EIR & Herringbone Shades',
      category: 'SPC Flooring Planks',
      storeName: 'WholesalerJi — SPC Flooring Wholesale India',
      storeType: 'WholesaleStore',
      priceRange: '₹180 – ₹215 per sq.ft',
    },
    parentHubHref: '/designs',
    parentHubLabel: 'All Wholesale Designs',
    tagline: '15 Waterproof Rigid-Core Click-Lock SPC Planks',
    cardImage: '/images/def2qsxjg/f_auto,q_auto/v1792831101/spc-flooring-295-natural-warm-oak-installed-wholesalerji-gurgaon.jpg',
    cardImageAlt: 'Waterproof SPC rigid core flooring installed in living room',
    badge: '6mm SPC + IXPE',
    designCountLabel: `${SPC_DESIGNS.length} Designs`,
  },

  // 8. ARTIFICIAL GRASS
  {
    slug: 'artificial-grass',
    href: '/artificial-grass',
    isWallPanel: false,
    seriesKey: 'artificial-grass',
    shortName: 'Artificial Grass',
    wordmark: 'ARTIFICIAL GRASS',
    h1: 'Artificial Grass Wholesale in India',
    heroSummaryText:
      'UV50+ landscape turf (25mm–50mm) & woven designer patterns (Hexa, Leaf, Wave, Zentra), master roll 539 sq.ft starting at',
    heroHighlightValue: '₹45/sq.ft',
    heroTrustLine: 'Direct Mill Supply · MOQ 1 Master Roll (539 sq.ft) · Pan-India Dispatch',
    heroBlades: buildBladesFromItems(GRASS_SHOWCASE, [
      { code: 'GF-N25', label: '25mm Balcony' },
      { code: 'GF-N35', label: '35mm Landscape' },
      { code: 'GF-D-ZENTRA', label: 'Zentra Pattern' },
      { code: 'GF-N40', label: '40mm Luxury' },
      { code: 'GF-N50', label: '50mm Commercial' },
    ]),
    seoTitle: 'Artificial Grass Wholesale India ₹45/sq.ft | WholesalerJi',
    seoDescription:
      'Artificial grass wholesale in India at ₹45–₹110/sq.ft (designer ₹95). MOQ 1 roll (539 sq.ft). UV50+ tested, monsoon drainage backing. Pan-India dispatch.',
    keywords: [
      'artificial grass wholesale india',
      'artificial grass price per sq ft',
      'designer artificial grass wholesale',
      'balcony artificial grass price',
    ],
    ogImage: '/images/dcezlxt8r/f_auto,q_auto/v1787308036/35mm_Artificial_Grass.png',
    ogImageAlt: 'WholesalerJi artificial grass and designer turf wholesale collection in India',
    priceDisplay: '₹45 – ₹110',
    priceUnit: 'sq.ft',
    lowPrice: 45,
    highPrice: 110,
    packingShort: 'Master roll 2m × 25m (539 sq.ft / roll)',
    moqShort: '1 master roll (539 sq.ft)',
    tradeStrip: [
      'MOQ 1 Master Roll',
      'UV50+ Heat Tested',
      '60L/min Drainage',
      'Pet & Child Safe',
      'Pan-India Dispatch',
    ],
    showcaseStyle: SHOWCASE_STYLE_BOTTOM_COVER,
    showcaseItems: GRASS_SHOWCASE,
    trendingItems: buildTrending(
      GRASS_SHOWCASE,
      ['GF-N25', 'GF-N35', 'GF-N40', 'GF-D-ZENTRA', 'GF-D-HEXA', 'GF-N50'],
      ['#1 Balcony Turf', 'Most Ordered 35mm', 'Terrace Favorite', 'Designer Trend', 'Cafe Motif', 'Heavy Commercial']
    ),
    trendingSubtitle:
      'Top-selling landscape pile heights and woven designer turf rolls ordered across India.',
    priceTableCaption: 'Artificial grass wholesale price per sq.ft, pile height and master roll details in India',
    priceTableRows: [
      { label: '25mm Landscape (GF-N25)', value: '₹45 / sq.ft (Balconies)' },
      { label: '35mm Landscape (GF-N35)', value: '₹65 / sq.ft (Terraces & cafes)' },
      { label: '40mm Landscape (GF-N40)', value: '₹75 / sq.ft (Villas & lawns)' },
      { label: '50mm Commercial (GF-N50)', value: '₹110 / sq.ft (Heavy duty)' },
      { label: 'Designer Grass (35mm)', value: '₹95 / sq.ft (Hexa/Leaf/Wave/Zentra)' },
      { label: 'Master Roll & MOQ', value: '2m × 25m (539 sq.ft) · MOQ 1 roll' },
    ],
    calculator: {
      mode: 'roll',
      unitLabel: 'roll',
      unitLabelPlural: 'rolls',
      coveragePerUnitSqFt: 539,
      pricePerUnit: 24255,
      defaultAreaSqFt: 539,
      minMoqUnits: 1,
      note: 'Estimated at base 25mm rate ₹45/sq.ft (₹24,255/roll). Other variants vary.',
    },
    anatomyTitle: 'Built for Indian Heatwaves & Monsoon Rains',
    anatomySubtitle: 'UV50+ virgin PE fibers and perforated double SBR drainage backing.',
    anatomyItems: [
      {
        step: '01',
        title: 'UV50+ Virgin PE Yarn',
        spec: 'Heat-Tested Up to 48°C',
        description: 'Stabilizers melted into the resin keep fibers vibrant under strong sunlight.',
      },
      {
        step: '02',
        title: 'Curled PP Thatch Cushion',
        spec: 'Spring-Back Memory',
        description: 'Lower thatch supports vertical blades after heavy patio furniture and footfall.',
      },
      {
        step: '03',
        title: 'Double SBR Drainage Backing',
        spec: '>60 L/min/m²',
        description: 'Pre-punched drainage holes stop waterlogging during heavy monsoon rains.',
      },
      {
        step: '04',
        title: 'Lead-Free & Non-Toxic',
        spec: 'Pet & Child Safe',
        description: 'Hypoallergenic, rot-proof turf needing zero mowing, watering, or pesticides.',
      },
    ],
    applicationsTitle: 'Installed Artificial Grass Spaces',
    applicationsSubtitle: 'Apartment balconies, rooftop cafes, villa lawns, and designer feature floors.',
    applications: [
      {
        title: 'Apartment Balconies',
        badge: '25mm – 35mm',
        description: 'Crisp, low-maintenance lawn that sweeps and hoses clean in minutes.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1792835887/balcony_after_turf.jpg',
        alt: 'Artificial grass balcony installation in Indian apartment',
        designCode: 'GF-N25',
        designHref: designHrefByCode('artificial-grass', 'GF-N25'),
      },
      {
        title: 'Botanical Designer Balcony',
        badge: 'Leaf Motif',
        description: 'Woven Leaf pattern for cafes, boutique homes, and statement terraces.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1792835887/leaf_grass_at_balcony.jpg',
        alt: 'Designer Leaf artificial grass installed on balcony floor',
      },
      {
        title: 'Zen Gardens & Terraces',
        badge: 'Zentra 35mm',
        description: 'Minimalist woven lines crafted in multi-tone high-density PE fibers.',
        image: '/images/def2qsxjg/f_auto,q_auto/v1792437521/zentra_grass_at_garden.png',
        alt: 'Zentra designer artificial grass installed on rooftop garden',
        designCode: 'GF-D-ZENTRA',
        designHref: designHrefByCode('artificial-grass', 'GF-D-ZENTRA'),
      },
    ],
    comparison: {
      title: 'Artificial Grass Pile Height & Pricing Guide',
      subtitle: 'Select the right pile height and density for balconies, terraces, or commercial spaces.',
      caption: 'Wholesale comparison of 25mm, 35mm, 40mm, 50mm landscape and designer artificial grass',
      headers: ['Variant', 'Pile Height', 'Wholesale Price', 'Best Application', 'Roll Coverage'],
      rows: [
        ['GF-N25 Landscape', '25 mm', '₹45 / sq.ft', 'Balconies & budget lawns', '539 sq.ft'],
        ['GF-N35 Landscape', '35 mm', '₹65 / sq.ft', 'Terrace gardens & cafes', '539 sq.ft'],
        ['GF-N40 Landscape', '40 mm', '₹75 / sq.ft', 'Villas & plush lounges', '539 sq.ft'],
        ['GF-N50 Commercial', '50 mm', '₹110 / sq.ft', 'Heavy commercial spaces', '539 sq.ft'],
        ['Designer (Hexa/Leaf/Wave/Zentra)', '35 mm', '₹95 / sq.ft', 'Feature terraces & accents', '539 sq.ft'],
      ],
    },
    installTitle: 'How to Install Artificial Grass',
    installSubtitle: 'Simple direct-lay installation over existing tiles, concrete, or walls.',
    installSteps: [
      {
        name: 'Sweep Floor & Check Slope',
        text: 'Clear dust and verify slope toward rainwater outlets for smooth monsoon drainage.',
      },
      {
        name: 'Unroll & Align Blades',
        text: 'Trim from backing side with a utility knife and align adjacent blade direction.',
      },
      {
        name: 'Bond Seams & Edges',
        text: 'Secure seams with joining tape and turf adhesive; anchor vertical edges cleanly.',
      },
      {
        name: 'Brush Blades Upright',
        text: 'Brush lightly against the grain with a stiff synthetic broom for a plush finish.',
      },
    ],
    faqs: ARTIFICIAL_GRASS_FAQS.map((f) => ({ question: f.question, answer: f.answer })),
    whatsappMessage:
      'Hi WholesalerJi, I need wholesale rates for Artificial Grass (₹45–₹110/sq.ft, MOQ 1 master roll 539 sq.ft). Please share roll price and dispatch details for my city.',
    schema: {
      sku: 'WJ-GRASS-SERIES',
      mpn: 'TURF-2M-25M-UV50',
      material: 'Virgin Polyethylene (PE) + PP Thatch Double Backing',
      color: 'Dual-Tone Green & Woven Designer Motifs',
      category: 'Artificial Turf & Synthetic Grass',
      storeName: 'WholesalerJi — Artificial Grass Wholesale India',
      storeType: 'WholesaleStore',
      priceRange: '₹45 – ₹110 per sq.ft',
    },
    parentHubHref: '/designs',
    parentHubLabel: 'All Wholesale Designs',
    tagline: '25mm–50mm Landscape & Designer Artificial Turf',
    cardImage: '/images/def2qsxjg/f_auto,q_auto/v1792835887/balcony_after_turf.jpg',
    cardImageAlt: 'Artificial grass installed on modern balcony in India',
    badge: 'UV50+ Turf Rolls',
    designCountLabel: `${ALL_ARTIFICIAL_GRASS.length} Variants`,
  },
];

export const WALL_PANEL_PRODUCT_SLUGS = [
  'primo',
  'elite',
  'primo-fluted',
  'elite-fluted',
  'contour',
  'versasheet',
] as const;

export function getProductBySlug(slug: string): ProductPageEntry | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(currentSlug: string, count = 4): ProductPageEntry[] {
  const others = ALL_PRODUCTS.filter((p) => p.slug !== currentSlug);
  const current = getProductBySlug(currentSlug);
  const prioritized = current?.isWallPanel
    ? [...others.filter((p) => p.isWallPanel), ...others.filter((p) => !p.isWallPanel)]
    : others;
  return prioritized.slice(0, count);
}
