import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getTrail } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  canonicalAlternates,
  loadSite,
  redirectIfSiteHome,
} from '@/utils/sites';
import { TRAIL_INCLUDES } from './trailIncludes';
import { TrailView } from './TrailView';

type Props = { params: Promise<{ site: string; slug: string }> };

/**
 * Trails come from the Laravel CMS REST API. Metadata and the page make
 * the same request, and Next memoizes it, so the CMS is called once.
 */
function loadTrail(site: string, slug: string) {
  return getTrail(slug, {
    site,
    include: TRAIL_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, slug } = await params;
  const result = await loadTrail(site, slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
    alternates: canonicalAlternates(result.data),
  };
}

export default async function TrailPage({ params }: Props) {
  const { site, slug } = await params;
  const result = await loadTrail(site, slug);

  if (!result) {
    return notFound();
  }

  redirectIfSiteHome(await loadSite(site), result.data);

  return <TrailView result={result} />;
}
