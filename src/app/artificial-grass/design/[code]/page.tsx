import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ALL_DESIGNS, getDesignBySlug } from '@/data/designs/designCatalog';
import DesignDetailView, { buildDesignMetadata } from '@/components/designs/DesignDetailView';

type Props = {
  params: Promise<{ code: string }>;
};

export function generateStaticParams() {
  return ALL_DESIGNS.filter((d) => d.seriesKey === 'artificial-grass').map((d) => ({
    code: d.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const design = getDesignBySlug(code);
  if (!design || design.seriesKey !== 'artificial-grass') {
    return { title: 'Design Not Found | WholesalerJi' };
  }
  return buildDesignMetadata(design);
}

export default async function ArtificialGrassDesignPage({ params }: Props) {
  const { code } = await params;
  const design = getDesignBySlug(code);
  if (!design || design.seriesKey !== 'artificial-grass') notFound();
  return <DesignDetailView design={design} />;
}
