import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getPolicy } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  canonicalAlternates,
  loadSite,
  redirectIfSiteHome,
} from '@/utils/sites';
import { POLICY_INCLUDES } from './policyIncludes';
import { PolicyView } from './PolicyView';

type Props = { params: Promise<{ site: string; slug: string }> };

/**
 * Policy pages come from the Laravel CMS REST API. Metadata and the page
 * make the same request, and Next memoizes it, so the CMS is called once.
 */
function loadPolicy(site: string, slug: string) {
  return getPolicy(slug, {
    site,
    include: POLICY_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, slug } = await params;
  const result = await loadPolicy(site, slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
    alternates: canonicalAlternates(result.data),
  };
}

export default async function PolicyPage({ params }: Props) {
  const { site, slug } = await params;
  const result = await loadPolicy(site, slug);

  if (!result) {
    return notFound();
  }

  redirectIfSiteHome(await loadSite(site), result.data);

  return <PolicyView result={result} />;
}
