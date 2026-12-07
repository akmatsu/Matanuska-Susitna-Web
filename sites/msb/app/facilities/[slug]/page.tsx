import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getFacility } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FACILITY_INCLUDES } from './facilityIncludes';
import { FacilityView } from './FacilityView';

type Props = { params: Promise<{ slug: string }> };

/**
 * Facilitys come from the Laravel CMS REST API. Metadata and the page make
 * the same request, and Next memoizes it, so the CMS is called once.
 */
function loadFacility(slug: string) {
  return getFacility(slug, {
    include: FACILITY_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadFacility(slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
  };
}

export default async function FacilityPage({ params }: Props) {
  const { slug } = await params;
  const result = await loadFacility(slug);

  if (!result) {
    return notFound();
  }

  return <FacilityView result={result} />;
}
