import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { findSiteForHost } from '@/utils/sites';

/** Points crawlers at the sitemap of the site the request is for. */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await findSiteForHost((await headers()).get('host'));
  const baseUrl = site?.baseUrl.replace(/\/+$/, '');

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/private/', '*/drafts/*'],
    },
    sitemap: baseUrl ? `${baseUrl}/sitemap.xml` : undefined,
  };
}
