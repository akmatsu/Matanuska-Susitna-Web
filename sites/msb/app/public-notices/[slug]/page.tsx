import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getPublicNotice } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PUBLIC_NOTICE_INCLUDES } from './publicNoticeIncludes';
import { PublicNoticeView } from './PublicNoticeView';

type Props = { params: Promise<{ slug: string }> };

/**
 * Public Notice pages come from the Laravel CMS REST API. Metadata and the page
 * make the same request, and Next memoizes it, so the CMS is called once.
 */
function loadPublicNotice(slug: string) {
  return getPublicNotice(slug, {
    include: PUBLIC_NOTICE_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadPublicNotice(slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
  };
}

export default async function PublicNoticePage({ params }: Props) {
  const { slug } = await params;
  const result = await loadPublicNotice(slug);

  if (!result) {
    return notFound();
  }

  return <PublicNoticeView result={result} />;
}
