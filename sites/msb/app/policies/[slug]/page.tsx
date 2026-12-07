import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getPolicy } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { POLICY_INCLUDES } from './policyIncludes';
import { PolicyView } from './PolicyView';

type Props = { params: Promise<{ slug: string }> };

/**
 * Policy pages come from the Laravel CMS REST API. Metadata and the page
 * make the same request, and Next memoizes it, so the CMS is called once.
 */
function loadPolicy(slug: string) {
  return getPolicy(slug, {
    include: POLICY_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadPolicy(slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
  };
}

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  const result = await loadPolicy(slug);

  if (!result) {
    return notFound();
  }

  return <PolicyView result={result} />;
}
