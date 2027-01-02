export interface PanelProduct {
  id: string;
  code: string;
  name: string;
  collection: 'primo' | 'elite' | 'primo-fluted' | 'elite-fluted' | 'contour' | 'versasheet';
  series?: 'primo' | 'elite' | string;
  collectionLabel: string;
  category:
    | 'Seamless Flat (12")'
    | 'Architectural Fluted (9mm)'
    | 'Contour Curved (25mm)'
    | '5mm Laminated CPC Sheet';
  finishType:
    | 'Wood Grain'
    | 'Italian Marble'
    | 'Metallic'
    | 'Designer Floral'
    | 'Fabric Weave'
    | 'Fluted Louver'
    | 'Ultra-Matt Japandi'
    | 'Continuous Bookmatch'
    | 'Artisan Texture'
    | 'Signature Luxury';
  pricePerPiece: number;
  mrpPerPiece?: number;
  pricePerSqFt: number;
  boxPacking: number;
  boxCoverageSqFt: number;
  dimensions: string;
  lengthMm: number;
  widthMm: number;
  thicknessMm: number;
  weightKg: number;
  imageUrl: string;
  imageAlt?: string;
  installedImage?: string;
  installedImageAlt?: string;
  colorSwatch: string;
  colorName: string;
  badge: string;
  description: string;
  features: string[];
  isFeatured?: boolean;
  bestseller?: boolean;
}

export interface PanelCollectionMeta {
  id: string;
  name: string;
  tagline: string;
  priceStarting: string;
  thickness: string;
  width: string;
  description: string;
  heroImage: string;
  count: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
  categoryLabel?: string;
  gurgaonContext?: string;
  keyHighlight?: string;
}

export interface GenericShowcaseProduct {
  code: string;
  name: string;
  price: number;
  mrp?: number;
  description: string;
  image: string;
  installedImage?: string;
  altText?: string;
  installedImageAlt?: string;
  badge?: string;
  specs?: { label: string; value: string }[];
  category?: string;
  pileHeight?: string;
  density?: string;
  stitches?: string;
  dtex?: number;
  backing?: string;
  areaPerRoll?: string;
}
