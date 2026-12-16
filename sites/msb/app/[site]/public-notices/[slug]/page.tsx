import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getPublicNotice } from '@msb/cms-sdk';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  canonicalAlternates,
  loadSite,
  redirectIfSiteHome,
} from '@/utils/sites';
import { PUBLIC_NOTICE_INCLUDES } from './publicNoticeIncludes';
import { PublicNoticeView } from './PublicNoticeView';

type Props = { params: Promise<{ site: string; slug: string }> };

/**
 * Public Notice pages come from the Laravel CMS REST API. Metadata and the page
 * make the same request, and Next memoizes it, so the CMS is called once.
 */
function loadPublicNotice(site: string, slug: string) {
  return getPublicNotice(slug, {
    site,
    include: PUBLIC_NOTICE_INCLUDES,
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, slug } = await params;
  const result = await loadPublicNotice(site, slug);
  if (!result) return {};

  return {
    title: `MSB - ${result.data.title}`,
    description: result.data.description,
    alternates: canonicalAlternates(result.data),
  };
}

export default async function PublicNoticePage({ params }: Props) {
  const { site, slug } = await params;
  const result = await loadPublicNotice(site, slug);

  if (!result) {
    return notFound();
  }

  redirectIfSiteHome(await loadSite(site), result.data);

  return <PublicNoticeView result={result} />;
}
