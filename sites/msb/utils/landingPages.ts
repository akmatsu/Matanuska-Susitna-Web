import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { getLandingPage } from '@msb/cms-sdk';
import type { Metadata } from 'next';

/**
 * Loads a landing page with its highlights. The key is the page's title as
 * a URL slug, like `government`. Metadata and the page make the same
 * request, and Next memoizes it, so the CMS is called once.
 */
export function loadLandingPage(key: string) {
  return getLandingPage(key, {
    include: ['highlights'],
    revalidate: NEXT_DEFAULT_REVALIDATE,
  });
}

export type LandingPageResult = NonNullable<
  Awaited<ReturnType<typeof loadLandingPage>>
>;

/** Metadata for a landing page, with a fallback title if it's missing. */
export async function landingPageMetadata(
  key: string,
  fallbackTitle: string,
): Promise<Metadata> {
  const result = await loadLandingPage(key);
  return {
    title: `MSB - ${result?.data.title || fallbackTitle}`,
    description: result?.data.description,
  };
}
