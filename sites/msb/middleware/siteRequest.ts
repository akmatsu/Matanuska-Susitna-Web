import { listSites, type SiteSummary } from '@msb/cms-sdk';
import type { NextRequest } from 'next/server';
import { memoryTable } from './memoryTable';
import { resolveSite } from '@/utils/siteResolver';

/** What the proxy knows about a request once it has found its site. */
export type SiteRequest = {
  site: SiteSummary;
  /** The main site, for links and redirects to it. */
  primary: SiteSummary;
  /** The path on the site, without the site's path prefix. */
  path: string;
  /**
   * The URL the visitor asked for. Use this, not `req.url`, to build
   * redirects: inside `auth()`, NextAuth replaces the request's origin with
   * `AUTH_URL` (matsu.gov), so every request there looks like matsu.gov.
   * Clone it before changing it.
   */
  url: NextRequest['nextUrl'];
};

/** How long the site list is kept in memory before it is fetched again. */
const SITES_TTL_MS = 60_000;

const sites = memoryTable('CMS sites', () => listSites(), SITES_TTL_MS);

/**
 * Finds the site for a request from its `Host` header and path.
 *
 * - Returns `'unknown'` when the host is a subdomain no live site uses.
 * - Returns `null` when the site list can't be loaded, which only happens
 *   when the CMS has been unreachable since the server started.
 */
export async function findSiteRequest(
  host: string | null,
  url: NextRequest['nextUrl'],
): Promise<SiteRequest | 'unknown' | null> {
  const list = await sites.get();
  const primary = list?.find((s) => s.isPrimary);
  if (!list || !primary) return null;

  const match = resolveSite(list, host, url.pathname);
  return match ? { ...match, primary, url } : 'unknown';
}

/** Clears the site list. For tests only. */
export function resetSiteTable() {
  sites.reset();
}
