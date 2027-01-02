import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProductBySlug } from '@/data/products/productCatalog';
import ProductDetailView, {
  buildProductMetadata,
} from '@/components/products/ProductDetailView';

export function generateMetadata(): Metadata {
  const product = getProductBySlug('spc-flooring');
  if (!product) return { title: 'Product Not Found | WholesalerJi' };
  return buildProductMetadata(product);
}

export default function SpcFlooringPage() {
  const product = getProductBySlug('spc-flooring');
  if (!product) notFound();
  return <ProductDetailView product={product} />;
}
