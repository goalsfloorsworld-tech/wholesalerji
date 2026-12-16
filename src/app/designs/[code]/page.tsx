import { notFound, permanentRedirect } from 'next/navigation';
import { ALL_DESIGNS, getDesignBySlug } from '@/data/designs/designCatalog';

type Props = {
  params: Promise<{ code: string }>;
};

export function generateStaticParams() {
  return ALL_DESIGNS.map((d) => ({ code: d.slug }));
}

export default async function LegacyDesignRedirectPage({ params }: Props) {
  const { code } = await params;
  const design = getDesignBySlug(code);
  if (!design) notFound();
  permanentRedirect(design.href);
}
