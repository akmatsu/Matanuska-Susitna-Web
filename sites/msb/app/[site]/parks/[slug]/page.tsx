import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getPark } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  canonicalAlternates,
  loadSite,
  redirectIfSiteHome,
} from '@/utils/sites';
import { PARK_INCLUDES } from './parkIncludes';
import { ParkView } from './ParkView';

type Props = { params: Promise<{ site: string; slug: string }> };

/**
 * Parks come from the Laravel CMS REST API. Metadata and the page make
 * the same request, and Next memoizes it, so the CMS is called once.
 */
function loadPark(site: string, slug: string) {
  return getPark(slug, {
    site,
    include: PARK_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, slug } = await params;
  const result = await loadPark(site, slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
    alternates: canonicalAlternates(result.data),
  };
}

export default async function ParkPage({ params }: Props) {
  const { site, slug } = await params;
  const result = await loadPark(site, slug);

  if (!result) {
    return notFound();
  }

  redirectIfSiteHome(await loadSite(site), result.data);

  return <ParkView result={result} />;
}
