import {
  PRIMO_WALL_PANELS,
  ELITE_WALL_PANELS,
  PRIMO_FLUTED_WALL_PANELS,
  ELITE_FLUTED_WALL_PANELS,
  CONTOUR_WALL_PANELS,
} from '../wallPanelsData';
import type { PanelProduct } from '../types';
import { SPC_DESIGNS } from '../spcFlooringData';
import { ALL_ARTIFICIAL_GRASS } from '../artificialGrassData';
import { VERSASHEET_DESIGNS } from '../versasheetData';

/**
 * Unified design catalog for dynamic design pages (/designs/[code]).
 * One entry per design, built from the existing series data files —
 * no duplicated product data. 81 core designs (58 wall panels +
 * 15 SPC + 8 artificial grass) plus 6 Contour finishes.
 */

export interface DesignSpec {
  label: string;
  value: string;
}

export interface DesignEntry {
  slug: string;
  href: string;
  code: string;
  name: string;
  seriesKey: string;
  seriesLabel: string;
  materialLabel: string;
  price: number;
  priceUnit: string;
  mrp?: number;
  image: string;
  installedImage?: string;
  imageAlt: string;
  installedAlt: string;
  description: string;
  features: string[];
  specs: DesignSpec[];
  boxInfo: string;
  moqInfo: string;
  /** Real box packing from series data (wall panels only) — drives the quantity stepper. */
  boxPieces?: number;
  boxCoverageSqFt?: number;
  parentHref: string;
  parentLabel: string;
  keyword: string;
}

const slugify = (code: string) => code.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const PANEL_SERIES: Record<
  string,
  { material: string; parentHref: string; parentLabel: string; keyword: string }
> = {
  primo: {
    material: 'PVC Wall Panel',
    parentHref: '/wall-panels/primo',
    parentLabel: 'Primo PVC Wall Panels',
    keyword: 'PVC wall panel wholesale',
  },
  elite: {
    material: 'Marble-Look PVC Wall Panel',
    parentHref: '/wall-panels/elite',
    parentLabel: 'Elite Marble-Look PVC Wall Panels',
    keyword: 'marble look PVC wall panel wholesale',
  },
  'primo-fluted': {
    material: 'WPC Fluted Wall Panel',
    parentHref: '/wall-panels/primo-fluted',
    parentLabel: 'Primo Fluted WPC Wall Panels',
    keyword: 'WPC fluted panel wholesale',
  },
  'elite-fluted': {
    material: 'WPC Fluted Wall Panel',
    parentHref: '/wall-panels/elite-fluted',
    parentLabel: 'Elite Fluted WPC Wall Panels',
    keyword: 'fluted wall panel wholesale',
  },
  contour: {
    material: 'Contour Curved CPC Wall Panel',
    parentHref: '/wall-panels/contour',
    parentLabel: 'Contour Curved Wall Panels',
    keyword: 'contour wall panel wholesale',
  },
};

function panelEntry(p: PanelProduct): DesignEntry {
  const series = PANEL_SERIES[p.collection];
  const slug = slugify(p.code);
  return {
    slug,
    href: `${series.parentHref}/design/${slug}`,
    code: p.code,
    name: p.name,
    seriesKey: p.collection,
    seriesLabel: p.collectionLabel,
    materialLabel: series.material,
    price: p.pricePerPiece,
    priceUnit: 'piece',
    mrp: p.mrpPerPiece,
    image: p.imageUrl,
    installedImage: p.installedImage,
    imageAlt:
      p.imageAlt ||
      `${p.name} ${p.code} ${series.material.toLowerCase()} close-up texture — WholesalerJi wholesale India`,
    installedAlt:
      p.installedImageAlt ||
      `${p.name} ${p.code} ${series.material.toLowerCase()} installed interior wall panel — WholesalerJi wholesale India`,
    description: p.description,
    features: p.features,
    specs: [
      { label: 'Design Code', value: p.code },
      { label: 'Material', value: series.material },
      { label: 'Finish', value: p.finishType },
      { label: 'Colour', value: p.colorName },
      { label: 'Panel Size', value: p.dimensions },
      { label: 'Thickness', value: `${p.thicknessMm}mm` },
      { label: 'Weight', value: `${p.weightKg} kg / piece` },
      { label: 'Wholesale Price', value: `₹${p.pricePerPiece} / piece (₹${p.pricePerSqFt} / sq.ft)` },
      { label: 'Box Packing', value: `${p.boxPacking} pieces / box` },
      { label: 'Box Coverage', value: `${p.boxCoverageSqFt} sq.ft / box` },
    ],
    boxInfo: `${p.boxPacking} pieces per box · covers ${p.boxCoverageSqFt} sq.ft`,
    boxPieces: p.boxPacking,
    boxCoverageSqFt: p.boxCoverageSqFt,
    moqInfo: `Minimum order 50 boxes (${50 * p.boxPacking} pieces). Mixed designs allowed in one consignment for dealers and project buyers.`,
    parentHref: series.parentHref,
    parentLabel: series.parentLabel,
    keyword: series.keyword,
  };
}

const panelEntries: DesignEntry[] = [
  ...PRIMO_WALL_PANELS,
  ...ELITE_WALL_PANELS,
  ...PRIMO_FLUTED_WALL_PANELS,
  ...ELITE_FLUTED_WALL_PANELS,
  ...CONTOUR_WALL_PANELS,
].map(panelEntry);

const spcEntries: DesignEntry[] = SPC_DESIGNS.map((d) => {
  const slug = slugify(d.code);
  return {
    slug,
    href: `/spc-flooring/design/${slug}`,
    code: d.code,
  name: d.name,
  seriesKey: 'spc',
  seriesLabel: 'SPC Flooring',
  materialLabel: 'SPC Flooring',
  price: d.price,
  priceUnit: 'sq.ft',
  mrp: d.mrp,
  image: d.image,
  installedImage: d.installedImage,
  imageAlt: d.altText || `${d.name} SPC flooring texture close-up, wholesale India`,
  installedAlt: d.installedImageAlt || `${d.name} SPC flooring installed, wholesale supply across India`,
  description: d.description,
  features: ['100% Waterproof Rigid Core', 'Click-Lock Installation', 'Termite Proof', 'Pan-India Dispatch'],
  specs: [
    { label: 'Design Code', value: d.code },
    { label: 'Material', value: 'Stone Plastic Composite (SPC)' },
    ...(d.specs ?? []),
    { label: 'Wholesale Price', value: `₹${d.price} / sq.ft` },
  ],
  boxInfo: d.specs?.find((s) => s.label === 'Packing')?.value || 'Box packing as per plank size',
  moqInfo: 'Bulk and project quantities at wholesale rates. Share your floor area on WhatsApp for a box-wise quotation.',
  parentHref: '/spc-flooring',
  parentLabel: 'SPC Flooring Wholesale',
  keyword: 'SPC flooring wholesale',
  };
});

const grassEntries: DesignEntry[] = ALL_ARTIFICIAL_GRASS.map((g) => {
  const slug = slugify(g.code);
  return {
    slug,
    href: `/artificial-grass/design/${slug}`,
    code: g.code,
  name: g.name,
  seriesKey: 'artificial-grass',
  seriesLabel: g.category === 'designer' ? 'Designer Artificial Grass' : 'Artificial Grass',
  materialLabel: 'Artificial Grass',
  price: g.price,
  priceUnit: 'sq.ft',
  mrp: g.mrp,
  image: g.image,
  installedImage: g.installedImage,
  imageAlt: g.altText,
  installedAlt: g.installedImageAlt || `${g.name} artificial grass installed, wholesale supply across India`,
  description: g.description,
  features: [
    `${g.pileHeight} Pile Height`,
    g.backing,
    ...(g.uvWarranty ? [g.uvWarranty] : []),
    'Pan-India Dispatch',
  ],
  specs: [
    { label: 'Design Code', value: g.code },
    { label: 'Pile Height', value: g.pileHeight },
    { label: 'Stitches', value: g.stitches },
    { label: 'Density', value: g.density },
    { label: 'Dtex', value: String(g.dtex) },
    { label: 'Backing', value: g.backing },
    ...(g.rollDimensions ? [{ label: 'Roll Size', value: g.rollDimensions }] : []),
    { label: 'Area Per Roll', value: g.areaPerRoll },
    ...(g.uvWarranty ? [{ label: 'UV Warranty', value: g.uvWarranty }] : []),
    { label: 'Wholesale Price', value: `₹${g.price} / sq.ft` },
  ],
  boxInfo: `1 roll covers ${g.areaPerRoll}${g.rollDimensions ? ` (${g.rollDimensions})` : ''}`,
  moqInfo: `Minimum order 1 roll (${g.areaPerRoll}). Cut lengths available for bulk and project orders.`,
  parentHref: '/artificial-grass',
  parentLabel: 'Artificial Grass Wholesale',
  keyword: g.category === 'designer' ? 'designer artificial grass wholesale' : 'artificial grass wholesale',
  };
});

const versasheetEntries: DesignEntry[] = VERSASHEET_DESIGNS.map((v) => ({
  slug: v.id,
  href: `/wall-panels/versasheet/design/${v.id}`,
  code: v.code,
  name: v.name,
  seriesKey: 'versasheet',
  seriesLabel: `Versasheet · ${v.seriesLabel}`,
  materialLabel: 'Versasheet 5mm Laminated CPC Sheet',
  price: v.pricePerSqFt,
  priceUnit: 'sq.ft',
  mrp: Math.round(v.mrpPerSheet / v.areaSqFt),
  image: v.productImage,
  installedImage: v.installedImage,
  imageAlt: v.productAlt,
  installedAlt: v.installedAlt,
  description: v.description,
  features: [
    '5mm Laminated CPC Core',
    'Direct-to-Wall with VERSAglue',
    'Bends on Curved Surfaces',
    '100% Waterproof & Termite Proof',
    '25-Year Warranty',
  ],
  specs: [
    { label: 'Design Code', value: v.code },
    { label: 'Series', value: v.seriesLabel },
    { label: 'Sheet Size', value: v.dimensions },
    { label: 'Thickness', value: `${v.thicknessMm}mm` },
    { label: 'Coverage', value: `${v.areaSqFt} sq.ft / sheet` },
    { label: 'Weight', value: `~${v.weightKg} kg / sheet` },
    { label: 'Wholesale Price', value: `₹${v.pricePerSqFt} / sq.ft (₹${v.pricePerSheet.toLocaleString('en-IN')} / sheet)` },
  ],
  boxInfo: `1 sheet covers ${v.areaSqFt} sq.ft (${v.dimensions})`,
  moqInfo: 'Minimum order 50 boxes / sheets equivalent. Mixed designs allowed in one consignment for dealers and project buyers.',
  parentHref: '/wall-panels/versasheet',
  parentLabel: 'Versasheet 5mm CPC',
  keyword: 'versasheet 5mm cpc wall panel wholesale',
}));

export const ALL_DESIGNS: DesignEntry[] = [...panelEntries, ...spcEntries, ...grassEntries, ...versasheetEntries];

export function getDesignBySlug(slug: string): DesignEntry | undefined {
  return ALL_DESIGNS.find((d) => d.slug === slug.toLowerCase());
}

export function getRelatedDesigns(entry: DesignEntry, count = 4): DesignEntry[] {
  const sameSeries = ALL_DESIGNS.filter(
    (d) => d.seriesKey === entry.seriesKey && d.slug !== entry.slug
  );
  const start = Math.max(
    0,
    sameSeries.findIndex((d) => d.code > entry.code)
  );
  const rotated = [...sameSeries.slice(start), ...sameSeries.slice(0, start)];
  return rotated.slice(0, count);
}

export function getDesignsBySeries(seriesKey: string): DesignEntry[] {
  return ALL_DESIGNS.filter((d) => d.seriesKey === seriesKey);
}
