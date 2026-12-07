import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getPark } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PARK_INCLUDES } from './parkIncludes';
import { ParkView } from './ParkView';

type Props = { params: Promise<{ slug: string }> };

/**
 * Parks come from the Laravel CMS REST API. Metadata and the page make
 * the same request, and Next memoizes it, so the CMS is called once.
 */
function loadPark(slug: string) {
  return getPark(slug, {
    include: PARK_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadPark(slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
  };
}

export default async function ParkPage({ params }: Props) {
  const { slug } = await params;
  const result = await loadPark(slug);

  if (!result) {
    return notFound();
  }

  return <ParkView result={result} />;
}
