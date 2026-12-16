import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ALL_DESIGNS, getDesignBySlug } from '@/data/designs/designCatalog';
import DesignDetailView, { buildDesignMetadata } from '@/components/designs/DesignDetailView';

type Props = {
  params: Promise<{ material: string; code: string }>;
};

export function generateStaticParams() {
  return ALL_DESIGNS.filter((d) => d.parentHref.startsWith('/wall-panels/')).map((d) => ({
    material: d.seriesKey,
    code: d.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { material, code } = await params;
  const design = getDesignBySlug(code);
  if (!design || design.seriesKey !== material) {
    return { title: 'Design Not Found | WholesalerJi' };
  }
  return buildDesignMetadata(design);
}

export default async function WallPanelDesignPage({ params }: Props) {
  const { material, code } = await params;
  const design = getDesignBySlug(code);
  if (!design || design.seriesKey !== material) notFound();
  return <DesignDetailView design={design} />;
}
