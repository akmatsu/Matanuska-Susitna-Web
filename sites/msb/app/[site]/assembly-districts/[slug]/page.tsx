import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getAssemblyDistrict } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  canonicalAlternates,
  loadSite,
  redirectIfSiteHome,
} from '@/utils/sites';
import { ASSEMBLY_DISTRICT_INCLUDES } from './assemblyDistrictIncludes';
import { AssemblyDistrictView } from './AssemblyDistrictView';

type Props = { params: Promise<{ site: string; slug: string }> };

/**
 * Assembly District pages come from the Laravel CMS REST API. Metadata and the page
 * make the same request, and Next memoizes it, so the CMS is called once.
 */
function loadAssemblyDistrict(site: string, slug: string) {
  return getAssemblyDistrict(slug, {
    site,
    include: ASSEMBLY_DISTRICT_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, slug } = await params;
  const result = await loadAssemblyDistrict(site, slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
    alternates: canonicalAlternates(result.data),
  };
}

export default async function DistrictPage({ params }: Props) {
  const { site, slug } = await params;
  const result = await loadAssemblyDistrict(site, slug);

  if (!result) {
    return notFound();
  }

  redirectIfSiteHome(await loadSite(site), result.data);

  return <AssemblyDistrictView result={result} />;
}
