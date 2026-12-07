import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getTrail } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TRAIL_INCLUDES } from './trailIncludes';
import { TrailView } from './TrailView';

type Props = { params: Promise<{ slug: string }> };

/**
 * Trails come from the Laravel CMS REST API. Metadata and the page make
 * the same request, and Next memoizes it, so the CMS is called once.
 */
function loadTrail(slug: string) {
  return getTrail(slug, {
    include: TRAIL_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadTrail(slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
  };
}

export default async function TrailPage({ params }: Props) {
  const { slug } = await params;
  const result = await loadTrail(slug);

  if (!result) {
    return notFound();
  }

  return <TrailView result={result} />;
}
