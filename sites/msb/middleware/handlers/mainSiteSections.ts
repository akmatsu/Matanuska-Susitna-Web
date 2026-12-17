import { NextResponse } from 'next/server';
import type { NextAuthRequest } from 'next-auth';
import type { SiteRequest } from '../siteRequest';

/**
 * Sections that only the main site has. They are built for matsu.gov (the
 * government landing page, elections, the boards index, and so on), and the
 * header and footer link to them on every site. On another site they
 * redirect to the main site, so those links keep working there.
 *
 * `exact` sections redirect only their index page. Their detail pages, like
 * `/communities/<slug>`, belong to whichever sites the page is on.
 */
export const MAIN_SITE_SECTIONS: { path: string; exact?: boolean }[] = [
  { path: '/government' },
  { path: '/assembly' },
  { path: '/elections' },
  { path: '/top-pages' },
  { path: '/trails/updates' },
  { path: '/precinct-and-polling-places' },
  { path: '/boards/public-meetings' },
  { path: '/boards/public-meetings-calendar' },
  { path: '/boards', exact: true },
  { path: '/communities', exact: true },
  { path: '/departments', exact: true },
];

export function isMainSiteSection(path: string): boolean {
  return MAIN_SITE_SECTIONS.some(
    (s) => path === s.path || (!s.exact && path.startsWith(`${s.path}/`)),
  );
}

export async function handleMainSiteSections(
  _req: NextAuthRequest,
  { site, primary, path, url }: SiteRequest,
) {
  if (site.isPrimary || !isMainSiteSection(path)) return;

  const target = new URL(`${primary.baseUrl.replace(/\/+$/, '')}${path}`);
  target.search = url.search;
  return NextResponse.redirect(target);
}
