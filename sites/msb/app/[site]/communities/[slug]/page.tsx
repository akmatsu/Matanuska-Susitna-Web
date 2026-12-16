import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getCommunity } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  canonicalAlternates,
  loadSite,
  redirectIfSiteHome,
} from '@/utils/sites';
import { COMMUNITY_INCLUDES } from './communityIncludes';
import { CommunityView } from './CommunityView';

type Props = { params: Promise<{ site: string; slug: string }> };

/**
 * Community pages come from the Laravel CMS REST API. Metadata and the page
 * make the same request, and Next memoizes it, so the CMS is called once.
 */
function loadCommunity(site: string, slug: string) {
  return getCommunity(slug, {
    site,
    include: COMMUNITY_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, slug } = await params;
  const result = await loadCommunity(site, slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
    alternates: canonicalAlternates(result.data),
  };
}

export default async function CommunityPage({ params }: Props) {
  const { site, slug } = await params;
  const result = await loadCommunity(site, slug);

  if (!result) {
    return notFound();
  }

  redirectIfSiteHome(await loadSite(site), result.data);

  return <CommunityView result={result} />;
}
