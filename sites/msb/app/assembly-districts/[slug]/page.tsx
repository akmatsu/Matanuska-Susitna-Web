import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getAssemblyDistrict } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ASSEMBLY_DISTRICT_INCLUDES } from './assemblyDistrictIncludes';
import { AssemblyDistrictView } from './AssemblyDistrictView';

type Props = { params: Promise<{ slug: string }> };

/**
 * Assembly District pages come from the Laravel CMS REST API. Metadata and the page
 * make the same request, and Next memoizes it, so the CMS is called once.
 */
function loadAssemblyDistrict(slug: string) {
  return getAssemblyDistrict(slug, {
    include: ASSEMBLY_DISTRICT_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadAssemblyDistrict(slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
  };
}

export default async function DistrictPage({ params }: Props) {
  const { slug } = await params;
  const result = await loadAssemblyDistrict(slug);

  if (!result) {
    return notFound();
  }

  return <AssemblyDistrictView result={result} />;
}
