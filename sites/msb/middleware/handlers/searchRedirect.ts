import { NextAuthRequest } from 'next-auth';
import { NextResponse } from 'next/server';
import { singular } from 'pluralize';
import { sitePath } from '@/utils/siteResolver';
import type { SiteRequest } from '../siteRequest';

export const SEARCH_MATCHERS = [
  '/assembly-districts',
  '/facilities',
  '/parks',
  '/public-notices',
  '/services',
  '/topics',
  '/plans',
];

const SEARCH_SET = new Set(
  SEARCH_MATCHERS.map((m) => (m.startsWith('/') ? m.slice(1) : m)),
);

export async function handleSearchRedirect(
  _req: NextAuthRequest,
  { site, path, url }: SiteRequest,
) {
  const split = path.split('/');
  const type = split[1];

  if (!SEARCH_SET.has(type) || split.length > 2) return; // Not our concern -> let next handler run

  const target = url.clone();
  target.pathname = sitePath(site, '/search');
  target.searchParams.set('type', singular(type).replace('-', '_'));

  return NextResponse.redirect(target);
}
