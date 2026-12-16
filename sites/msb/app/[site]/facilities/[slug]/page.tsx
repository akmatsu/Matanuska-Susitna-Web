import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getFacility } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  canonicalAlternates,
  loadSite,
  redirectIfSiteHome,
} from '@/utils/sites';
import { FACILITY_INCLUDES } from './facilityIncludes';
import { FacilityView } from './FacilityView';

type Props = { params: Promise<{ site: string; slug: string }> };

/**
 * Facilitys come from the Laravel CMS REST API. Metadata and the page make
 * the same request, and Next memoizes it, so the CMS is called once.
 */
function loadFacility(site: string, slug: string) {
  return getFacility(slug, {
    site,
    include: FACILITY_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, slug } = await params;
  const result = await loadFacility(site, slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
    alternates: canonicalAlternates(result.data),
  };
}

export default async function FacilityPage({ params }: Props) {
  const { site, slug } = await params;
  const result = await loadFacility(site, slug);

  if (!result) {
    return notFound();
  }

  redirectIfSiteHome(await loadSite(site), result.data);

  return <FacilityView result={result} />;
}
