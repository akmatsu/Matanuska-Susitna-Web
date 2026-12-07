import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getCommunity } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COMMUNITY_INCLUDES } from './communityIncludes';
import { CommunityView } from './CommunityView';

type Props = { params: Promise<{ slug: string }> };

/**
 * Community pages come from the Laravel CMS REST API. Metadata and the page
 * make the same request, and Next memoizes it, so the CMS is called once.
 */
function loadCommunity(slug: string) {
  return getCommunity(slug, {
    include: COMMUNITY_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadCommunity(slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
  };
}

export default async function CommunityPage({ params }: Props) {
  const { slug } = await params;
  const result = await loadCommunity(slug);

  if (!result) {
    return notFound();
  }

  return <CommunityView result={result} />;
}
