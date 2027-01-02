import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProductBySlug } from '@/data/products/productCatalog';
import ProductDetailView, {
  buildProductMetadata,
} from '@/components/products/ProductDetailView';

export function generateMetadata(): Metadata {
  const product = getProductBySlug('artificial-grass');
  if (!product) return { title: 'Product Not Found | WholesalerJi' };
  return buildProductMetadata(product);
}

export default function ArtificialGrassPage() {
  const product = getProductBySlug('artificial-grass');
  if (!product) notFound();
  return <ProductDetailView product={product} />;
}
