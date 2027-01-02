import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  WALL_PANEL_PRODUCT_SLUGS,
  getProductBySlug,
} from '@/data/products/productCatalog';
import ProductDetailView, {
  buildProductMetadata,
} from '@/components/products/ProductDetailView';

interface Props {
  params: Promise<{
    material: string;
  }>;
}

export function generateStaticParams() {
  return WALL_PANEL_PRODUCT_SLUGS.map((material) => ({ material }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { material } = await params;
  const product = getProductBySlug(material);
  if (!product || !product.isWallPanel) {
    return { title: 'Product Not Found | WholesalerJi' };
  }
  return buildProductMetadata(product);
}

export default async function MaterialPillarPage({ params }: Props) {
  const { material } = await params;
  const product = getProductBySlug(material);
  if (!product || !product.isWallPanel) notFound();
  return <ProductDetailView product={product} />;
}
