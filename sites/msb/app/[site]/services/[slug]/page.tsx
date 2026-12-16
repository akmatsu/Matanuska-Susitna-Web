import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getService } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  canonicalAlternates,
  loadSite,
  redirectIfSiteHome,
} from '@/utils/sites';
import { SERVICE_INCLUDES } from './serviceIncludes';
import { ServiceView } from './ServiceView';

type Props = { params: Promise<{ site: string; slug: string }> };

/**
 * Services come from the Laravel CMS REST API. Metadata and the page make
 * the same request, and Next memoizes it, so the CMS is called once.
 */
function loadService(site: string, slug: string) {
  return getService(slug, {
    site,
    include: SERVICE_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, slug } = await params;
  const result = await loadService(site, slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
    alternates: canonicalAlternates(result.data),
  };
}

export default async function ServicePage({ params }: Props) {
  const { site, slug } = await params;
  const result = await loadService(site, slug);

  if (!result) {
    return notFound();
  }

  redirectIfSiteHome(await loadSite(site), result.data);

  return <ServiceView result={result} />;
}
