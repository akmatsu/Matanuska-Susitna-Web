import { getSite, listSites, type Site, type SiteSummary } from '@msb/cms-sdk';
import { notFound, permanentRedirect } from 'next/navigation';
import { NEXT_DEFAULT_REVALIDATE } from '@/configs/config';
import { resolveSite, sitePath } from './siteResolver';

/**
 * Loads the site for the `[site]` route segment. Shows the 404 page for an
 * unknown or draft site. The request is cached and tagged `cms:sites`, and
 * layouts and pages that call this share one request.
 */
export async function loadSite(key: string): Promise<Site> {
  const site = await getSite(key, { revalidate: NEXT_DEFAULT_REVALIDATE });
  if (!site) notFound();
  return site;
}

/**
 * A site's home page can be any page. Its address is the site root, so its
 * own path (like `/my-topic`) redirects there. The main site's home page
 * has its own type, so this never applies to it.
 */
export function redirectIfSiteHome(
  site: Site,
  page: { type: string; id: string },
) {
  const home = site.homePage;
  if (!site.isPrimary && home?.type === page.type && home.id === page.id) {
    permanentRedirect(sitePath(site, '/'));
  }
}

/**
 * The `alternates` metadata that points search engines at a page's
 * canonical address. A page can be on several sites, and the CMS picks one
 * of them (its home site) as the canonical one.
 */
export function canonicalAlternates(page: { canonicalUrl: string | null }) {
  return page.canonicalUrl ? { canonical: page.canonicalUrl } : undefined;
}

/**
 * Finds the site for a host, for routes outside `app/[site]` that don't go
 * through the proxy's rewrite, like the sitemap and API routes. Pass the
 * request's `Host` header. Returns `null` for a subdomain no live site uses.
 */
export async function findSiteForHost(
  host: string | null,
): Promise<SiteSummary | null> {
  const sites = await listSites({ revalidate: NEXT_DEFAULT_REVALIDATE });
  return resolveSite(sites, host, '/')?.site ?? null;
}
