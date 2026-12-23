import { FAQItem, PanelCollectionMeta, PanelProduct } from './types';

export type VersasheetSeriesKey =
  | '100s'
  | '300s'
  | '400s'
  | '500s'
  | '500-ab'
  | '600s'
  | '700s'
  | '900s';

export interface VersasheetDesign {
  id: string;
  code: string;
  name: string;
  seriesKey: VersasheetSeriesKey;
  seriesLabel: string;
  finishType: string;
  dimensions: string;
  thicknessMm: number;
  areaSqFt: number;
  weightKg: number;
  pricePerSqFt: number;
  pricePerSheet: number;
  mrpPerSheet: number;
  productImage: string;
  installedImage: string;
  productAlt: string;
  installedAlt: string;
  description: string;
}

const VERSASHEET_CODES: string[] = [
  'VS-105',
  'VS-301',
  'VS-302',
  'VS-403',
  'VS-404',
  'VS-501',
  'VS-503',
  'VS-504',
  'VS-505',
  'VS-506',
  'VS-508',
  'VS-514',
  'VS-515',
  'VS-517',
  'VS-518',
  'VS-519',
  'VS-520',
  'VS-523',
  'VS-524',
  'VS-525',
  'VS-526',
  'VS-527',
  'VS-528',
  'VS-529',
  'VS-531-AB',
  'VS-532-AB',
  'VS-533-AB',
  'VS-534-AB',
  'VS-541',
  'VS-543',
  'VS-544',
  'VS-546',
  'VS-547',
  'VS-548',
  'VS-555',
  'VS-556',
  'VS-571',
  'VS-572',
  'VS-573',
  'VS-574',
  'VS-586',
  'VS-587',
  'VS-588',
  'VS-589',
  'VS-591',
  'VS-592',
  'VS-601',
  'VS-602',
  'VS-603',
  'VS-604',
  'VS-701',
  'VS-702',
  'VS-703',
  'VS-705',
  'VS-706',
  'VS-707',
  'VS-708',
  'VS-902',
  'VS-903',
  'VS-905',
  'VS-906',
  'VS-907',
  'VS-908',
  'VS-909',
  'VS-910',
  'VS-911',
];

function getSeriesInfo(code: string): {
  seriesKey: VersasheetSeriesKey;
  seriesLabel: string;
  finishType: string;
  descPrefix: string;
} {
  if (code.endsWith('-AB')) {
    return {
      seriesKey: '500-ab',
      seriesLabel: 'AB Bookmatch Series',
      finishType: 'Continuous Bookmatch Pattern',
      descPrefix:
        'Bookmatched A+B continuous architectural grain pattern in a 5mm flexible CPC sheet for large seamless feature walls.',
    };
  }
  if (code.startsWith('VS-1')) {
    return {
      seriesKey: '100s',
      seriesLabel: 'Minimal Solid Series',
      finishType: 'Ultra-Matt Japandi',
      descPrefix:
        'Refined ultra-matt architectural sheet engineered for minimalist residential and corporate wall surfaces.',
    };
  }
  if (code.startsWith('VS-3')) {
    return {
      seriesKey: '300s',
      seriesLabel: 'Stone & Marble Series',
      finishType: 'Stone & Marble Veining',
      descPrefix:
        'Natural stone & marble-inspired 5mm laminated CPC sheet that installs directly over existing walls or tiles without grout lines.',
    };
  }
  if (code.startsWith('VS-4')) {
    return {
      seriesKey: '400s',
      seriesLabel: 'Woven Fabric Series',
      finishType: 'Tactile Fabric Weave',
      descPrefix:
        'Soft architectural fabric weave lamination on a 100% waterproof 5mm CPC core—combining textile warmth with scrubbable durability.',
    };
  }
  if (code.startsWith('VS-5')) {
    return {
      seriesKey: '500s',
      seriesLabel: 'Timber & Veneer Series',
      finishType: 'Architectural Veneer & Texture',
      descPrefix:
        'High-definition natural wood veneer and designer grain 5mm CPC sheet built to replace plywood and laminate paneling.',
    };
  }
  if (code.startsWith('VS-6')) {
    return {
      seriesKey: '600s',
      seriesLabel: 'Metallic & Concrete Series',
      finishType: 'Brushed Metallic & Industrial',
      descPrefix:
        'Contemporary brushed metal and architectural concrete finish engineered to wrap seamlessly around straight or curved pillars.',
    };
  }
  if (code.startsWith('VS-7')) {
    return {
      seriesKey: '700s',
      seriesLabel: 'Leather & Textile Series',
      finishType: 'Artisan Texture & Patina',
      descPrefix:
        'Deep tactile surface lamination crafted for hospitality lobbies, executive cabins, wardrobes, and statement bedrooms.',
    };
  }
  return {
    seriesKey: '900s',
    seriesLabel: 'Signature Luxury Series',
    finishType: 'Premium Designer Lam',
    descPrefix:
      'Signature architectural Versasheet finish in full 4 × 9.75 ft (38.75 sq.ft) format with 25-year structural warranty.',
  };
}

export const VERSASHEET_SERIES_TABS: { key: 'all' | VersasheetSeriesKey; label: string }[] = [
  { key: 'all', label: 'All Designs' },
  { key: '500s', label: 'Wood & Veneer' },
  { key: '500-ab', label: 'AB Bookmatch' },
  { key: '900s', label: 'Signature Luxury' },
  { key: '700s', label: 'Leather & Tactile' },
  { key: '600s', label: 'Metallic & Steel' },
  { key: '300s', label: 'Stone & Marble' },
  { key: '400s', label: 'Fabric Weave' },
  { key: '100s', label: 'Minimal Solid' },
];

export const VERSASHEET_SPEC_SUMMARY = {
  sheetSize: '2950 × 1220 mm (9.75 × 4 ft)',
  thickness: '5 mm',
  areaPerSheet: 38.75,
  weightKg: 14,
  density: '700 kg/m³',
  fireRating: 'Class B1 Flame Retardant',
  emissionRating: 'E0 Formaldehyde-Free',
  warranty: '25 Years',
  pricePerSqFt: 120,
  priceRangeSqFt: '₹110 – ₹160 / sq.ft',
  pricePerSheet: 4650,
  mrpPerSheet: 6200,
};

const VERSASHEET_VISUAL_DETAILS: Record<string, { finishName: string; roomContext: string }> = {
  'VS-105': { finishName: 'Warm Ivory Linen', roomContext: 'modern bedroom headboard accent wall' },
  'VS-301': { finishName: 'Travertine Beige Stone', roomContext: 'contemporary living room sofa backdrop' },
  'VS-302': { finishName: 'Grey Ash Travertine Stone', roomContext: 'commercial office reception lobby wall' },
  'VS-403': { finishName: 'Terracotta Copper Metallic', roomContext: 'boutique dressing vanity and wardrobe wall' },
  'VS-404': { finishName: 'Charcoal Stone & Glass Tone', roomContext: 'corporate office reception hall' },
  'VS-501': { finishName: 'Light Honey Natural Oak', roomContext: 'living room TV unit feature wall' },
  'VS-503': { finishName: 'Pale Creamy Ash Linen', roomContext: 'master bedroom headboard wall' },
  'VS-504': { finishName: 'Smoked Dark Walnut Veneer', roomContext: 'executive office and study cabin wall' },
  'VS-505': { finishName: 'Warm Natural Timber Veneer', roomContext: 'living room lounge seating wall' },
  'VS-506': { finishName: 'Rich Walnut Vertical Tone', roomContext: 'luxury bedroom headboard wall' },
  'VS-508': { finishName: 'Muted Mustard Golden Weave', roomContext: 'sunlit dining room wall' },
  'VS-514': { finishName: 'White Statuario Italian Marble', roomContext: 'luxury living room feature wall' },
  'VS-515': { finishName: 'Warm Greige Venetian Stone', roomContext: 'modern master bedroom suite' },
  'VS-517': { finishName: 'Light Sand Neutral Matte', roomContext: 'minimalist living room sofa wall' },
  'VS-518': { finishName: 'Warm Beige Subtle Linen', roomContext: 'master bedroom accent wall' },
  'VS-519': { finishName: 'Warm Olive Taupe Matte', roomContext: 'reading lounge and accent seating corner' },
  'VS-520': { finishName: 'Dark Charcoal Concrete Slate', roomContext: 'hotel lobby and commercial reception desk' },
  'VS-523': { finishName: 'Cognac Teak Honey Wood', roomContext: 'living room sofa backdrop wall' },
  'VS-524': { finishName: 'Deep Espresso Dark Wood', roomContext: 'mood-lit bedroom headboard wall' },
  'VS-525': { finishName: 'Honey Bamboo Cane Texture', roomContext: 'bright modern dining room wall' },
  'VS-526': { finishName: 'Taupe Woven Textile Grain', roomContext: 'home office study and bookshelf wall' },
  'VS-527': { finishName: 'Espresso Dark Timber Veneer', roomContext: 'modern living lounge accent wall' },
  'VS-528': { finishName: 'Medium Cocoa Linen Grain', roomContext: 'bedroom headboard backdrop wall' },
  'VS-529': { finishName: 'Chalk Greige Architectural Plaster', roomContext: 'minimalist living room sofa wall' },
  'VS-531-AB': { finishName: 'Golden White Bookmatch AB Marble', roomContext: 'living room TV console feature wall' },
  'VS-532-AB': { finishName: 'Grey Calacatta Bookmatch AB Marble', roomContext: 'luxury reception lobby counter wall' },
  'VS-533-AB': { finishName: 'Carrara Soft White Bookmatch AB', roomContext: 'luxury master bedroom suite wall' },
  'VS-534-AB': { finishName: 'Dramatic Charcoal Gold Bookmatch AB', roomContext: 'grand double-height living room wall' },
  'VS-541': { finishName: 'Smokey Onyx Marble Veining', roomContext: 'modern TV console feature wall' },
  'VS-543': { finishName: 'Golden Sienna Onyx Marble', roomContext: 'luxury hotel reception desk backdrop' },
  'VS-544': { finishName: 'Dark Taupe Italian Marble', roomContext: 'bedroom headboard feature wall' },
  'VS-546': { finishName: 'Deep Umber Bronze Marble', roomContext: 'ambient-lit TV unit wall' },
  'VS-547': { finishName: 'Grey Rainforest Marble', roomContext: 'contemporary dining room feature wall' },
  'VS-548': { finishName: 'Warm Cream Travertine Marble', roomContext: 'sectional sofa living room wall' },
  'VS-555': { finishName: 'Brushed Brass Metallic', roomContext: 'luxury concierge and hotel reception lobby' },
  'VS-556': { finishName: 'Dusty Rose Terracotta Matte', roomContext: 'boutique cafe and hospitality lounge wall' },
  'VS-571': { finishName: 'Off-White Textured Limestone', roomContext: 'modern bathroom bathtub wet-area wall' },
  'VS-572': { finishName: 'Pale Pearl Grey Marble', roomContext: 'living room curved sofa feature wall' },
  'VS-573': { finishName: 'Charcoal Galaxy Slate', roomContext: 'fine dining restaurant interior wall' },
  'VS-574': { finishName: 'Grey Gold Leaf Stone', roomContext: 'living room TV unit backdrop wall' },
  'VS-586': { finishName: 'Antique Bronze Patina Metallic', roomContext: 'upscale lounge bar and counter wall' },
  'VS-587': { finishName: 'Rust Corten Copper Metallic', roomContext: 'contemporary living room lounge wall' },
  'VS-588': { finishName: 'Pure Dove White Linen', roomContext: 'minimalist living room sofa backdrop' },
  'VS-589': { finishName: 'Warm Oatmeal Tweed Fabric', roomContext: 'cafe booth and restaurant dining wall' },
  'VS-591': { finishName: 'Soft Cream Pearl Weave', roomContext: 'serene master bedroom headboard wall' },
  'VS-592': { finishName: 'Warm Sand Woven Grasscloth', roomContext: 'classic wood dining room wall' },
  'VS-601': { finishName: 'Arctic Crisp Matte White', roomContext: 'minimalist living room corner sofa wall' },
  'VS-602': { finishName: 'Warm Champagne Silk Matte', roomContext: 'calm master bedroom wall' },
  'VS-603': { finishName: 'Soft Putty Beige Matte', roomContext: 'modern family dining room wall' },
  'VS-604': { finishName: 'Cool Pewter Metallic Grey', roomContext: 'modern corporate office reception wall' },
  'VS-701': { finishName: 'Warm Cream Pebbled Leather', roomContext: 'bedroom headboard accent wall' },
  'VS-702': { finishName: 'Ochre Mustard Tactile Leather', roomContext: 'bright living room seating backdrop' },
  'VS-703': { finishName: 'Charcoal Slate Matte Leather', roomContext: 'executive reading lounge wall' },
  'VS-705': { finishName: 'Dusty Peach Rose Texture', roomContext: 'sunny boutique cafe seating wall' },
  'VS-706': { finishName: 'Terracotta Rust Clay Matte', roomContext: 'warm modern living room sofa wall' },
  'VS-707': { finishName: 'Deep Forest Emerald Green', roomContext: 'executive conference boardroom wall' },
  'VS-708': { finishName: 'Imperial Burgundy Crimson', roomContext: 'formal dining and conference hall wall' },
  'VS-902': { finishName: 'Charcoal Ribbed Timber', roomContext: 'corporate conference and meeting room wall' },
  'VS-903': { finishName: 'Warm Natural Fluted Reed', roomContext: 'executive CEO office desk backdrop' },
  'VS-905': { finishName: 'Pale Birch Fine Groove', roomContext: 'serene bedroom headboard feature wall' },
  'VS-906': { finishName: 'Smoked Dark Espresso Timber', roomContext: 'luxury living and media lounge wall' },
  'VS-907': { finishName: 'Deep Charcoal Textured Slate', roomContext: 'minimalist office reception counter wall' },
  'VS-908': { finishName: 'Warm Ivory Ultra-Matt', roomContext: 'bright living room sectional sofa wall' },
  'VS-909': { finishName: 'Deep Cocoa Espresso Veneer', roomContext: 'luxury bedroom headboard wall' },
  'VS-910': { finishName: 'Classic Teak Architectural Reed', roomContext: 'corporate boardroom conference wall' },
  'VS-911': { finishName: 'Midnight Noir Lounge Finish', roomContext: 'upscale restaurant dining and bar wall' },
};

export const VERSASHEET_DESIGNS: VersasheetDesign[] = VERSASHEET_CODES.map((code) => {
  const info = getSeriesInfo(code);
  const visual = VERSASHEET_VISUAL_DETAILS[code] || {
    finishName: info.seriesLabel.replace(' Series', ''),
    roomContext: 'modern residential and commercial interior wall',
  };
  return {
    id: code.toLowerCase(),
    code,
    name: `Versasheet ${code} ${visual.finishName}`,
    seriesKey: info.seriesKey,
    seriesLabel: info.seriesLabel,
    finishType: info.finishType,
    dimensions: '2950 × 1220 mm (9.75 × 4 ft)',
    thicknessMm: 5,
    areaSqFt: 38.75,
    weightKg: 14,
    pricePerSqFt: 120,
    pricePerSheet: 4650,
    mrpPerSheet: 6200,
    productImage: `/images/def2qsxjg/f_auto,q_auto/${code}-Product.jpg`,
    installedImage: `/images/dcezlxt8r/f_auto,q_auto/${code}-Installed.jpg`,
    productAlt: `Versasheet ${code} ${visual.finishName} 5mm waterproof CPC wall panel close-up sample sheet by WholesalerJi India`,
    installedAlt: `Versasheet ${code} ${visual.finishName} 5mm laminated CPC wall panel installed in ${visual.roomContext} — WholesalerJi wholesale India`,
    description: `${info.descPrefix} ${visual.finishName} finish showcased on a ${visual.roomContext}. Measures 2950 × 1220 mm (38.75 sq.ft) at 5 mm thickness—waterproof, termite-proof, Class B1 fire rated, and backed by a 25-year warranty.`,
  };
});

export const VERSASHEET_LAYERS = [
  {
    step: '01',
    name: 'Decorative Laminate Top',
    role: 'Scuff-proof, stain-resistant decorative surface in wood veneer, stone, fabric, metallic & Japandi finishes.',
    detail: 'Zero polishing or repainting · Easy damp-cloth wipe',
  },
  {
    step: '02',
    name: 'PVC Mantle Fusion Layer',
    role: 'High-bond polymer buffer engineered for seamless 90° folding and smooth wrapping around curved walls or columns.',
    detail: 'Heat-bendable & cold-flexible without cracking',
  },
  {
    step: '03',
    name: 'Calcium Polymer Composite (CPC) Core',
    role: 'High-density 700 kg/m³ mineral-polymer matrix that delivers 100% waterproof, damp-proof, and termite-proof stability.',
    detail: 'Class B1 Fire Rated · E0 Low Emission · ~14 kg/sheet',
  },
  {
    step: '04',
    name: 'PVC Crust Backing Sheet',
    role: 'Balanced structural backing engineered for direct-to-wall bonding using VERSAglue without a plywood base.',
    detail: 'Pastes directly on plastered walls, tiles & ceilings',
  },
];

export const VERSASHEET_FAQS: FAQItem[] = [
  {
    id: 'vs-faq-1',
    question: 'What is Versasheet and what material is it made of?',
    answer:
      'Versasheet is a 5mm high-density multilayer laminated Calcium Polymer Composite (CPC) interior sheet built as a direct-to-wall alternative to plywood + laminate, wood veneer, wallpaper, and texture paint. Each sheet combines a decorative laminate top, PVC mantle, 700 kg/m³ CPC core, and PVC crust backing.',
    keyHighlight: '5mm Multilayer Laminated CPC Core',
  },
  {
    id: 'vs-faq-2',
    question: 'What is the size, area coverage, and weight of one Versasheet?',
    answer:
      'Each Versasheet measures 2950 mm × 1220 mm (approx. 9.75 ft × 4 ft) with 5 mm thickness, covering 38.75 sq.ft per sheet and weighing approximately 14 kg for effortless handling and jointless floor-to-ceiling installation.',
    keyHighlight: '9.75 × 4 ft (38.75 SQF) • ~14 kg',
  },
  {
    id: 'vs-faq-3',
    question: 'What is the Versasheet wholesale price in India?',
    answer:
      'Versasheet market pricing typically ranges from ₹110 to ₹160 per sq.ft depending on series finish, order volume, and city freight—putting standard wholesale estimates around ₹4,500–₹5,000+ per 38.75 sq.ft sheet (taxes & freight extra). Contact WholesalerJi for tiered dealer & project rates.',
    keyHighlight: '₹110 – ₹160 / sq.ft (38.75 sq.ft Sheet)',
  },
  {
    id: 'vs-faq-4',
    question: 'Can Versasheet be installed directly on walls and curved surfaces without plywood?',
    answer:
      'Yes. Versasheet installs directly onto flat plastered walls, ceilings, or even over existing washroom tiles using specialized VERSAglue and VERSAprofiles trims—eliminating heavy plywood framing. Its flexible CPC fusion core can also wrap smoothly around curved pillars and arches.',
    keyHighlight: 'Zero Plywood · Bends on Curves · Direct Over Tiles',
  },
  {
    id: 'vs-faq-5',
    question: 'Is Versasheet waterproof, termite-proof, and fire-safe?',
    answer:
      'Yes. Its Calcium Polymer Composite core is 100% waterproof, mold-resistant, and completely immune to termites and borers. It carries a Class B1 flame-retardant rating and E0 formaldehyde-free emission rating, backed by a 25-year structural warranty.',
    keyHighlight: '100% Waterproof • B1 Fire • E0 • 25-Yr Warranty',
  },
  {
    id: 'vs-faq-6',
    question: 'What are the AB Bookmatch designs (VS-531-AB to VS-534-AB)?',
    answer:
      'The AB series features continuous bookmatched grain patterns across paired sheets (A + B), allowing architects and contractors to clad wide living room feature walls, lobby backdrops, and double-height spaces with uninterrupted flowing artwork.',
    keyHighlight: 'Seamless A+B Continuous Feature Walls',
  },
];

function mapSeriesToPanelFinish(seriesKey: VersasheetSeriesKey): PanelProduct['finishType'] {
  switch (seriesKey) {
    case '100s':
      return 'Ultra-Matt Japandi';
    case '300s':
      return 'Italian Marble';
    case '400s':
      return 'Fabric Weave';
    case '500-ab':
      return 'Continuous Bookmatch';
    case '600s':
      return 'Metallic';
    case '700s':
      return 'Artisan Texture';
    case '900s':
      return 'Signature Luxury';
    default:
      return 'Wood Grain';
  }
}

const SERIES_SWATCH_PALETTE: Record<VersasheetSeriesKey, string[]> = {
  '100s': ['#E5E1D8', '#D6D0C4'],
  '300s': ['#DEDAD2', '#B9B3A9'],
  '400s': ['#C7BDB1', '#9F9486'],
  '500s': ['#8B6443', '#6E4F35', '#A37A54', '#5A402B', '#B6916A', '#78583E'],
  '500-ab': ['#7A5A3E', '#5D442F', '#95704F', '#6B4F37'],
  '600s': ['#8C9197', '#676B70', '#B0A698', '#4F5459'],
  '700s': ['#5E493C', '#7D6352', '#3F332C', '#917865'],
  '900s': ['#7B5F47', '#9B7C5E', '#534133', '#B09576'],
};

export const VERSASHEET_COLLECTION_META: PanelCollectionMeta = {
  id: 'versasheet',
  name: 'Versasheet 5mm CPC',
  tagline: '5mm Multilayer Laminated Calcium Polymer Composite Interior Sheets',
  priceStarting: '₹120/sq.ft',
  thickness: '5 mm',
  width: '1220 mm (4 ft)',
  description:
    'Direct-to-wall 2950 × 1220 mm (38.75 sq.ft) multilayer laminated CPC sheets across 66 architectural finishes. Zero plywood required—bends smoothly on curved walls, waterproof, termite-proof, Class B1 fire rated, and backed by a 25-year structural warranty.',
  heroImage: '/images/dcezlxt8r/f_auto,q_auto/VS-501-Installed.jpg',
  count: VERSASHEET_DESIGNS.length,
};

export const VERSASHEET_ROOM_SCENES: string[] = [
  '/images/dcezlxt8r/f_auto,q_auto/VS-501-Installed.jpg',
  '/images/dcezlxt8r/f_auto,q_auto/VS-531-AB-Installed.jpg',
  '/images/dcezlxt8r/f_auto,q_auto/VS-301-Installed.jpg',
  '/images/dcezlxt8r/f_auto,q_auto/VS-601-Installed.jpg',
  '/images/dcezlxt8r/f_auto,q_auto/VS-902-Installed.jpg',
];

export const VERSASHEET_WALL_PANELS: PanelProduct[] = VERSASHEET_DESIGNS.map((d, idx) => {
  const palette = SERIES_SWATCH_PALETTE[d.seriesKey] || ['#7A5A3E'];
  const colorSwatch = palette[idx % palette.length];

  return {
    id: d.id,
    code: d.code,
    name: d.name,
    collection: 'versasheet',
    series: d.seriesKey,
    collectionLabel: `Versasheet · ${d.seriesLabel}`,
    category: '5mm Laminated CPC Sheet',
    finishType: mapSeriesToPanelFinish(d.seriesKey),
    pricePerPiece: d.pricePerSheet,
    mrpPerPiece: d.mrpPerSheet,
    pricePerSqFt: d.pricePerSqFt,
    boxPacking: 1,
    boxCoverageSqFt: d.areaSqFt,
    dimensions: d.dimensions,
    lengthMm: 2950,
    widthMm: 1220,
    thicknessMm: 5,
    weightKg: d.weightKg,
    imageUrl: d.productImage,
    imageAlt: d.productAlt,
    installedImage: d.installedImage,
    installedImageAlt: d.installedAlt,
    colorSwatch,
    colorName: d.seriesLabel,
    badge: d.seriesKey === '500-ab' ? 'Bookmatch AB' : d.seriesLabel.replace(' Series', ''),
    description: d.description,
    features: [
      '4-Layer Laminated CPC Core (700 kg/m³)',
      'Direct-to-Wall with VERSAglue (Zero Plywood)',
      'Bends Seamlessly on Curves & Columns',
      '100% Waterproof & Termite-Proof',
      'Class B1 Fire Retardant · E0 Low Emission',
      '25-Year Structural Warranty',
    ],
    isFeatured: idx < 8 || d.seriesKey === '500-ab',
    bestseller: ['VS-501', 'VS-531-AB', 'VS-301', 'VS-601', 'VS-701', 'VS-902'].includes(d.code),
  };
});

export const VERSASHEET_SISTER_COLLECTIONS = [
  {
    id: 'contour',
    name: 'Contour 25mm Curved CPC',
    tagline: '6 Luxury Finishes · 3 Interlocking Widths (CL/CM/CS)',
    price: '₹600 – ₹1,800/pc',
    badge: '25MM Curved CPC',
    image: '/images/dcezlxt8r/f_auto,q_auto/v1796216562/contour-windsor-oak-installed.jpg',
    href: '/wall-panels/contour',
  },
  {
    id: 'elite',
    name: 'Elite Marble-Look PVC Panels',
    tagline: '12 High-Gloss Italian Marble & Metallic Shades',
    price: '₹549/pc',
    badge: '12" Seamless Marble',
    image: '/images/def2qsxjg/f_auto,q_auto/v1790908763/GF-401_installed_image_in_hall.png',
    href: '/wall-panels/elite',
  },
  {
    id: 'elite-fluted',
    name: 'Elite Fluted 9mm WPC Panels',
    tagline: '9 Premium Architectural Timber Louvers',
    price: '₹599/pc',
    badge: '9MM Fluted WPC',
    image: '/images/def2qsxjg/f_auto,q_auto/v1791125624/charcoal_fluted_office_insitu.jpg',
    href: '/wall-panels/elite-fluted',
  },
];
