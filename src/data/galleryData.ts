import { PRIMO_WALL_PANELS } from './primoPanelsData';
import { ELITE_WALL_PANELS } from './elitePanelsData';
import { PRIMO_FLUTED_WALL_PANELS } from './primoFlutedPanelsData';
import { ELITE_FLUTED_WALL_PANELS } from './eliteFlutedPanelsData';
import { VERSASHEET_DESIGNS } from './versasheetData';

export type GalleryCollectionId =
  | 'all'
  | 'primo'
  | 'elite'
  | 'primo-fluted'
  | 'elite-fluted'
  | 'versasheet';

export interface GalleryImageItem {
  id: string;
  imageUrl: string;
  collection: 'primo' | 'elite' | 'primo-fluted' | 'elite-fluted' | 'versasheet';
  collectionLabel: string;
  displayLabel: string;
  parentPath: string;
  parentLabel: string;
  code?: string;
  colorName?: string;
  finishType?: string;
  materialType: string;
  dimensions: string;
  altText: string;
  popupDescription: string;
}

// ─────────────────────────────────────────────────────────────
// 1. PRIMO PANELS (24 installed room images — single source of truth from PRIMO_WALL_PANELS)
// ─────────────────────────────────────────────────────────────
const primoGalleryItems: GalleryImageItem[] = PRIMO_WALL_PANELS.map((panel) => ({
  id: `primo-${panel.code.toLowerCase()}`,
  imageUrl: panel.installedImage || panel.imageUrl,
  collection: 'primo',
  collectionLabel: 'Primo Series (12" Flat PVC)',
  displayLabel: panel.name,
  parentPath: `/wall-panels/primo/design/${panel.id}`,
  parentLabel: `View Primo ${panel.code} specs →`,
  code: panel.code,
  colorName: panel.colorName,
  finishType: panel.finishType,
  materialType: 'Seamless Flat PVC (5mm)',
  dimensions: panel.dimensions || '2950 × 300 mm (9.6 × 1 ft)',
  altText: panel.installedImageAlt || `${panel.name} seamless PVC wall panel — WholesalerJi India`,
  popupDescription: `${panel.description} Supplied wholesale across India to dealers, distributors, builders and contractors with mixed-design consignments.`,
}));

// ─────────────────────────────────────────────────────────────
// 2. ELITE PANELS (12 installed room images — single source of truth from ELITE_WALL_PANELS)
// ─────────────────────────────────────────────────────────────
const eliteGalleryItems: GalleryImageItem[] = ELITE_WALL_PANELS.map((panel, idx) => {
  const materialType =
    panel.finishType === 'Metallic'
      ? 'Metallic PVC Panel'
      : panel.finishType === 'Fabric Weave'
      ? 'Textured Fabric Weave PVC'
      : 'Marble-Look PVC Panel';

  return {
    id: `elite-${panel.code.toLowerCase()}-${idx}`,
    imageUrl: panel.installedImage || panel.imageUrl,
    collection: 'elite',
    collectionLabel: 'Elite Series (Marble-Look PVC)',
    displayLabel: panel.name,
    parentPath: `/wall-panels/elite/design/${panel.id}`,
    parentLabel: `View Elite ${panel.code} specs →`,
    code: panel.code,
    colorName: panel.colorName,
    finishType: panel.finishType,
    materialType,
    dimensions: panel.dimensions || '2950 × 300 mm (9.6 × 1 ft)',
    altText: panel.installedImageAlt || `${panel.name} high-gloss PVC wall panel — WholesalerJi India`,
    popupDescription: `${panel.description} Offered at factory wholesale rates with pan-India dispatch from Gurugram.`,
  };
});

// ─────────────────────────────────────────────────────────────
// 3. PRIMO FLUTED PANELS (13 installed room images — single source of truth from PRIMO_FLUTED_WALL_PANELS)
// ─────────────────────────────────────────────────────────────
const primoFlutedGalleryItems: GalleryImageItem[] = PRIMO_FLUTED_WALL_PANELS.map((panel) => ({
  id: `primo-fluted-${panel.code.toLowerCase()}`,
  imageUrl: panel.installedImage || panel.imageUrl,
  collection: 'primo-fluted',
  collectionLabel: 'Primo Fluted (9mm WPC Louvers)',
  displayLabel: panel.name,
  parentPath: `/wall-panels/primo-fluted/design/${panel.id}`,
  parentLabel: `View Primo Fluted ${panel.code} specs →`,
  code: panel.code,
  colorName: panel.colorName,
  finishType: panel.finishType,
  materialType: 'Architectural Fluted WPC (9mm)',
  dimensions: panel.dimensions || '2950 × 300 mm (9.6 × 1 ft)',
  altText: panel.installedImageAlt || `${panel.name} 9mm WPC fluted wall panel — WholesalerJi India`,
  popupDescription: `${panel.description} High-density 9mm termite-proof WPC louver supplied wholesale nationwide.`,
}));

// ─────────────────────────────────────────────────────────────
// 4. ELITE FLUTED PANELS (9 installed room/elevation images — single source of truth from ELITE_FLUTED_WALL_PANELS)
// ─────────────────────────────────────────────────────────────
const eliteFlutedGalleryItems: GalleryImageItem[] = ELITE_FLUTED_WALL_PANELS.map((panel) => ({
  id: `elite-fluted-${panel.code.toLowerCase()}`,
  imageUrl: panel.installedImage || panel.imageUrl,
  collection: 'elite-fluted',
  collectionLabel: 'Elite Fluted (9mm Architectural WPC)',
  displayLabel: `Elite Fluted ${panel.code} ${panel.colorName}`,
  parentPath: `/wall-panels/elite-fluted/design/${panel.id}`,
  parentLabel: `View Elite Fluted ${panel.code} specs →`,
  code: panel.code,
  colorName: panel.colorName,
  finishType: panel.finishType,
  materialType: 'Premium Architectural WPC Fluted (9mm)',
  dimensions: panel.dimensions || '2950 × 300 mm',
  altText: panel.installedImageAlt || `Elite Fluted ${panel.code} 9mm WPC fluted wall panel — WholesalerJi India`,
  popupDescription: `${panel.description} Engineered for reception lobbies, living TV consoles, and architectural entryways across India.`,
}));

// ─────────────────────────────────────────────────────────────
// 5. VERSASHEET 5MM CPC PANELS (66 installed room images — single source of truth from VERSASHEET_DESIGNS)
// ─────────────────────────────────────────────────────────────
const versasheetGalleryItems: GalleryImageItem[] = VERSASHEET_DESIGNS.map((d) => ({
  id: `versasheet-${d.id}`,
  imageUrl: d.installedImage,
  collection: 'versasheet',
  collectionLabel: 'Versasheet (5mm Laminated CPC Sheets)',
  displayLabel: d.name,
  parentPath: `/wall-panels/versasheet/design/${d.id}`,
  parentLabel: `View Versasheet ${d.code} specs →`,
  code: d.code,
  colorName: d.seriesLabel,
  finishType: d.finishType,
  materialType: 'Multilayer Laminated CPC (5mm)',
  dimensions: d.dimensions,
  altText: d.installedAlt,
  popupDescription: d.description,
}));

// ─────────────────────────────────────────────────────────────
// Unified 124 Verified Installed Images (Primo 24 + Elite 12 + Primo Fluted 13 + Elite Fluted 9 + Versasheet 66)
// ─────────────────────────────────────────────────────────────
export const ALL_GALLERY_ITEMS: GalleryImageItem[] = [
  ...primoGalleryItems,
  ...eliteGalleryItems,
  ...primoFlutedGalleryItems,
  ...eliteFlutedGalleryItems,
  ...versasheetGalleryItems,
];

export const GALLERY_COLLECTION_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'primo', label: 'Primo' },
  { id: 'elite', label: 'Elite' },
  { id: 'primo-fluted', label: 'Primo Fluted' },
  { id: 'elite-fluted', label: 'Elite Fluted' },
  { id: 'versasheet', label: 'Versasheet' },
] as const;
